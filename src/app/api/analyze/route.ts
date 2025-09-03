import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { tmpdir } from 'os';
import { v4 as uuidv4 } from 'uuid';
import OpenAI from 'openai';
import docxParser from 'docx-parser';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});



export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
      'application/msword'
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only PDF, DOCX, and text files are supported.' },
        { status: 400 }
      );
    }

    // Save file temporarily
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const tempPath = join(tmpdir(), `${uuidv4()}-${file.name}`);
    await writeFile(tempPath, buffer);

    let extractedText = '';

    // Extract text based on file type
    try {
      if (file.type === 'application/pdf') {
        try {
          console.log('Processing PDF with enhanced extraction...');
          
          // Enhanced PDF text extraction with multiple methods
          let textContent = '';
          
          // Method 1: Try to extract text using advanced regex patterns
          const pdfText = buffer.toString('utf-8');
          
          // Look for text streams (more comprehensive pattern)
          const textStreams = pdfText.match(/BT[\s\S]*?ET/g);
          if (textStreams) {
            textContent = textStreams.join(' ');
          }
          
          // Look for text objects with better filtering
          if (!textContent) {
            const textObjects = pdfText.match(/\([^)]+\)/g);
            if (textObjects) {
              textContent = textObjects
                .map(obj => obj.replace(/[()]/g, ''))
                .filter(text => text.length > 3 && /[a-zA-Z]/.test(text))
                .join(' ');
            }
          }
          
          // Method 2: Extract readable ASCII text with improved filtering
          if (!textContent) {
            const asciiText = pdfText
              .replace(/[\x00-\x1F\x7F-\xFF]/g, ' ')
              .replace(/\s+/g, ' ')
              .trim();
            
            // Better word filtering for PDF content
            const words = asciiText.split(' ')
              .filter(word => word.length > 2 && /^[a-zA-Z0-9\s.,!?\-()]+$/.test(word))
              .join(' ');
            
            if (words.length > 100) {
              textContent = words;
            }
          }
          
          // Method 3: Look for specific PDF text patterns
          if (!textContent) {
            const textPatterns = [
              /\/Text\s*\[([^\]]+)\]/g,
              /\/Contents\s*\[([^\]]+)\]/g,
              /\/Subject\s*\[([^\]]+)\]/g
            ];
            
            for (const pattern of textPatterns) {
              const matches = pdfText.match(pattern);
              if (matches) {
                textContent = matches.map(match => match.replace(pattern, '$1')).join(' ');
                break;
              }
            }
          }
          
          if (textContent && textContent.length > 100) {
            extractedText = textContent;
            console.log('Enhanced PDF extraction successful, text length:', extractedText.length);
          } else {
            throw new Error('No readable text found in PDF');
          }
          
          // Validate extracted text
          if (!extractedText || extractedText.trim().length < 50) {
            throw new Error('Insufficient text extracted from PDF');
          }
          
        } catch (pdfError) {
          console.error('PDF extraction error:', pdfError);
          return NextResponse.json(
            { error: 'PDF text extraction failed. Please try converting your PDF to text format or use a DOCX file instead.' },
            { status: 400 }
          );
        }
      } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        const docxData = await docxParser.parseBuffer(buffer);
        extractedText = docxData.toString();
      } else if (file.type === 'text/plain' || file.type === 'application/msword') {
        extractedText = buffer.toString('utf-8');
      }
    } catch (extractionError) {
      console.error('Text extraction error:', extractionError);
      return NextResponse.json(
        { error: 'Failed to extract text from file. Please ensure the file is not corrupted.' },
        { status: 500 }
      );
    }

    if (!extractedText.trim()) {
      return NextResponse.json(
        { error: 'No text could be extracted from the file.' },
        { status: 400 }
      );
    }

    // Analyze with OpenAI
    const analysis = await analyzeContract(extractedText);

    // Clean up temporary file
    try {
      await writeFile(tempPath, ''); // Clear file content
    } catch (cleanupError) {
      console.error('Cleanup error:', cleanupError);
    }

    return NextResponse.json(analysis);
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function analyzeContract(contractText: string) {
  const prompt = `You are a legal assistant helping international students understand rental contracts. 

Please analyze the following rental contract and provide a structured response in JSON format. Focus on identifying potential risks, unfair clauses, and explaining everything in simple, plain English that non-native speakers can understand.

Contract text:
${contractText.substring(0, 4000)}${contractText.length > 4000 ? '...' : ''}

Please provide your analysis in the following JSON format:
{
  "summary": {
    "duration": "Brief description of lease duration (e.g., '12 months starting January 2024')",
    "rent": "Monthly rent amount and payment terms",
    "deposit": "Security deposit amount and conditions",
    "maintenance": "Who is responsible for maintenance and repairs"
  },
  "risks": [
    {
      "clause": "The exact problematic clause from the contract",
      "risk": "Brief description of the risk",
      "explanation": "Explain why this clause is problematic in simple English",
      "severity": "high/medium/low"
    }
  ],
  "suggestions": [
    {
      "category": "Category name (e.g., 'Before Signing', 'Negotiation Points', 'Legal Protection')",
      "suggestions": [
        "Specific actionable suggestion 1",
        "Specific actionable suggestion 2"
      ]
    }
  ],
  "obligations": {
    "tenant": [
      "List of tenant responsibilities in simple terms",
      "Another tenant obligation"
    ],
    "landlord": [
      "List of landlord responsibilities in simple terms",
      "Another landlord obligation"
    ]
  }
}

Important guidelines:
1. Be specific and practical in your suggestions
2. Use simple, clear English suitable for international students
3. Focus on common rental contract issues and red flags
4. Provide actionable advice, not just warnings
5. Consider local tenant rights and common legal protections
6. If you find no major risks, still provide helpful insights about the contract terms

Return only valid JSON, no additional text or explanations.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a helpful legal assistant specializing in rental contracts for international students. Always respond with valid JSON format as requested."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 2000,
    });

    const responseText = completion.choices[0]?.message?.content;
    
    if (!responseText) {
      throw new Error('No response from OpenAI');
    }

    // Try to parse the JSON response
    try {
      const analysis = JSON.parse(responseText);
      return analysis;
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Raw response:', responseText);
      
      // Fallback: return a basic analysis structure
      return {
        summary: {
          duration: "Unable to determine from contract",
          rent: "Unable to determine from contract",
          deposit: "Unable to determine from contract",
          maintenance: "Unable to determine from contract"
        },
        risks: [
          {
            clause: "Contract analysis incomplete",
            risk: "Limited analysis available",
            explanation: "We encountered an issue analyzing your contract. Please try again or contact support.",
            severity: "medium"
          }
        ],
        suggestions: [
          {
            category: "General Advice",
            suggestions: [
              "Have a legal professional review your contract",
              "Ask questions about any unclear terms",
              "Keep copies of all documents and communications"
            ]
          }
        ],
        obligations: {
          tenant: ["Unable to determine specific obligations"],
          landlord: ["Unable to determine specific obligations"]
        }
      };
    }
  } catch (openaiError) {
    console.error('OpenAI API error:', openaiError);
    throw new Error('Failed to analyze contract with AI');
  }
}

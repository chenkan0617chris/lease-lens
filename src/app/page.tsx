'use client';

import { useState } from 'react';

interface ContractAnalysisResult {
  summary: {
    duration: string;
    rent: string;
    deposit: string;
    maintenance: string;
  };
  risks: Array<{
    clause: string;
    risk: string;
    explanation: string;
    severity: 'low' | 'medium' | 'high';
  }>;
  suggestions: Array<{
    category: string;
    suggestions: string[];
  }>;
  obligations: {
    tenant: string[];
    landlord: string[];
  };
}
import { Upload, Shield, Lightbulb, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import FileUpload from '@/components/FileUpload';
import ContractAnalysis from '@/components/ContractAnalysis';

export default function Home() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [analysisResult, setAnalysisResult] = useState<ContractAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    setAnalysisResult(null);
    setError(null);
  };

  const handleAnalysisComplete = (result: ContractAnalysisResult) => {
    setAnalysisResult(result);
    setIsAnalyzing(false);
  };

  const handleAnalyze = async () => {
    if (!uploadedFile) return;
    
    setIsAnalyzing(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('file', uploadedFile);

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Analysis failed');
      }

      handleAnalysisComplete(result);
    } catch (error) {
      console.error('Analysis error:', error);
      setError(error instanceof Error ? error.message : 'Analysis failed');
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">LeaseLens</h1>
                <p className="text-sm text-gray-600">See through your lease, stay protected.</p>
              </div>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" size="sm">
                  How it works
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>How LeaseLens Works</AlertDialogTitle>
                  <AlertDialogDescription>
                    <div className="space-y-3 mt-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-blue-600 text-sm font-medium">1</span>
                        </div>
                        <p>Upload your rental contract (PDF, DOCX, or text)</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-blue-600 text-sm font-medium">2</span>
                        </div>
                        <p>Our AI analyzes the contract for potential risks and unfair clauses</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-blue-600 text-sm font-medium">3</span>
                        </div>
                        <p>Get a clear summary with practical suggestions in plain English</p>
                      </div>
                    </div>
                  </AlertDialogDescription>
                </AlertDialogHeader>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!uploadedFile ? (
          /* Landing Page */
          <div className="text-center space-y-12">
            {/* Hero Section */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900">
                Understand Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  Rental Contract
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Upload your lease agreement and let our AI identify potential risks, 
                explain your obligations, and suggest improvements in simple English.
              </p>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Upload className="w-8 h-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">Easy Upload</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Simply drag and drop your contract file. We support PDF, DOCX, and text formats.</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-green-600" />
                  </div>
                  <CardTitle className="text-lg">Risk Detection</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Our AI identifies unfair clauses, hidden fees, and potential legal risks.</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Lightbulb className="w-8 h-8 text-yellow-600" />
                  </div>
                  <CardTitle className="text-lg">Smart Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Get practical suggestions and explanations in plain, easy-to-understand English.</p>
                </CardContent>
              </Card>
            </div>

            {/* Upload Section */}
            <div className="max-w-2xl mx-auto">
              <FileUpload onFileUpload={handleFileUpload} />
              
              {/* Demo Contract Option */}
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600 mb-3">Want to test the app first?</p>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    // Create a demo file from the demo contract
                    const demoText = `RENTAL AGREEMENT

This Rental Agreement is made on January 1, 2024, between John Smith (Landlord) and Jane Doe (Tenant).

PROPERTY: 123 Main Street, Apartment 4B, City, State 12345

TERM: 12 months starting January 1, 2024, ending December 31, 2024

RENT: $1,200 per month, due on the 1st of each month

SECURITY DEPOSIT: $1,200, refundable at end of lease

TENANT OBLIGATIONS:
- Pay rent on time
- Keep property clean and undamaged
- Report maintenance issues promptly
- No pets without written permission
- No subletting without approval

LANDLORD OBLIGATIONS:
- Provide habitable living conditions
- Make necessary repairs
- Maintain common areas
- Give 24-hour notice for non-emergency entry

MAINTENANCE: Tenant responsible for minor repairs under $50. Landlord responsible for major repairs and appliances.

EARLY TERMINATION: 60 days written notice required. Early termination fee: 2 months rent.

This agreement is binding and cannot be modified without written consent from both parties.`;
                    
                    const demoFile = new File([demoText], 'demo-contract.txt', { type: 'text/plain' });
                    handleFileUpload(demoFile);
                  }}
                  className="text-blue-600 hover:text-blue-700"
                >
                  Try Demo Contract
                </Button>
              </div>
            </div>
          </div>
        ) : (
          /* Analysis Section */
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Analyzing Your Contract</h2>
              <p className="text-gray-600">We&apos;re examining your lease agreement for potential risks and important details.</p>
            </div>

            {!analysisResult && (
              <div className="text-center">
                <Button 
                  onClick={handleAnalyze} 
                  disabled={isAnalyzing}
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                >
                  {isAnalyzing ? 'Analyzing...' : 'Start Analysis'}
                </Button>
              </div>
            )}

            {isAnalyzing && (
              <div className="text-center space-y-4">
                <div className="animate-spin w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full mx-auto"></div>
                <p className="text-gray-600">Our AI is carefully analyzing your contract...</p>
              </div>
            )}

            {error && (
              <div className="text-center space-y-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
                  <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-full mx-auto mb-4">
                    <AlertCircle className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="text-lg font-medium text-red-900 mb-2">Analysis Failed</h3>
                  <p className="text-red-700 mb-4">{error}</p>
                  
                  {error.includes('PDF') && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4 text-left">
                      <h4 className="font-medium text-blue-900 mb-2">💡 PDF Tips:</h4>
                      <ul className="text-sm text-blue-800 space-y-1">
                        <li>• Our enhanced PDF parser should handle most PDFs</li>
                        <li>• Try copying text from your PDF and pasting it into a .txt file</li>
                        <li>• Convert your PDF to DOCX using online tools</li>
                        <li>• Use the demo contract below to test the app</li>
                      </ul>
                    </div>
                  )}
                  
                  <div className="flex space-x-3 justify-center">
                    <Button 
                      onClick={() => setError(null)}
                      variant="outline"
                      size="sm"
                    >
                      Try Again
                    </Button>
                    <Button 
                      onClick={() => {
                        setError(null);
                        setUploadedFile(null);
                        setAnalysisResult(null);
                      }}
                      variant="outline"
                      size="sm"
                    >
                      Upload New File
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {analysisResult && (
              <ContractAnalysis result={analysisResult} />
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>© 2024 LeaseLens. Built to help international students understand their rental contracts.</p>
            <p className="text-sm mt-2">
              <strong>Disclaimer:</strong> This tool provides general information only and is not legal advice. 
              Always consult with a qualified legal professional for specific legal matters.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

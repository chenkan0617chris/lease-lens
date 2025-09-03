# LeaseLens Setup Guide 🚀

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up OpenAI API Key
1. Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a `.env.local` file in the root directory
3. Add your API key:
   ```
   OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## Testing the App

1. **Upload a Contract**: Use the demo contract file (`demo-contract.txt`) or create your own
2. **Supported Formats**: Currently DOCX and TXT files (PDF support coming soon)
3. **File Size Limit**: Maximum 10MB
4. **AI Analysis**: Click "Start Analysis" after uploading

## Current Features

✅ **Working:**
- Beautiful, responsive UI with TailwindCSS and shadcn/ui
- File upload (DOCX, TXT)
- OpenAI GPT-4 integration
- Contract analysis with risk detection
- Structured results display
- Privacy-first (no data storage)

🔄 **In Progress:**
- PDF support (will be added in next iteration)

## File Structure

```
src/
├── app/
│   ├── api/analyze/route.ts    # OpenAI analysis endpoint
│   ├── page.tsx                # Main landing page
│   └── layout.tsx              # Root layout
├── components/
│   ├── FileUpload.tsx          # File upload component
│   ├── ContractAnalysis.tsx    # Results display
│   └── ui/                     # shadcn/ui components
└── types/
    └── docx-parser.d.ts        # Type definitions
```

## API Endpoints

- `POST /api/analyze` - Analyzes uploaded contract files
- Accepts: FormData with 'file' field
- Returns: Structured analysis in JSON format

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | OpenAI API key | Yes |

## Troubleshooting

### Build Errors
- Ensure all dependencies are installed: `npm install`
- Check TypeScript compilation: `npm run build`

### API Errors
- Verify OpenAI API key is set in `.env.local`
- Check API key has sufficient credits
- Ensure file format is supported (DOCX, TXT)

### File Upload Issues
- Check file size (max 10MB)
- Verify file format is supported
- Ensure file is not corrupted

## Next Steps

1. **Add PDF Support**: Integrate a reliable PDF parsing library
2. **Enhanced Analysis**: Add more specific legal clause detection
3. **Multi-language**: Support for different languages
4. **Deployment**: Deploy to Vercel or other platforms

## Support

If you encounter issues:
1. Check the console for error messages
2. Verify your OpenAI API key is valid
3. Ensure all dependencies are properly installed
4. Check the file format and size requirements

---

**Note**: This is an MVP version. The app provides educational information only and should not be considered legal advice.


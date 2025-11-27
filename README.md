# LeaseLens 🏠

**See through your lease, stay protected.**

LeaseLens is an AI-powered assistant that helps international students understand their rental contracts by identifying potential risks, explaining obligations, and providing practical suggestions in plain English.

## ✨ Features

- **File Upload**: Support for DOCX and text files (PDF support coming soon)
- **AI Analysis**: Powered by OpenAI GPT-4 for intelligent contract review
- **Risk Detection**: Identifies unfair clauses and potential legal issues
- **Clear Explanations**: Simple, non-native speaker friendly language
- **Practical Suggestions**: Actionable advice for contract improvement
- **Privacy First**: No data storage, files are processed temporarily

## 🚀 Quick Start

test1

### Prerequisites

- Node.js 18+ 
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd lease-lens
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example environment file
   cp .env.local.example .env.local
   
   # Edit .env.local and add your OpenAI API key
   OPENAI_API_KEY=your_actual_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### OpenAI API Key

1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a new API key
3. Add it to your `.env.local` file:
   ```
   OPENAI_API_KEY=sk-your-key-here
   ```

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |

## 📁 Project Structure

```
lease-lens/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── analyze/
│   │   │       └── route.ts          # API endpoint for contract analysis
│   │   ├── globals.css               # Global styles
│   │   ├── layout.tsx                # Root layout
│   │   └── page.tsx                  # Main landing page
│   ├── components/
│   │   ├── ui/                       # shadcn/ui components
│   │   ├── FileUpload.tsx            # File upload component
│   │   └── ContractAnalysis.tsx      # Analysis results display
│   └── lib/
│       └── utils.ts                  # Utility functions
├── public/                           # Static assets
├── package.json                      # Dependencies
└── README.md                         # This file
```

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: TailwindCSS, shadcn/ui components
- **AI**: OpenAI GPT-4 API
- **File Processing**: pdf-parse, docx-parser
- **Deployment**: Vercel-ready

## 📱 Usage

1. **Upload Contract**: Drag and drop or click to upload your rental contract (DOCX or TXT)
2. **AI Analysis**: Click "Start Analysis" to begin the review process
3. **Review Results**: 
   - **Summary**: Key contract terms (duration, rent, deposit, maintenance)
   - **Risks**: Identified problematic clauses with severity levels
   - **Obligations**: Clear breakdown of tenant and landlord responsibilities
   - **Suggestions**: Practical advice for improvement

## 🔒 Privacy & Security

- **No Data Storage**: Files are processed temporarily and not saved
- **Secure Processing**: All file handling happens server-side
- **API Security**: OpenAI API calls are made securely from the backend
- **Temporary Files**: Uploaded files are cleared after processing

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Connect your GitHub repository
   - Add environment variables in Vercel dashboard
   - Deploy automatically

### Other Platforms

The app can be deployed to any Node.js hosting platform:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Disclaimer

**This tool provides general information only and is not legal advice.** 

- Always consult with a qualified legal professional for specific legal matters
- The AI analysis is based on general patterns and may not capture all legal nuances
- Local laws and regulations vary by jurisdiction
- Use at your own risk

## 🆘 Support

If you encounter any issues:

1. Check the [Issues](https://github.com/your-repo/lease-lens/issues) page
2. Create a new issue with detailed information
3. Include your Node.js version and error messages

## 🔮 Roadmap

- [ ] Multi-language support
- [ ] Contract comparison tools
- [ ] Legal resource links
- [ ] Mobile app version
- [ ] Advanced risk scoring
- [ ] Contract template library

---

Built with ❤️ for international students everywhere.

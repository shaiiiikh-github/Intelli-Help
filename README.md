# IntelliHelp

AI-powered document intelligence platform for enterprises and institutions. Upload manuals and documents, ask questions, and get instant answers strictly from your uploaded content.

## Features

- **Document Upload**: Upload PDFs, Word documents, and text files
- **AI-Powered Q&A**: Ask questions in natural language and get accurate answers
- **Enterprise-Ready**: Clean, professional UI designed for organizations
- **Secure**: Built with enterprise-grade security in mind
- **Responsive**: Desktop-first design that works on all devices

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Modern icon library

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
IntelliHelp/
├── app/
│   ├── dashboard/       # Dashboard page
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/
│   ├── ChatInterface.tsx    # Q&A chat component
│   ├── DocumentUpload.tsx   # Document upload component
│   ├── Footer.tsx            # Footer component
│   └── Navbar.tsx           # Navigation component
└── public/              # Static assets
```

## Design Philosophy

- **Clean & Minimal**: Focus on clarity and usability
- **Professional**: Enterprise-focused design language
- **Trust-Focused**: Build confidence through design
- **No Flashy Animations**: Subtle, purposeful interactions only

## Next Steps

To integrate with a backend:

1. Connect the document upload to your file storage service
2. Integrate with your AI/LLM API for Q&A functionality
3. Add authentication and user management
4. Implement document indexing and search

## License

Private - All rights reserved




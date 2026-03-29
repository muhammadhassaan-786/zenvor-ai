# 🤖 ZENVOR.AI - Intelligent Document Scanner

A powerful full-stack application that leverages AI to automatically parse, analyze, and convert documents into structured digital content with preview and PDF export capabilities.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Python](https://img.shields.io/badge/Python-3.8%2B-blue)
![React](https://img.shields.io/badge/React-18%2B-61dafb)

---

## ✨ Features

- 📄 **Intelligent Document Parsing** - Powered by Google Gemini AI Vision LLM
- 🔄 **Multi-format Support** - Automatically categorizes content into:
  - Text blocks with copy-to-clipboard functionality
  - Tables with markdown formatting
  - Diagrams and visual elements with descriptions
- 👁️ **Real-time Preview** - Professional document preview with responsive layout
- 💾 **PDF Export** - Convert analyzed documents to high-quality PDF files
- 🎨 **Modern UI** - Dark-themed, intuitive interface built with React and Vite
- ⚡ **Fast Performance** - Optimized backend with FastAPI and async processing
- 🔐 **Secure** - CORS-protected API with environment-based configuration

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Next-generation build tool
- **Lucide React** - Icon library
- **React Markdown** - Markdown parsing and rendering
- **CSS3** - Custom styling with CSS variables

### Backend
- **FastAPI** - Modern, high-performance web framework
- **Python 3.8+** - Core language
- **Google Generative AI** - Gemini API for document analysis
- **xhtml2pdf** - HTML to PDF conversion
- **Uvicorn** - ASGI server

### DevOps
- **CORS Middleware** - Cross-origin request handling
- **Environment Variables** - Secure configuration management

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Python 3.8+** - [Download](https://www.python.org/)
- **Node.js 16+** - [Download](https://nodejs.org/)
- **npm or yarn** - Package manager
- **Google Gemini API Key** - [Get API Key](https://ai.google.dev/)

---

## 🚀 Installation & Setup

**Want to deploy instantly?** → Skip to [Deployment on Vercel](#-deployment-on-vercel) section

### Option 1: Local Development

#### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/docscan-ai.git
cd docscan-ai
```

#### 2. Backend Setup

Navigate to the backend directory and create a virtual environment:

```bash
cd backend
python -m venv venv

# On Windows
venv\Scripts\activate
# On macOS/Linux
source venv/bin/activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```

Create a `.env` file in the backend directory:
```env
GEMINI_API_KEY=your_api_key_here
```

Start the backend server:
```bash
uvicorn main:app --reload --port 8000
```

Backend will be available at: `http://127.0.0.1:8000`

---

#### 3. Frontend Setup

In a new terminal, navigate to the frontend directory:

```bash
cd frontend
npm install
```

Start the development server:
```bash
npm run dev
```

Frontend will be available at: `http://localhost:5173`

---

### Option 2: Vercel Deployment (Recommended)

See [🚀 Deployment on Vercel](#-deployment-on-vercel) section below for instant cloud deployment with $0 cost.

## 📖 Usage

1. **Access the Application**
   - Open your browser and navigate to `http://localhost:5173`

2. **Upload a Document**
   - Click the upload area or drag & drop a document image
   - Supported formats: JPEG, PNG, WebP, and other common image formats

3. **View Analysis**
   - The application automatically processes the document
   - View parsed content in the **Generator** tab
   - Content is categorized as:
     - **Text Blocks** - Extracted text with copy functionality
     - **Tables** - Formatted as readable markdown tables
     - **Diagrams** - Visual elements with AI-generated descriptions

4. **Preview Document**
   - Switch to the **Preview** tab to see a formatted document view
   - Professional layout with proper spacing and typography

5. **Export as PDF**
   - Click **"Save as PDF"** button in the navbar
   - Download your processed document as a PDF file

---

## 📁 Project Structure

```
docscan-ai/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── requirements.txt        # Python dependencies
│   └── .env                    # Environment variables (not in repo)
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TextBlock.jsx      # Text content component
│   │   │   ├── TableBlock.jsx     # Table content component
│   │   │   └── DiagramBlock.jsx   # Diagram content component
│   │   ├── App.jsx              # Main application component
│   │   ├── App.css              # Application styles
│   │   ├── main.jsx             # React entry point
│   │   └── index.css            # Global styles
│   ├── public/                  # Static assets
│   ├── vite.config.js          # Vite configuration
│   ├── eslint.config.js        # ESLint configuration
│   ├── index.html              # HTML template
│   ├── package.json            # NPM dependencies
│   └── README.md               # Frontend documentation
│
└── README.md                   # This file
```

---

## 🔌 API Endpoints

### POST `/parse-doc`
Analyzes a document image and returns structured content blocks.

**Request:**
```bash
curl -X POST http://127.0.0.1:8000/parse-doc \
  -F "file=@document.jpg"
```

**Response:**
```json
{
  "blocks": [
    {
      "type": "text",
      "content": "Document text content..."
    },
    {
      "type": "table",
      "content": "| Header 1 | Header 2 |\n|----------|----------|\n| Cell 1   | Cell 2   |"
    },
    {
      "type": "diagram",
      "description": "A flowchart showing process steps..."
    }
  ]
}
```

### POST `/generate-doc`
Generates HTML representation of the document.

**Request:**
```bash
curl -X POST http://127.0.0.1:8000/generate-doc \
  -F "file=@document.jpg"
```

**Response:**
```json
{
  "html": "<html>...</html>"
}
```

### POST `/export-pdf`
Exports HTML content as PDF.

**Request:**
```bash
curl -X POST http://127.0.0.1:8000/export-pdf \
  -H "Content-Type: application/json" \
  -d '{"html": "<html>...</html>"}'
```

---

## 🎨 Customization

### Color Theme
Edit the CSS variables in [App.css](frontend/src/App.css):

```css
:root {
  --bg: #020617;           /* Background color */
  --card: #0f172a;         /* Card background */
  --border: #1e293b;       /* Border color */
  --accent: #38bdf8;       /* Accent color */
  --text: #f1f5f9;         /* Text color */
}
```

### Component Styling
Each component has its own styling. Modify component files in `frontend/src/components/` to customize appearance.

---

## � Deployment on Vercel

Deploy your entire project (frontend + backend) **for FREE** on Vercel with no CORS errors!

### Project Structure
The project is already configured for Vercel deployment:
```
docscan-ai/
├── api/
│   ├── index.py           # FastAPI backend
│   └── requirements.txt    # Python dependencies
├── frontend/              # React application
├── vercel.json           # Vercel configuration
└── README.md
```

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Import Project on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Environment Variables**
   - In Vercel dashboard, go to **Settings → Environment Variables**
   - Add `GEMINI_API_KEY` with your Google Gemini API key
   - Save and redeploy

4. **Deploy**
   - Vercel will automatically detect and build the project
   - Your app will be live at `https://your-project.vercel.app`

### Benefits
✅ **Free hosting** - No credit card required  
✅ **No CORS errors** - Backend and frontend on same domain  
✅ **Auto-scaling** - Handles traffic automatically  
✅ **Global CDN** - Fast worldwide access  
✅ **One-click rollback** - Easy version management  

### Local Development

To test the Vercel setup locally:

```bash
npm install -g vercel
vercel dev
```

This will run both frontend and backend locally at `http://localhost:3000`

---

## �🐛 Troubleshooting

### Backend Connection Error (Local Development)
- Ensure backend is running: `uvicorn api.index:app --reload --port 8000`
- Check CORS middleware is properly configured
- Verify firewall settings
- Use `/api/...` endpoints instead of `http://127.0.0.1:8000/...`

### Vercel Deployment Issues
- **"GEMINI_API_KEY not found"** - Add environment variable in Vercel dashboard
- **"Module not found"** - Ensure all dependencies are in `api/requirements.txt`
- **Build failure** - Check logs in Vercel dashboard for detailed error messages
- **API timeouts** - Vercel has 60-second limit on serverless functions; optimize Gemini API calls

### API Key Error
- Confirm `GEMINI_API_KEY` is set in `.env` file
- Verify API key is valid and has appropriate permissions
- Check API key hasn't exceeded rate limits

### PDF Export Fails
- Ensure xhtml2pdf is properly installed: `pip install xhtml2pdf`
- Check backend server logs for detailed error messages

### No Content Extracted
- Ensure document image is clear and readable
- Try with a different document image
- Check API rate limits (Gemini API may have usage limits)

---

## 📝 Environment Variables

Create a `.env` file in the backend directory:

```env
# Google Gemini API Key
GEMINI_API_KEY=your_api_key_here

# Optional: Backend configuration
# BACKEND_PORT=8000
# LOG_LEVEL=INFO
```

---

## 🚀 Performance Tips

1. **Optimize Images** - Use compressed document images for faster processing
2. **Batch Processing** - Process multiple documents sequentially
3. **Cache Results** - Store frequently accessed parsed documents
4. **API Optimization** - Monitor Gemini API usage and optimize prompts

---

## 🤝 Contributing

Contributions are welcome! Follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 💡 Future Enhancements

- [ ] Batch document processing
- [ ] Advanced formatting options
- [ ] Document templates
- [ ] Multi-language support
- [ ] OCR optimization
- [ ] Cloud storage integration
- [ ] Document version history
- [ ] Collaborative editing

---

## 📞 Support

For issues, questions, or feedback:
- Open an issue on GitHub
- Contact: [your-email@example.com]
- Documentation: [Link to detailed docs]

---

## 🙏 Acknowledgments

- **Google Gemini AI** - For powerful document analysis capabilities
- **React Community** - For excellent documentation and tools
- **FastAPI Community** - For a modern Python web framework

---

**Made with ❤️ by Your Team**

*Last Updated: March 2026*

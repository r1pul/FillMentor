# 📝 FillMentor

> **AI-Powered Chrome Extension for Smart Form Filling and Text Generation**

FillMentor is an intelligent Chrome extension that revolutionizes how you interact with web forms and text fields. Using advanced AI technology, it automatically fills forms with your saved information and generates contextual text based on your prompts.

## ✨ Features

### 🎯 **Smart Form Filling**
- **Auto-detect form fields** across any website
- **Intelligent field mapping** using name, placeholder, and autocomplete attributes
- **Persistent data storage** using Chrome Storage API
- **One-click form filling** with saved personal information

### 🤖 **AI Text Generation**
- **Context-aware text generation** powered by Google Gemini AI
- **Dynamic prompt interface** that appears when you focus on text fields
- **Real-time generation** with accept/reject/regenerate options
- **Cross-site compatibility** for any website

### 🎨 **User-Friendly Interface**
- **Clean popup interface** for managing saved data
- **Intuitive AI prompt system** with floating UI elements
- **Responsive design** that works on all screen sizes
- **Easy data management** with persistent storage

## 🏗️ Architecture

```
FillMentor/
├── 📁 backend/           # Express.js API server
│   ├── index.js         # Main server with Gemini AI integration
│   └── package.json     # Backend dependencies
├── 📁 frontend/         # Chrome Extension (React + Vite)
│   ├── 📁 src/
│   │   ├── App.jsx      # Main popup interface
│   │   ├── content.js   # Content script for form interaction
│   │   └── content.css  # Styling for dynamic UI elements
│   ├── 📁 public/
│   │   ├── manifest.json # Chrome extension manifest
│   │   └── background.js # Service worker
│   └── package.json     # Frontend dependencies
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key
- Chrome browser

### 1. Clone the Repository
```bash
git clone https://github.com/Aditya122221/FillMentor
cd FillMentor
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

Start the backend server:
```bash
npm start
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

Create a `.env` file in the frontend directory:
```env
VITE_API_BASE_URL=http://localhost:5000
```

Build the extension:
```bash
npm run build
```

### 4. Install Chrome Extension
1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" in the top right
3. Click "Load unpacked" and select the `frontend/dist` folder
4. The FillMentor extension should now appear in your extensions

## 📖 How to Use

### Setting Up Your Data
1. Click the FillMentor extension icon in your browser toolbar
2. Fill in your personal information (name, email, phone, address)
3. Click "Save" to store your data

### Auto-Filling Forms
1. Navigate to any website with forms
2. Click the "Fill Form" button in the extension popup
3. Watch as your saved information automatically fills the appropriate fields

### AI Text Generation
1. Click on any text field or textarea on any website
2. A "Fill with AI" button will appear below the field
3. Click the button and enter your prompt
4. Click "Generate" to create AI-powered content
5. Choose to "Accept", "Regenerate", or "Reject" the generated text

## 🛠️ Technologies Used

### Frontend
- **React 19** - Modern UI framework
- **Vite** - Fast build tool and dev server
- **Chrome Extension APIs** - Storage, Tabs, Scripting
- **CSS3** - Modern styling with responsive design

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Google Gemini AI** - Advanced language model
- **CORS** - Cross-origin resource sharing

### Development Tools
- **ESLint** - Code linting and formatting
- **Chrome DevTools** - Extension debugging
- **Git** - Version control

## 🔧 API Endpoints

### POST `/generate`
Generates AI-powered text based on user prompts.

**Request:**
```json
{
  "prompt": "Write a professional email to a client"
}
```

**Response:**
```json
{
  "generatedText": "Dear [Client Name],\n\nI hope this email finds you well..."
}
```

## 🔒 Permissions

The extension requires the following permissions:
- **storage** - Save user preferences and form data
- **activeTab** - Access current tab for form filling
- **scripting** - Inject content scripts for AI functionality

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- Google Gemini AI for providing powerful language generation capabilities
- Chrome Extension APIs for seamless browser integration
- React and Vite communities for excellent development tools

## 📞 Support

If you encounter any issues or have questions:
1. Check the [Issues](https://github.com/Aditya122221/FillMentor/issues) page
2. Create a new issue with detailed information
3. Include browser version, extension version, and steps to reproduce

---

**Made with ❤️ for productivity enthusiasts**
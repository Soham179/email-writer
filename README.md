# email-writer
# 📧 AI Email Reply Generator

A smart email assistant that generates AI-powered replies using Google Gemini API.

## 🚀 Tech Stack
- **Backend** — Spring Boot, Java 21
- **Frontend** — React.js
- **Extension** — Chrome Extension (Gmail)
- **AI** — Google Gemini 2.0 Flash

## ⚙️ Setup

### Backend
- Add your Gemini API key in `application.properties`
- Run `EmailWriterApplication.java`
- Runs on `http://localhost:9191`

### Frontend
```bash
cd email-writer-frontend
npm install
npm start
```

### Chrome Extension
- Go to `chrome://extensions`
- Enable Developer Mode
- Click Load unpacked → select `email-writer-extension` folder

## ✨ Features
- AI-generated email replies
- Multiple tone options (Professional, Casual, Formal, Friendly)
- Works directly inside Gmail via Chrome Extension
- Copy to clipboard

## ⚠️ Note
Never commit your Gemini API key to GitHub.

## 👨‍💻 Author
**Soham** — [@Soham179](https://github.com/Soham179)

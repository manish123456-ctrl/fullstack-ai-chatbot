# 🤖 Full Stack AI Chatbot

A full-stack AI chatbot built using **React.js**, **FastAPI**, and **Ollama (Llama 3.2)**. The application enables users to have real-time AI-powered conversations through a modern web interface while running the AI model locally on their machine.

---

## 🚀 Features

* 💬 Real-time AI conversations
* ⚡ FastAPI backend API
* 🎨 React.js frontend UI
* 🧠 Ollama integration with Llama 3.2
* 📝 Chat history support
* ⌨️ Press Enter to send messages
* 🔒 Runs completely locally
* 💰 No API costs or usage limits

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Axios
* Vite
* JavaScript
* CSS

### Backend

* FastAPI
* Python
* Uvicorn

### AI Model

* Ollama
* Llama 3.2

---

## 📂 Project Structure

```bash
fullstack-ai-chatbot/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── main.py
│   ├── .env
│   └── requirements.txt
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/manish123456-ctrl/fullstack-ai-chatbot.git
cd fullstack-ai-chatbot
```

### 2️⃣ Install Frontend Dependencies

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```bash
http://localhost:5173
```

### 3️⃣ Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs at:

```bash
http://127.0.0.1:8000
```

### 4️⃣ Install Ollama

Download and install Ollama:

https://ollama.com

Pull the model:

```bash
ollama pull llama3.2
```

Run the model:

```bash
ollama run llama3.2
```

---

## 🎯 How It Works

```text
User
  ↓
React Frontend
  ↓
Axios API Call
  ↓
FastAPI Backend
  ↓
Ollama
  ↓
Llama 3.2 Model
  ↓
AI Response
  ↓
Frontend Display
```

---

## 📸 Screenshots

### Chat Interface

(Add screenshot here)

### AI Response Example

(Add screenshot here)

---

## 🔮 Future Enhancements

* User Authentication
* Multiple Chat Sessions
* Chat Export Feature
* Database Integration (PostgreSQL)
* Docker Deployment
* Streaming AI Responses
* File Upload Support

---

## 👨‍💻 Author

**Manish Singh**

Python Full Stack Developer | AI Enthusiast

GitHub: https://github.com/manish123456-ctrl

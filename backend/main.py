from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import google.generativeai as genai
import os

# Load environment variables
load_dotenv()

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.0-flash")

# FastAPI app
app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request model
class ChatRequest(BaseModel):
    message: str

@app.get("/")
def home():
    return {"message": "Gemini AI Backend Running 🚀"}

from ollama import chat

@app.post("/chat")
def chat_endpoint(request: ChatRequest):

    try:
        print("User:", request.message)

        response = chat(
            model="llama3.2",
            messages=[
                {
                    "role": "user",
                    "content": request.message
                }
            ]
        )

        print(response)

        return {
            "response": response["message"]["content"]
        }

    except Exception as e:
        print("ERROR:", e)

        return {
            "response": str(e)
        }
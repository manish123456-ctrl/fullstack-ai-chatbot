import { useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/chat",
        {
          message: message,
        }
      );

      console.log("Backend response:", res.data);

      const aiMessage = {
        sender: "ai",
        text: res.data.response,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
    }

    setMessage("");
  };

  return (
    <div style={styles.container}>
      <h1>AI Chat App 🚀</h1>

      <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={
              msg.sender === "user"
                ? styles.userBubble
                : styles.aiBubble
            }
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div style={styles.inputContainer}>
        <input
  type="text"
  placeholder="Ask AI something..."
  value={message}
  onChange={(e) => setMessage(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  }}
  style={styles.input}
/>

        <button onClick={sendMessage} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    color: "white",
  },

  chatBox: {
    height: "450px",
    overflowY: "auto",
    backgroundColor: "#1e293b",
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "20px",
  },

  userBubble: {
    backgroundColor: "#38bdf8",
    color: "white",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "10px",
    marginLeft: "auto",
    maxWidth: "70%",
    width: "fit-content",
  },

  aiBubble: {
    backgroundColor: "#334155",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "10px",
    maxWidth: "70%",
    width: "fit-content",
    whiteSpace: "pre-wrap",
  },

  inputContainer: {
    display: "flex",
    gap: "10px",
  },

  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "8px",
    border: "none",
  },

  button: {
    padding: "12px 24px",
    backgroundColor: "#38bdf8",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
  },
};

export default App;
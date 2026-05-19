import { useState, useEffect, useRef } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import MessageBubble from "./components/MessageBubble";
import ChatInput from "./components/ChatInput";
import TypingIndicator from "./components/TypingIndicator";
import { BotMessageSquare } from "lucide-react";

// Import CSS
import "./index.css";

function App() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello 👋 I am your premium AI Assistant. How can I help you today?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [chatSession, setChatSession] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    try {
      const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY || "");
      const model = genAI.getGenerativeModel({ model: "gemini-flash-lite-latest" });
      const chat = model.startChat({
        history: [],
      });
      setChatSession(chat);
    } catch (error) {
      console.error("Failed to initialize chat session", error);
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (text) => {
    if (!text.trim() || !chatSession) return;

    const userMessage = { sender: "user", text };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const result = await chatSession.sendMessage(text);
      const responseText = await result.response.text();
      
      setMessages((prev) => [...prev, { sender: "bot", text: responseText }]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "**Error:** " + (error.message || "Something went wrong.") }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="app-container">
      <div className="chat-container">
        <div className="chat-header">
          <BotMessageSquare size={28} className="header-icon" />
          <h1>GenAI Assistant</h1>
        </div>
        
        <div className="messages-area">
          {messages.map((msg, index) => (
            <MessageBubble key={index} message={msg} />
          ))}
          {isTyping && (
            <div className="message-wrapper bot-message">
              <div className="avatar bot-avatar">
                <BotMessageSquare size={20} />
              </div>
              <div className="message-bubble bg-slate typing-bubble">
                <TypingIndicator />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <ChatInput onSend={handleSendMessage} disabled={isTyping} />
      </div>
    </div>
  );
}

export default App;
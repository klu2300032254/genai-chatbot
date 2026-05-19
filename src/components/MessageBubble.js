import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Bot, User } from 'lucide-react';

const MessageBubble = ({ message }) => {
  const isUser = message.sender === 'user';

  return (
    <div className={`message-wrapper ${isUser ? 'user-message' : 'bot-message'}`}>
      {!isUser && (
        <div className="avatar bot-avatar">
          <Bot size={20} />
        </div>
      )}
      <div className={`message-bubble ${isUser ? 'bg-blue' : 'bg-slate'}`}>
        {isUser ? (
          <p>{message.text}</p>
        ) : (
          <div className="markdown-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.text}
            </ReactMarkdown>
          </div>
        )}
      </div>
      {isUser && (
        <div className="avatar user-avatar">
          <User size={20} />
        </div>
      )}
    </div>
  );
};

export default MessageBubble;

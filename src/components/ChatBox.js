import React, { useState } from 'react';
import MessageList from './MessageList';
import MessageInput from './MessageInput';

const ChatBox = () => {
  const [messages, setMessages] = useState([]);

  const handleSend = (text) => {
    setMessages([...messages, { sender: 'You', text }]);
  };

  return (
    <div style={{ width: '400px', margin: '2rem auto', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
      <MessageList messages={messages} />
      <MessageInput onSend={handleSend} />
    </div>
  );
};

export default ChatBox;

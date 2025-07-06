import React, { useState } from 'react';

const MessageInput = ({ onSend }) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim()) {
      onSend(text);
      setText('');
    }
  };

  return (
    <div style={{ display: 'flex', padding: '1rem', borderTop: '1px solid #ddd' }}>
      <input
        type="text"
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ flex: 1, padding: '0.5rem', fontSize: '1rem',borderColor:'cornflowerblue',background:'#f5f5f5' }}
      />
      <button className=' hover:opacity-80' onClick={handleSend} style={{ marginLeft: '1rem', padding: '0.5rem 1rem',color:'#0096FF',fontWeight:'bolder' }}>
        Send
      </button>
    </div>
  );
};

export default MessageInput;

import React from 'react';
import Messagee from './Messagee';

const MessageList = ({ messages }) => (
  <div style={{ overflowY: 'scroll', height: '70vh', padding: '1rem', border: '1px solid #ddd' }}>
    {messages.map((msg, index) => (
      <Messagee key={index} sender={msg.sender} text={msg.text} />
    ))}
  </div>
);

export default MessageList;

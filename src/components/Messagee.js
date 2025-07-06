import React from 'react';

const Messagee = ({ sender, text }) => (
  <div style={{ margin: '0.5rem 0' }}>
    <strong>{sender}:</strong> <span>{text}</span>
  </div>
);

export default Messagee;

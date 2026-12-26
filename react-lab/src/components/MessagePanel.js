import React, { useState } from 'react';

function MessagePanel({ contact }) {
  const [visible, setVisible] = useState(false);

  return (
    <section className="message">
      <h2>{contact.name}</h2>
      <button onClick={() => setVisible(!visible)}>
        {visible ? 'Hide message' : 'Display message'}
      </button>
      {visible && <p className="message-text">{contact.message}</p>}
    </section>
  );
}

export default MessagePanel;

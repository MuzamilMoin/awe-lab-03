import React, { useState } from 'react';

function Toggle() {
  const [visible, setVisible] = useState(true);

  return (
    <section className="toggle">
      <h2>Toggle</h2>
      <button onClick={() => setVisible(!visible)}>{visible ? 'Hide tip' : 'Show tip'}</button>
      {visible && <p>Tip: commit small changes with clear messages.</p>}
    </section>
  );
}

export default Toggle;

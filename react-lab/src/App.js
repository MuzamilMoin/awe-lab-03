import React, { useState } from 'react';
import ContactList from './components/ContactList';
import SignUpForm from './components/SignUpForm';
import MessagePanel from './components/MessagePanel';
import Counter from './components/Counter';
import Toggle from './components/Toggle';
import { contacts } from './data';
import './App.css';

function App() {
  const [selectedId, setSelectedId] = useState(contacts[0].id);
  const [user, setUser] = useState('');
  const contact = contacts.find((item) => item.id === selectedId);

  return (
    <div className="layout">
      <ContactList contacts={contacts} selectedId={selectedId} onSelect={setSelectedId} />
      <main>
        {user && <p className="welcome">Welcome, {user}! Your account is ready.</p>}
        <SignUpForm onSignUp={setUser} />
        {/* The key resets the panel when another contact is chosen. */}
        <MessagePanel key={contact.id} contact={contact} />
        <Counter />
        <Toggle />
      </main>
    </div>
  );
}

export default App;

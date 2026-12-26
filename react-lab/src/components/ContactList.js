import React from 'react';

function ContactList({ contacts, selectedId, onSelect }) {
  return (
    <aside className="contacts">
      <h2>Contacts</h2>
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <button
              className={contact.id === selectedId ? 'contact selected' : 'contact'}
              onClick={() => onSelect(contact.id)}
            >
              {contact.name}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default ContactList;

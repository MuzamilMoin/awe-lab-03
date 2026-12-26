import React from 'react';
import Card from './Card';
import { useUser } from '../context/UserContext';

function UserPanel() {
  const { user, setUser } = useUser();
  const loggedIn = user !== 'Guest';

  return (
    <Card title="User (Context API)">
      <p>Current user: <strong className="user">{user}</strong></p>
      <button className="login" onClick={() => setUser(loggedIn ? 'Guest' : 'Muzamil')}>
        {loggedIn ? 'Logout' : 'Login'}
      </button>
    </Card>
  );
}

export default UserPanel;

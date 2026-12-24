import { useState } from 'react';
import App from './App.jsx';
import { auth } from './api.js';

export default function Root() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function submit(action) {
    setMessage('');
    try {
      const data = await auth(action, { username, password });
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setPassword('');
    } catch (err) {
      setMessage(err.message);
    }
  }

  function logout() {
    localStorage.removeItem('token');
    setToken(null);
  }

  if (token) {
    return (
      <>
        <button onClick={logout}>Log out</button>
        <App />
      </>
    );
  }

  return (
    <main>
      <h1>FixLog</h1>
      {message && <p role="alert">{message}</p>}
      <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input type="password" placeholder="Password (8+ characters)" value={password}
        onChange={(e) => setPassword(e.target.value)} />
      <button onClick={() => submit('login')}>Log in</button>
      <button onClick={() => submit('register')}>Register</button>
    </main>
  );
}
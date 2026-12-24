import { useState, useEffect } from 'react';
import App from './App.jsx';
import { auth } from './api.js';
import './App.css';

export default function Root() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  // Apply the theme and remember it for the next visit
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  async function submit(action) {
    setMessage('');
    try {
      const data = await auth(action, { username, password });
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setPassword('');
      setShowPassword(false);
    } catch (err) {
      setMessage(err.message);
    }
  }

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    submit('login');
  }

  function logout() {
    localStorage.removeItem('token');
    setToken(null);
  }

  const themeButton = (
    <button type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    </button>
  );

  if (token) {
    return (
      <>
        <header>
          {themeButton}
          <button type="button" onClick={logout}>Log out</button>
        </header>
        <App />
      </>
    );
  }

  return (
    <>
      <header>{themeButton}</header>
      <main>
        <h1>FixLog</h1>
        {message && <p role="alert">{message}</p>}
        <form className="login" onSubmit={handleSubmit}>
          <input placeholder="Username" value={username}
            onChange={(e) => setUsername(e.target.value)} />
          <input type={showPassword ? 'text' : 'password'} placeholder="Password (8+ characters)"
            value={password} onChange={(e) => setPassword(e.target.value)} />
          <label className="show">
            <input type="checkbox" checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)} />
            Show password
          </label>
          <div className="login-actions">
            <button type="submit">Log in</button>
            <button type="button" onClick={() => submit('register')}>Register</button>
          </div>
        </form>
      </main>
    </>
  );
}
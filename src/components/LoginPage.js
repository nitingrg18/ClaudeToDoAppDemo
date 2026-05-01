import { useState } from 'react';
import styles from './LoginPage.module.css';

// Demo credentials stored in localStorage under 'todo_users'
// Default: admin / admin123
function getUsers() {
  try {
    const data = localStorage.getItem('todo_users');
    return data ? JSON.parse(data) : { admin: 'admin123' };
  } catch {
    return { admin: 'admin123' };
  }
}

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('Please enter both username and password.');
      return;
    }
    const users = getUsers();
    if (users[username.trim()] === password) {
      onLogin(username.trim());
    } else {
      setError('Invalid username or password.');
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>&#10003;</span>
        </div>
        <h1 className={styles.title}>TodoApp</h1>
        <p className={styles.subtitle}>Sign in to manage your tasks</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={e => { setUsername(e.target.value); setError(''); }}
              autoComplete="username"
              autoFocus
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Password</label>
            <div className={styles.passwordWrapper}>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError(''); }}
                autoComplete="current-password"
              />
              <button
                type="button"
                className={styles.toggle}
                onClick={() => setShowPassword(v => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <button type="submit" className={styles.btn}>Sign In</button>
        </form>

        <p className={styles.hint}>Demo: <strong>admin</strong> / <strong>admin123</strong></p>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

export const Navbar = () => {
  // Inicializa o estado com o que estiver no localStorage ou 'light'
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    // Aplica o atributo no <html> para o CSS ler
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>🛒 Loja Pro</div>
      <ul className={styles.links}>
        <li><Link to="/">Catálogo</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li>
          <button onClick={toggleTheme} className={styles.themeBtn}>
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </li>
      </ul>
    </nav>
  );
};
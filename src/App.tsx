import React from 'react';
import styles from './App.module.css'; // Создай App.module.css

function App() {
  return <div>Привет, мир!</div>;
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>Название компании</h1>
        <nav>
          <ul className={styles.navList}>
            <li><a href="#">Главная</a></li>
            <li><a href="#">О нас</a></li>
          </ul>
        </nav>
      </header>
      <main className={styles.main}>
        <p>Это пример контента. Элементы не наезжают друг на друга.</p>
      </main>
      <footer className={styles.footer}>
        <p>© 2025 Компания</p>
      </footer>
    </div>
  ;
}

export default App;
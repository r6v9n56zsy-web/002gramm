import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>002gramm</h1>
        <span>● Online</span>
      </header>

      <main className="content">
        <div className="welcome">
          <div className="logo">02</div>
          <h2>Добро пожаловать в 002gramm</h2>
          <p>Твоя новая территория общения.</p>
        </div>

        <div className="card">
          <h3>Сообщения</h3>
          <p>Здесь появятся твои личные чаты.</p>
        </div>

        <div className="card">
          <h3>Контакты</h3>
          <p>Находи друзей и общайся.</p>
        </div>

        <div className="card">
          <h3>Кошелёк GRAM</h3>
          <p>Твой внутренний баланс.</p>
        </div>
      </main>

      <nav className="navigation">
        <span>⌂ Главная</span>
        <span>✉ Чаты</span>
        <span>♙ Профиль</span>
      </nav>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

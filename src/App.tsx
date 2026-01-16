import React, { useState } from "react";
import "./App.css";

// Bu React mikrofrontend komponenti
// Container ilovasi bu komponentni import qiladi va ishlatadi
function ReactApp(): JSX.Element {
  const [count, setCount] = useState<number>(0);
  const [message, setMessage] = useState<string>(
    "React Mikrofrontend ishlamoqda! 🎉"
  );

  return (
    <div className="react-app">
      <div className="react-header">
        <h3>⚛️ React Komponenti</h3>
        <p className="status">✅ Yuklandi va ishlamoqda</p>
      </div>

      <div className="react-content">
        <div className="counter-section">
          <h4>Hisoblagich</h4>
          <div className="counter">
            <button onClick={() => setCount(count - 1)}>-</button>
            <span className="count-value">{count}</span>
            <button onClick={() => setCount(count + 1)}>+</button>
          </div>
        </div>

        <div className="message-section">
          <h4>Xabar</h4>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Xabarni kiriting..."
            className="message-input"
          />
          <p className="message-display">{message}</p>
        </div>

        <div className="info-box">
          <p>
            <strong>Bu komponent:</strong>
          </p>
          <ul>
            <li>Port 3001 da ishlaydi</li>
            <li>Mustaqil deploy qilinishi mumkin</li>
            <li>Container ilovasi tomonidan yuklanadi</li>
            <li>React hooks ishlatadi</li>
            <li>TypeScript bilan yozilgan</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ReactApp;

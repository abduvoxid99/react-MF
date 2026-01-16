// Bu fayl faqat standalone ishlatish uchun (development)
// Container da bu fayl ishlatilmaydi, faqat App.tsx expose qilinadi
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

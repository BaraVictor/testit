import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// optional: automatic reveal for all elements with .animate or .stagger-child
function initAutoReveal() {
  const elements = document.querySelectorAll(".animate, .stagger-child, .stagger");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add("revealed");
        if (el.classList.contains("stagger")) {
          el.classList.add("revealed");
        }
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.18 });

  elements.forEach(el => observer.observe(el));
}
initAutoReveal();


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

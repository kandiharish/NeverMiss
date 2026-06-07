import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

console.log("main.jsx: Rendering started");
const root = document.getElementById('root');
if (!root) {
  console.error("main.jsx: Root element not found!");
} else {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
  console.log("main.jsx: Render called");
}

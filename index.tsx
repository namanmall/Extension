import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Create a container element for the app which will host the shadow DOM
const appContainer = document.createElement('div');
appContainer.id = 'easelearnai-assistant-container';
document.body.appendChild(appContainer);

// Use Shadow DOM to isolate styles from the host page
const shadowRoot = appContainer.attachShadow({ mode: 'open' });

// Inject Tailwind CSS into the shadow DOM.
// Note: This relies on the host page's Content Security Policy (CSP) allowing the script.
// A production extension would typically bundle its own CSS to avoid this dependency.
const tailwindScript = document.createElement('script');
tailwindScript.src = 'https://cdn.tailwindcss.com';
shadowRoot.appendChild(tailwindScript);

// Create the root element within the shadow DOM for the React app
const rootElement = document.createElement('div');
rootElement.id = 'root';
shadowRoot.appendChild(rootElement);

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

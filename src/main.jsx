import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const root = document.getElementById('root');
const language = /^\/en\/?$/.test(window.location.pathname) ? 'en' : 'ko';
document.documentElement.lang = language;
const app = <React.StrictMode><App language={language} /></React.StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

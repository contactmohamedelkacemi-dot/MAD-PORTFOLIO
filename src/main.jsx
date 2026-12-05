import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/base.css';
import './styles/layout.css';
import './styles/games.css';
import './styles/components.css';
import './styles/hackside.css';
import './styles/responsive.css';

createRoot(document.getElementById('root')).render(<App />);

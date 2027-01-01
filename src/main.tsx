import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './styles/erp-pages.css';

import { App } from './App';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Application root element not found.');
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>
);

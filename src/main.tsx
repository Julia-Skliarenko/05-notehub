import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './components/App/App'; // Теперь путь указывает в новую папку

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
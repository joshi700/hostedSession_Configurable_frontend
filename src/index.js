import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import BackToHub from './BackToHub';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    <BackToHub />
  </React.StrictMode>
);

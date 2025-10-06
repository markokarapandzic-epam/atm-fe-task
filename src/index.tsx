import React from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';
import './styles/index.css';
import { getSeedCards } from './model/seed';
import { store } from './store';
import { setCards } from './store/atmSlice';

if (!localStorage.getItem('persist:root')) {
  store.dispatch(setCards(getSeedCards()));
}

const container = document.getElementById('root') as HTMLElement;
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

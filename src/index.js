import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  // This is where we call the App component to render the UI, and the App component is imported from the App.js file 
  // and it the master of the hierarchy of components in the app you wnat to render. 
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

import React from 'react';
import './App.css';

function App() {
   // the app is the master component that holds all other components in the app under it. 
  return (
    <div className="App">

      <header className="topbar">
        <div className="logo-area">
          <div className="logo-badge">Falcon</div>
          <span className="logo-hint">put the logo here withe a back ground to stand out the logo</span>
        </div>
        <nav className="nav">
          <button className="api-btn">API</button>
        </nav>
      </header>

      <main className="hero">
        <section className="left">
          <h1 className="title">Falcon scraper</h1>
          <p className="subtitle">
            Falcon scraper is a web scraping service that allows you to fetch, parse, and clean HTML
            content from multiple URLs in parallel.
          </p>
        </section>
        <section className="right">
          <h2 className="form-title">Scrap with Falcon</h2>
          <label className="field">
            <span className="field-label">URLS</span>
            <input className="input" type="file" accept="application/json" placeholder="the input should be accept only JSON files" />
          </label>
          <button className="primary-btn">scrap</button>
        </section>
      </main>

    </div>
  );
}

export default App;
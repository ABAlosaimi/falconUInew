import React, { useState } from 'react';
import './App.css';
import ApiDocs from './ApiDocs';

function App() {
   const [isLoading, setIsLoading] = useState(false);
   const [message, setMessage] = useState('');
   const [selectedFile, setSelectedFile] = useState(null);
   const [dragActive, setDragActive] = useState(false);
   const [showApiDocs, setShowApiDocs] = useState(false);
   
   // Handle file selection
   const handleFileChange = (event) => {
     const file = event.target.files[0];
     setSelectedFile(file);
     setMessage('');
   };

   // Handle drag and drop
   const handleDrag = (e) => {
     e.preventDefault();
     e.stopPropagation();
     if (e.type === "dragenter" || e.type === "dragover") {
       setDragActive(true);
     } else if (e.type === "dragleave") {
       setDragActive(false);
     }
   };

   const handleDrop = (e) => {
     e.preventDefault();
     e.stopPropagation();
     setDragActive(false);
     
     if (e.dataTransfer.files && e.dataTransfer.files[0]) {
       const file = e.dataTransfer.files[0];
       if (file.type === 'application/json') {
         setSelectedFile(file);
         setMessage('');
       } else {
         setMessage('Please select a JSON file');
       }
     }
   };
   
   // Handle scrap button click
   const handleScrap = async () => {
     if (!selectedFile) {
       setMessage('Please select a JSON file first');
       return;
     }
     
     setIsLoading(true);
     setMessage('');
     
     try {
       // Read the file content
       const fileContent = await readFileContent(selectedFile);
       
       // Make API call
       const response = await fetch('http://localhost:8080/proxy/v1/api/scrap/', {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json',
         },
         body: fileContent
       });
       
      if (response.ok) {
        const result = await response.json();
        setMessage('Scraping completed successfully! Download started...');
        
        // Download the response as JSON file
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `scraping-response-${timestamp}.json`;
        downloadJSON(result, filename);
      } else {
         setMessage(`Error: ${response.status} - ${response.statusText}`);
       }
     } catch (error) {
       setMessage(`Error: ${error.message}`);
     } finally {
       setIsLoading(false);
     }
   };
   
  // Helper function to read file content
  const readFileContent = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (e) => reject(e);
      reader.readAsText(file);
    });
  };

  // Helper function to download JSON file
  const downloadJSON = (data, filename = 'response.json') => {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
  if (showApiDocs) {
    return <ApiDocs onBack={() => setShowApiDocs(false)} />;
  }

  return (
    <div className="App">
      <header className="topbar">
        <div className="logo-area">
          <div className="logo-badge">
            <span className="logo-icon">⚡</span>
            Falcon
          </div>
        </div>
        <nav className="nav">
          <button 
            className="api-btn"
            onClick={() => setShowApiDocs(!showApiDocs)}
          >
            {showApiDocs ? 'Back to App' : 'API Documentation'}
          </button>
        </nav>
      </header>

      <main className="hero">
        <section className="left">
          <div className="hero-content">
            <h1 className="title">
              <span className="title-highlight">Falcon</span> Scraper
            </h1>
            <p className="subtitle">
              Advanced web scraping service that fetches, parses, and cleans HTML content 
              from multiple URLs with lightning-fast parallel processing.
            </p>
            <div className="features">
              <div className="feature">
                <span className="feature-icon">🚀</span>
                <span>Parallel Processing</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🔧</span>
                <span>Smart Parsing</span>
              </div>
              <div className="feature">
                <span className="feature-icon">⚡</span>
                <span>High Performance</span>
              </div>
            </div>
          </div>
        </section>
        
        <section className="right">
          <div className="form-container">
            <h2 className="form-title">Start Scraping</h2>
            
            <div className="upload-section">
              <p className="form-subtitle">Upload your JSON configuration file to begin</p>
              
              <div 
                className={`file-upload ${dragActive ? 'drag-active' : ''} ${selectedFile ? 'file-selected' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
              <input 
                className="file-input" 
                type="file" 
                accept="application/json" 
                onChange={handleFileChange}
                id="file-upload"
              />
              <label htmlFor="file-upload" className="file-label">
                <div className="upload-icon">
                  {selectedFile ? '📄' : '📁'}
                </div>
                <div className="upload-text">
                  {selectedFile ? (
                    <span className="file-name">{selectedFile.name}</span>
                  ) : (
                    <>
                      <span className="upload-primary">Drop your JSON file here</span>
                      <span className="upload-secondary">or click to browse</span>
                    </>
                  )}
                </div>
              </label>
              </div>
            </div>
            
            <button 
              className={`primary-btn ${isLoading ? 'loading' : ''}`}
              onClick={handleScrap}
              disabled={isLoading || !selectedFile}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Processing...
                </>
              ) : (
                'Start Scraping'
              )}
            </button>
            
            {message && (
              <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
                <span className="message-icon">
                  {message.includes('Error') ? '⚠️' : '✅'}
                </span>
                {message}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
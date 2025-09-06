import React, { useState } from 'react';
import './ApiDocs.css';

const ApiDocs = ({ onBack }) => {
  const [activeSection, setActiveSection] = useState('overview');

  const sections = [
    { id: 'overview', title: 'Overview', icon: '📋' },
    { id: 'features', title: 'Features', icon: '✨' },
    { id: 'endpoints', title: 'API Endpoints', icon: '🔗' },
    { id: 'examples', title: 'Examples', icon: '💻' },
    { id: 'configuration', title: 'Configuration', icon: '⚙️' }
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="docs-content">
            <h2>Falcon Web Scraping API</h2>
            <p className="lead">
              Falcon is a Spring Boot-based web scraping service that allows users to fetch, parse, 
              and clean HTML content from multiple URLs in parallel. It provides robust, asynchronous 
              handling of requests with built-in validation and cleaning capabilities.
            </p>
            
            <div className="tech-stack">
              <h3>Technologies Used</h3>
              <div className="tech-grid">
                <span className="tech-item">Java 21</span>
                <span className="tech-item">Spring Boot</span>
                <span className="tech-item">Spring Web</span>
                <span className="tech-item">Spring Async</span>
                <span className="tech-item">Jsoup</span>
                <span className="tech-item">Lombok</span>
              </div>
            </div>

            <div className="project-structure">
              <h3>Project Structure</h3>
              <pre className="code-block">
{`src/
  main/
    java/
      com/proxy/falcon/
        Proxy/           # Proxy service, controller, configs, DTOs
        Parser/          # HTML parsing service
        cleaner/         # Data cleaning service
        Exception/       # Custom exceptions and global exception handler`}
              </pre>
            </div>
          </div>
        );

      case 'features':
        return (
          <div className="docs-content">
            <h2>Features</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🚀</div>
                <h3>Parallel Web Scraping</h3>
                <p>Fetch multiple web pages concurrently using a configurable thread pool, enabling effective processing without being blocked by slow responses or timeouts.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">🔍</div>
                <h3>HTML Parsing</h3>
                <p>Extract specific elements from HTML based on provided JSON configuration using CSS selectors (e.g., links, images, headings).</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">🧹</div>
                <h3>Data Cleaning</h3>
                <p>Clean parsed text with options like lowercasing, removing numbers, special characters, and trimming whitespace.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">✅</div>
                <h3>Validation</h3>
                <p>Ensures only valid HTTP/HTTPS URLs and safe parsing parameters are processed.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">🔧</div>
                <h3>Extensible</h3>
                <p>Easily add new parsing or cleaning strategies to meet your specific requirements.</p>
              </div>
            </div>
          </div>
        );

      case 'endpoints':
        return (
          <div className="docs-content">
            <h2>API Endpoints</h2>
            
            <div className="endpoint-section">
              <div className="endpoint-header">
                <span className="method post">POST</span>
                <span className="endpoint-path">/proxy/api/scrap</span>
              </div>
              
              <h3>Request Body</h3>
              <p>Send a JSON object matching the <code>ScrapingRequest</code> DTO:</p>
              
              <div className="code-example">
                <pre className="code-block">
{`{
  "urls": ["https://example.com", "https://another.com"],
  "parsParams": ["a[href]", "img[src]"],
  "cleanParams": ["lowercase", "remove_numbers", "strip_whitespace"]
}`}
                </pre>
              </div>

              <div className="parameters">
                <h4>Parameters</h4>
                <div className="param-table">
                  <div className="param-row">
                    <div className="param-name">urls</div>
                    <div className="param-type">Array&lt;String&gt;</div>
                    <div className="param-desc">Array of HTTP/HTTPS URLs to scrape</div>
                  </div>
                  <div className="param-row">
                    <div className="param-name">parsParams</div>
                    <div className="param-type">Array&lt;String&gt;</div>
                    <div className="param-desc">CSS selectors for parsing HTML (e.g., "a[href]", "img[src]", "h1")</div>
                  </div>
                  <div className="param-row">
                    <div className="param-name">cleanParams</div>
                    <div className="param-type">Array&lt;String&gt;</div>
                    <div className="param-desc">Cleaning operations: "lowercase", "remove_numbers", "remove_special_chars", "strip_whitespace"</div>
                  </div>
                </div>
              </div>

              <h3>Response</h3>
              <p>Returns a JSON object matching the <code>ScrapingResults</code> DTO:</p>
              
              <div className="code-example">
                <pre className="code-block">
{`{
  "results": [
    "example link text",
    "another link text",
    "image alt text"
  ]
}`}
                </pre>
              </div>

              <div className="response-params">
                <h4>Response Parameters</h4>
                <div className="param-table">
                  <div className="param-row">
                    <div className="param-name">results</div>
                    <div className="param-type">Array&lt;String&gt;</div>
                    <div className="param-desc">Array of cleaned, parsed strings extracted from the provided URLs</div>
                  </div>
                </div>
              </div>

              <h3>Error Handling</h3>
              <div className="error-codes">
                <div className="error-item">
                  <span className="error-code">400</span>
                  <span className="error-desc">Bad Request - Invalid URLs, parsing parameters, or cleaning parameters</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'examples':
        return (
          <div className="docs-content">
            <h2>Examples</h2>
            
            <div className="example-section">
              <h3>cURL Example</h3>
              <div className="code-example">
                <pre className="code-block">
{`curl -X POST http://localhost:8080/proxy/api/scrap \\
  -H "Content-Type: application/json" \\
  -d '{
    "urls": ["https://example.com"],
    "parsParams": ["a[href]"],
    "cleanParams": ["lowercase", "strip_whitespace"]
  }'`}
                </pre>
              </div>
            </div>

            <div className="example-section">
              <h3>JavaScript Example</h3>
              <div className="code-example">
                <pre className="code-block">
{`const response = await fetch('http://localhost:8080/proxy/api/scrap', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    urls: ['https://example.com'],
    parsParams: ['a[href]'],
    cleanParams: ['lowercase', 'strip_whitespace']
  })
});

const data = await response.json();
console.log(data.results);`}
                </pre>
              </div>
            </div>

            <div className="example-section">
              <h3>Python Example</h3>
              <div className="code-example">
                <pre className="code-block">
{`import requests
import json

url = "http://localhost:8080/proxy/api/scrap"
payload = {
    "urls": ["https://example.com"],
    "parsParams": ["a[href]"],
    "cleanParams": ["lowercase", "strip_whitespace"]
}

response = requests.post(url, json=payload)
data = response.json()
print(data['results'])`}
                </pre>
              </div>
            </div>
          </div>
        );

      case 'configuration':
        return (
          <div className="docs-content">
            <h2>Configuration</h2>
            
            <div className="config-section">
              <h3>Thread Pool Settings</h3>
              <p>Thread pool settings and other configurations can be adjusted in <code>ProxyConfigs.java</code> or via <code>application.properties</code> in your environment.</p>
              
              <div className="config-example">
                <h4>application.properties</h4>
                <pre className="code-block">
{`# Thread pool configuration
falcon.thread-pool.core-size=10
falcon.thread-pool.max-size=20
falcon.thread-pool.queue-capacity=100

# Request timeout (milliseconds)
falcon.request-timeout=30000

# Enable/disable features
falcon.parsing.enabled=true
falcon.cleaning.enabled=true`}
                </pre>
              </div>
            </div>

            <div className="config-section">
              <h3>Environment Variables</h3>
              <div className="env-vars">
                <div className="env-var">
                  <code>FALCON_THREAD_POOL_CORE_SIZE</code>
                  <span>Core thread pool size (default: 10)</span>
                </div>
                <div className="env-var">
                  <code>FALCON_THREAD_POOL_MAX_SIZE</code>
                  <span>Maximum thread pool size (default: 20)</span>
                </div>
                <div className="env-var">
                  <code>FALCON_REQUEST_TIMEOUT</code>
                  <span>Request timeout in milliseconds (default: 30000)</span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="api-docs">
      <div className="docs-header">
        <button className="back-button" onClick={onBack} title="Back to App">
          <span className="back-icon">←</span>
        </button>
        <h1 className="docs-title">API Documentation</h1>
      </div>
      
      <div className="docs-content-area">
        <div className="docs-sidebar">
          <div className="sidebar-header">
            <h3>Navigation</h3>
          </div>
          <nav className="sidebar-nav">
            {sections.map(section => (
              <button
                key={section.id}
                className={`nav-item ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => setActiveSection(section.id)}
              >
                <span className="nav-icon">{section.icon}</span>
                <span className="nav-text">{section.title}</span>
              </button>
            ))}
          </nav>
        </div>
        
        <div className="docs-main">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default ApiDocs;

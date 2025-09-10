// web/src/App.jsx (JS file served as static)
const root = document.getElementById('root');
root.innerHTML = `
  <h1>React-like static app</h1>
  <p>Hello from Web service served by Nginx via Docker Compose.</p>
  <p>API gateway endpoint: <a href="/api/info">/api/info</a></p>
  <p>Timestamp: ${new Date().toISOString()}</p>
`;

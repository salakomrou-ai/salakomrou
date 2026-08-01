/* ==========================================================================
   សាលាបឋមសិក្សាគំរូស្រុក - Backend Server (server.js)
   Node.js Express Server with REST API Endpoints & Static File Server
   ========================================================================== */

const fs = require('fs');
const path = require('path');
const http = require('http');

const PORT = process.env.PORT || 3000;

// Simple Node HTTP server to serve static files and REST API endpoints without external npm deps
const mimeTypes = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'text/javascript; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  console.log(`[${req.method}] ${req.url}`);

  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // API Routes
  if (req.url.startsWith('/api/v1/')) {
    res.setHeader('Content-Type', 'application/json; charset=UTF-8');

    if (req.url === '/api/v1/info') {
      res.writeHead(200);
      return res.end(JSON.stringify({ status: 'success', schoolName: 'សាលាបឋមសិក្សាគំរូស្រុក', principal: 'ដៀប វិចិត្រតារា', phone: '012 963 008' }));
    }

    if (req.url === '/api/v1/students') {
      res.writeHead(200);
      return res.end(JSON.stringify({
        status: 'success',
        data: [
          { id: "ST001", name: "សុខ វិឆៃ", gender: "ប្រុស", grade: "ថ្នាក់ទី៦ ក", attendance: "98%" },
          { id: "ST002", name: "ចាន់ ស្រីនាង", gender: "ស្រី", grade: "ថ្នាក់ទី៦ ក", attendance: "96%" }
        ]
      }));
    }

    res.writeHead(404);
    return res.end(JSON.stringify({ status: 'error', message: 'API Route Not Found' }));
  }

  // Static File Serving
  let filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);
  let extname = String(path.extname(filePath)).toLowerCase();
  let contentType = mimeTypes[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>', 'utf-8');
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${error.code}`, 'utf-8');
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(` 🏫 សាលាបឋមសិក្សាគំរូស្រុក - Web Application & REST API`);
  console.log(` 🚀 Server is running on http://localhost:${PORT}`);
  console.log(`====================================================`);
});

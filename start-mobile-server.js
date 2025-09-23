import { createServer } from 'http';
import { readFileSync, existsSync } from 'fs';
import { join, extname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const PORT = 3002;

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = createServer((req, res) => {
  // Enable CORS for mobile access
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  let filePath = join(__dirname, 'dist', req.url === '/' ? 'index.html' : req.url);
  
  if (!existsSync(filePath)) {
    filePath = join(__dirname, 'dist', 'index.html'); // SPA fallback
  }

  try {
    const content = readFileSync(filePath);
    const ext = extname(filePath);
    const mimeType = mimeTypes[ext] || 'text/plain';
    
    res.writeHead(200, { 'Content-Type': mimeType });
    res.end(content);
  } catch (error) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('File not found');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('🚀 Mobile-Optimized Server Running!');
  console.log(`📱 Local: http://localhost:${PORT}`);
  console.log(`🌐 Network: http://[YOUR_IP]:${PORT}`);
  console.log('');
  console.log('🎮 Ultimate Hotel Simulation RPG Ready!');
  console.log('📱 Access from Galaxy 16: http://[YOUR_IP]:' + PORT);
  console.log('');
  console.log('✨ Features Active:');
  console.log('  💰 $97K Starting Net Worth');
  console.log('  🧠 5 Learning AI NPCs');
  console.log('  🏆 50-Level Career System');
  console.log('  📊 Real-time Economics');
  console.log('  🥽 VR/AR Compatibility');
  console.log('  👑 Master Control Dashboard');
});
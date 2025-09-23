import { networkInterfaces } from 'os';

function getLocalIP() {
  const interfaces = networkInterfaces();
  
  for (const name of Object.keys(interfaces)) {
    for (const networkInterface of interfaces[name] || []) {
      // Skip over non-IPv4 and internal (i.e. 127.0.0.1) addresses
      if (networkInterface.family === 'IPv4' && !networkInterface.internal) {
        return networkInterface.address;
      }
    }
  }
  
  return 'localhost';
}

const ip = getLocalIP();
console.log('🌐 Your Computer\'s IP Address:', ip);
console.log('');
console.log('📱 Galaxy 16 Access URLs:');
console.log(`   🔥 Mobile Server: http://${ip}:3002`);
console.log(`   ⚡ Dev Server: http://${ip}:3001`);
console.log(`   🏗️ Production: http://${ip}:3000`);
console.log('');
console.log('🎮 Ultimate Hotel Simulation RPG Ready!');
console.log('✨ 11 Major Systems • 5 New Features • $97K Starting Net Worth');
const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf-8');
code = code.replace(/\\nasync function startServer\(\) \{/g, '\nasync function startServer() {');
code = code.replace(/\\n  \/\/ Vite middleware for development/g, '\n  // Vite middleware for development');
fs.writeFileSync('server.ts', code);

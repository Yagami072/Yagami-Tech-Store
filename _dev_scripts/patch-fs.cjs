const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

// Add import fs at top if not exists
if (!code.includes('import fs from "fs"')) {
  code = 'import fs from "fs";\n' + code;
}

code = code.replace(/require\('fs'\)/g, 'fs');
fs.writeFileSync('server.ts', code);

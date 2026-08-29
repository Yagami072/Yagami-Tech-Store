const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');
code = code.replace('console.error("Proxy PDF error:", err);', 'console.error("Proxy PDF error:", err); require("fs").appendFileSync("/tmp/proxy-errors.log", new Date().toISOString() + " " + err.stack + "\\n");');
code = code.replace('res.status(500).send(err.message);', 'res.status(500).send("SERVER ERR: " + err.message + " " + (err.stack || ""));');
fs.writeFileSync('server.ts', code);

const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(/app\.post\("\/api\/log", \(req, res\) => \{[\s\S]*?res\.json\(\{ok: true\}\);\n  \}\);/, `app.post("/api/log", (req, res) => {
    try { require('fs').appendFileSync('client-log.txt', new Date().toISOString() + ' ' + JSON.stringify(req.body) + '\\n'); res.json({ok: true}); } catch(e){ res.status(500).json({error: e.message}); }
  });`);
fs.writeFileSync('server.ts', code);

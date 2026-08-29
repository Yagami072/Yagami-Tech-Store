const fs = require('fs');
const acorn = require('acorn');

const code = fs.readFileSync('src/App.tsx', 'utf8');
try {
  acorn.parse(code, { sourceType: 'module', ecmaVersion: 2020 });
  console.log("OK");
} catch(e) {
  console.log(e.message, "at line", e.loc?.line);
}

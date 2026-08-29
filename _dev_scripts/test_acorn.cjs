const fs = require('fs');
const acorn = require('acorn');

const code = fs.readFileSync('src/App.tsx', 'utf8');

try {
  acorn.parse(code, { sourceType: 'module', ecmaVersion: 2020 });
  console.log("Acorn: Parse OK");
} catch(e) {
  console.log("Acorn Error:", e.message, "at line", e.loc?.line);
  // print surrounding lines
  if (e.loc?.line) {
    const lines = code.split('\n');
    console.log(lines.slice(e.loc.line - 5, e.loc.line + 5).join('\n'));
  }
}

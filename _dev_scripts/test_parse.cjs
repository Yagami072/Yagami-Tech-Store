const fs = require('fs');
const acorn = require('acorn');
try {
  acorn.parse(fs.readFileSync('src/App.tsx', 'utf8'), { sourceType: 'module', ecmaVersion: 2020 });
  console.log("Parse OK");
} catch(e) {
  console.log(e.message, "at line", e.loc?.line);
}

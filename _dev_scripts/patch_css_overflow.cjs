const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf-8');
css = css.replace(
  '@apply antialiased text-zinc-900 bg-zinc-50;',
  '@apply antialiased text-zinc-900 bg-zinc-50 overflow-x-hidden;'
);
fs.writeFileSync('src/index.css', css);
console.log("PATCHED index.css with overflow-x-hidden");

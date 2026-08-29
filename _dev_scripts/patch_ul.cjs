const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(
    ".replace(/<\\\\/p>/gi, '\\\\n\\\\n')",
    ".replace(/<\\\\/p>/gi, '\\\\n\\\\n')\n                  .replace(/<\\\\/ul>/gi, '\\\\n\\\\n')"
);

fs.writeFileSync('src/App.tsx', content, 'utf-8');
console.log("Patched ul spacing");

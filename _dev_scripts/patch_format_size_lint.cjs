const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/let htmlSizes = \\[\\];/, 'let htmlSizes: string[] = [];');

fs.writeFileSync('src/App.tsx', content);
console.log('Fixed typescript linting issue');

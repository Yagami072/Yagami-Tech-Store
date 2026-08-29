const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr = `              className={\`grid gap-3 sm:gap-6 \${
                mobileCols === 1
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
              }\`}`;

const replacement = `              className={\`grid gap-3 sm:gap-6 hw-accelerate \${
                mobileCols === 1
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
              }\`}`;

content = content.replace(targetStr, replacement);
fs.writeFileSync('src/App.tsx', content);
console.log('Successfully added hw-accelerate to grid');

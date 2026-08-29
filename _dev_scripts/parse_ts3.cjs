const fs = require('fs');
const code = fs.readFileSync('src/App.tsx', 'utf8');
let lines = code.split('\n');
let stack = [];
for (let i = 0; i < lines.length; i++) {
   let line = lines[i];
   for (let j = 0; j < line.length; j++) {
     if (line[j] === '{') stack.push(i + 1);
     if (line[j] === '}') stack.pop();
   }
}
console.log("Unmatched braces lines:", stack);

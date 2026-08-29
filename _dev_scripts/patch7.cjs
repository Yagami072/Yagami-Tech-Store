const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(
  'const [itemsPerPage, setItemsPerPage] = useState<number>(24);',
  'const [itemsPerPage, setItemsPerPage] = useState<number>(-1);'
);

fs.writeFileSync('src/App.tsx', content);
console.log("PATCHED ITEMS PER PAGE");

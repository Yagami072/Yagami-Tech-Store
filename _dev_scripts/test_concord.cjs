const fs = require('fs');
const data = JSON.parse(fs.readFileSync('catalogo_concord.json', 'utf8'));
console.log("Concord items:", data.length);
console.log("First item:", data[0].title);

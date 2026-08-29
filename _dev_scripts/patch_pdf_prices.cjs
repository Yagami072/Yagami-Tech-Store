const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  /\`\\\$\{Number\(v\.precio_actual/g,
  '\`$$\\${Number(v.precio_actual'
);

code = code.replace(
  /\`\\\$\{Number\(product\.price/g,
  '\`$$\\${Number(product.price'
);

fs.writeFileSync('src/App.tsx', code);

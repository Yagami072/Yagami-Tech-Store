const fs = require('fs');
let code = fs.readFileSync('src/components/NativePdfViewer.tsx', 'utf8');

code = code.replace(
  /throw new Error\(\`Error del servidor: \$\{response\.status\} - \$\{text\.substring\(0, 50\)\}\`\);/,
  'throw new Error(`ESTADO: ${response.status} | TEXTO: ${text ? text.substring(0, 50) : "VACIO"}`);'
);

fs.writeFileSync('src/components/NativePdfViewer.tsx', code);

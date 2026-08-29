const fs = require('fs');
let app = fs.readFileSync('src/App.tsx', 'utf-8');

app = app.replace('domain="catalogo-vianney.myshopify.com"', 'domain="vianney.com.mx"');

fs.writeFileSync('src/App.tsx', app);

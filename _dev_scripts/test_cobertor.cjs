const fs = require('fs');
fetch('http://localhost:3000/api/external/products', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ domain: 'vianney.com.mx' })
}).then(res => res.json()).then(data => {
  const products = data.products.filter(p => p.title.toLowerCase().includes('cobertor'));
  console.log(products.length, "cobertor products found");
});

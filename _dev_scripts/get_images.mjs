import https from 'https';

https.get('https://vianney.com.mx/products.json', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      const images = json.products.flatMap(p => p.images.map(img => img.src));
      console.log(JSON.stringify(images.slice(0, 15), null, 2));
    } catch(e) {
      console.log(data.substring(0,200));
    }
  });
});

import fetch from 'node-fetch';

async function main() {
  try {
    const res = await fetch('https://vianney.com.mx/products.json?limit=250', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
        'Accept': 'application/json'
      }
    });
    const data = await res.json();
    const images = data.products.flatMap(p => p.images.map(img => img.src));
    console.log(images.slice(0, 40).join('\n'));
  } catch (e) {
    console.error(e.message);
  }
}
main();

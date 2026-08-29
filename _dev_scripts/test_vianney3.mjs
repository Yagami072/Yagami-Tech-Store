import * as cheerio from 'cheerio';

async function test() {
  const url = 'https://vianney.com.mx/products/cobertor-ligero-catania';
  const res = await fetch(url);
  const html = await res.text();
  const $ = cheerio.load(html);
  
  console.log("Titles/Buttons containing sucursal/disponibilidad:");
  $('*').each((i, el) => {
    const text = $(el).text().trim();
    if (text.toLowerCase().includes('sucursal') || text.toLowerCase().includes('tienda') || text.toLowerCase().includes('disponib')) {
      if ($(el).is('button, a, h1, h2, h3, h4, span, div.title')) {
        console.log($(el).prop('tagName'), text.substring(0, 100).replace(/\n/g, ' '));
      }
    }
  });
}
test();

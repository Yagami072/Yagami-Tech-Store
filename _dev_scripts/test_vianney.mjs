import * as cheerio from 'cheerio';

async function test() {
  const url = 'https://vianney.com.mx/products/cobertor-ligero-catania';
  const res = await fetch(url);
  const html = await res.text();
  
  const $ = cheerio.load(html);
  
  // Try to find any script containing inventory
  const scripts = $('script').filter((i, el) => {
    return $(el).text().includes('inventory_quantity');
  }).text();
  
  console.log(scripts.substring(0, 1000));
}
test();

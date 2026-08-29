import * as cheerio from 'cheerio';

async function test() {
  const url = 'https://vianney.com.mx/products/cobertor-ligero-catania?variant=44053913075931&section_id=pickup-availability';
  const res = await fetch(url);
  const html = await res.text();
  console.log(html.substring(0, 500));
}
test();

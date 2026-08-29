import * as cheerio from 'cheerio';
const urls = [
  '/pages/catalogo-vianney',
  '/pages/catalogo-invierno',
  '/pages/catalogo-bebe-2022-2023',
  '/pages/catalogo-biasi-2022-2023',
  '/pages/catalogo-chavos-2022-2023'
];

async function run() {
  for (const u of urls) {
    const res = await fetch('https://vianney.com.mx' + u);
    const html = await res.text();
    const $ = cheerio.load(html);
    let found = false;
    $('iframe').each((i, el) => {
       console.log(u, '=>', $(el).attr('src'));
       found = true;
    });
    if(!found) console.log(u, '=> NO IFRAME');
  }
}
run();

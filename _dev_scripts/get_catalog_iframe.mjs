import * as cheerio from 'cheerio';
async function run() {
  const res = await fetch('https://vianney.com.mx/pages/catalogo-vianney');
  const html = await res.text();
  const $ = cheerio.load(html);
  $('iframe').each((i, el) => {
     console.log('IFRAME:', $(el).attr('src'));
  });
}
run();

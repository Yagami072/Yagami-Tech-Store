import * as cheerio from 'cheerio';
async function run() {
  const res = await fetch('https://vianney.com.mx/pages/catalogos');
  const html = await res.text();
  const $ = cheerio.load(html);
  $('a').each((i, el) => {
     const href = $(el).attr('href');
     const text = $(el).text().trim();
     if(href && (href.includes('catalogo') || href.includes('appspot'))) {
       console.log(href, text);
     }
  });
}
run();

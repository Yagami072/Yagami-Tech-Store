import * as cheerio from 'cheerio';
async function fetchLinks(url, query) {
  try {
    const res = await fetch(url);
    const html = await res.text();
    const $ = cheerio.load(html);
    console.log('---', url, '---');
    $('a').each((i, el) => {
       const href = $(el).attr('href');
       if(href && href.toLowerCase().includes(query)) {
         console.log($(el).text().trim().substring(0, 30), '=>', href);
       }
    });
  } catch(e) { console.log(e.message); }
}

async function run() {
  await fetchLinks('https://colchasconcord.com.mx/', 'catalogo');
  await fetchLinks('https://www.intimahogar.com/', 'catalogo');
  await fetchLinks('https://esquimal.mx/', 'catalogo');
}
run();

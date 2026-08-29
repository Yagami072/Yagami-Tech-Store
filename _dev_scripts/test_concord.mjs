import * as cheerio from 'cheerio';
async function run() {
  const urls = ['https://colchasconcord.com.mx/pages/catalogos-virtuales'];
  for(const u of urls) {
    try {
      const res = await fetch(u);
      const html = await res.text();
      const $ = cheerio.load(html);
      console.log('IFRAMES in', u, ':');
      $('iframe').each((i, el) => {
         console.log($(el).attr('src'));
      });
      console.log('LINKS in', u, ':');
      $('a').each((i, el) => {
         const href = $(el).attr('href');
         if(href && (href.includes('issuu') || href.includes('flipsnack') || href.includes('calameo'))) {
           console.log(href);
         }
      });
    } catch(e) {}
  }
}
run();

const fs = require('fs');
const html = fs.readFileSync('elef.html', 'utf8');
const cheerio = require('cheerio');
const $ = cheerio.load(html);

$('script[type="application/ld+json"]').each((_, el) => {
    try {
        const jsonText = $(el).html();
        if (jsonText) {
            const data = JSON.parse(jsonText);
            if (data['@type'] === 'Product') {
                console.log(JSON.stringify(data.offers, null, 2));
            }
        }
    } catch (e) {}
});

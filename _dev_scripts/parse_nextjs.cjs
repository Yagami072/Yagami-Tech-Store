const fs = require('fs');
const html = fs.readFileSync('elef.html', 'utf8');

// The product data is likely embedded somewhere. 
// Let's search for "edredon-ultrasonico-arona" and grab the surrounding json.
const match = html.match(/"slug":"edredon-ultrasonico-arona"/);
if (match) {
    const startIndex = Math.max(0, match.index - 500);
    const endIndex = match.index + 2000;
    console.log(html.substring(startIndex, endIndex));
}

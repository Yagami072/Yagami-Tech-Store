const fs = require('fs');
const html = fs.readFileSync('elef.html', 'utf8');

const regex = /\\"slug\\":\\"edredon-ultrasonico-arona\\"/;
const match = html.match(regex);
if (match) {
    const startIndex = Math.max(0, match.index - 200);
    const endIndex = match.index + 2000;
    console.log(html.substring(startIndex, endIndex));
} else {
    console.log("No match");
}

const fs = require('fs');
const html = fs.readFileSync('elef.html', 'utf8');
const match = html.match(/self\.__next_f\.push\(\[1,"([0-9]+):(\[.*\])\\n"\]\)/g);
if (match) {
    for (const m of match) {
        if (m.includes('attributeSummary')) {
           console.log("Found match!");
           // Try to find the JSON structure
           // Actually, Next.js payloads are heavily structured.
        }
    }
}

// Let's just use cheerio in the script

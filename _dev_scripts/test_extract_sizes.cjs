const fs = require('fs');
const data = JSON.parse(fs.readFileSync('catalogo_concord.json', 'utf8'));

let matchCount = 0;
let totalAffected = 0;

data.forEach(product => {
    if (product.variantes && product.variantes.length > 1) {
        // Check if all variants have exactly the same "tamaño"
        const sizes = product.variantes.map(v => v.tamaño);
        const allSame = sizes.every(s => s === sizes[0]);
        
        if (allSame) {
            totalAffected++;
            // Try to extract sizes from body_html
            let extracted = [];
            const html = product.body_html || "";
            if (html.includes("Tallas disponibles:")) {
                const parts = html.split("Tallas disponibles:")[1].split("</")[0]; // Just a rough split
                const liMatches = parts.match(/<li>(.*?)<\/li>/g);
                if (liMatches) {
                    extracted = liMatches.map(m => m.replace(/<\/?li>/g, '').trim());
                } else {
                    const checkMatches = parts.match(/✔️ (.*?)</g);
                    if (checkMatches) {
                        extracted = checkMatches.map(m => m.replace(/✔️ /g, '').replace(/</g, '').trim());
                    }
                }
            }
            if (extracted.length === product.variantes.length) {
                matchCount++;
                console.log(`Matched sizes for ${product.title}:`, extracted);
            } else {
                console.log(`Mismatch for ${product.title}: found ${extracted.length} sizes for ${product.variantes.length} variants`);
            }
        }
    }
});

console.log(`Total products with identical variant names: ${totalAffected}`);
console.log(`Successfully matched sizes for: ${matchCount}`);

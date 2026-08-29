const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf-8');

const lines = content.split('\n');

const startIndex = lines.findIndex(l => l.includes('const getDominantVibrantColor = (img: HTMLImageElement)'));
const endIndex = lines.findIndex((l, i) => i > startIndex && l.includes('const renderTextToCanvas = ('));

if (startIndex === -1 || endIndex === -1) {
    console.error("Could not find bounds");
    process.exit(1);
}

const replacement = `  const getDominantVibrantColor = (img: HTMLImageElement): {r: number, g: number, b: number} => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return {r: 55, g: 65, b: 81};
    
    const MAX_SIZE = 100;
    let width = img.width;
    let height = img.height;
    if (width > MAX_SIZE) {
        height = Math.round(height * MAX_SIZE / width);
        width = MAX_SIZE;
    }
    canvas.width = width;
    canvas.height = height;
    ctx.drawImage(img, 0, 0, width, height);
    
    try {
        const data = ctx.getImageData(0, 0, width, height).data;
        
        // 1. Extreme Center Cropping
        // We look ONLY at the middle 60% of width and 40% of height.
        // This guarantees we hit the product (bed/pillow) and miss the floor/ceiling.
        const startX = Math.floor(width * 0.2);
        const endX = Math.floor(width * 0.8);
        const startY = Math.floor(height * 0.3);
        const endY = Math.floor(height * 0.7);

        const bins = new Map();
        
        for (let y = startY; y < endY; y++) {
            for (let x = startX; x < endX; x++) {
                const i = (y * width + x) * 4;
                const r = data[i], g = data[i+1], b = data[i+2], a = data[i+3];
                
                if (a < 128) continue;
                
                // 2. Chroma-based Weighting (The magic bullet for Pastels)
                // Chroma is the difference between the strongest and weakest RGB channel.
                // Grays have ~0 chroma. Colors (even pastels) have higher chroma.
                const cMax = Math.max(r, g, b);
                const cMin = Math.min(r, g, b);
                const chroma = cMax - cMin;
                
                // Squaring the chroma means colorful pixels completely overpower gray backgrounds
                let weight = (chroma * chroma) + 1; 
                
                // 3. Anti-Wood/Anti-Skin Filter
                // If it's somewhat colorful, check if it's an earth tone (brown/orange/wood)
                if (chroma > 10) {
                    let h = 0;
                    if (cMax === r) h = ((g - b) / chroma) % 6;
                    else if (cMax === g) h = (b - r) / chroma + 2;
                    else h = (r - g) / chroma + 4;
                    h = h / 6;
                    if (h < 0) h += 1;
                    
                    // Hue between ~14 deg and ~50 deg represents orange/brown/wood/skin
                    if (h > 0.04 && h < 0.14) {
                        weight *= 0.05; // Destroy its weight
                    }
                }

                // 4. Group similar colors
                const rBin = Math.floor(r / 16);
                const gBin = Math.floor(g / 16);
                const bBin = Math.floor(b / 16);
                const key = \`\${rBin},\${gBin},\${bBin}\`;
                
                if (!bins.has(key)) {
                    bins.set(key, { r: 0, g: 0, b: 0, weight: 0, count: 0 });
                }
                
                const bin = bins.get(key);
                bin.r += r * weight;
                bin.g += g * weight;
                bin.b += b * weight;
                bin.weight += weight;
                bin.count++;
            }
        }

        let bestBin = null;
        let maxWeight = -1;
        
        for (let bin of bins.values()) {
            if (bin.weight > maxWeight) {
                maxWeight = bin.weight;
                bestBin = bin;
            }
        }
        
        if (bestBin && bestBin.count > 0) {
            // Extract the weighted average color of the winning bucket
            let finalR = bestBin.r / bestBin.weight;
            let finalG = bestBin.g / bestBin.weight;
            let finalB = bestBin.b / bestBin.weight;
            
            // --- 5. Readability Formatting ---
            const r1 = finalR / 255, g1 = finalG / 255, b1 = finalB / 255;
            const max = Math.max(r1, g1, b1), min = Math.min(r1, g1, b1);
            let h = 0, s = 0, l = (max + min) / 2;
            if (max !== min) {
                const d = max - min;
                s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
                switch (max) {
                    case r1: h = (g1 - b1) / d + (g1 < b1 ? 6 : 0); break;
                    case g1: h = (b1 - r1) / d + 2; break;
                    case b1: h = (r1 - g1) / d + 4; break;
                }
                h /= 6;
            }
            
            // Contrast safety: Darken light colors so they are readable against the white outline
            if (l > 0.55) l = 0.55; 
            if (l < 0.25) l = 0.25;
            
            // Pop: Slightly boost saturation if it has any, otherwise leave it gray
            // This is the fix for pastels! We NEVER force it to 0 saturation anymore.
            if (s > 0.05) {
                s = Math.min(1.0, s * 1.3 + 0.1);
            }
            
            // Convert back to RGB
            let resR, resG, resB;
            if (s === 0) {
                resR = resG = resB = l; 
            } else {
                const hue2rgb = (p: number, q: number, t: number) => {
                    if (t < 0) t += 1;
                    if (t > 1) t -= 1;
                    if (t < 1/6) return p + (q - p) * 6 * t;
                    if (t < 1/2) return q;
                    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                    return p;
                };
                const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
                const p = 2 * l - q;
                resR = hue2rgb(p, q, h + 1/3);
                resG = hue2rgb(p, q, h);
                resB = hue2rgb(p, q, h - 1/3);
            }
            
            return { r: Math.round(resR * 255), g: Math.round(resG * 255), b: Math.round(resB * 255) };
        }
        
    } catch (e) {
        console.warn("Could not extract color", e);
    }
    
    return {r: 55, g: 65, b: 81};
  };

`;

const newLines = [
    ...lines.slice(0, startIndex),
    replacement,
    ...lines.slice(endIndex)
];

fs.writeFileSync('src/App.tsx', newLines.join('\n'), 'utf-8');
console.log("Patched successfully with Chroma Weighting");

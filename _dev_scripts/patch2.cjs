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
        
        const rgbToHsl = (r: number, g: number, b: number) => {
            const r1 = r / 255; const g1 = g / 255; const b1 = b / 255;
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
            return [h, s, l];
        };

        const hslToRgb = (h: number, s: number, l: number) => {
            let r, g, b;
            if (s === 0) {
                r = g = b = l; 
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
                r = hue2rgb(p, q, h + 1/3);
                g = hue2rgb(p, q, h);
                b = hue2rgb(p, q, h - 1/3);
            }
            return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
        };

        // --- THE "MIDDLE" CROPPING LOGIC ---
        // As requested by the user, the product is almost ALWAYS in the exact center of the page.
        // We will strictly crop to the middle 50% width and middle 50% height.
        // This instantly eliminates walls, floors, headboards, and side tables.
        
        const startX = Math.floor(width * 0.25);
        const endX = Math.floor(width * 0.75);
        const startY = Math.floor(height * 0.35); // slightly lower to hit the bed, avoid high headboards
        const endY = Math.floor(height * 0.85);

        const bins = new Map();
        
        for (let y = startY; y < endY; y += 2) {
            for (let x = startX; x < endX; x += 2) {
                const i = (y * width + x) * 4;
                const r = data[i], g = data[i+1], b = data[i+2], a = data[i+3];
                
                if (a < 128) continue;
                if (r > 245 && g > 245 && b > 245) continue; // Pure whites (studio lighting/sheets)
                if (r < 15 && g < 15 && b < 15) continue; // Pure blacks (shadows)
                
                const [h, s, l] = rgbToHsl(r, g, b);
                
                // Penalize wood/skin colors to ignore exposed bed frames or floors that sneaked into the crop
                let weight = 1.0;
                if (h > 0.05 && h < 0.15 && s > 0.2) {
                    weight = 0.1;
                }
                
                // Reward saturation to favor the fabric dye over shadows/highlights
                weight *= (1 + s * 2.0);

                // Group by Hue and Saturation
                const hBin = Math.floor(h * 24);
                const sBin = Math.floor(s * 5);
                const key = \`\${hBin}-\${sBin}\`;
                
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
            let r = bestBin.r / bestBin.weight;
            let g = bestBin.g / bestBin.weight;
            let b = bestBin.b / bestBin.weight;
            
            let [h, s, l] = rgbToHsl(r, g, b);
            
            // Text readability constraints (against white glow)
            if (l > 0.6) l = 0.6;
            if (l < 0.3) l = 0.3;
            
            if (s > 0.12) {
                // Vibrant colors pop even more
                s = Math.min(1.0, s * 1.5 + 0.1); 
            } else {
                // True grays stay gray, forced darker to look like charcoal
                s = 0;
                l = 0.35; 
            }
            
            return hslToRgb(h, s, l);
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
console.log("Patched successfully via cropping method");

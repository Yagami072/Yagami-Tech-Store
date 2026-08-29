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
                
                // Grouping colors strictly to find the EXACT most common color
                // 12 is a good bin size for 255 values (gives ~21 bins per channel)
                const rBin = Math.floor(r / 12);
                const gBin = Math.floor(g / 12);
                const bBin = Math.floor(b / 12);
                const key = \`\${rBin},\${gBin},\${bBin}\`;
                
                // Reward chroma slightly so colors win over grays
                const cMax = Math.max(r, g, b);
                const cMin = Math.min(r, g, b);
                const chroma = cMax - cMin;
                
                let weight = 1 + (chroma * 0.1); 
                
                // Anti-Wood/Anti-Skin Filter
                if (chroma > 10) {
                    let h = 0;
                    if (cMax === r) h = ((g - b) / chroma) % 6;
                    else if (cMax === g) h = (b - r) / chroma + 2;
                    else h = (r - g) / chroma + 4;
                    h = h / 6;
                    if (h < 0) h += 1;
                    
                    if (h > 0.04 && h < 0.14) {
                        weight *= 0.1; 
                    }
                }
                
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
            // Extract the EXACT weighted average color of the winning bucket
            let finalR = Math.round(bestBin.r / bestBin.weight);
            let finalG = Math.round(bestBin.g / bestBin.weight);
            let finalB = Math.round(bestBin.b / bestBin.weight);
            
            // Only adjust if the color is extremely bright (almost white)
            // to ensure it can be seen against the white stroke
            const r1 = finalR / 255, g1 = finalG / 255, b1 = finalB / 255;
            const max = Math.max(r1, g1, b1), min = Math.min(r1, g1, b1);
            let l = (max + min) / 2;
            
            if (l > 0.85) {
                // Scale down RGB proportionally to darken it slightly
                const scale = 0.85 / l;
                finalR = Math.round(finalR * scale);
                finalG = Math.round(finalG * scale);
                finalB = Math.round(finalB * scale);
            }
            
            return { r: finalR, g: finalG, b: finalB };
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
console.log("Patched successfully with Exact Fidelity extraction");

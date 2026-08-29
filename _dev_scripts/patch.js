const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf-8');

const startTag = 'const rgbToHsl = (r: number, g: number, b: number) => {';
const endTag = 'return hslToRgb(h, s, l);\n        }\n    } catch (e) {\n        console.warn("Could not extract color", e);\n    }\n    \n    return {r: 55, g: 65, b: 81};\n  };';

const startIndex = content.indexOf(startTag);
const endIndex = content.indexOf(endTag) + endTag.length;

if (startIndex === -1 || endIndex === -1 || endIndex <= startIndex) {
    console.error("Tags not found");
    process.exit(1);
}

const replacement = `const rgbToHsl = (r: number, g: number, b: number) => {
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

        const pixels = [];
        for (let y = 0; y < height; y += 2) {
            for (let x = 0; x < width; x += 2) {
                const i = (y * width + x) * 4;
                const r = data[i], g = data[i+1], b = data[i+2], a = data[i+3];
                if (a < 128) continue;
                if (r > 245 && g > 245 && b > 245) continue; // Skip pure white backgrounds
                if (r < 15 && g < 15 && b < 15) continue; // Skip pure black
                
                const dx = (x - width/2) / (width/2);
                const dy = (y - height/2) / (height/2);
                const dist = Math.sqrt(dx*dx + dy*dy);
                // Gaussian-like weight for center focus
                const weight = Math.exp(-2.0 * dist * dist);
                
                pixels.push({r, g, b, weight});
            }
        }

        if (pixels.length === 0) return {r: 55, g: 65, b: 81};

        const K = 5;
        const clusters = [];
        const step = Math.max(1, Math.floor(pixels.length / K));
        for (let i = 0; i < K; i++) {
            const p = pixels[Math.min(i * step, pixels.length - 1)];
            clusters.push({ r: p.r, g: p.g, b: p.b, weight: 0, count: 0, sumR: 0, sumG: 0, sumB: 0 });
        }

        // K-Means clustering to find dominant color masses
        for (let iter = 0; iter < 5; iter++) {
            for (let c of clusters) { c.sumR = 0; c.sumG = 0; c.sumB = 0; c.weight = 0; c.count = 0; }
            
            for (let p of pixels) {
                let minDist = Infinity;
                let bestCluster = clusters[0];
                for (let c of clusters) {
                    const dr = p.r - c.r;
                    const dg = p.g - c.g;
                    const db = p.b - c.b;
                    const dist = dr*dr + dg*dg + db*db;
                    if (dist < minDist) {
                        minDist = dist;
                        bestCluster = c;
                    }
                }
                bestCluster.sumR += p.r * p.weight;
                bestCluster.sumG += p.g * p.weight;
                bestCluster.sumB += p.b * p.weight;
                bestCluster.weight += p.weight;
                bestCluster.count++;
            }
            
            for (let c of clusters) {
                if (c.weight > 0) {
                    c.r = c.sumR / c.weight;
                    c.g = c.sumG / c.weight;
                    c.b = c.sumB / c.weight;
                }
            }
        }

        let bestCluster = clusters[0];
        let maxScore = -1;

        for (let c of clusters) {
            if (c.count === 0) continue;
            
            const [h, s, l] = rgbToHsl(c.r, c.g, c.b);
            
            let score = c.weight;
            
            // Penalize very light/dark colors to prevent text from blending with glow/shadow
            if (l > 0.8 || l < 0.15) score *= 0.1;
            
            // Reward saturation heavily so colorful products beat drab backgrounds
            score *= (1 + s * 2.0);
            
            // Penalize wood/skin/earth tones (hue 0.05 to 0.12)
            if (h > 0.05 && h < 0.12 && s > 0.2) {
                score *= 0.3;
            }
            
            if (score > maxScore) {
                maxScore = score;
                bestCluster = c;
            }
        }

        let {r, g, b} = bestCluster;
        let [h, s, l] = rgbToHsl(r, g, b);
        
        // --- POST PROCESSING FOR PERFECT TEXT READABILITY ---
        // Ensure contrast against the white outline
        if (l > 0.6) l = 0.6;
        if (l < 0.3) l = 0.3;
        
        if (s > 0.12) {
            // It's a color! Boost vibrancy significantly
            s = Math.min(1.0, s * 1.6 + 0.1); 
        } else {
            // It's a gray/neutral (like Edredon Dots)!
            // Force it to a sleek charcoal gray so it doesn't look like muddy brown/green
            s = 0;
            l = 0.35; 
        }
        
        return hslToRgb(h, s, l);
        
    } catch (e) {
        console.warn("Could not extract color", e);
    }
    
    return {r: 55, g: 65, b: 81};
  };`;

const newContent = content.substring(0, startIndex) + replacement + content.substring(endIndex);
fs.writeFileSync('src/App.tsx', newContent, 'utf-8');
console.log("Patched successfully");

const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf-8');
const lines = content.split('\n');

const startIndex = lines.findIndex(l => l.includes('const renderTextToCanvas = ('));
const endIndex = lines.findIndex((l, i) => i > startIndex && l.includes('return {'));

if (startIndex === -1 || endIndex === -1) {
    console.error("Could not find renderText bounds");
    process.exit(1);
}

const replacement = `  const renderTextToCanvas = (text: string, color: {r: number, g: number, b: number}, maxWidthPdf: number, fontSizePdf = 32, alignCenter = false) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    
    const scale = 3; 
    const fontSizeCanvas = fontSizePdf * scale;
    ctx.font = \`\${fontSizeCanvas}px Pacifico, cursive\`;
    
    const words = text.split(' ');
    let lines = [];
    let currentLine = words[0] || "";

    for (let i = 1; i < words.length; i++) {
        let word = words[i];
        let width = ctx.measureText(currentLine + " " + word).width;
        if (width < maxWidthPdf * scale) {
            currentLine += " " + word;
        } else {
            lines.push(currentLine);
            currentLine = word;
        }
    }
    lines.push(currentLine);
    
    const lineHeight = fontSizeCanvas * 1.3;
    const padding = 20 * scale; // Increased padding to fit glows/shadows
    const height = lines.length * lineHeight + padding * 2; 
    
    let maxLineWidth = 0;
    lines.forEach(line => {
        const w = ctx.measureText(line).width;
        if (w > maxLineWidth) maxLineWidth = w;
    });
    
    const width = Math.min(maxLineWidth + padding * 2, maxWidthPdf * scale);
    
    canvas.width = width;
    canvas.height = height;
    
    ctx.font = \`\${fontSizeCanvas}px Pacifico, cursive\`;
    ctx.textBaseline = 'top';
    
    if (alignCenter) {
        ctx.textAlign = 'center';
    } else {
        ctx.textAlign = 'left';
    }
    
    lines.forEach((line, index) => {
        const yPos = padding + (index * lineHeight);
        const xPos = alignCenter ? (width / 2) : padding;
        
        ctx.lineJoin = 'round';
        ctx.miterLimit = 2;

        // 1. Subtle dark drop shadow / outer glow to frame the white outline
        // This ensures the white outline is visible even on light backgrounds
        ctx.lineWidth = 14 * scale;
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
        ctx.strokeText(line, xPos, yPos);
        
        // 2. Thick, softer outer glow (drawn behind)
        ctx.lineWidth = 12 * scale;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.strokeText(line, xPos, yPos);
        
        // 3. Thinner, solid inner outline
        ctx.lineWidth = 5 * scale;
        ctx.strokeStyle = 'rgba(255, 255, 255, 1.0)';
        ctx.strokeText(line, xPos, yPos);
        
        // 4. Inner text fill (Exact product color)
        ctx.fillStyle = \`rgb(\${color.r}, \${color.g}, \${color.b})\`;
        ctx.fillText(line, xPos, yPos);
    });
`;

const newLines = [
    ...lines.slice(0, startIndex),
    replacement,
    ...lines.slice(endIndex)
];

fs.writeFileSync('src/App.tsx', newLines.join('\n'), 'utf-8');
console.log("Patched renderText successfully");

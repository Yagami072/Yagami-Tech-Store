const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const replacement = `export function formatVariantSize(tamaño: string | undefined, productTitle: string, sku: string): string {
  if (!tamaño) return "ESTÁNDAR";
  
  const removeAccents = (str: string) => str.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toUpperCase();
  
  let sizeName = tamaño.toUpperCase();
  const normSizeName = removeAccents(sizeName);
  const normTitle = removeAccents(productTitle);
  
  // Clean product title (remove 'JUEGO DE' and 'JUEGO')
  const cleanTitle = normTitle.replace(/JUEGO DE /g, '').replace(/JUEGO /g, '').trim();
  
  // Try to remove full clean title
  if (cleanTitle && normSizeName.includes(cleanTitle)) {
      const idx = normSizeName.indexOf(cleanTitle);
      sizeName = sizeName.substring(0, idx) + sizeName.substring(idx + cleanTitle.length);
  } else {
      // Try word by word if full title doesn't match
      const titleWords = cleanTitle.split(' ').filter(w => w.length > 3); // Only remove significant words
      let tempSize = sizeName;
      let tempNorm = normSizeName;
      
      for (const word of titleWords) {
          if (tempNorm.includes(word)) {
              const idx = tempNorm.indexOf(word);
              tempSize = tempSize.substring(0, idx) + tempSize.substring(idx + word.length);
              tempNorm = removeAccents(tempSize);
          }
      }
      sizeName = tempSize;
  }
  
  sizeName = sizeName
      .replace(/C\\/F/g, '')
      .replace(/KING SIZE/g, 'KS')
      .replace(/MATRIMONIAL/g, 'MAT')
      .replace(/INDIVIDUAL/g, 'IND')
      .replace(/QUEEN SIZE/g, 'QS')
      .replace(/JUMBO/g, 'JUMBO')
      .replace(/-/g, '')
      .replace(/\\s+/g, ' ')
      .trim();
      
  // If we stripped too much and there's no real size left
  if (!sizeName || sizeName === "" || sizeName === "C/F") {
      return \`SKU: \${sku}\`;
  }
      
  return sizeName;
}`;

content = content.replace(/export function formatVariantSize[\s\S]*?return sizeName;\n}/, replacement);
fs.writeFileSync('src/App.tsx', content);
console.log('Successfully updated formatVariantSize fallback');

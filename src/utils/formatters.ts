import { Product } from "../types";

export function formatVariantSize(tamaño: string | undefined, product: Product, sku: string): string {
  if (!tamaño) return "ESTÁNDAR";
  
  const removeAccents = (str: string) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
  
  let sizeName = tamaño.toUpperCase();
  const normSizeName = removeAccents(sizeName);
  const normTitle = removeAccents(product.title);
  
  // Clean product title (remove 'JUEGO DE' and 'JUEGO')
  const cleanTitle = normTitle.replace(/JUEGO DE /g, '').replace(/JUEGO /g, '').trim();
  
  // Try to remove full clean title
  if (cleanTitle && normSizeName.includes(cleanTitle)) {
      const idx = normSizeName.indexOf(cleanTitle);
      sizeName = sizeName.substring(0, idx) + sizeName.substring(idx + cleanTitle.length);
  } else {
      // Try word by word if full title doesn't match
      const titleWords = cleanTitle.split(' ').filter(w => w.length > 3);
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
      .replace(/C\/F/g, '')
      .replace(/KING SIZE/g, 'KS')
      .replace(/MATRIMONIAL/g, 'MAT')
      .replace(/INDIVIDUAL/g, 'IND')
      .replace(/QUEEN SIZE/g, 'QS')
      .replace(/JUMBO/g, 'JUMBO')
      .replace(/-/g, '')
      .replace(/\s+/g, ' ')
      .trim();
      
  if (!sizeName || sizeName === "") {
      // Try to extract sizes from body_html
      let htmlSizes: string[] = [];
      const html = product.body_html || "";
      if (html.toLowerCase().includes("tallas disponibles")) {
          const m = html.match(/<li>(.*?)<\/li>/g);
          if (m) {
              htmlSizes = m.map(x => x.replace(/<\/?li>/g, '').trim().toUpperCase());
          } else {
              const m2 = html.match(/✔️\s*(.*?)<br/g);
              if (m2) {
                  htmlSizes = m2.map(x => x.replace(/✔️\s*/, '').replace(/<br/, '').trim().toUpperCase());
              }
          }
      }
      
      if (htmlSizes.length > 0 && product.variantes) {
          // Sort variants by price to guess size
          const sortedVariants = [...product.variantes].sort((a,b) => Number(a.precio_actual) - Number(b.precio_actual));
          const idx = sortedVariants.findIndex(v => v.sku === sku);
          if (idx !== -1 && idx < htmlSizes.length) {
              let extracted = htmlSizes[idx];
              extracted = extracted.replace(/KING SIZE/g, 'KS')
                                  .replace(/MATRIMONIAL/g, 'MAT')
                                  .replace(/INDIVIDUAL/g, 'IND')
                                  .replace(/QUEEN SIZE/g, 'QS');
              return extracted;
          }
      }
      
      return `SKU: ${sku}`;
  }
      
  return sizeName;
}

export const stripHtml = (html: string) => {
  const tmp = document.createElement('DIV');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
};

export const highlightMatchingWords = (text: string, searchPhrase: string) => {
  if (!searchPhrase || !text) return text;
  
  const stopWords = ['de', 'con', 'para', 'el', 'la', 'los', 'las', 'un', 'una', 'y', 'o', 'en', 'juego', 'set'];
  const searchWords = searchPhrase
    .toLowerCase()
    .replace(/[^\w\sáéíóúñ]/g, '')
    .split(/\s+/)
    .filter(w => w.length > 2 && !stopWords.includes(w));
    
  if (searchWords.length === 0) return text;
  
  let highlightedText = text;
  
  searchWords.forEach(word => {
    // Only highlight if the word is at least 3 chars
    if (word.length >= 3) {
      const regex = new RegExp(`(${word})`, 'gi');
      // Use a special token to avoid re-highlighting already highlighted parts
      highlightedText = highlightedText.replace(regex, '%%%hlt%%%$1%%%hlc%%%');
    }
  });
  
  // Replace tokens with actual span tags
  highlightedText = highlightedText
    .replace(/%%%hlt%%%/g, '<span class="text-indigo-600 dark:text-indigo-400 font-extrabold bg-indigo-50 dark:bg-indigo-900/30 px-0.5 rounded">')
    .replace(/%%%hlc%%%/g, '</span>');
    
  return highlightedText;
};

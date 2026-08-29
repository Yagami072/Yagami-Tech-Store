const fs = require('fs');
const content = fs.readFileSync('scrape_elefantito.ts', 'utf8');

const newProcessProduct = `async function processProduct(url: string) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (res.ok) {
      const html = await res.text();
      const slug = url.split('/').pop() || "";
      
      const nextDataMatch = html.match(/self\\.__next_f\\.push\\(\\[1,"(.*?)(?:\\\\n)?"\\]\\)/g);
      let fullJsonStr = "";
      if (nextDataMatch) {
          for (const m of nextDataMatch) {
              const innerMatch = m.match(/self\\.__next_f\\.push\\(\\[1,"(.*?)(?:\\\\n)?"\\]\\)/);
              if (innerMatch) {
                  let str = innerMatch[1];
                  try {
                      fullJsonStr += JSON.parse('"' + str + '"');
                  } catch (e) {}
              }
          }
      }
      
      let productObj: any = null;
      let idx = fullJsonStr.indexOf(\`{"slug":"\${slug}"\`);
      if (idx !== -1) {
          let braceCount = 0;
          let endIdx = -1;
          for (let i = idx; i < fullJsonStr.length; i++) {
              if (fullJsonStr[i] === '{') braceCount++;
              else if (fullJsonStr[i] === '}') {
                  braceCount--;
                  if (braceCount === 0) {
                      endIdx = i;
                      break;
                  }
              }
          }
          if (endIdx !== -1) {
              const jsonStr = fullJsonStr.substring(idx, endIdx + 1);
              try {
                  productObj = JSON.parse(jsonStr);
              } catch (e) {}
          }
      }
      
      if (productObj) {
          let images = [];
          if (productObj.image && productObj.image.src) {
              images.push("https://elefantito.com" + productObj.image.src);
          }
          
          let variants = [];
          let basePrice = String((productObj.basePriceCentavos || 0) / 100);
          
          if (productObj.variants && productObj.attributeSummary) {
              const sizeAttr = productObj.attributeSummary.find((a: any) => a.name === "Tamaño") || productObj.attributeSummary[0];
              const sizeValues = sizeAttr ? sizeAttr.values.map((v: any) => v.label) : [];
              
              for (let i = 0; i < productObj.variants.length; i++) {
                  const v = productObj.variants[i];
                  let sizeName = sizeValues[i] || "Único";
                  let vPrice = String((v.priceCentavos || 0) / 100);
                  
                  variants.push({
                      tamaño: sizeName,
                      sku: v.id,
                      precio_actual: vPrice,
                      precio_original: v.compareAtCentavos ? String(v.compareAtCentavos / 100) : vPrice,
                      peso: "0"
                  });
              }
          } else if (productObj.basePriceCentavos) {
              variants.push({
                  tamaño: "Único",
                  sku: slug,
                  precio_actual: basePrice,
                  precio_original: basePrice,
                  peso: "0"
              });
          }
          
          const producto_formateado = {
            id: \`elef_\${slug}\`,
            title: productObj.title || "Sin Título",
            sku: slug,
            price: basePrice,
            images: images,
            isExternal: true,
            categoria: "Elefantito",
            etiquetas: ["Elefantito"],
            body_html: "",
            variantes: variants,
            metadatos_extra: {
                tamanos_disponibles: variants.map(v => v.tamaño),
                contenido_materiales: ["No especificado"],
                instrucciones_cuidado: ["No especificado"]
            }
          };
          
          console.log(\`✅ Extraído: \${producto_formateado.title} | \${basePrice}\`);
          return producto_formateado;
      }
    }
  } catch (e: any) {
    console.error(\`🚨 Error con la URL \${url}:\`, e.message);
  }
  return null;
}`;

// Extract everything from `async function processProduct` up to `async function main()`
const targetRegex = /async function processProduct\(url: string\) \{[\s\S]*?\}(?=\nasync function main)/;

if (targetRegex.test(content)) {
    const updated = content.replace(targetRegex, newProcessProduct + "\n");
    fs.writeFileSync('scrape_elefantito.ts', updated);
    console.log("Patched correctly");
} else {
    console.log("Could not find processProduct");
}

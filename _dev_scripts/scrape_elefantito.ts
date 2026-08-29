import fs from "fs/promises";
import * as cheerio from "cheerio";

async function processProduct(url: string) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (res.ok) {
      const html = await res.text();
      const slug = url.split('/').pop() || "";
      
      const nextDataMatch = html.match(/self\.__next_f\.push\(\[1,"(.*?)(\\n)?"\]\)/g);
      let fullJsonStr = "";
      if (nextDataMatch) {
          for (const m of nextDataMatch) {
              const innerMatch = m.match(/self\.__next_f\.push\(\[1,"(.*?)(?:\\n)?"\]\)/);
              if (innerMatch) {
                  let str = innerMatch[1];
                  try {
                      fullJsonStr += JSON.parse('"' + str + '"');
                  } catch (e) {}
              }
          }
      }
      
      let productObj: any = null;
      let idx = fullJsonStr.indexOf(`{"slug":"${slug}"`);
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
          if (productObj.images) {
             for (const img of productObj.images) {
                 if (img.src) images.push("https://elefantito.com" + img.src);
             }
          }
          
          let globalSku = slug;
          try {
              const $ = cheerio.load(html);
              $('script[type="application/ld+json"]').each((_, el) => {
                  try {
                      const data = JSON.parse($(el).html() || "{}");
                      if (data['@type'] === 'Product' && data.sku) {
                          globalSku = data.sku;
                      }
                  } catch (e) {}
              });
          } catch(e) {}
          
          let variants = [];
          let basePrice = String((productObj.basePriceCentavos || 0) / 100);
          
          if (productObj.variants && productObj.attributeSummary && productObj.variants.length > 0) {
              const sizeAttr = productObj.attributeSummary.find((a: any) => a.name === "Tamaño") || productObj.attributeSummary[0];
              const sizeValues = sizeAttr ? sizeAttr.values.map((v: any) => v.label) : [];
              
              for (let i = 0; i < productObj.variants.length; i++) {
                  const v = productObj.variants[i];
                  let sizeName = sizeValues[i] || "Único";
                  let vPrice = String((v.priceCentavos || 0) / 100);
                  if (vPrice === "0") vPrice = basePrice;
                  
                  // Formato de variante: {globalSku}.{PrimeraLetraDelTamaño} si existe sizeName, si no {globalSku}
                  let varSku = globalSku;
                  if (sizeName && sizeName !== "Único") {
                      varSku = `${globalSku}.${sizeName.substring(0, 1).toUpperCase()}`;
                  }
                  
                  variants.push({
                      tamaño: sizeName,
                      sku: varSku,
                      precio_actual: vPrice,
                      precio_original: v.compareAtCentavos ? String(v.compareAtCentavos / 100) : vPrice,
                      peso: "0"
                  });
              }
          } else if (productObj.basePriceCentavos) {
              variants.push({
                  tamaño: "Único",
                  sku: globalSku,
                  precio_actual: basePrice,
                  precio_original: basePrice,
                  peso: "0"
              });
          }
          
          if (variants.length === 0) {
              // try ld+json as fallback
              let price = "0";
              const $ = cheerio.load(html);
              $('script[type="application/ld+json"]').each((_, el) => {
                try {
                  const data = JSON.parse($(el).html() || "{}");
                  if (data['@type'] === 'Product' && data.offers) {
                     if (data.offers.price) price = String(data.offers.price);
                     else if (data.offers.lowPrice) price = String(data.offers.lowPrice);
                  }
                } catch (e) {}
              });
              if (price !== "0") {
                  basePrice = price;
                  variants.push({
                      tamaño: "Único",
                      sku: globalSku,
                      precio_actual: basePrice,
                      precio_original: basePrice,
                      peso: "0"
                  });
              }
          }

          if (variants.length > 0) {
              const producto_formateado = {
                id: `elef_${slug}`,
                title: productObj.title || "Sin Título",
                sku: globalSku,
                price: basePrice !== "0" ? basePrice : variants[0].precio_actual,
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
              
              console.log(`✅ Extraído: ${producto_formateado.title} | ${variants.length} variantes`);
              return producto_formateado;
          }
      }
    }
  } catch (e: any) {
    console.error(`🚨 Error con la URL ${url}:`, e.message);
  }
  return null;
}

async function main() {
  const baseUrl = 'https://elefantito.com';
  console.log("Obteniendo sitemap de Elefantito...");
  
  try {
    let productUrls: string[] = [];
    
    const sitemapUrl = `${baseUrl}/sitemap.xml`;
    console.log(`Fetching ${sitemapUrl}...`);
    const res = await fetch(sitemapUrl);
    if (res.ok) {
      const xml = await res.text();
      const $ = cheerio.load(xml, { xmlMode: true });
      
      $('loc').each((_, el) => {
        const loc = $(el).text().trim();
        if (loc.includes('/products/')) {
          productUrls.push(loc);
        }
      });
    }
    
    console.log(`🚀 Se procesarán ${productUrls.length} productos de Elefantito.`);
    
    const catalogoCompleto: any[] = [];
    
    // Batch processing
    const maxConcurrency = 5;
    for (let i = 0; i < productUrls.length; i += maxConcurrency) {
      const batch = productUrls.slice(i, i + maxConcurrency);
      const promises = batch.map(url => processProduct(url));
      const results = await Promise.all(promises);
      
      for (const res of results) {
        if (res) {
          catalogoCompleto.push(res);
        }
      }
      
      // Write incrementally
      await fs.writeFile("catalogo_elefantito.json", JSON.stringify(catalogoCompleto, null, 4), "utf-8");
      
      // Pause
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    console.log("🎉 ¡Extracción exitosa! Archivo catalogo_elefantito.json generado completamente.");
  
  } catch (e) {
    console.error("Error global:", e);
  }
}

main();

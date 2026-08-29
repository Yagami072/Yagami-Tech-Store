import fs from "fs/promises";
import * as cheerio from "cheerio";

async function processProduct(url: string) {
  try {
    const slug = url.split('.com.mx/')[1].replace('/p', '').replace('/', '');
    const apiUrl = `https://www.colchasconcord.com.mx/api/catalog_system/pub/products/search/${slug}/p`;
    
    const res = await fetch(apiUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json'
      }
    });

    if (res.status === 200 || res.status === 206) {
      const datos = await res.json();
      if (datos && datos.length > 0) {
        const p = datos[0];
        
        const imagenes: string[] = [];
        if (p.items && p.items.length > 0) {
          for (const img of p.items[0].images || []) {
            if (img.imageUrl) {
              imagenes.push(img.imageUrl);
            }
          }
        }

        const variantes_extraidas: any[] = [];
        let precio_base = "0";
        
        for (const item of (p.items || [])) {
          let nombre_var = item.name;
          if (item.variations && item.variations.length > 0) {
              const variationValues = item.variations.map((varName) => {
                  if (item[varName] && item[varName].length > 0) {
                      return item[varName][0];
                  }
                  return null;
              }).filter(Boolean);
              if (variationValues.length > 0) {
                  nombre_var = variationValues.join(" - ");
              }
          }
          const sku_var = (item.referenceId && item.referenceId.length > 0) ? item.referenceId[0].Value : item.itemId;
          
          const vendedor = (item.sellers && item.sellers.length > 0) ? item.sellers[0] : {};
          const oferta = vendedor.commertialOffer || {};
          const precio_actual = oferta.Price || 0;
          const precio_orig = oferta.ListPrice || precio_actual;
          
          if (precio_base === "0") {
            precio_base = String(precio_actual);
          }

          variantes_extraidas.push({
            tamaño: nombre_var || "Único",
            sku: String(sku_var || ""),
            precio_actual: String(precio_actual),
            precio_original: String(precio_orig),
            peso: "0"
          });
        }

        const producto_formateado = {
          id: String(p.productId || ''),
          title: p.productName || 'Sin Título',
          sku: String((p.items && p.items[0] && p.items[0].referenceId && p.items[0].referenceId.length > 0) ? p.items[0].referenceId[0].Value.split('.')[0] : p.productReference || '').split('-')[0],
          price: String(precio_base),
          images: imagenes,
          isExternal: true,
          categoria: "Concord",
          etiquetas: ["Concord"],
          body_html: p.description || '',
          variantes: variantes_extraidas
        };
        
        console.log(`✅ Extraído: ${p.productName}`);
        return producto_formateado;
      }
    }
  } catch (e: any) {
    console.error(`🚨 Error con la URL ${url}:`, e.message);
  }
  return null;
}

async function main() {
  const baseUrl = 'https://www.colchasconcord.com.mx';
  console.log("Obteniendo sitemaps de Concord...");
  
  try {
    let productUrls: string[] = [];
    
    // There are 2 product sitemaps
    for (let i = 0; i <= 1; i++) {
      const sitemapUrl = `${baseUrl}/sitemap/product-${i}.xml`;
      console.log(`Fetching ${sitemapUrl}...`);
      const res = await fetch(sitemapUrl);
      if (res.ok) {
        const xml = await res.text();
        const $ = cheerio.load(xml, { xmlMode: true });
        
        $('loc').each((_, el) => {
          const loc = $(el).text().trim();
          if (loc.includes('/p')) {
            productUrls.push(loc);
          }
        });
      }
    }
    
    console.log(`🚀 Se procesarán ${productUrls.length} productos de Concord.`);
    
    const catalogoCompleto: any[] = [];
    
    // Batch processing
    const maxConcurrency = 20;
    for (let i = 0; i < productUrls.length; i += maxConcurrency) {
      const batch = productUrls.slice(i, i + maxConcurrency);
      const promises = batch.map(url => processProduct(url));
      const results = await Promise.all(promises);
      
      for (const res of results) {
        if (res && res.variantes && res.variantes.length > 0) {
          catalogoCompleto.push(res);
        }
      }
      
      // Write incrementally
      await fs.writeFile("catalogo_concord.json", JSON.stringify(catalogoCompleto, null, 4), "utf-8");
      
      // Pause
      
    }

    console.log("🎉 ¡Extracción exitosa! Archivo catalogo_concord.json generado completamente.");
    
  } catch (e) {
    console.error("Error global:", e);
  }
}

main();

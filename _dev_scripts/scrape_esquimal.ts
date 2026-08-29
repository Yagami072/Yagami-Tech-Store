import * as cheerio from "cheerio";
import fs from "fs/promises";

async function getOdooVariantInfo(baseUrl, productTemplateId, productId, combination) {
  const url = new URL("/website_sale/get_combination_info", baseUrl).toString();
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)",
        "X-Requested-With": "XMLHttpRequest",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        method: "call",
        params: {
          product_template_id: productTemplateId,
          product_id: productId,
          add_qty: 1,
          combination: combination,
          parent_combination: []
        }
      })
    });
    const data = await res.json();
    return data.result || {};
  } catch (e) {
    console.error("Error al obtener variante:", e);
    return {};
  }
}

// Helper to generate combinations like itertools.product
function cartesianProduct(arrays) {
  return arrays.reduce((acc, curr) => 
    acc.flatMap(c => curr.map(n => [...c, n])), [[]]
  );
}

async function processProduct(baseUrl, productUrl) {
  console.log(`Procesando: ${productUrl}`);
  try {
    const res = await fetch(productUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)",
      }
    });
    if (!res.ok) throw new Error("Failed to fetch");
    const html = await res.text();
    const $ = cheerio.load(html);

    const titulo = $('h1[itemprop="name"]').text().trim() || "Producto Sin Título";

    const imageUrls = [];
    $('img.product_detail_img').each((i, el) => {
      const imgUrl = $(el).attr('data-zoom-image') || $(el).attr('src');
      if (imgUrl) {
        const fullUrl = new URL(imgUrl, baseUrl).toString();
        if (!imageUrls.includes(fullUrl)) imageUrls.push(fullUrl);
      }
    });

    let productTemplateId, productId;
    try {
      productTemplateId = parseInt($('input[name="product_template_id"]').val());
      productId = parseInt($('input[name="product_id"]').val());
      if (isNaN(productTemplateId) || isNaN(productId)) throw new Error("Invalid IDs");
    } catch (e) {
      console.log(`No se encontraron IDs para ${titulo}`);
      return null;
    }

    const attributes = {};
    const attributeNames = {};

    $('input.js_variant_change').each((i, el) => {
      try {
        const valId = parseInt($(el).val());
        const attrName = $(el).attr('data-attribute_name') || 'Desconocido';
        const valName = $(el).attr('data-value_name') || 'Desconocido';
        
        if (isNaN(valId)) return;

        if (!attributes[attrName]) attributes[attrName] = [];
        if (!attributes[attrName].includes(valId)) attributes[attrName].push(valId);
        
        attributeNames[valId] = valName;
      } catch(e) {}
    });

    const attrArrays = Object.values(attributes);
    let combinations = [];
    if (attrArrays.length > 0) {
      combinations = cartesianProduct(attrArrays);
    } else {
      combinations = [[]]; // Default single combo
    }

    const variantesFormateadas = [];
    let basePrice = "0";

    const maxConcurrency = 3;
    for (let i = 0; i < combinations.length; i += maxConcurrency) {
      const batch = combinations.slice(i, i + maxConcurrency);
      const promises = batch.map(async (combo) => {
        const comboNames = combo.map(id => attributeNames[id]);
        const variantInfo = await getOdooVariantInfo(baseUrl, productTemplateId, productId, combo);
        
        if (variantInfo && Object.keys(variantInfo).length > 0) {
          const precioActual = String(variantInfo.price || 0);
          if (basePrice === "0") basePrice = precioActual;
          const nombreVariante = comboNames.length > 0 ? comboNames.join(" - ") : "Único";

          variantesFormateadas.push({
            tamaño: nombreVariante,
            sku: String(variantInfo.product_id || ''),
            precio_actual: precioActual,
            precio_original: String(variantInfo.list_price || 0),
            peso: "0"
          });
        }
      });
      await Promise.all(promises);
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    return {
      id: "esq_" + String(productTemplateId),
      title: titulo,
      sku: String(productTemplateId),
      price: basePrice,
      images: imageUrls,
      isExternal: true,
      categoria: "Esquimal",
      etiquetas: ["Esquimal"],
      body_html: "",
      variantes: variantesFormateadas
    };

  } catch (e) {
    console.error(`Error al cargar producto:`, e);
    return null;
  }
}

async function main() {
  const baseUrl = 'https://esquimal.mx';
  console.log("Obteniendo sitemap de Esquimal...");
  
  try {
    const res = await fetch(`${baseUrl}/sitemap.xml`);
    const xml = await res.text();
    const $ = cheerio.load(xml, { xmlMode: true });

    let productUrls = [];
    $('loc').each((i, el) => {
      const loc = $(el).text().trim();
      if (loc.includes('/shop/') && !loc.includes('/shop/category/') && loc !== `${baseUrl}/shop/`) {
        productUrls.push(loc);
      }
    });

    // Remove testing limit
    console.log(`Se procesarán ${productUrls.length} productos.`);

    const catalogoCompleto = [];
    for (const url of productUrls) {
      const datos = await processProduct(baseUrl, url);
      if (datos && datos.variantes && datos.variantes.length > 0) {
        catalogoCompleto.push(datos);
      }
    }

    await fs.writeFile("catalogo_esquimal.json", JSON.stringify(catalogoCompleto, null, 4), "utf-8");
    console.log("¡Extracción exitosa! Archivo catalogo_esquimal.json generado.");

  } catch (e) {
    console.error("Error fetching sitemap:", e);
  }
}

main();

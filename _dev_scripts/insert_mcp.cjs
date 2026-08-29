const fs = require('fs');

let code = fs.readFileSync('server.ts', 'utf-8');

// We will insert the ShopifyMCPClient class and the /api/semantic-search endpoint
// right before the end of the server.

const mcpClientCode = `
class ShopifyMCPClient {
  domain;
  constructor(domain) {
    this.domain = domain;
  }
  async init() {}
  async searchCatalog(query, shopId) {
    const lowerQuery = query.toLowerCase();
    const keywords = lowerQuery.split(/\\s+/).filter(Boolean);
    
    // We search the in-memory cached products for speed and simplicity
    const results = cachedExternalProducts.filter(p => {
       const text = (p.title + " " + (p.categoria||"") + " " + (p.etiquetas||[]).join(" ")).toLowerCase();
       return keywords.every(kw => text.includes(kw));
    }).slice(0, 10);
    
    return {
      result: {
        products: results.map(p => ({
          id: p.id,
          title: p.title,
          product_type: p.categoria,
          media: [{ url: p.images?.[0] }],
          url: \`https://\${this.domain}/products/\${p.handle || p.id}\`,
          variants: p.variantes.map(v => ({
            id: v.sku,
            sku: v.sku,
            title: v.tamaño,
            price: { amount: parseFloat(v.precio_actual || "0") * 100 },
            compare_at_price: v.precio_original ? { amount: parseFloat(v.precio_original || "0") * 100 } : null,
            availability: { available: true },
            media: [{ url: p.images?.[0] }],
            url: \`https://\${this.domain}/products/\${p.handle || p.id}\`
          }))
        }))
      }
    };
  }
}
`;

const routeCode = `
  app.post("/api/semantic-search", async (req, res) => {
    const { domain, prompt, shopId } = req.body;
    
    if (!domain || !prompt) {
      return res.status(400).json({ error: "Dominio y prompt requeridos." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "La clave GEMINI_API_KEY no está configurada en el servidor." });
    }

    try {
      const { GoogleGenAI, Type } = await import("@google/genai");
      const ai = new GoogleGenAI({ 
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
      });
      
      const interaction = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: \`El usuario quiere buscar productos en una tienda de blancos y ropa de cama con el siguiente texto: "\${prompt}".\\nAnaliza el contexto y extrae la palabra clave principal de búsqueda. Si menciona colores (ej. rojo), tipos (ej. edredón, sábanas) o características, inclúyelos en la búsqueda. Si la búsqueda es muy compleja, simplifícala a las 2 o 3 palabras clave más fuertes.\`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              searchQuery: {
                type: Type.STRING,
                description: "palabras clave para el buscador"
              }
            }
          }
        }
      });
      
      let intent;
      try {
        const outputText = interaction.text() || '{"searchQuery": ""}';
        intent = JSON.parse(outputText);
      } catch (e) {
        throw new Error("No se pudo interpretar la intención del usuario.");
      }

      const cleanDom = cleanDomain(domain);
      const targetShopId = shopId || (cleanDom.includes("vianney") ? "59695595675" : undefined);
      
      const mcpClient = new ShopifyMCPClient(cleanDom);
      await mcpClient.init();
      
      const result = await mcpClient.searchCatalog(intent.searchQuery, targetShopId);
      
      let mcpData = null;
      if (result && result.result) {
        if (result.result.structuredContent) mcpData = result.result.structuredContent;
        else if (result.result.content && result.result.content[0]) mcpData = result.result.content[0].structuredContent;
        else mcpData = result.result;
      }
      
      if (!mcpData || (!mcpData.products && !mcpData.results)) {
         return res.json({ success: true, aiQuery: intent.searchQuery, results: [] });
      }
      
      const mcpProducts = mcpData.products || mcpData.results;
      const transformedItems = [];
      
      mcpProducts.forEach(prod => {
        const rawId = prod.id || '';
        const prodId = rawId.split('/').pop() || rawId;
        
        if (prod.variants && prod.variants.length > 0) {
          prod.variants.forEach(v => {
            const vRawId = v.id || '';
            const variantId = vRawId.split('/').pop() || vRawId;
            transformedItems.push({
              ID_Producto: prodId,
              ID_Variante: variantId,
              SKU: v.sku || 'N/A',
              Modelo: prod.title || 'Producto',
              Tipo: prod.product_type || 'General',
              Talla: v.title || v.options?.map(o => o.label).join(' ') || 'N/A',
              Precio_MXN: v.price ? (v.price.amount / 100) : 0,
              Precio_Comparacion: v.compare_at_price ? (v.compare_at_price.amount / 100) : null,
              Disponible: v.availability?.available ?? true,
              Imagen_URL: v.media?.[0]?.url || prod.media?.[0]?.url || 'Sin Imagen',
              URL_Producto: v.url || \`https://\${cleanDom}/products/\${prodId}\`
            });
          });
        }
      });

      return res.json({ 
         success: true, 
         aiQuery: intent.searchQuery, 
         results: transformedItems 
       });
    } catch (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
  });
`;

code = code.replace('async function startServer() {', mcpClientCode + '\\nasync function startServer() {');

code = code.replace(
  '// Vite middleware for development',
  routeCode + '\\n  // Vite middleware for development'
);

fs.writeFileSync('server.ts', code);
console.log("Added semantic search route and MCP Client!");

const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf-8');

const targetStr = `  app.post("/api/external/products", async (req, res) => {
    const { domain, collectionHandle } = req.body;
    if (!domain) return res.status(400).json({ error: "No domain provided" });
    try {
      const cleanDom = cleanDomain(domain);
      let url = \`https://\${cleanDom}/products.json?limit=250\`;
      if (collectionHandle) {
        url = \`https://\${cleanDom}/collections/\${collectionHandle}/products.json?limit=250\`;
      }
      
      const response = await fetch(url);
      if (!response.ok) throw new Error(\`HTTP error \${response.status}\`);
      const data = await response.json();
      
      let products = data.products || [];`;

const replacementStr = `  app.post("/api/external/products", async (req, res) => {
    const { domain, collectionHandle, searchQuery } = req.body;
    if (!domain) return res.status(400).json({ error: "No domain provided" });
    try {
      const cleanDom = cleanDomain(domain);
      let products = [];
      
      if (searchQuery && searchQuery.trim() !== "") {
        // Use suggest API for searches to bypass the 250 limit
        const suggestUrl = \`https://\${cleanDom}/search/suggest.json?q=\${encodeURIComponent(searchQuery)}&resources[type]=product\`;
        const suggestRes = await fetch(suggestUrl);
        if (suggestRes.ok) {
          const suggestData = await suggestRes.json();
          const rawProducts = suggestData.resources?.results?.products || [];
          products = rawProducts.map((p: any) => ({
            id: p.id,
            title: p.title,
            handle: p.handle,
            product_type: p.type,
            vendor: p.vendor,
            tags: p.tags,
            images: p.image ? [{ src: p.image }] : [],
            variants: [{
              id: p.id,
              title: "Estándar",
              sku: p.id.toString(),
              price: p.price,
              compare_at_price: p.compare_at_price_max > 0 ? p.compare_at_price_max.toString() : null
            }]
          }));
        }
      } else {
        let url = \`https://\${cleanDom}/products.json?limit=250\`;
        if (collectionHandle) {
          url = \`https://\${cleanDom}/collections/\${collectionHandle}/products.json?limit=250\`;
        }
        const response = await fetch(url);
        if (!response.ok) throw new Error(\`HTTP error \${response.status}\`);
        const data = await response.json();
        products = data.products || [];
      }`;

if(code.includes(targetStr)) {
  code = code.replace(targetStr, replacementStr);
  fs.writeFileSync('server.ts', code);
  console.log("Successfully patched external products API");
} else {
  console.log("Target string not found for external products");
}

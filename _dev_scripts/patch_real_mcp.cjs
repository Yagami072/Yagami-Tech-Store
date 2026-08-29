const fs = require('fs');

let server = fs.readFileSync('server.ts', 'utf-8');

const targetStart = 'class ShopifyMCPClient {';
const targetEnd = '// Vite middleware for development';

const startIndex = server.indexOf(targetStart);
const endIndex = server.indexOf(targetEnd);

if (startIndex === -1 || endIndex === -1) {
  console.log("Could not find targets");
  process.exit(1);
}

const replacement = `export class ShopifyMCPClient {
  domain: string;
  shopId: string;
  storefrontToken: string;
  
  constructor(domain: string) {
    this.domain = domain.replace(/^https?:\\/\\//, '').split('/')[0];
    
    // REGLA ESTRICTA: Solo inyectar estas credenciales si el dominio es Vianney
    if (this.domain.includes('vianney')) {
      this.shopId = "59695595675"; // ID de tienda Vianney
      this.storefrontToken = "e2dcd750c00ff8e6bc826500cc66487d"; // Storefront Token público
    } else {
      this.shopId = "";
      this.storefrontToken = "";
    }
  }

  async searchCatalog(query: string): Promise<any> {
    if (!this.storefrontToken) {
      throw new Error("Búsqueda Semántica no soportada para esta marca. Usa búsqueda estándar.");
    }

    const graphqlQuery = \`
      query searchProducts($query: String!) {
        search(query: $query, types: PRODUCT, first: 15) {
          edges {
            node {
              ... on Product {
                id
                title
                handle
                productType
                variants(first: 10) {
                  edges {
                    node {
                      id
                      title
                      sku
                      price { amount }
                      compareAtPrice { amount }
                      availableForSale
                      image { url }
                    }
                  }
                }
              }
            }
          }
        }
      }
    \`;

    const response = await fetch(\`https://\${this.domain}/api/2024-01/graphql.json\`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": this.storefrontToken,
      },
      body: JSON.stringify({ query: graphqlQuery, variables: { query } }),
    });

    if (!response.ok) throw new Error("Error en la consulta a Shopify.");
    return await response.json();
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;
  
  app.use(express.json());

  // Admin login endpoint
  app.post("/api/admin/login", (req, res) => {
    const { user, password } = req.body;
    // VERY BASIC admin auth
    if (user === process.env.ADMIN_USER && password === process.env.ADMIN_PASSWORD) {
      return res.json({ success: true, token: "admin_token_xyz" });
    }
    return res.status(401).json({ success: false, error: "Credenciales incorrectas" });
  });

  // Proxy to fetch external Shopify collections
  app.post("/api/external/collections", async (req, res) => {
    const { domain } = req.body;
    if (!domain) return res.status(400).json({ error: "No domain provided" });
    try {
      const cleanDom = cleanDomain(domain);
      const url = \`https://\${cleanDom}/collections.json?limit=250\`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(\`HTTP error \${response.status}\`);
      const data = await response.json();
      res.json(data);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Proxy to fetch external Shopify products
  app.post("/api/external/products", async (req, res) => {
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
      
      let products = data.products || [];
      const transformed = [];
      
      for (const p of products) {
        let precio_min = "0";
        if (p.variants && p.variants.length > 0) {
          precio_min = p.variants[0].price || "0";
        }
        
        let imageUrl = null;
        if (p.images && p.images.length > 0) {
          imageUrl = p.images[0].src;
        }

        const cat = normalizeCategory(p.product_type, p.title);
        
        transformed.push({
          id: p.id.toString(),
          title: p.title,
          handle: p.handle,
          categoria: cat,
          marca: p.vendor || "",
          etiquetas: p.tags || [],
          precio_minimo: precio_min,
          images: imageUrl ? [imageUrl] : [],
          variantes: (p.variants || []).map((v: any) => ({
            sku: v.sku || v.id.toString(),
            tamaño: v.title,
            precio_actual: v.price || "0",
            precio_original: v.compare_at_price || null,
          }))
        });
      }

      cachedExternalProducts = transformed;
      res.json({ products: transformed });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Create a new product (mock for now, or just save in memory)
  app.post("/api/products/create", async (req, res) => {
    const { title, category } = req.body;
    
    const { GoogleGenAI, Type } = await import("@google/genai");
    
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    try {
      const interaction = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: \`Genera un producto falso de tipo \${category} que se llame \${title}. Devuelve un JSON.\`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              sku: { type: Type.STRING },
              description: { type: Type.STRING },
              price: { type: Type.NUMBER }
            }
          }
        }
      });
      
      let data;
      try {
        data = JSON.parse(interaction.text || "{}");
      } catch (e) {
        data = {};
      }
      
      const newProduct = {
        id: Math.random().toString(),
        title,
        categoria: category,
        precio_minimo: data.price?.toString() || "0",
        images: ["https://placehold.co/400"],
        etiquetas: [],
        variantes: [
          { sku: data.sku || "N/A", tamaño: "Estándar", precio_actual: data.price?.toString() || "0" }
        ],
        Fecha_Creacion: new Date().toISOString()
      };
      
      cachedExternalProducts.push(newProduct as any);
      res.json({ success: true, product: newProduct });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/semantic-search", async (req, res) => {
    const { domain, prompt } = req.body;
    
    if (!domain || !prompt) {
      return res.status(400).json({ error: "Dominio y prompt requeridos." });
    }

    if (!domain.includes('vianney')) {
       return res.status(400).json({ error: "La búsqueda semántica premium solo está activa para Vianney actualmente." });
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
        contents: \`El usuario busca en una tienda de ropa de cama: "\${prompt}".\\nExtrae la palabra clave principal de búsqueda. Si es compleja, simplifícala a 2 o 3 palabras clave. No añadas nada más, solo el objeto JSON.\`,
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
        const outputText = interaction.text || '{"searchQuery": ""}';
        intent = JSON.parse(outputText);
      } catch (e) {
        intent = { searchQuery: prompt };
      }

      const mcpClient = new ShopifyMCPClient(domain);
      const result = await mcpClient.searchCatalog(intent.searchQuery);
      
      const products = result.data?.search?.edges || [];
      const transformedItems: any[] = [];
      
      products.forEach(({ node: prod }: any) => {
        if (prod.variants?.edges) {
          prod.variants.edges.forEach(({ node: v }: any) => {
             transformedItems.push({
               ID_Producto: prod.id.split('/').pop(),
               ID_Variante: v.id.split('/').pop(),
               SKU: v.sku || 'N/A',
               Modelo: prod.title,
               Tipo: prod.productType || 'General',
               Talla: v.title,
               Precio_MXN: v.price?.amount ? parseFloat(v.price.amount) : 0,
               Precio_Comparacion: v.compareAtPrice?.amount ? parseFloat(v.compareAtPrice.amount) : null,
               Disponible: v.availableForSale,
               Imagen_URL: v.image?.url || 'Sin Imagen',
               URL_Producto: \`https://\${cleanDomain(domain)}/products/\${prod.handle}\`
             });
          });
        }
      });

      return res.json({ 
         success: true, 
         aiQuery: intent.searchQuery, 
         results: transformedItems 
       });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  // Vite middleware for development`;

server = server.slice(0, startIndex) + replacement + server.slice(endIndex + targetEnd.length);

fs.writeFileSync('server.ts', server);

console.log("Successfully replaced ShopifyMCPClient and api endpoints");

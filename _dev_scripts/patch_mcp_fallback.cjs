const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf-8');

const targetMethod = `  async searchCatalog(query: string): Promise<any> {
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
  }`;

const replacementMethod = `  async searchCatalog(query: string): Promise<any> {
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

    try {
      const response = await fetch(\`https://\${this.domain}/api/2024-01/graphql.json\`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Storefront-Access-Token": this.storefrontToken,
        },
        body: JSON.stringify({ query: graphqlQuery, variables: { query } }),
      });

      if (!response.ok) throw new Error("Error en la consulta a Shopify.");
      const data = await response.json();
      
      if (data.errors) {
         console.warn("GraphQL error:", data.errors);
         throw new Error(data.errors[0]?.extensions?.code || "GraphQL Error");
      }
      return data;
    } catch (e: any) {
      console.warn("Fallback to suggest.json because GraphQL failed:", e.message);
      // FALLBACK TO search/suggest.json
      const suggestUrl = \`https://\${this.domain}/search/suggest.json?q=\${encodeURIComponent(query)}&resources[type]=product\`;
      const suggestRes = await fetch(suggestUrl);
      const suggestData = await suggestRes.json();
      
      const products = suggestData.resources?.results?.products || [];
      const edges = products.map((p: any) => {
        return {
          node: {
            id: p.id.toString(),
            title: p.title,
            handle: p.handle,
            productType: p.type || "General",
            variants: {
              edges: [
                {
                  node: {
                    id: p.id.toString() + "-var",
                    title: "Estándar",
                    sku: p.id.toString(),
                    price: { amount: p.price },
                    compareAtPrice: p.compare_at_price_max > 0 ? { amount: p.compare_at_price_max } : null,
                    availableForSale: p.available,
                    image: p.image ? { url: p.image } : null
                  }
                }
              ]
            }
          }
        };
      });
      
      return { data: { search: { edges } } };
    }
  }`;

if(code.includes(targetMethod)) {
  code = code.replace(targetMethod, replacementMethod);
  fs.writeFileSync('server.ts', code);
  console.log("Successfully added fallback to searchCatalog");
} else {
  console.log("Target method not found in server.ts");
}

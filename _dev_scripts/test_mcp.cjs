

const query = `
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
`;

fetch(`https://vianney.com.mx/api/2024-01/graphql.json`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-Shopify-Storefront-Access-Token": "e2dcd750c00ff8e6bc826500cc66487d",
  },
  body: JSON.stringify({ query, variables: { query: "novo" } }),
}).then(res => res.json()).then(data => {
  console.log("Found edges:", data.data?.search?.edges?.length);
  if (data.data?.search?.edges?.length > 0) {
    console.log("First item:", data.data.search.edges[0].node.title);
  }
}).catch(console.error);

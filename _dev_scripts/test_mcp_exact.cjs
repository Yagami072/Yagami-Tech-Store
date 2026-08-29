const graphqlQuery = `
      query searchProducts($query: String!) {
        search(query: $query, types: PRODUCT, first: 15) {
          edges {
            node {
              ... on Product {
                title
              }
            }
          }
        }
      }
`;

fetch(`https://catalogo-vianney.myshopify.com/api/2024-01/graphql.json`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-Shopify-Storefront-Access-Token": "e2dcd750c00ff8e6bc826500cc66487d",
  },
  body: JSON.stringify({ query: graphqlQuery, variables: { query: "novo" } }),
}).then(res => res.text()).then(console.log).catch(console.error);

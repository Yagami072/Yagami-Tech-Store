fetch(`https://vianney.com.mx/api/graphql`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-Shopify-Storefront-Access-Token": "e2dcd750c00ff8e6bc826500cc66487d",
  },
  body: JSON.stringify({ query: `query searchProducts($query: String!) { search(query: $query, types: PRODUCT, first: 15) { edges { node { ... on Product { title } } } } }`, variables: { query: "novo" } }),
}).then(res => res.json()).then(data => {
  console.log(JSON.stringify(data, null, 2));
});

const fetch = require('node-fetch');

const query = `
{
  product(handle: "cobertor-ligero-catania") {
    variants(first: 1) {
      edges {
        node {
          quantityAvailable
          availableForSale
        }
      }
    }
  }
}
`;

fetch("https://vianney.com.mx/api/2024-01/graphql.json", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-Shopify-Storefront-Access-Token": "e2dcd750c00ff8e6bc826500cc66487d"
  },
  body: JSON.stringify({ query })
}).then(r => r.json()).then(console.log).catch(console.error);

const query = `
{
  product(handle: "cobertor-ligero-catania") {
    variants(first: 1) {
      edges {
        node {
          storeAvailability(first: 10) {
            edges {
              node {
                available
                pickUpTime
                location {
                  name
                  address {
                    address1
                    city
                  }
                }
              }
            }
          }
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
}).then(r => r.json()).then(d => console.log(JSON.stringify(d, null, 2))).catch(console.error);

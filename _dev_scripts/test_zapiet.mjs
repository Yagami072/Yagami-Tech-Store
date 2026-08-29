const variantId = "44053913075931";
const shop = "vianney-mexico.myshopify.com";
fetch(`https://api.zapiet.com/v1/inventory?shop=${shop}&variants=${variantId}`)
  .then(r => r.text())
  .then(console.log)
  .catch(console.error);

fetch(`https://vianney.com.mx/apps/store-pickup/api/inventory?shop=${shop}&variant_id=${variantId}`)
  .then(r => r.text())
  .then(t => console.log("Local Zapiet:", t.substring(0,200)))
  .catch(console.error);

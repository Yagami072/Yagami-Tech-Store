const variantId = "44053913075931";
fetch('https://vianney.com.mx/cart/add.js', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    items: [{
      id: variantId,
      quantity: 1,
      properties: {
        "_Pickup-Location": "QUERETARO ZARAGOZA"
      }
    }]
  })
})
.then(r => r.json())
.then(d => {
  console.log("Add 1:", d.items ? "Success" : d);
})
.catch(console.error);

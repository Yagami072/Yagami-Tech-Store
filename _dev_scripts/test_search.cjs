
fetch('https://vianney.com.mx/products.json?limit=250&q=novo')
  .then(res => res.json())
  .then(data => console.log("q=novo returned", data.products.length));

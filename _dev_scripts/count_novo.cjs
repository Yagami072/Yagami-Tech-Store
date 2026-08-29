
fetch('http://localhost:3000/api/products')
  .then(res => res.json())
  .then(data => {
     const novo = data.filter(p => p.title.toLowerCase().includes('novo'));
     console.log("Found NOVO:", novo.length);
  });

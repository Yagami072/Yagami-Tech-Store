fetch('http://localhost:3000/api/products')
  .then(res => res.json())
  .then(data => {
     const res = data.filter(p => p.title.toLowerCase().includes('rojo'));
     console.log("Titles with rojo:");
     res.forEach(p => console.log(p.title));
  });

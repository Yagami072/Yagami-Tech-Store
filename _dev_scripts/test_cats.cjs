fetch('http://localhost:3000/api/products').then(res => res.json()).then(data => {
  const cats = {};
  data.forEach(p => { cats[p.categoria] = (cats[p.categoria] || 0) + 1 });
  console.log(cats);
});

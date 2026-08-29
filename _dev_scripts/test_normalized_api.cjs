async function run() {
    const res = await fetch("http://localhost:3000/api/products");
    const products = await res.json();
    let categories = new Set();
    products.forEach(p => {
        categories.add(p.categoria);
    });
    console.log(Array.from(categories).sort().join('\n'));
}
run();

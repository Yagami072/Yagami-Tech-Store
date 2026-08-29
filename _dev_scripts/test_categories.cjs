async function run() {
    const res = await fetch("http://localhost:3000/api/products");
    const products = await res.json();
    const categories = new Set();
    products.forEach(p => {
        if (p.categoria) {
            categories.add(p.categoria);
        }
    });
    console.log(Array.from(categories).sort().join('\n'));
}
run();

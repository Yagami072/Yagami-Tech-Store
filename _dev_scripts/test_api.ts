import fetch from "node-fetch";
async function run() {
    const res = await fetch("https://concordmx.vtexcommercestable.com.br/api/catalog_system/pub/products/search?fq=productId:6");
    const data = await res.json();
    console.log(JSON.stringify(data[0].items[0], null, 2));
}
run();

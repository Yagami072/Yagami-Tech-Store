import fetch from "node-fetch";
async function run() {
    const res = await fetch("https://concordmx.vtexcommercestable.com.br/api/catalog_system/pub/products/search?fq=productId:6");
    const data = await res.json();
    const item = data[0].items[0];
    
    console.log("item.variations:", JSON.stringify(item.variations, null, 2));
    console.log("item.Tamaño:", JSON.stringify(item["Tamaño"], null, 2));
    console.log("item.Talla:", JSON.stringify(item["Talla"], null, 2));
}
run();

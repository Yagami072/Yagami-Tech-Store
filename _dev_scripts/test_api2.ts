import fetch from "node-fetch";
async function run() {
    const res = await fetch("https://concordmx.vtexcommercestable.com.br/api/catalog_system/pub/products/search?fq=productId:6");
    const data = await res.json();
    const item = data[0].items[0];
    
    console.log("item.name:", item.name);
    console.log("item.nameComplete:", item.nameComplete);
    console.log("item.complementName:", item.complementName);
    console.log("item.Talla:", item.Talla);
    console.log("item attributes:");
    
    // Check all top level keys of item
    for (const key of Object.keys(item)) {
        if (typeof item[key] === 'string' || typeof item[key] === 'number') {
           console.log(`  ${key}: ${item[key]}`);
        } else if (Array.isArray(item[key])) {
            console.log(`  ${key} (Array, length ${item[key].length})`);
            if (key === 'Talla' || key === 'Tamaño') {
                console.log(`    ${item[key]}`);
            }
        }
    }
}
run();

import fetch from "node-fetch";
async function run() {
    const res = await fetch("https://concordmx.vtexcommercestable.com.br/api/catalog_system/pub/products/search?fq=productId:6");
    const data = await res.json();
    for (const item of data[0].items) {
        let sizeName = item.name;
        if (item.variations && item.variations.length > 0) {
            const variationValues = item.variations.map(varName => {
                if (item[varName] && item[varName].length > 0) {
                    return item[varName][0];
                }
                return null;
            }).filter(Boolean);
            if (variationValues.length > 0) {
                sizeName = variationValues.join(" - ");
            }
        }
        console.log(`SKU: ${item.itemId}, sizeName: ${sizeName}`);
    }
}
run();

import fetch from "node-fetch";

async function run() {
    const res = await fetch("https://elefantito.com/products/edredon-ultrasonico-arona");
    const html = await res.text();
    console.log("HTML length:", html.length);
    
    // check for shopify variant json
    const match = html.match(/var meta = (.*?);/);
    if (match) {
        console.log("Meta found");
    }
    
    // check for window.ShopifyAnalytics
    const saMatch = html.match(/window\.ShopifyAnalytics = window\.ShopifyAnalytics \|\| {};[\s\S]*?window\.ShopifyAnalytics\.meta = (.*?);/);
    if (saMatch) {
       console.log("ShopifyAnalytics.meta found");
       // console.log(saMatch[1].substring(0, 500));
    }
    
    // check for application/json for variants
    // <script type="application/json" data-product-json>
    const jsonMatch = html.match(/<script type="application\/json".*?>([\s\S]*?)<\/script>/g);
    if (jsonMatch) {
       console.log(`Found ${jsonMatch.length} json scripts`);
       for (const script of jsonMatch) {
           if (script.includes('"variants":')) {
               console.log("Found variants in script!");
               // extract JSON
               const parsed = JSON.parse(script.replace(/<script type="application\/json".*?>/, '').replace(/<\/script>/, '').trim());
               console.log("Variants count:", parsed.variants?.length);
               if (parsed.variants && parsed.variants.length > 0) {
                   console.log("First variant:", JSON.stringify(parsed.variants[0], null, 2));
               }
           }
       }
    }
}

run();

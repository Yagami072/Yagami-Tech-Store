import * as cheerio from "cheerio";
import fetch from "node-fetch";

async function run() {
    const url = "https://elefantito.com/products/edredon-ultrasonico-arona";
    const res = await fetch(url);
    const html = await res.text();
    const slug = url.split('/').pop() || "";
    
    const nextDataMatch = html.match(/self\.__next_f\.push\(\[1,"(.*?)(\\n)?"\]\)/g);
    let fullJsonStr = "";
    if (nextDataMatch) {
        for (const m of nextDataMatch) {
            const innerMatch = m.match(/self\.__next_f\.push\(\[1,"(.*?)(?:\\n)?"\]\)/);
            if (innerMatch) {
                let str = innerMatch[1];
                try {
                    fullJsonStr += JSON.parse('"' + str + '"');
                } catch (e) {}
            }
        }
    }
    
    let productObj: any = null;
    let idx = fullJsonStr.indexOf(`{"slug":"${slug}"`);
    if (idx !== -1) {
        let braceCount = 0;
        let endIdx = -1;
        for (let i = idx; i < fullJsonStr.length; i++) {
            if (fullJsonStr[i] === '{') braceCount++;
            else if (fullJsonStr[i] === '}') {
                braceCount--;
                if (braceCount === 0) {
                    endIdx = i;
                    break;
                }
            }
        }
        if (endIdx !== -1) {
            const jsonStr = fullJsonStr.substring(idx, endIdx + 1);
            try {
                productObj = JSON.parse(jsonStr);
            } catch (e) {
                console.error("Parse error", e);
            }
        }
    }
    
    if (productObj) {
        console.log("Title:", productObj.title);
        
        let images = [];
        if (productObj.image && productObj.image.src) {
            images.push("https://elefantito.com" + productObj.image.src);
        }
        
        let variants = [];
        if (productObj.variants && productObj.attributeSummary) {
            // Find the size attribute, usually "Tamaño" or the first one
            const sizeAttr = productObj.attributeSummary.find((a: any) => a.name === "Tamaño") || productObj.attributeSummary[0];
            const sizeValues = sizeAttr ? sizeAttr.values.map((v: any) => v.label) : [];
            
            for (let i = 0; i < productObj.variants.length; i++) {
                const v = productObj.variants[i];
                let sizeName = sizeValues[i] || "Único";
                
                variants.push({
                    tamaño: sizeName,
                    sku: v.id,
                    precio_actual: String((v.priceCentavos || 0) / 100),
                    precio_original: v.compareAtCentavos ? String(v.compareAtCentavos / 100) : String((v.priceCentavos || 0) / 100),
                    peso: "0"
                });
            }
        } else if (productObj.basePriceCentavos) {
            variants.push({
                tamaño: "Único",
                sku: slug,
                precio_actual: String(productObj.basePriceCentavos / 100),
                precio_original: String(productObj.basePriceCentavos / 100),
                peso: "0"
            });
        }
        
        console.log("Variants:", variants);
    }
}
run();

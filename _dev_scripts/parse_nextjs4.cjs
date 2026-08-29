const fs = require('fs');
const html = fs.readFileSync('elef.html', 'utf8');

// The product data is loaded via a react hydration script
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

// Just match {"slug":"...", "variants":[...], "attributeSummary":[...]}
// We can find the object that has "slug":"<slug>" and grab everything until "seo": or something similar.
const prodRegex = /\{"slug":"edredon-ultrasonico-arona","title".*?"attributeSummary":\[.*?\]\}/g;
const prodMatch = fullJsonStr.match(prodRegex);

if (prodMatch) {
    for (const p of prodMatch) {
        // try to parse
        try {
            const parsed = JSON.parse(p + "}"); // The regex stopped at ']', so add '}'
            console.log(parsed.title);
            console.log(parsed.variants);
            console.log(parsed.attributeSummary);
        } catch (e) {
            // maybe it was perfectly matched or needs more
            // let's just parse the fullJsonStr roughly
        }
    }
}
// An easier way to extract JSON from a JS string:
let idx = fullJsonStr.indexOf('{"slug":"edredon-ultrasonico-arona"');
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
            const obj = JSON.parse(jsonStr);
            console.log("Success!");
            console.log("Variants:", obj.variants);
            console.log("Attr:", JSON.stringify(obj.attributeSummary));
        } catch (e) {
            console.log("Failed parsing:", e.message);
        }
    }
}


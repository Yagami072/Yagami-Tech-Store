const fs = require('fs');
const html = fs.readFileSync('elef.html', 'utf8');

// The product data is loaded via a react hydration script
// Usually like {"slug":"edredon-ultrasonico-arona","title":"Edredón Ultrasónico Arona",...}
const regex = /\\"slug\\":\\".*?\\",\\"title\\":\\".*?\\",.*?(?=\\"\}\])/g;

// Let's decode the __next_f strings and parse them
const nextDataMatch = html.match(/self\.__next_f\.push\(\[1,"(.*?)(\\n)?"\]\)/g);
let fullJsonStr = "";
if (nextDataMatch) {
    for (const m of nextDataMatch) {
        // extract the string inside [1, "STRING"]
        const innerMatch = m.match(/self\.__next_f\.push\(\[1,"(.*?)(?:\\n)?"\]\)/);
        if (innerMatch) {
            let str = innerMatch[1];
            // unescape
            try {
                const parsedStr = JSON.parse('"' + str + '"');
                fullJsonStr += parsedStr;
            } catch (e) {}
        }
    }
}

// Now search in fullJsonStr
// find: {"slug":"edredon-ultrasonico-arona", ... "attributeSummary":...}
const prodMatch = fullJsonStr.match(/\{"slug":"edredon-ultrasonico-arona","title":"(.*?)"[\s\S]*?"variants":(\[.*?\]),"attributeSummary":(\[.*?\])/);
if (prodMatch) {
    console.log("Title:", prodMatch[1]);
    console.log("Variants:", JSON.parse(prodMatch[2]));
    console.log("Attributes:", JSON.parse(prodMatch[3]));
}


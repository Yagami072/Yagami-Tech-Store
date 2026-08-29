const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf-8');

const target = `    cachedExternalProducts = allExternal;
    externalProductsFetched = true;
    return allExternal;`;

const replacement = `    for (const p of allExternal) {
      p.categoria = normalizeCategory(p.categoria, p.title);
    }
    cachedExternalProducts = allExternal;
    externalProductsFetched = true;
    return allExternal;`;

if(code.includes(target)) {
    code = code.replace(target, replacement);
    fs.writeFileSync('server.ts', code);
    console.log("Patched server.ts correctly");
} else {
    console.log("Could not find target");
}

const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf-8');

const targetStr = `  app.use(express.json());`;

const newStr = `  app.use(express.json());

  app.get("/api/products", async (req, res) => {
    try {
      if (typeof getExternalProducts === "function") {
        const p = await getExternalProducts();
        res.json(p);
      } else {
        res.status(500).json({ error: "getExternalProducts no está definido" });
      }
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });`;

if(code.includes(targetStr)) {
  code = code.replace(targetStr, newStr);
  fs.writeFileSync('server.ts', code);
  console.log("Successfully added back /api/products");
} else {
  console.log("Target string not found in server.ts");
}

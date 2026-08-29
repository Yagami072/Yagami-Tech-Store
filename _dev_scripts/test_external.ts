import fs from "fs/promises";
import path from "path";

async function run() {
  const allExternal = [];
  try {
    const concordData = await fs.readFile(path.join(process.cwd(), "catalogo_concord.json"), "utf-8");
    const concordProducts = JSON.parse(concordData);
    for (const p of concordProducts) {
      p.marca = "Concord";
    }
    allExternal.push(...concordProducts);
    console.log("Concord count:", concordProducts.length);
  } catch (e: any) {
    console.log("Could not load catalogo_concord.json", e.message);
  }
}
run();

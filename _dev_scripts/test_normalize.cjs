function normalizeCategory(cat, title) {
    let str = ((cat || "") + " " + (title || "")).toLowerCase();
    // removing accents
    str = str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    if (str.includes("edredon") || str.includes("edrecolcha") || str.includes("duvet") || str.includes("coordinado de edredon")) return "Edredones";
    if (str.includes("cobertor") || str.includes("cobija") || str.includes("frazada") || str.includes("manta")) return "Cobertores y Frazadas";
    if (str.includes("colcha")) return "Colchas";
    if (str.includes("sabana")) return "Sábanas";
    if (str.includes("cortina")) return "Cortinas";
    if (str.includes("almohada")) return "Almohadas";
    if (str.includes("cojin")) return "Cojines";
    if (str.includes("toalla")) return "Toallas";
    if (str.includes("bata") || str.includes("pijama") || str.includes("hoodie") || str.includes("salida de bano")) return "Ropa de Dormir y Baño";
    if (str.includes("sala") || str.includes("sillon") || str.includes("silla") || str.includes("cubresala") || str.includes("cubre sala")) return "Fundas y Protectores de Sala";
    if (str.includes("colchon") || str.includes("rodapie")) return "Protectores de Colchón";
    if (str.includes("mantel") || str.includes("camino de mesa") || str.includes("cocina")) return "Cocina y Comedor";
    if (str.includes("cuadro") || str.includes("espejo") || str.includes("decorati") || str.includes("adorno") || str.includes("iluminacion") || str.includes("luces") || str.includes("vela")) return "Decoración";
    if (str.includes("bano") || str.includes("tapete")) return "Baño";
    if (str.includes("bebe") || str.includes("baby") || str.includes("bautizo")) return "Bebé";
    
    return "Otros";
}

async function run() {
    const res = await fetch("http://localhost:3000/api/products");
    const products = await res.json();
    const categories = new Set();
    products.forEach(p => {
        const norm = normalizeCategory(p.categoria, p.title);
        categories.add(norm);
    });
    console.log(Array.from(categories).sort().join('\n'));
}
run();

function normalizeCategory(cat, title) {
    let str = ((cat || "") + " " + (title || "")).toLowerCase();
    str = str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    if (str.includes("edredon") || str.includes("edrecolcha") || str.includes("duvet") || str.includes("coordinado de edredon")) return "Edredones";
    if (str.includes("colcha")) return "Colchas";
    if (str.includes("cobertor") || str.includes("cobija") || str.includes("frazada") || str.includes("manta") || str.includes("sleep bag")) return "Cobertores y Frazadas";
    if (str.includes("sabana") || str.includes("sabanita")) return "Sábanas";
    if (str.includes("almohada")) return "Almohadas";
    if (str.includes("rodapie")) return "Sábanas";
    if (str.includes("cojin") || str.includes("cojín")) return "Cojines y Fundas";
    if (str.includes("funda")) {
        if (str.includes("sillon") || str.includes("sala") || str.includes("elastica")) return "Fundas y Protectores de Sala";
        if (str.includes("colchon")) return "Protectores de Colchón";
        if (str.includes("almohada")) return "Almohadas";
        return "Cojines y Fundas"; 
    }
    
    if (str.includes("cortina") || str.includes("sujetador")) return "Cortinas";
    if (str.includes("toalla")) return "Toallas";
    if (str.includes("bata") || str.includes("pijama") || str.includes("hoodie") || str.includes("salida de bano") || str.includes("body")) return "Ropa de Dormir y Baño";
    if (str.includes("sala") || str.includes("sillon") || str.includes("silla") || str.includes("cubresala") || str.includes("cubre sala")) return "Fundas y Protectores de Sala";
    if (str.includes("colchon") || str.includes("protector excellence")) return "Protectores de Colchón";
    if (str.includes("bano") || str.includes("tapete")) return "Baño";
    if (str.includes("bebe") || str.includes("baby") || str.includes("bautizo") || str.includes("infantil") || str.includes("cuna")) return "Bebé e Infantil";
    if (str.includes("mantel") || str.includes("camino de mesa") || str.includes("cocina") || str.includes("sarten") || str.includes("cuchillo") || str.includes("cubierto") || str.includes("escurridor") || str.includes("olla") || str.includes("cacerola") || str.includes("taza") || str.includes("vaso") || str.includes("plato") || str.includes("contenedor") || str.includes("molde") || str.includes("botanero") || str.includes("espatula") || str.includes("servilletero") || str.includes("salero") || str.includes("lunch") || str.includes("comal") || str.includes("vaporera") || str.includes("hielera") || str.includes("bateria")) return "Cocina y Comedor";
    if (str.includes("cuadro") || str.includes("espejo") || str.includes("decoraci") || str.includes("decorati") || str.includes("adorno") || str.includes("iluminacion") || str.includes("luces") || str.includes("vela") || str.includes("portarretrato") || str.includes("figura") || str.includes("lampara") || str.includes("florero") || str.includes("maceta") || str.includes("difusor")) return "Decoración";
    if (str.includes("organiza") || str.includes("closet") || str.includes("zapatera") || str.includes("perchero") || str.includes("librero") || str.includes("repisa") || str.includes("cesta") || str.includes("caja") || str.includes("mueble")) return "Organización";
    if (str.includes("mop") || str.includes("escoba") || str.includes("limpiador") || str.includes("limpia") || str.includes("cepillo") || str.includes("fibra") || str.includes("jabon") || str.includes("trapeador") || str.includes("trapo")) return "Limpieza";
    if (str.includes("afiliacion") || str.includes("catalogo") || str.includes("kit")) return "Catálogos y Afiliación";

    // specific ones seen before:
    if (str.includes("mascota") || str.includes("perro")) return "Mascotas";
    if (str.includes("bolsa") || str.includes("maleta") || str.includes("mochila") || str.includes("bag")) return "Mochilas y Maletas";
    if (str.includes("ejercicio") || str.includes("liga") || str.includes("bascula") || str.includes("cuerda")) return "Deportes";
    if (str.includes("audifonos") || str.includes("bocina") || str.includes("cable") || str.includes("celular")) return "Electrónica";
    if (str.includes("ventilador") || str.includes("mosquitero") || str.includes("sombrilla") || str.includes("paraguas")) return "Hogar y Accesorios";

    return "Hogar y Accesorios";
}

async function run() {
    const res = await fetch("http://localhost:3000/api/products");
    const products = await res.json();
    let count = 0;
    products.forEach(p => {
        const norm = normalizeCategory(p.categoria, p.title);
        if (norm === "Hogar y Accesorios") {
            console.log(p.title);
            count++;
        }
    });
    console.log("Total:", count);
}
run();

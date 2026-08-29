function normalizeCategory(cat, title) {
    let str = ((cat || "") + " " + (title || "")).toLowerCase();
    str = str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    if (str.includes("edredon") || str.includes("edrecolcha") || str.includes("duvet") || str.includes("coordinado de edredon") || str.includes("cuadrante")) return "Edredones";
    if (str.includes("colcha")) return "Colchas";
    if (str.includes("cobertor") || str.includes("cobija") || str.includes("frazada") || str.includes("manta") || str.includes("sleep bag") || str.includes("capa")) return "Cobertores y Frazadas";
    if (str.includes("sabana") || str.includes("sabanita") || str.includes("rodapie")) return "Sábanas";
    if (str.includes("almohada")) return "Almohadas";
    if (str.includes("cojin") || str.includes("cojín")) return "Cojines y Fundas";
    if (str.includes("funda")) {
        if (str.includes("sillon") || str.includes("sala") || str.includes("elastica") || str.includes("lavadora")) return "Fundas y Protectores";
        if (str.includes("colchon")) return "Protectores de Colchón";
        if (str.includes("almohada")) return "Almohadas";
        return "Cojines y Fundas"; 
    }
    
    if (str.includes("cortina") || str.includes("sujetador") || str.includes("tubo") || str.includes("terminal")) return "Cortinas";
    if (str.includes("toalla")) return "Toallas";
    if (str.includes("bata") || str.includes("pijama") || str.includes("hoodie") || str.includes("salida de bano") || str.includes("body") || str.includes("antifaz") || str.includes("brasier")) return "Ropa de Dormir y Baño";
    if (str.includes("sala") || str.includes("sillon") || str.includes("cubresala") || str.includes("cubre sala") || str.includes("protect") && !str.includes("colchon")) return "Fundas y Protectores";
    if (str.includes("colchon") || str.includes("protector excellence")) return "Protectores de Colchón";
    if (str.includes("bano") || str.includes("tapete") || str.includes("jabon") || str.includes("regadera")) return "Baño";
    
    // Bebé
    if (str.includes("bebe") || str.includes("baby") || str.includes("bautizo") || str.includes("infantil") || str.includes("cuna") || str.includes("carriola") || str.includes("bacinica")) return "Bebé e Infantil";
    
    // Cocina
    if (str.includes("mantel") || str.includes("camino de mesa") || str.includes("cocina") || str.includes("sarten") || str.includes("cuchillo") || str.includes("cubierto") || str.includes("escurridor") || str.includes("olla") || str.includes("cacerola") || str.includes("taza") || str.includes("vaso") || str.includes("plato") || str.includes("contenedor") || str.includes("molde") || str.includes("botanero") || str.includes("espatula") || str.includes("servilletero") || str.includes("salero") || str.includes("lunch") || str.includes("comal") || str.includes("vaporera") || str.includes("hielera") || str.includes("bateria") || str.includes("termo") || str.includes("botella") || str.includes("lonchera") || str.includes("vajilla") || str.includes("huevera") || str.includes("picador") || str.includes("mandil") || str.includes("bowl")) return "Cocina y Comedor";
    
    // Decoración
    if (str.includes("cuadro") || str.includes("espejo") || str.includes("decoraci") || str.includes("decorati") || str.includes("adorno") || str.includes("iluminacion") || str.includes("luces") || str.includes("vela") || str.includes("portarretrato") || str.includes("figura") || str.includes("lampara") || str.includes("florero") || str.includes("maceta") || str.includes("difusor") || str.includes("navidad") || str.includes("navide") || str.includes("esfera") || str.includes("arbol") || str.includes("panel")) return "Decoración";
    
    // Muebles y Organización
    if (str.includes("organiza") || str.includes("closet") || str.includes("zapatera") || str.includes("perchero") || str.includes("librero") || str.includes("repisa") || str.includes("cesta") || str.includes("cesto") || str.includes("caja") || str.includes("mueble") || str.includes("puff") || str.includes("banco") || str.includes("asiento") || str.includes("mesa") || str.includes("silla")) return "Muebles y Organización";
    
    // Limpieza
    if (str.includes("mop") || str.includes("escoba") || str.includes("limpiador") || str.includes("limpia") || str.includes("cepillo") || str.includes("fibra") || str.includes("trapeador") || str.includes("trapo")) return "Limpieza";
    
    // Electrodomésticos y Clima
    if (str.includes("ventilador") || str.includes("calentador") || str.includes("plancha") || str.includes("secador") || str.includes("estilizador") || str.includes("rizador") || str.includes("foco") || str.includes("proyector")) return "Electrodomésticos";

    if (str.includes("afiliacion") || str.includes("catalogo") || str.includes("kit")) return "Catálogos y Afiliación";

    if (str.includes("mascota") || str.includes("perro") || str.includes("gato") || str.includes("arenero")) return "Mascotas";
    if (str.includes("bolsa") || str.includes("maleta") || str.includes("mochila") || str.includes("bag")) return "Mochilas y Maletas";
    if (str.includes("ejercicio") || str.includes("liga") || str.includes("bascula") || str.includes("cuerda")) return "Deportes";
    if (str.includes("audifonos") || str.includes("bocina") || str.includes("cable") || str.includes("celular")) return "Electrónica";
    if (str.includes("mosquitero") || str.includes("sombrilla") || str.includes("paraguas") || str.includes("impermeable")) return "Hogar y Accesorios";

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
    console.log("Total Hogar y Accesorios:", count);
}
run();

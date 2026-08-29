import fetch from "node-fetch";

async function run() {
    const res = await fetch("https://www.elefantito.mx/products/edredon-ultrasonico-arona.js");
    const data = await res.json();
    console.log(JSON.stringify(data.variants, null, 2));
}

run();

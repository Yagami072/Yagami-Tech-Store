const str = "Edredón Neo Rojo";
const query = "edredon rojo";

const stripAccents = (s) => s ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase() : "";

const queryLower = stripAccents(query);
const terms = queryLower.split(/\s+/).filter(Boolean);

const isMatch = terms.every(term => 
  stripAccents(str).includes(term)
);

console.log("Match:", isMatch);

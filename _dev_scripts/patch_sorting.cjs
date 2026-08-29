const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const target = `    if (sortBy === "price-asc") {
      result.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "name-desc") {
      result.sort((a, b) => b.title.localeCompare(a.title));
    }`;

const replacement = `    if (sortBy === "price-asc") {
      result.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "name-desc") {
      result.sort((a, b) => b.title.localeCompare(a.title));
    } else {
      // Por defecto, ordenar por los más recientes primero usando Fecha_Creacion
      result.sort((a, b) => {
        const dateA = a.Fecha_Creacion ? new Date(a.Fecha_Creacion).getTime() : 0;
        const dateB = b.Fecha_Creacion ? new Date(b.Fecha_Creacion).getTime() : 0;
        return dateB - dateA; // Descendente (más reciente primero)
      });
    }`;

code = code.replace(target, replacement);
fs.writeFileSync('src/App.tsx', code);
console.log("PATCHED default sorting logic");

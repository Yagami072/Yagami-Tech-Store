const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const target = `    } else {
      // Por defecto, ordenar por los más recientes primero usando Fecha_Creacion
      result.sort((a, b) => {
        const dateA = a.Fecha_Creacion ? new Date(a.Fecha_Creacion).getTime() : 0;
        const dateB = b.Fecha_Creacion ? new Date(b.Fecha_Creacion).getTime() : 0;
        return dateB - dateA; // Descendente (más reciente primero)
      });
    }`;

const replacement = `    } else {
      // Por defecto, ordenar por los más recientes primero usando Fecha_Creacion
      result.sort((a, b) => {
        const dateA = a.Fecha_Creacion ? new Date(a.Fecha_Creacion).getTime() : 0;
        const dateB = b.Fecha_Creacion ? new Date(b.Fecha_Creacion).getTime() : 0;
        if (dateB !== dateA) {
          return dateB - dateA; // Descendente (más reciente primero)
        }
        // Fallback a orden alfabético si tienen la misma fecha o ninguna
        return a.title.localeCompare(b.title);
      });
    }`;

code = code.replace(target, replacement);
fs.writeFileSync('src/App.tsx', code);
console.log("PATCHED sorting fallback");

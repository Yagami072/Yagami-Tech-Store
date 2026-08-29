const htmlDesc = `<p>Características Principales:</p><ul><li>Segunda vista gris</li><li>Superficie esponjosa</li></ul><p>Beneficios:</p><ul><li>Sensación acogedora</li></ul>`;

let plainTextDesc = htmlDesc
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<\/li>/gi, '\n')
    .replace(/<li>/gi, '   \'   ')
    .replace(/<[^>]*>?/gm, '')
    .trim()
    .replace(/\n{3,}/g, '\n\n');
console.log(plainTextDesc);

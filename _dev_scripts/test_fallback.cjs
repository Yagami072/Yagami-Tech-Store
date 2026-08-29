const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf-8');

const targetStr = `      const interaction = await (ai as any).interactions.create({
        model: "gemini-3.7-flash",
        input: \`El usuario busca en una tienda de ropa de cama: "\${prompt}".\\nExtrae la palabra clave principal de búsqueda. Si es compleja, simplifícala a 2 o 3 palabras clave.\`,
        response_format: {
          type: Type.OBJECT,
          properties: {
            searchQuery: {
              type: Type.STRING,
              description: "palabras clave para el buscador"
            }
          }
        }
      });
      
      let intent;
      try {
        const outputText = interaction.output_text || '{"searchQuery": ""}';
        intent = JSON.parse(outputText);
      } catch (e) {
        intent = { searchQuery: prompt };
      }`;

const newStr = `      let intent = { searchQuery: prompt };
      try {
        const interaction = await (ai as any).interactions.create({
          model: "gemini-3.7-flash",
          input: \`El usuario busca en una tienda de ropa de cama: "\${prompt}".\\nExtrae la palabra clave principal de búsqueda. Si es compleja, simplifícala a 2 o 3 palabras clave.\`,
          response_format: {
            type: Type.OBJECT,
            properties: {
              searchQuery: {
                type: Type.STRING,
                description: "palabras clave para el buscador"
              }
            }
          }
        });
        const outputText = interaction.output_text || '{"searchQuery": ""}';
        const parsed = JSON.parse(outputText);
        if (parsed.searchQuery) intent.searchQuery = parsed.searchQuery;
      } catch (e) {
        console.error("Gemini AI error, falling back to raw prompt:", e.message);
        // Fallback to raw prompt if Gemini fails (e.g., billing depleted)
      }`;

if(code.includes(targetStr)) {
  code = code.replace(targetStr, newStr);
  fs.writeFileSync('server.ts', code);
  console.log("Successfully patched server.ts for fallback");
} else {
  console.log("Target string not found in server.ts");
}

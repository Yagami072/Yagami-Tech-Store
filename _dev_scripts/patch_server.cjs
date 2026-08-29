const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf-8');

const targetStr = `      const interaction = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: \`El usuario busca en una tienda de ropa de cama: "\${prompt}".\\nExtrae la palabra clave principal de búsqueda. Si es compleja, simplifícala a 2 o 3 palabras clave. No añadas nada más, solo el objeto JSON.\`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              searchQuery: {
                type: Type.STRING,
                description: "palabras clave para el buscador"
              }
            }
          }
        }
      });
      
      let intent;
      try {
        const outputText = interaction.text || '{"searchQuery": ""}';
        intent = JSON.parse(outputText);
      } catch (e) {
        intent = { searchQuery: prompt };
      }`;

const newStr = `      const interaction = await (ai as any).interactions.create({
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

if(code.includes(targetStr)) {
  code = code.replace(targetStr, newStr);
  fs.writeFileSync('server.ts', code);
  console.log("Successfully patched server.ts");
} else {
  console.log("Target string not found in server.ts");
}

const fs = require('fs');
let code = fs.readFileSync('src/components/TiltCard.tsx', 'utf-8');

const targetStyle = `style={{
        rotateX: isMobile ? 0 : rotateX,
        rotateY: isMobile ? 0 : rotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d"
      }}`;

const replaceStyle = `style={isMobile ? {} : {
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d"
      }}`;

const targetInnerStyle = `style={{ transform: "translateZ(30px)", width: "100%", height: "100%", display: "flex", flexDirection: "column" }}`;

const replaceInnerStyle = `style={{ transform: isMobile ? "none" : "translateZ(30px)", width: "100%", height: "100%", display: "flex", flexDirection: "column" }}`;

code = code.replace(targetStyle, replaceStyle);
code = code.replace(targetInnerStyle, replaceInnerStyle);

fs.writeFileSync('src/components/TiltCard.tsx', code);
console.log("Patched TiltCard.tsx");

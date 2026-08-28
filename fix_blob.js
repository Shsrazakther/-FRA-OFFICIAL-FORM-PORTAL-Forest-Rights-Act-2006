const fs = require('fs');
let content = fs.readFileSync('src/utils/pdfGenerator.ts', 'utf8');
content = content.replace(
  "// Trigger Safe Anchor Download",
  "const blobUrl = URL.createObjectURL(finalPdfBlob);\n\n    // Trigger Safe Anchor Download"
);
fs.writeFileSync('src/utils/pdfGenerator.ts', content);
console.log('Fixed blobUrl');

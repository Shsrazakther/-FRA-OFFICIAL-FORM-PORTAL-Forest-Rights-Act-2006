const fs = require('fs');
const content = fs.readFileSync('src/utils/pdfGenerator.ts', 'utf8');

const startMarker = "if (onProgress) onProgress('Embedding digital fillable AcroForm fields...');";
const endMarker = "    let canNativeShare = false;";

const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker);

if (startIndex !== -1 && endIndex !== -1) {
    const newContent = content.substring(0, startIndex) + 
                       "if (onProgress) onProgress('Finalizing PDF...');\n\n    let finalPdfBlob = pdf.output('blob');\n\n" + 
                       content.substring(endIndex);
    fs.writeFileSync('src/utils/pdfGenerator.ts', newContent);
    console.log('Successfully replaced AcroForm code block');
} else {
    console.error('Could not find markers', startIndex, endIndex);
}

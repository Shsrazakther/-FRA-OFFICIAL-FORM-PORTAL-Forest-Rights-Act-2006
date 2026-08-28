const fs = require('fs');
let code = fs.readFileSync('src/components/FrcLettersModal.tsx', 'utf8');

const regex = /selectedType === 'REQUEST_SPECIAL_GRAM_SABHA' \? \([\s\S]*?\) : \(\s*<>/;
const match = code.match(regex);
if(match) {
  let block = match[0];
  
  // Replace contentEditable spans with strong tags bound to letterData
  
  // Village, GP, Tehsil, District
  block = block.replace(/<span contentEditable suppressContentEditableWarning.*?>(.*?)<\/span>/g, (match, content) => {
     if(content.includes("FRC/2026/BDO-REQ/01")) return `<strong className="font-mono">{letterData.letterNo || ''}</strong>`;
     if(content.includes("26-08-2026")) return `<strong>{letterData.date || ''}</strong>`;
     if(content.includes("Rakhjarog")) {
        if(match.includes("village")) return `<strong>{letterData.village || ''}</strong>`;
        // wait, I can just replace them all dynamically.
     }
     return match;
  });

  console.log("Found block, length:", block.length);
} else {
  console.log("No match found");
}

const fs = require('fs');
let code = fs.readFileSync('src/types.ts', 'utf8');

if (!code.includes('export interface SdlcClaimant')) {
  code = code.replace(
    'export interface FrcLetterData {',
    `export interface SdlcClaimant {
  id: string;
  name: string;
  parentage: string;
  caste: string;
  address: string;
  claimType: 'IFR' | 'CFR';
}

export interface FrcLetterData {`
  );
}

if (!code.includes('sdlcClaimantsList?:')) {
  code = code.replace(
    'documentsIndexItems?: DocumentIndexItem[];',
    `documentsIndexItems?: DocumentIndexItem[];
  sdlcClaimantsList?: SdlcClaimant[];`
  );
}

fs.writeFileSync('src/types.ts', code);
console.log("Patched types.ts");

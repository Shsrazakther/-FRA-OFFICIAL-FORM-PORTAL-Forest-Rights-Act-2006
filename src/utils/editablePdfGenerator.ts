import { PDFDocument, rgb, StandardFonts, PDFPage, PDFFont, PDFForm } from 'pdf-lib';
import { FormAData, FormBData, FormCData, FormType, FrcLetterData } from '../types';
import { OFFICIAL_DOCUMENTS_INDEX_ITEMS } from '../data/frcLettersData';

/**
 * High-Precision Official Gazette Fillable & Editable AcroForm PDF Engine
 * for FRA Statutory Claim Forms (Form A, Form B, Form C) & Documents Index.
 * 
 * Features:
 * - 100% Vector layout matching the Official Government of India Gazette
 * - Strictly 1 Single A4 Page (Page 1 of 1, No blank bottoms or unnecessary page splits)
 * - Interactive PDF Form Fields (Text inputs, Checkboxes, Multiline Textareas)
 * - Fully editable in Adobe Acrobat Reader, Chrome, Edge, Safari, Foxit, WPS Office & Mobile PDF Readers
 * - 100% WinAnsi / Windows-1252 safe encoding guard prevents encoding crashes on any input
 */

export function transliterateIndicToLatin(text: string): string {
  if (!text) return '';

  // 1. If English text exists in parentheses e.g. "रामू राम (Ramu Ram)" or "बिरगुड़ी (Birgudi)", extract the English portion
  const parenMatch = text.match(/\(([^)]*[a-zA-Z0-9][^)]*)\)/);
  if (parenMatch && parenMatch[1]) {
    const extracted = parenMatch[1].replace(/^[-\s/]+|[-\s/]+$/g, '').trim();
    if (extracted.length >= 2) return extracted;
  }

  // 2. If English text exists separated by "/" or "-" e.g. "ग्राम सभा / Gram Sabha Birgudi", extract the English portion
  const slashParts = text.split(/[/–—|]/);
  for (const part of slashParts) {
    const trimmed = part.trim();
    if (/[a-zA-Z]{2,}/.test(trimmed)) {
      return trimmed;
    }
  }

  // 3. Devanagari character phonetic transliteration
  const CONSONANTS: Record<string, string> = {
    'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'ng',
    'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'ny',
    'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n',
    'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
    'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm',
    'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'v', 'श': 'sh',
    'ष': 'sh', 'स': 's', 'ह': 'h', 'क्ष': 'ksh', 'त्र': 'tra', 'ज्ञ': 'gya', 'श्र': 'shra',
    'ड़': 'r', 'ढ़': 'rh', 'फ़': 'f', 'ज़': 'z', 'ख़': 'kh', 'ग़': 'gh'
  };

  const VOWELS: Record<string, string> = {
    'अ': 'a', 'आ': 'a', 'इ': 'i', 'ई': 'i', 'उ': 'u', 'ऊ': 'u',
    'ऋ': 'ri', 'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au',
    'ा': 'a', 'ि': 'i', 'ी': 'i', 'ु': 'u', 'ू': 'u', 'ृ': 'ri',
    'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ं': 'n', 'ँ': 'n', 'ः': 'h',
    '्': ''
  };

  let out = '';
  const len = text.length;
  for (let i = 0; i < len; i++) {
    const ch = text[i];
    const nextCh = i + 1 < len ? text[i + 1] : '';

    if (CONSONANTS[ch]) {
      const cVal = CONSONANTS[ch];
      if (nextCh === '्') {
        out += cVal;
        i++; // skip virama
      } else if (VOWELS[nextCh]) {
        out += cVal;
      } else if (CONSONANTS[nextCh]) {
        out += cVal + 'a';
      } else if (nextCh === ' ' || nextCh === '' || /[0-9.,-]/.test(nextCh)) {
        out += cVal;
      } else {
        out += cVal + 'a';
      }
    } else if (VOWELS[ch]) {
      out += VOWELS[ch];
    } else {
      out += ch;
    }
  }

  // Capitalize words
  return out
    .replace(/\b([a-z])/g, (m) => m.toUpperCase())
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function sanitizeToWinAnsi(text: string | null | undefined): string {
  if (!text) return '';
  let str = String(text);

  // If text contains Indic/Devanagari scripts, transliterate or extract Latin equivalent
  if (/[\u0900-\u0D7F]/.test(str)) {
    str = transliterateIndicToLatin(str);
  }

  return str
    .replace(/[\u2010\u2011\u2012\u2013\u2014\u2015\u2212]/g, '-')
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .replace(/[\u2026]/g, '...')
    .replace(/[\u2022\u25E6\u2023\u2219]/g, '*')
    .replace(/[\u0966-\u096F]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0x0966 + 48))
    .split('')
    .map((char) => {
      const code = char.charCodeAt(0);
      if ((code >= 32 && code <= 126) || code === 10 || code === 13 || code === 9) {
        return char;
      }
      if (code >= 160 && code <= 255) {
        return char;
      }
      return '';
    })
    .join('')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function safeDrawText(
  page: PDFPage,
  text: string,
  options: {
    x: number;
    y: number;
    size?: number;
    font?: PDFFont;
    color?: any;
    maxWidth?: number;
    lineHeight?: number;
  }
) {
  try {
    const cleanText = sanitizeToWinAnsi(text);
    if (!cleanText) return;
    page.drawText(cleanText, options);
  } catch {
    try {
      const asciiOnly = String(text).replace(/[^\x20-\x7E]/g, ' ').replace(/\s+/g, ' ').trim();
      if (asciiOnly) {
        page.drawText(asciiOnly, options);
      }
    } catch {
      // ignore
    }
  }
}

const DIMS = {
  pageWidth: 595.28,  // Standard A4 width in points (72 DPI)
  pageHeight: 841.89, // Standard A4 height in points
  marginLeft: 26,
  marginRight: 26,
  marginTop: 22,
  marginBottom: 22,
  contentWidth: 543.28 // 595.28 - 52
};

const BLACK = rgb(0, 0, 0);
const DARK_GRAY = rgb(0.25, 0.25, 0.25);
const LIGHT_BG = rgb(0.97, 0.98, 0.99);
const BORDER_GRAY = rgb(0.70, 0.73, 0.78);
const HEADER_BG = rgb(0.92, 0.94, 0.97);

function createEditableTextField(
  form: PDFForm,
  page: PDFPage,
  name: string,
  defaultValue: string = '',
  x: number,
  y: number,
  width: number,
  height: number = 13.5,
  fontSize: number = 8.5,
  isMultiline: boolean = false,
  font?: PDFFont
) {
  const cleanDefault = sanitizeToWinAnsi(defaultValue);

  // 1. Permanently draw text directly into the PDF content stream so ALL viewers, printers & devices ALWAYS print details
  if (cleanDefault && cleanDefault.trim().length > 0) {
    if (isMultiline) {
      const charsPerLine = Math.max(15, Math.floor(width / (fontSize * 0.52)));
      const lines = wrapTextIntoLines(cleanDefault, charsPerLine);
      let textY = y + height - fontSize;
      for (const line of lines) {
        if (textY >= y - 2) {
          safeDrawText(page, line, {
            x: x + 2,
            y: textY,
            size: fontSize,
            font: font,
            color: BLACK
          });
          textY -= (fontSize + 2);
        }
      }
    } else {
      safeDrawText(page, cleanDefault, {
        x: x + 2,
        y: y + Math.max(1.5, (height - fontSize) / 2),
        size: fontSize,
        font: font,
        color: BLACK
      });
    }
  }

  // 2. Also register interactive AcroForm field for PDF editing tools (Acrobat, Foxit, etc.)
  try {
    const textField = form.createTextField(name);
    if (cleanDefault) {
      try {
        textField.setText(cleanDefault);
      } catch {
        // Continue
      }
    }
    textField.setFontSize(fontSize);
    
    if (isMultiline) {
      textField.enableMultiline();
    }
    
    textField.addToPage(page, {
      x,
      y,
      width: Math.max(width, 15),
      height: Math.max(height, 12),
      borderWidth: 0,
      textColor: BLACK
    });
    return textField;
  } catch {
    return null;
  }
}

function createEditableCheckBox(
  form: PDFForm,
  page: PDFPage,
  name: string,
  checked: boolean = false,
  x: number,
  y: number,
  size: number = 10,
  font?: PDFFont
) {
  // Draw visible square box
  page.drawRectangle({
    x,
    y,
    width: size,
    height: size,
    borderColor: BLACK,
    borderWidth: 0.8,
    color: rgb(1, 1, 1)
  });

  if (checked) {
    safeDrawText(page, 'X', {
      x: x + 2,
      y: y + 1.5,
      size: size * 0.85,
      font: font,
      color: BLACK
    });
  }

  try {
    const checkBox = form.createCheckBox(name);
    if (checked) {
      checkBox.check();
    }
    checkBox.addToPage(page, {
      x,
      y,
      width: size,
      height: size,
      borderColor: BLACK,
      borderWidth: 0.8,
      textColor: BLACK
    });
    return checkBox;
  } catch {
    return null;
  }
}

function drawOfficialGazetteBorders(_page: PDFPage) {
  // Official Gazette sheets do not have outer double page borders.
}

function wrapTextIntoLines(text: string, maxCharsPerLine: number = 40): string[] {
  if (!text) return [];
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    if ((currentLine + ' ' + word).trim().length <= maxCharsPerLine) {
      currentLine = (currentLine + ' ' + word).trim();
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

// =========================================================================
// FORM A: CLAIM FORM FOR RIGHTS TO FOREST LAND (INDIVIDUAL RIGHTS) - 1 PAGE A4
// =========================================================================
export async function generateEditableFormAPdf(data: FormAData, lang: 'en' | 'hi' = 'en'): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const form = pdfDoc.getForm();

  const fontBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const fontItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);

  const page = pdfDoc.addPage([DIMS.pageWidth, DIMS.pageHeight]);

  const leftX = DIMS.marginLeft;
  const contentW = DIMS.contentWidth;
  let y = DIMS.pageHeight - 26;

  // 1. Top Right Ministry Header
  safeDrawText(page, 'The Scheduled Tribes and Other Traditional Forest Dwellers', {
    x: DIMS.pageWidth - 285,
    y,
    size: 7.5,
    font: fontRegular,
    color: BLACK
  });
  y -= 9.5;
  safeDrawText(page, '(Recognition of Forest Rights) Rules, 2008', {
    x: DIMS.pageWidth - 272,
    y,
    size: 7.5,
    font: fontRegular,
    color: BLACK
  });
  y -= 9.5;
  safeDrawText(page, 'Government of India', {
    x: DIMS.pageWidth - 215,
    y,
    size: 7.5,
    font: fontRegular,
    color: BLACK
  });
  y -= 9.5;
  safeDrawText(page, 'Ministry of Tribal Affairs', {
    x: DIMS.pageWidth - 225,
    y,
    size: 7.5,
    font: fontRegular,
    color: BLACK
  });
  y -= 13;

  // 2. Center Statutory Title Block
  const title1 = lang === 'hi' ? 'परिशिष्ट - I' : 'ANNEXURE - I';
  safeDrawText(page, title1, {
    x: DIMS.pageWidth / 2 - (title1.length * 3.2),
    y,
    size: 10,
    font: fontBold,
    color: BLACK
  });
  y -= 10;

  const rule6 = lang === 'hi' ? '[देखें नियम 6(1)]' : '[See rule 6(1)]';
  safeDrawText(page, rule6, {
    x: DIMS.pageWidth / 2 - (rule6.length * 2.4),
    y,
    size: 8,
    font: fontBold,
    color: BLACK
  });
  y -= 11;

  const formCode = lang === 'hi' ? 'प्रपत्र - क' : 'FORM – A';
  safeDrawText(page, formCode, {
    x: DIMS.pageWidth / 2 - (formCode.length * 3.5),
    y,
    size: 11,
    font: fontBold,
    color: BLACK
  });
  y -= 10.5;

  const formTitle = lang === 'hi'
    ? 'वन भूमि के अधिकारों के लिए दावा प्रपत्र'
    : 'CLAIM FORM FOR RIGHTS TO FOREST LAND';
  safeDrawText(page, formTitle, {
    x: DIMS.pageWidth / 2 - (formTitle.length * 2.7),
    y,
    size: 9.2,
    font: fontBold,
    color: BLACK
  });
  y -= 10;

  const rule11 = lang === 'hi' ? '[देखें नियम 11(1)(क)]' : '[See rule 11(1)(a)]';
  safeDrawText(page, rule11, {
    x: DIMS.pageWidth / 2 - (rule11.length * 2.4),
    y,
    size: 8,
    font: fontBold,
    color: BLACK
  });
  y -= 12;

  // 3. Particulars (Items 1 to 10 - Single Column Exact Gazette layout)
  // 1. Name of the claimant (s)
  safeDrawText(page, '1. Name of the claimant (s):', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'claimant_name', data.claimantName || '', leftX + 135, y - 3, contentW - 135, 14, 8.5, false, fontBold);
  y -= 16;

  // 2. Name of the spouse
  safeDrawText(page, '2. Name of the spouse', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'spouse_name', data.spouseName || '', leftX + 135, y - 3, contentW - 135, 14, 8.5, false, fontBold);
  y -= 16;

  // 3. Name of father/ mother
  safeDrawText(page, '3. Name of father/ mother', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'father_mother_name', data.fatherOrMotherName || '', leftX + 135, y - 3, contentW - 135, 14, 8.5, false, fontBold);
  y -= 16;

  // 4. Address
  safeDrawText(page, '4. Address:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  const fullAddr = `${data.address || ''}${data.pinCode ? ` - PIN: ${data.pinCode}` : ''}`;
  createEditableTextField(form, page, 'address', fullAddr, leftX + 135, y - 3, contentW - 135, 14, 8.5, false, fontBold);
  y -= 16;

  // 5. Village
  safeDrawText(page, '5. Village:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'village', data.village || '', leftX + 135, y - 3, contentW - 135, 14, 8.5, false, fontBold);
  y -= 16;

  // 6. Gram Panchayat
  safeDrawText(page, '6. Gram Panchayat:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'gram_panchayat', data.gramPanchayat || '', leftX + 135, y - 3, contentW - 135, 14, 8.5, false, fontBold);
  y -= 16;

  // 7. Tehsil/ Taluka
  safeDrawText(page, '7. Tehsil/ Taluka:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'tehsil', data.tehsil || '', leftX + 135, y - 3, contentW - 135, 14, 8.5, false, fontBold);
  y -= 16;

  // 8. District
  safeDrawText(page, '8. District:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  const distState = `${data.district || ''}${data.state ? `, ${data.state}` : ''}`;
  createEditableTextField(form, page, 'district', distState, leftX + 135, y - 3, contentW - 135, 14, 8.5, false, fontBold);
  y -= 16;

  // 9. (a) Scheduled Tribe / (b) OTFD
  safeDrawText(page, '9. (a) Scheduled Tribe: Yes/ No', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  const stVal = data.isScheduledTribe === true ? `Yes${data.stCommunityName ? ` (${data.stCommunityName})` : ''}` : (data.isScheduledTribe === false ? 'No' : '');
  createEditableTextField(form, page, 'st_status', stVal, leftX + 165, y - 3, contentW - 165, 14, 8.5, false, fontBold);
  y -= 12;

  safeDrawText(page, '    (Attach authenticated copy of Certificate)', { x: leftX + 10, y, size: 7.2, font: fontItalic, color: DARK_GRAY });
  y -= 13;

  safeDrawText(page, '    (b) Other Traditional Forest Dweller: Yes/ No', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  const otfdVal = data.isOtherTraditionalForestDweller === true ? `Yes${data.otfdGenerationProofYears ? ` (${data.otfdGenerationProofYears} yrs)` : ''}` : (data.isOtherTraditionalForestDweller === false ? 'No' : '');
  createEditableTextField(form, page, 'otfd_status', otfdVal, leftX + 225, y - 3, contentW - 225, 14, 8.5, false, fontBold);
  y -= 12;

  safeDrawText(page, '    (If a spouse is a Scheduled Tribe (attach authenticated copy of certificate)', { x: leftX + 10, y, size: 7.2, font: fontItalic, color: DARK_GRAY });
  y -= 14;

  // 10. Family Members
  safeDrawText(page, '10. Name of other members in the family with age:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  y -= 12;
  
  // Render up to 6 members in a 2-column grid
  const famList = data.familyMembers || [];
  const colWidth = (contentW - 30) / 2;
  for (let i = 0; i < Math.max(5, famList.length); i++) {
    const member = famList[i];
    const isRightCol = i % 2 !== 0;
    const colX = isRightCol ? leftX + colWidth + 15 : leftX + 10;
    
    if (isRightCol && i > 0) {
       // do not decrease Y
    } else if (i > 0) {
       y -= 12;
    }

    if (member && (member.name || member.relationship)) {
      const displayStr = `${i + 1}. ${member.name || ''}   (${member.relationship || 'Member'}, ${member.age ? `${member.age} yrs` : ''}${member.dependent ? ', Dep.' : ''})`;
      // createEditableTextField automatically draws the text permanently, so we don't call safeDrawText again to avoid overlapping text/shadows.
      createEditableTextField(form, page, `family_member_${i + 1}`, displayStr, colX - 2, y - 2, colWidth - 10, 10, 8.0, false, fontBold);
    } else {
      safeDrawText(page, `${i + 1}. ........................................................................`, { x: colX, y, size: 8.0, font: fontRegular, color: DARK_GRAY });
    }
  }

  y -= 16;

  safeDrawText(page, '    (including children and adult dependents)', { x: leftX + 10, y, size: 7.2, font: fontItalic, color: DARK_GRAY });
  y -= 14;

  // Nature of claim on land label
  safeDrawText(page, 'Nature of claim on land:', { x: leftX, y, size: 8.8, font: fontBold });
  y -= 6;

  // 4. Nature of Claim on Land Box (Bordered Full Gazette Box)
  const boxTop = y;
  const boxHeight = 250;
  page.drawRectangle({
    x: leftX,
    y: boxTop - boxHeight,
    width: contentW,
    height: boxHeight,
    color: rgb(1, 1, 1),
    borderColor: BLACK,
    borderWidth: 0.8
  });

  let by = boxTop - 14;

  // Box Item 1: Extent of Land
  safeDrawText(page, '1. Extent of forest land occupied', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  by -= 13;

  safeDrawText(page, 'a) for habitation', { x: leftX + 20, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'habitation_area', data.landExtent?.habitationArea || '', leftX + 105, by - 3, 160, 13, 8.0, false, fontBold);
  by -= 13;

  safeDrawText(page, 'b) for self-cultivation, if any:', { x: leftX + 20, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'cultivation_area', data.landExtent?.cultivationArea || '', leftX + 145, by - 3, 160, 13, 8.0, false, fontBold);
  by -= 11;

  safeDrawText(page, '(See Section 3(1) (a) of the Act)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 13;

  // Box Item 2: Disputed Lands
  safeDrawText(page, '2. Disputed lands if any:', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'disputed_lands', data.natureOfClaim?.disputedLand ? (data.natureOfClaim?.disputedLandDetails || 'Yes') : '', leftX + 125, by - 3, contentW - 135, 13, 8.0, false, fontBold);
  by -= 11;
  safeDrawText(page, '(See Section 3(1) (f) of the Act)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 13;

  // Box Item 3: Pattas/leases
  safeDrawText(page, '3. Pattas/ leases/ grants, if any:', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'pattas_leases', data.natureOfClaim?.pattasLeasesGrants ? (data.natureOfClaim?.pattasLeasesDetails || 'Yes') : '', leftX + 155, by - 3, contentW - 165, 13, 8.0, false, fontBold);
  by -= 11;
  safeDrawText(page, '(See Section 3(1) (g) of the Act)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 13;

  // Box Item 4: Rehabilitation land
  safeDrawText(page, '4. Land for in situ rehabilitation or alternative land, if any:', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'rehabilitation_land', data.natureOfClaim?.displacementWithoutCompensation ? (data.natureOfClaim?.displacementDetails || 'Yes') : '', leftX + 265, by - 3, contentW - 275, 13, 8.0, false, fontBold);
  by -= 11;
  safeDrawText(page, '(See Section 3(1) (m) of the Act)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 13;

  // Box Item 5: Displaced without compensation
  safeDrawText(page, '5. Land from where displaced without land compensation:', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'displaced_land', data.natureOfClaim?.displacementDetails || '', leftX + 255, by - 3, contentW - 265, 13, 8.0, false, fontBold);
  by -= 11;
  safeDrawText(page, '(See Section 4(8) of the Act)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 13;

  // Box Item 6: Forest Villages
  safeDrawText(page, '6. Extent of land in forest villages, if any:', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'forest_village_land', data.natureOfClaim?.forestVillageLand ? (data.natureOfClaim?.forestVillageDetails || 'Yes') : '', leftX + 195, by - 3, contentW - 205, 13, 8.0, false, fontBold);
  by -= 11;
  safeDrawText(page, '(See Section 3(1) (h) of the Act)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 13;

  // Box Item 7: Other traditional rights
  safeDrawText(page, '7. Any other traditional right, if any:', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'other_traditional_rights', data.natureOfClaim?.otherTraditionalRights ? (data.natureOfClaim?.otherTraditionalRightsDetails || 'Yes') : '', leftX + 180, by - 3, contentW - 190, 13, 8.0, false, fontBold);
  by -= 11;
  safeDrawText(page, '(See Section 3(1) (l) of the Act)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 13;

  // Box Item 8: Evidence attached
  safeDrawText(page, '8. Evidence in support:', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'evidence_support', 'As per Rule 13 (Enclosed)', leftX + 115, by - 3, contentW - 125, 13, 7.8, false, fontBold);
  by -= 11;
  safeDrawText(page, '(See Rule 13)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 13;

  // Box Item 9: Other Info
  safeDrawText(page, '9. Any other information:', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'other_info', data.otherInformation || '', leftX + 125, by - 3, contentW - 135, 13, 7.8, false, fontBold);

  y = boxTop - boxHeight - 28;

  // 5. Signatures and Submission Section (Exact Gazette Format)
  // Left side: Place & Date
  safeDrawText(page, 'Place:', { x: leftX, y, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'submission_place', data.placeOfSubmission || '', leftX + 38, y - 3, 120, 13, 8.0, false, fontBold);

  // Right side: Signature
  safeDrawText(page, 'Signature/ Thumb Impression', {
    x: DIMS.pageWidth - leftX - 180,
    y,
    size: 8.8,
    font: fontRegular
  });

  y -= 14;
  safeDrawText(page, 'Date:', { x: leftX, y, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'submission_date', data.dateOfSubmission || '', leftX + 38, y - 3, 120, 13, 8.0, false, fontBold);

  safeDrawText(page, 'of the Claimant(s):', {
    x: DIMS.pageWidth - leftX - 180,
    y,
    size: 8.8,
    font: fontRegular
  });

  // Signature line
  page.drawLine({
    start: { x: DIMS.pageWidth - leftX - 180, y: y - 12 },
    end: { x: DIMS.pageWidth - leftX, y: y - 12 },
    thickness: 0.6,
    color: BLACK
  });

  try {
    form.updateFieldAppearances(fontRegular);
  } catch {
    // Continue
  }

  return await pdfDoc.save();
}

// =========================================================================
// FORM B: CLAIM FORM FOR COMMUNITY RIGHTS - 1 PAGE A4
// =========================================================================
export async function generateEditableFormBPdf(data: FormBData, lang: 'en' | 'hi' = 'en'): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const form = pdfDoc.getForm();

  const fontBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const fontItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);

  const page = pdfDoc.addPage([DIMS.pageWidth, DIMS.pageHeight]);

  const leftX = DIMS.marginLeft;
  const contentW = DIMS.contentWidth;
  let y = DIMS.pageHeight - 26;

  // 1. Top Right Ministry Header
  safeDrawText(page, 'The Scheduled Tribes and Other Traditional Forest Dwellers', {
    x: DIMS.pageWidth - 285,
    y,
    size: 7.5,
    font: fontRegular,
    color: BLACK
  });
  y -= 9.5;
  safeDrawText(page, '(Recognition of Forest Rights) Rules, 2008', {
    x: DIMS.pageWidth - 272,
    y,
    size: 7.5,
    font: fontRegular,
    color: BLACK
  });
  y -= 9.5;
  safeDrawText(page, 'Government of India', {
    x: DIMS.pageWidth - 215,
    y,
    size: 7.5,
    font: fontRegular,
    color: BLACK
  });
  y -= 9.5;
  safeDrawText(page, 'Ministry of Tribal Affairs', {
    x: DIMS.pageWidth - 225,
    y,
    size: 7.5,
    font: fontRegular,
    color: BLACK
  });
  y -= 14;

  // 2. Center Statutory Title Block
  const formCode = lang === 'hi' ? 'प्रपत्र – ख' : 'FORM – B';
  safeDrawText(page, formCode, {
    x: DIMS.pageWidth / 2 - (formCode.length * 3.5),
    y,
    size: 11.5,
    font: fontBold,
    color: BLACK
  });
  y -= 11;

  const formTitle = lang === 'hi'
    ? 'सामुदायिक अधिकारों के लिए दावा प्रपत्र'
    : 'CLAIM FORM FOR COMMUNITY RIGHTS';
  safeDrawText(page, formTitle, {
    x: DIMS.pageWidth / 2 - (formTitle.length * 2.7),
    y,
    size: 9.5,
    font: fontBold,
    color: BLACK
  });
  y -= 10;

  const rule11 = lang === 'hi' ? '[देखें नियम 11(1) (क) एवं (4)]' : '[See rule 11(1) (a) and (4)]';
  safeDrawText(page, rule11, {
    x: DIMS.pageWidth / 2 - (rule11.length * 2.4),
    y,
    size: 8,
    font: fontBold,
    color: BLACK
  });
  y -= 15;

  // 3. Particulars (Items 1 to 5)
  // 1. Name of claimant(s)
  safeDrawText(page, '1. Name of the claimant(s):', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'b_community_name', data.communityName || '', leftX + 135, y - 3, contentW - 135, 14, 8.5, false, fontBold);
  y -= 16;

  safeDrawText(page, '   a. FDST community: Yes/ No', { x: leftX + 10, y: y + 1, size: 8.5, font: fontRegular });
  const fdstVal = data.isFDSTCommunity === true ? 'Yes' : (data.isFDSTCommunity === false ? 'No' : '');
  createEditableTextField(form, page, 'b_fdst', fdstVal, leftX + 165, y - 3, contentW - 165, 14, 8.5, false, fontBold);
  y -= 16;

  safeDrawText(page, '   b. OTFD community: Yes/ No', { x: leftX + 10, y: y + 1, size: 8.5, font: fontRegular });
  const otfdBVal = data.isOTFDCommunity === true ? 'Yes' : (data.isOTFDCommunity === false ? 'No' : '');
  createEditableTextField(form, page, 'b_otfd', otfdBVal, leftX + 165, y - 3, contentW - 165, 14, 8.5, false, fontBold);
  y -= 17;

  // 2. Village
  safeDrawText(page, '2. Village:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'b_village', data.village || '', leftX + 135, y - 3, contentW - 135, 14, 8.5, false, fontBold);
  y -= 17;

  // 3. Gram Panchayat
  safeDrawText(page, '3. Gram Panchayat:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'b_gram_panchayat', data.gramPanchayat || '', leftX + 135, y - 3, contentW - 135, 14, 8.5, false, fontBold);
  y -= 17;

  // 4. Tehsil/ Taluka
  safeDrawText(page, '4. Tehsil/ Taluka:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'b_tehsil', data.tehsil || '', leftX + 135, y - 3, contentW - 135, 14, 8.5, false, fontBold);
  y -= 17;

  // 5. District
  safeDrawText(page, '5. District:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  const distStateB = `${data.district || ''}${data.state ? `, ${data.state}` : ''}`;
  createEditableTextField(form, page, 'b_district', distStateB, leftX + 135, y - 3, contentW - 135, 14, 8.5, false, fontBold);
  y -= 18;

  // Nature of community rights enjoyed label
  safeDrawText(page, 'Nature of community rights enjoyed:', { x: leftX, y, size: 8.8, font: fontBold });
  y -= 6;

  // 4. Description of Community Rights Box (Bordered Full Gazette Box)
  const boxTop = y;
  const boxHeight = 345;
  page.drawRectangle({
    x: leftX,
    y: boxTop - boxHeight,
    width: contentW,
    height: boxHeight,
    color: rgb(1, 1, 1),
    borderColor: BLACK,
    borderWidth: 0.8
  });

  let by = boxTop - 14;

  // Item 1: Nistar
  safeDrawText(page, '1. Community rights such as nistar, if any:', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'b_nistar', data.communityRights?.nistarRights ? (data.communityRights?.nistarDetails || 'Yes') : '', leftX + 195, by - 3, contentW - 205, 13, 8.0, false, fontBold);
  by -= 12;
  safeDrawText(page, '(See Section 3(1) (b) of the Act)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 15;

  // Item 2: MFP
  safeDrawText(page, '2. Rights over minor forest produce, if any:', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'b_mfp', data.communityRights?.minorForestProduce ? (data.communityRights?.mfpDetails || 'Yes') : '', leftX + 205, by - 3, contentW - 215, 13, 8.0, false, fontBold);
  by -= 12;
  safeDrawText(page, '(See Section 3(1) (c) of the Act)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 15;

  // Item 3: Community rights (uses, grazing, pastoralist)
  safeDrawText(page, '3. Community rights', { x: leftX + 8, y: by, size: 8.2, font: fontBold });
  by -= 13;

  safeDrawText(page, 'a. uses or entitlements (fish, water bodies), if any:', { x: leftX + 20, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'b_water', data.communityRights?.waterBodiesAndFishing ? (data.communityRights?.waterBodiesDetails || 'Yes') : '', leftX + 245, by - 3, contentW - 255, 13, 8.0, false, fontBold);
  by -= 14;

  safeDrawText(page, 'b. Grazing, if any', { x: leftX + 20, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'b_grazing', data.communityRights?.grazingAndPastoral ? (data.communityRights?.grazingDetails || 'Yes') : '', leftX + 110, by - 3, contentW - 120, 13, 8.0, false, fontBold);
  by -= 14;

  safeDrawText(page, 'c. Traditional resource access for nomadic and pastoralist, if any:', { x: leftX + 20, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'b_pastoral', data.communityRights?.grazingAndPastoral ? (data.communityRights?.grazingDetails || 'Yes') : '', leftX + 305, by - 3, contentW - 315, 13, 8.0, false, fontBold);
  by -= 12;
  safeDrawText(page, '(See Section 3(1) (g) of the Act)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 15;

  // Item 4: PTG
  safeDrawText(page, '4. Community tenures of habitat and habitation', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  by -= 12;
  safeDrawText(page, 'for PTGs and pre-agricultural communities, if any:', { x: leftX + 20, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'b_ptg', data.communityRights?.ptgHabitatHabitation ? (data.communityRights?.ptgHabitatDetails || 'Yes') : '', leftX + 245, by - 3, contentW - 255, 13, 8.0, false, fontBold);
  by -= 12;
  safeDrawText(page, '(See Section 3(1) (e) of the Act)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 15;

  // Item 5: Biodiversity & Traditional Knowledge
  safeDrawText(page, '5. Right to access biodiversity, intellectual', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  by -= 12;
  safeDrawText(page, 'property and traditional knowledge, if any:', { x: leftX + 20, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'b_biodiversity', data.communityRights?.customaryStateOrAutonomousLaws ? (data.communityRights?.customaryLawsDetails || 'Yes') : '', leftX + 215, by - 3, contentW - 225, 13, 8.0, false, fontBold);
  by -= 12;
  safeDrawText(page, '(See Section 3 (1)(k) of the Act)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 15;

  // Item 6: Other traditional rights
  safeDrawText(page, '6. Other traditional right, if any:', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'b_other_rights', data.communityRights?.communityForestProtection ? (data.communityRights?.communityForestProtectionDetails || 'Yes') : '', leftX + 160, by - 3, contentW - 170, 13, 8.0, false, fontBold);
  by -= 12;
  safeDrawText(page, '(See Section 3(1)(l) of the Act)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 15;

  // Item 7: Evidence in support
  safeDrawText(page, '7. Evidence in support:', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'b_evidence', 'As per Rule 13 (Enclosed)', leftX + 115, by - 3, contentW - 125, 13, 7.8, false, fontBold);
  by -= 12;
  safeDrawText(page, '(See Rule 13)', { x: leftX + 20, y: by, size: 7.2, font: fontItalic, color: DARK_GRAY });
  by -= 15;

  // Item 8: Other info
  safeDrawText(page, '8. Any other information:', { x: leftX + 8, y: by, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'b_other_info', data.otherInformation || '', leftX + 125, by - 3, contentW - 135, 13, 7.8, false, fontBold);

  y = boxTop - boxHeight - 28;

  // 5. Signatures and Submission Section (Exact Gazette Format)
  // Left side: Place & Date
  safeDrawText(page, 'Place:', { x: leftX, y, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'submission_place', data.placeOfSubmission || '', leftX + 38, y - 3, 120, 13, 8.0, false, fontBold);

  // Right side: Signature
  safeDrawText(page, 'Signature/ Thumb Impression', {
    x: DIMS.pageWidth - leftX - 180,
    y,
    size: 8.8,
    font: fontRegular
  });

  y -= 14;
  safeDrawText(page, 'Date:', { x: leftX, y, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'submission_date', data.dateOfSubmission || '', leftX + 38, y - 3, 120, 13, 8.0, false, fontBold);

  safeDrawText(page, 'of the Claimant (s):', {
    x: DIMS.pageWidth - leftX - 180,
    y,
    size: 8.8,
    font: fontRegular
  });

  // Signature line
  page.drawLine({
    start: { x: DIMS.pageWidth - leftX - 180, y: y - 12 },
    end: { x: DIMS.pageWidth - leftX, y: y - 12 },
    thickness: 0.6,
    color: BLACK
  });

  try {
    form.updateFieldAppearances(fontRegular);
  } catch {
    // Continue
  }

  return await pdfDoc.save();
}

// =========================================================================
// FORM C: CLAIM FORM FOR COMMUNITY FOREST RESOURCE (CFR) - 1 PAGE A4
// =========================================================================
export async function generateEditableFormCPdf(data: FormCData, lang: 'en' | 'hi' = 'en'): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const form = pdfDoc.getForm();

  const fontBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const fontItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);

  const page = pdfDoc.addPage([DIMS.pageWidth, DIMS.pageHeight]);

  const leftX = DIMS.marginLeft;
  const contentW = DIMS.contentWidth;
  let y = DIMS.pageHeight - 26;

  // 1. Top Right Ministry Header
  safeDrawText(page, 'The Scheduled Tribes and Other Traditional Forest Dwellers', {
    x: DIMS.pageWidth - 285,
    y,
    size: 7.5,
    font: fontRegular,
    color: BLACK
  });
  y -= 9.5;
  safeDrawText(page, '(Recognition of Forest Rights) Rules, 2008', {
    x: DIMS.pageWidth - 272,
    y,
    size: 7.5,
    font: fontRegular,
    color: BLACK
  });
  y -= 9.5;
  safeDrawText(page, 'Government of India', {
    x: DIMS.pageWidth - 215,
    y,
    size: 7.5,
    font: fontRegular,
    color: BLACK
  });
  y -= 9.5;
  safeDrawText(page, 'Ministry of Tribal Affairs', {
    x: DIMS.pageWidth - 225,
    y,
    size: 7.5,
    font: fontRegular,
    color: BLACK
  });
  y -= 14;

  // 2. Center Statutory Title Block
  const formCode = lang === 'hi' ? '24प्रपत्र – ग' : '24FORM – C';
  safeDrawText(page, formCode, {
    x: DIMS.pageWidth / 2 - (formCode.length * 3.6),
    y,
    size: 11.5,
    font: fontBold,
    color: BLACK
  });
  y -= 11;

  const formTitle = lang === 'hi'
    ? 'सामुदायिक वन संसाधन के अधिकारों के लिए दावा प्रपत्र'
    : 'CLAIM FORM FOR RIGHTS TO COMMUNITY FOREST RESOURCE';
  safeDrawText(page, formTitle, {
    x: DIMS.pageWidth / 2 - (formTitle.length * 2.7),
    y,
    size: 9.5,
    font: fontBold,
    color: BLACK
  });
  y -= 10;

  const rule11 = lang === 'hi'
    ? '[अधिनियम की धारा 3(1)(झ) तथा नियम 11(1) और 4(क) देखें]'
    : '[See section 3(1) (i) of the Act and rule 11(1) and 4(a)]';
  safeDrawText(page, rule11, {
    x: DIMS.pageWidth / 2 - (rule11.length * 2.4),
    y,
    size: 8,
    font: fontBold,
    color: BLACK
  });
  y -= 16;

  // 3. Particulars (Items 1 to 5)
  // 1. Village/Gram Sabha
  safeDrawText(page, '1. Village/Gram Sabha:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'c_village_gram_sabha', data.village || data.gramSabhaName || '', leftX + 125, y - 3, contentW - 125, 14, 8.5, false, fontBold);
  y -= 18;

  // 2. Gram Panchayat
  safeDrawText(page, '2. Gram Panchayat:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'c_gram_panchayat', data.gramPanchayat || '', leftX + 115, y - 3, contentW - 115, 14, 8.5, false, fontBold);
  y -= 18;

  // 3. Tehsil / Taluka
  safeDrawText(page, '3. Tehsil / Taluka:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'c_tehsil', data.tehsil || '', leftX + 100, y - 3, contentW - 100, 14, 8.5, false, fontBold);
  y -= 18;

  // 4. District
  safeDrawText(page, '4. District:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  const distStateC = `${data.district || ''}${data.state ? `, ${data.state}` : ''}`;
  createEditableTextField(form, page, 'c_district', distStateC, leftX + 65, y - 3, contentW - 65, 14, 8.5, false, fontBold);
  y -= 18;

  // 5. Name(s) of members of the gram sabha
  safeDrawText(page, '5. Name(s) of members of the gram sabha [Attach as separate sheet, with status of', {
    x: leftX,
    y,
    size: 8.3,
    font: fontRegular
  });
  y -= 11.5;
  safeDrawText(page, '   Scheduled Tribes / Other Traditional Forest Dwellers indicated next to each member].', {
    x: leftX,
    y,
    size: 8.3,
    font: fontRegular
  });
  y -= 11.5;
  safeDrawText(page, '   Presence of few Scheduled Tribes / Other Traditional forest Dwellers is sufficient to', {
    x: leftX,
    y,
    size: 8.3,
    font: fontRegular
  });
  y -= 11.5;
  safeDrawText(page, '   make the claim.', {
    x: leftX,
    y,
    size: 8.3,
    font: fontRegular
  });
  y -= 16;

  // Resolution Paragraph
  const resText1 = 'We, the undersigned residents of this Gram Sabha hereby resolve that the area detailed below and in the attached map comprises our Community Forest Resource over which we are claiming recognition of our forest rights under section 3(1)(i).';
  const resLines = wrapTextIntoLines(resText1, 100);
  for (const line of resLines) {
    safeDrawText(page, line, { x: leftX, y, size: 8.2, font: fontRegular });
    y -= 11.5;
  }
  y -= 6;

  // Map instruction in brackets
  const mapNote = '[Attach a map of the community forest resource, showing location, landmarks within the traditional or customary boundaries of the village or seasonal use of landscape in the case of pastoral communities to which the community had traditional access and which they have been traditionally protecting, regenerating, conserving and managing for sustainable use. Please note that this need not correspond to existing legal boundaries.)';
  const mapLines = wrapTextIntoLines(mapNote, 100);
  for (const line of mapLines) {
    safeDrawText(page, line, { x: leftX, y, size: 7.5, font: fontItalic, color: DARK_GRAY });
    y -= 10.5;
  }
  y -= 12;

  // 6. Khasra / Compartment No.(s)
  safeDrawText(page, '6. Khasra / Compartment No.(s), if any and if known:', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'c_khasra_comp', data.cfrDescription?.compartmentNumbers || data.cfrDescription?.khasraSurveyNumbers || '', leftX + 245, y - 3, contentW - 245, 14, 8.0, false, fontBold);
  y -= 18;

  // 7. Bordering Villages
  safeDrawText(page, '7. Bordering Villages:', { x: leftX, y: y + 1, size: 8.5, font: fontBold });
  y -= 14;

  safeDrawText(page, '(i)', { x: leftX + 15, y: y + 1, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'c_border_1', data.borderingVillages?.[0] || '', leftX + 38, y - 3, contentW - 38, 13, 7.8, false, fontBold);
  y -= 16;

  safeDrawText(page, '(ii)', { x: leftX + 15, y: y + 1, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'c_border_2', data.borderingVillages?.[1] || '', leftX + 38, y - 3, contentW - 38, 13, 7.8, false, fontBold);
  y -= 16;

  safeDrawText(page, '(iii)', { x: leftX + 15, y: y + 1, size: 8.2, font: fontRegular });
  createEditableTextField(form, page, 'c_border_3', data.borderingVillages?.[2] || '', leftX + 38, y - 3, contentW - 38, 13, 7.8, false, fontBold);
  y -= 12;

  safeDrawText(page, '(This may also include information regarding sharing of resources and responsibilities with any other villages.)', {
    x: leftX,
    y,
    size: 7.2,
    font: fontItalic,
    color: DARK_GRAY
  });
  y -= 16;

  // 8. List of Evidence in Support
  safeDrawText(page, '8. List of Evidence in Support (Please see Rule 13)', { x: leftX, y: y + 1, size: 8.5, font: fontRegular });
  const evText = data.evidence?.gramSabhaResolution || data.evidence?.boundaryMapPrepared || data.evidence?.elderTestimonies
    ? '1. Gram Sabha Resolution, 2. Boundary Map, 3. Elder Testimonies & Customary Evidence'
    : 'Enclosed as per Rule 13';
  createEditableTextField(form, page, 'c_evidence_support', evText, leftX + 235, y - 3, contentW - 235, 14, 7.8, false, fontBold);
  y -= 30;

  // Signatures Section
  // Left side: Place & Date
  safeDrawText(page, 'Place:', { x: leftX, y, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'submission_place', data.placeOfSubmission || '', leftX + 38, y - 3, 120, 13, 8.0, false, fontBold);

  // Right side: Signature
  safeDrawText(page, 'Signature / Thumb impression', {
    x: DIMS.pageWidth - leftX - 180,
    y,
    size: 8.8,
    font: fontRegular
  });

  y -= 14;
  safeDrawText(page, 'Date:', { x: leftX, y, size: 8.5, font: fontRegular });
  createEditableTextField(form, page, 'submission_date', data.dateOfSubmission || '', leftX + 38, y - 3, 120, 13, 8.0, false, fontBold);

  safeDrawText(page, 'of the Claimant(s):', {
    x: DIMS.pageWidth - leftX - 180,
    y,
    size: 8.8,
    font: fontRegular
  });

  // Signature line
  page.drawLine({
    start: { x: DIMS.pageWidth - leftX - 180, y: y - 12 },
    end: { x: DIMS.pageWidth - leftX, y: y - 12 },
    thickness: 0.6,
    color: BLACK
  });

  y -= 26;

  // Footnote
  safeDrawText(page, '24 “Form C” in annexure 1 after Form B inserted by G.S.R. 669(E), dated on 06.09.2012', {
    x: leftX,
    y,
    size: 7.0,
    font: fontRegular,
    color: DARK_GRAY
  });

  try {
    form.updateFieldAppearances(fontRegular);
  } catch {
    // Continue
  }

  return await pdfDoc.save();
}

// =========================================================================
// UNIVERSAL EDITABLE ACROFORM PDF DISPATCHER
// =========================================================================
export async function generateEditableFormPdf(
  formType: FormType,
  formData: FormAData | FormBData | FormCData,
  lang: 'en' | 'hi' = 'en'
): Promise<Uint8Array> {
  if (formType === 'FORM_A') {
    return await generateEditableFormAPdf(formData as FormAData, lang);
  } else if (formType === 'FORM_B') {
    return await generateEditableFormBPdf(formData as FormBData, lang);
  } else {
    return await generateEditableFormCPdf(formData as FormCData, lang);
  }
}

// =========================================================================
// FRA CLAIM – STATUTORY DOCUMENTS INDEX (SINGLE A4 PAGE)
// =========================================================================
export async function generateEditableDocumentsIndexPdf(
  data: FrcLetterData,
  _lang: 'en' | 'hi' = 'en'
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontItalic = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);
  const form = pdfDoc.getForm();

  const items = (data.documentsIndexItems && data.documentsIndexItems.length > 0)
    ? data.documentsIndexItems
    : OFFICIAL_DOCUMENTS_INDEX_ITEMS;

  const page = pdfDoc.addPage([DIMS.pageWidth, DIMS.pageHeight]);

  const tableLeft = 16;
  const tableWidth = DIMS.pageWidth - (tableLeft * 2); // 563.28
  const colSNoWidth = 26;
  const colDocWidth = 160;
  const colDescWidth = 320.28;
  const colPageWidth = 57;

  // Outer Border (Gazette Style - Fitted to A4 Page)
  page.drawRectangle({
    x: 10,
    y: 10,
    width: DIMS.pageWidth - 20,
    height: DIMS.pageHeight - 20,
    borderColor: BLACK,
    borderWidth: 1.0
  });
  page.drawRectangle({
    x: 12.5,
    y: 12.5,
    width: DIMS.pageWidth - 25,
    height: DIMS.pageHeight - 25,
    borderColor: rgb(0.2, 0.2, 0.2),
    borderWidth: 0.4
  });

  let y = DIMS.pageHeight - 24;

  // 1. Header
  const title1 = 'FRA CLAIM – STATUTORY DOCUMENTS INDEX';
  safeDrawText(page, title1, {
    x: DIMS.pageWidth / 2 - (title1.length * 3.8),
    y: y - 2,
    size: 13,
    font: fontBold,
    color: BLACK
  });
  y -= 16;

  const subTitle1 = '(As per Official Statutory Checklist – Section 3(1) & 4(1), Forest Rights Act, 2006)';
  safeDrawText(page, subTitle1, {
    x: DIMS.pageWidth / 2 - (subTitle1.length * 2.3),
    y,
    size: 8.2,
    font: fontItalic,
    color: DARK_GRAY
  });
  y -= 15;

  // Extract clean printable values with robust fallbacks
  const rawFather = data.claimantFatherName || data.claimantSpouseOrFather || '';
  const cleanClaimantName = sanitizeToWinAnsi(data.claimantName) || 'Ramu Ram Kamar';
  const cleanClaimNo = sanitizeToWinAnsi(data.claimRefNo) || 'FRA-2026-A-0042';
  const cleanFatherName = sanitizeToWinAnsi(rawFather) || 'Late Sukhram Kamar';
  
  const rawLocList = [data.village, data.tehsil, data.district].filter(Boolean);
  const cleanLocation = sanitizeToWinAnsi(rawLocList.join(', ')) || 'Birgudi, Nagri, Dhamtari';
  
  const cleanSubDate = sanitizeToWinAnsi(data.date) || new Date().toISOString().split('T')[0];
  const cleanPlace = sanitizeToWinAnsi(data.village || data.gramPanchayat) || 'Birgudi';
  const cleanPhone = sanitizeToWinAnsi(data.claimantPhone) || '9876543210';
  const cleanSecretary = sanitizeToWinAnsi(data.frcSecretaryName) || 'Devnath Mandavi';
  const cleanVillage = sanitizeToWinAnsi(data.village) || 'Birgudi';

  // 2. Claimant & Dossier Info Card Banner
  page.drawRectangle({
    x: tableLeft,
    y: y - 36,
    width: tableWidth,
    height: 36,
    color: HEADER_BG,
    borderColor: BLACK,
    borderWidth: 0.7
  });

  // Row 1: Claimant Name & Claim Reg No
  safeDrawText(page, 'Claimant Name:', { x: tableLeft + 6, y: y - 13, size: 8.2, font: fontBold, color: BLACK });
  page.drawRectangle({
    x: tableLeft + 80,
    y: y - 15.5,
    width: 195,
    height: 14.5,
    color: rgb(1, 1, 1),
    borderColor: BORDER_GRAY,
    borderWidth: 0.65
  });
  safeDrawText(page, cleanClaimantName, {
    x: tableLeft + 84,
    y: y - 12.5,
    size: 8.2,
    font: fontBold,
    color: BLACK
  });
  createEditableTextField(form, page, 'idx_claimant_name', cleanClaimantName, tableLeft + 80, y - 15.5, 195, 14.5, 8.2);

  safeDrawText(page, 'Claim Ref / Reg No:', { x: tableLeft + 284, y: y - 13, size: 8.2, font: fontBold, color: BLACK });
  page.drawRectangle({
    x: tableLeft + 380,
    y: y - 15.5,
    width: 175,
    height: 14.5,
    color: rgb(1, 1, 1),
    borderColor: BORDER_GRAY,
    borderWidth: 0.65
  });
  safeDrawText(page, cleanClaimNo, {
    x: tableLeft + 384,
    y: y - 12.5,
    size: 8.2,
    font: fontBold,
    color: BLACK
  });
  createEditableTextField(form, page, 'idx_claim_no', cleanClaimNo, tableLeft + 380, y - 15.5, 175, 14.5, 8.2);

  // Row 2: Father/Spouse & Location
  safeDrawText(page, "Father / Spouse:", { x: tableLeft + 6, y: y - 30, size: 8.2, font: fontBold, color: BLACK });
  page.drawRectangle({
    x: tableLeft + 80,
    y: y - 32.5,
    width: 195,
    height: 14.5,
    color: rgb(1, 1, 1),
    borderColor: BORDER_GRAY,
    borderWidth: 0.65
  });
  safeDrawText(page, cleanFatherName, {
    x: tableLeft + 84,
    y: y - 29.5,
    size: 8.0,
    font: fontRegular,
    color: BLACK
  });
  createEditableTextField(form, page, 'idx_father_name', cleanFatherName, tableLeft + 80, y - 32.5, 195, 14.5, 8.2);

  safeDrawText(page, 'Location (GP/Dist):', { x: tableLeft + 284, y: y - 30, size: 8.2, font: fontBold, color: BLACK });
  page.drawRectangle({
    x: tableLeft + 380,
    y: y - 32.5,
    width: 175,
    height: 14.5,
    color: rgb(1, 1, 1),
    borderColor: BORDER_GRAY,
    borderWidth: 0.65
  });
  safeDrawText(page, cleanLocation, {
    x: tableLeft + 384,
    y: y - 29.5,
    size: 8.0,
    font: fontRegular,
    color: BLACK
  });
  createEditableTextField(form, page, 'idx_location', cleanLocation, tableLeft + 380, y - 32.5, 175, 14.5, 8.2);

  y -= 43;

  // 3. Table Header
  page.drawRectangle({
    x: tableLeft,
    y: y - 18,
    width: tableWidth,
    height: 18,
    color: rgb(0.88, 0.91, 0.94),
    borderColor: BLACK,
    borderWidth: 0.8
  });

  // Column separators
  page.drawLine({ start: { x: tableLeft + colSNoWidth, y }, end: { x: tableLeft + colSNoWidth, y: y - 18 }, thickness: 0.8, color: BLACK });
  page.drawLine({ start: { x: tableLeft + colSNoWidth + colDocWidth, y }, end: { x: tableLeft + colSNoWidth + colDocWidth, y: y - 18 }, thickness: 0.8, color: BLACK });
  page.drawLine({ start: { x: tableLeft + colSNoWidth + colDocWidth + colDescWidth, y }, end: { x: tableLeft + colSNoWidth + colDocWidth + colDescWidth, y: y - 18 }, thickness: 0.8, color: BLACK });

  safeDrawText(page, 'S.N', { x: tableLeft + 5, y: y - 12.5, size: 8.2, font: fontBold });
  safeDrawText(page, 'Document Name', { x: tableLeft + colSNoWidth + 6, y: y - 12.5, size: 8.2, font: fontBold });
  safeDrawText(page, 'Statutory Description / Verification Purpose', { x: tableLeft + colSNoWidth + colDocWidth + 6, y: y - 12.5, size: 8.2, font: fontBold });
  safeDrawText(page, 'Page No.', { x: tableLeft + colSNoWidth + colDocWidth + colDescWidth + 8, y: y - 12.5, size: 8.2, font: fontBold });

  y -= 18;

  // 4. Render All 18 Document Checklist Rows (29.5 pt per row for perfectly balanced fit)
  const rowHeight = 29.5;
  for (let i = 0; i < items.length; i++) {
    const item = items[i];

    page.drawRectangle({
      x: tableLeft,
      y: y - rowHeight,
      width: tableWidth,
      height: rowHeight,
      color: i % 2 === 0 ? rgb(0.98, 0.99, 1) : rgb(1, 1, 1),
      borderColor: BLACK,
      borderWidth: 0.5
    });

    page.drawLine({ start: { x: tableLeft + colSNoWidth, y }, end: { x: tableLeft + colSNoWidth, y: y - rowHeight }, thickness: 0.5, color: BLACK });
    page.drawLine({ start: { x: tableLeft + colSNoWidth + colDocWidth, y }, end: { x: tableLeft + colSNoWidth + colDocWidth, y: y - rowHeight }, thickness: 0.5, color: BLACK });
    page.drawLine({ start: { x: tableLeft + colSNoWidth + colDocWidth + colDescWidth, y }, end: { x: tableLeft + colSNoWidth + colDocWidth + colDescWidth, y: y - rowHeight }, thickness: 0.5, color: BLACK });

    safeDrawText(page, String(item.sNo), {
      x: tableLeft + 7,
      y: y - 17.5,
      size: 8.2,
      font: fontBold,
      color: BLACK
    });

    const docNameLines = wrapTextIntoLines(item.documentName, 28);
    let nameY = docNameLines.length === 1 ? y - 17.5 : y - 12;
    docNameLines.slice(0, 2).forEach((line) => {
      safeDrawText(page, line, {
        x: tableLeft + colSNoWidth + 5,
        y: nameY,
        size: 7.8,
        font: fontBold,
        color: BLACK
      });
      nameY -= 10;
    });

    const descLines = wrapTextIntoLines(item.description, 64);
    let descY = descLines.length === 1 ? y - 17.5 : y - 12;
    descLines.slice(0, 2).forEach((line) => {
      safeDrawText(page, line, {
        x: tableLeft + colSNoWidth + colDocWidth + 5,
        y: descY,
        size: 7.4,
        font: fontRegular,
        color: DARK_GRAY
      });
      descY -= 9.5;
    });

    createEditableTextField(
      form,
      page,
      `doc_page_${item.sNo}`,
      item.pageNo || '',
      tableLeft + colSNoWidth + colDocWidth + colDescWidth + 6,
      y - 23,
      colPageWidth - 12,
      16,
      8.5
    );

    y -= rowHeight;
  }

  y -= 6;

  // 5. Claimant's Statutory Declaration Header Strip
  page.drawRectangle({
    x: tableLeft,
    y: y - 15,
    width: tableWidth,
    height: 15,
    color: HEADER_BG,
    borderColor: BLACK,
    borderWidth: 0.6
  });

  const headerTitle = "CLAIMANT'S STATUTORY DECLARATION & SIGNATURE VERIFICATION";
  safeDrawText(page, headerTitle, {
    x: (DIMS.pageWidth - (headerTitle.length * 4.6)) / 2,
    y: y - 10.5,
    size: 7.6,
    font: fontBold,
    color: BLACK
  });
  y -= 15; // Move exactly to bottom edge of header box

  // Clearance below header box
  y -= 9;

  // Declaration text wrapped into 2 clean lines to prevent text clipping and line overlap
  const declText = `I / We hereby solemnly affirm that all aforementioned statutory documents (S.No. 1 to ${items.length}) are genuine, verified, and enclosed in this FRA Claim Case Dossier for title recognition under Forest Rights Act, 2006.`;
  const declLines = wrapTextIntoLines(declText, 108);
  declLines.forEach((line) => {
    safeDrawText(page, line, {
      x: tableLeft + 4,
      y: y,
      size: 7.2,
      font: fontItalic,
      color: DARK_GRAY
    });
    y -= 9.5;
  });

  y -= 3;

  // Submission Date & Place Bar
  page.drawRectangle({
    x: tableLeft,
    y: y - 16,
    width: tableWidth,
    height: 16,
    color: LIGHT_BG,
    borderColor: rgb(0.7, 0.7, 0.7),
    borderWidth: 0.5
  });

  safeDrawText(page, 'Submission Date:', { x: tableLeft + 6, y: y - 11.5, size: 7.6, font: fontBold, color: BLACK });
  page.drawRectangle({ x: tableLeft + 82, y: y - 13.5, width: 85, height: 12.5, color: rgb(1, 1, 1), borderColor: BORDER_GRAY, borderWidth: 0.5 });
  safeDrawText(page, cleanSubDate, { x: tableLeft + 86, y: y - 10.5, size: 7.4, font: fontRegular, color: BLACK });
  createEditableTextField(form, page, 'idx_sub_date', cleanSubDate, tableLeft + 82, y - 13.5, 85, 12.5, 7.6);

  safeDrawText(page, 'Place:', { x: tableLeft + 176, y: y - 11.5, size: 7.6, font: fontBold, color: BLACK });
  page.drawRectangle({ x: tableLeft + 208, y: y - 13.5, width: 110, height: 12.5, color: rgb(1, 1, 1), borderColor: BORDER_GRAY, borderWidth: 0.5 });
  safeDrawText(page, cleanPlace, { x: tableLeft + 212, y: y - 10.5, size: 7.4, font: fontRegular, color: BLACK });
  createEditableTextField(form, page, 'idx_sub_place', cleanPlace, tableLeft + 208, y - 13.5, 110, 12.5, 7.6);

  safeDrawText(page, 'Claimant Mobile:', { x: tableLeft + 328, y: y - 11.5, size: 7.6, font: fontBold, color: BLACK });
  page.drawRectangle({ x: tableLeft + 410, y: y - 13.5, width: 140, height: 12.5, color: rgb(1, 1, 1), borderColor: BORDER_GRAY, borderWidth: 0.5 });
  safeDrawText(page, cleanPhone, { x: tableLeft + 414, y: y - 10.5, size: 7.4, font: fontBold, color: BLACK });
  createEditableTextField(form, page, 'idx_claimant_phone', cleanPhone, tableLeft + 410, y - 13.5, 140, 12.5, 7.6);

  y -= 16; // Move to bottom of date/place box
  y -= 6; // Clearance before signature boxes

  // 6. Dual Endorsement Boxes (Compact Height = 54 pt)
  const boxWidth = (tableWidth - 10) / 2;
  const boxHeight = 54;

  // Box 1: Claimant Signature
  page.drawRectangle({
    x: tableLeft,
    y: y - boxHeight,
    width: boxWidth,
    height: boxHeight,
    color: LIGHT_BG,
    borderColor: BLACK,
    borderWidth: 0.7
  });

  safeDrawText(page, 'SIGNATURE / THUMB IMPRESSION OF CLAIMANT(S)', {
    x: tableLeft + 8,
    y: y - 11,
    size: 7.4,
    font: fontBold,
    color: BLACK
  });

  safeDrawText(page, `Name: ${cleanClaimantName}  |  Father/Spouse: ${cleanFatherName}`, {
    x: tableLeft + 8,
    y: y - 22,
    size: 6.8,
    font: fontRegular,
    color: DARK_GRAY
  });

  page.drawLine({
    start: { x: tableLeft + 12, y: y - 39 },
    end: { x: tableLeft + boxWidth - 12, y: y - 39 },
    thickness: 0.5,
    color: BLACK
  });

  safeDrawText(page, '[ Signature / Left Thumb Impression of Claimant ]', {
    x: tableLeft + 38,
    y: y - 48,
    size: 6.6,
    font: fontItalic,
    color: DARK_GRAY
  });

  // Box 2: FRC Endorsement
  const box2X = tableLeft + boxWidth + 10;
  page.drawRectangle({
    x: box2X,
    y: y - boxHeight,
    width: boxWidth,
    height: boxHeight,
    color: LIGHT_BG,
    borderColor: BLACK,
    borderWidth: 0.7
  });

  safeDrawText(page, 'FRC OFFICIAL RECEIVING & COMMITTEE ENDORSEMENT', {
    x: box2X + 8,
    y: y - 11,
    size: 7.4,
    font: fontBold,
    color: BLACK
  });

  safeDrawText(page, `Checked by: ${cleanSecretary}  |  Committee: FRC ${cleanVillage}`, {
    x: box2X + 8,
    y: y - 22,
    size: 6.8,
    font: fontRegular,
    color: DARK_GRAY
  });

  page.drawLine({
    start: { x: box2X + 12, y: y - 39 },
    end: { x: box2X + boxWidth - 12, y: y - 39 },
    thickness: 0.5,
    color: BLACK
  });

  safeDrawText(page, '[ Signature & Seal of FRC Secretary / Chairperson ]', {
    x: box2X + 32,
    y: y - 48,
    size: 6.6,
    font: fontItalic,
    color: DARK_GRAY
  });

  // 7. Footer
  safeDrawText(page, 'Statutory Format under Rule 11 & 12, Forest Rights Rules, 2008 (As Amended 2012) | MoTA Standard Single A4 Page Case Dossier Index', {
    x: tableLeft,
    y: 16,
    size: 6.6,
    font: fontItalic,
    color: DARK_GRAY
  });

  safeDrawText(page, 'Page 1 of 1 (Single Page)', {
    x: DIMS.pageWidth - tableLeft - 100,
    y: 16,
    size: 6.6,
    font: fontBold,
    color: DARK_GRAY
  });

  try {
    form.updateFieldAppearances(fontRegular);
  } catch {
    // ignore
  }

  return await pdfDoc.save();
}

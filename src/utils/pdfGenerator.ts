import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { PDFDocument, rgb } from 'pdf-lib';
import { generateEditableFormPdf, generateEditableDocumentsIndexPdf, sanitizeToWinAnsi } from './editablePdfGenerator';
import { FormAData, FormBData, FormCData, FormType, FrcLetterData } from '../types';

export interface MobilePdfResult {
  success: boolean;
  blob?: Blob;
  blobUrl?: string;
  filename: string;
  canNativeShare: boolean;
  error?: string;
}

/**
 * Standardized Official PDF Filename Formatter
 */
export function getOfficialPdfFilename(
  formType: 'FORM_A' | 'FORM_B' | 'FORM_C',
  formData?: {
    claimantName?: string;
    communityName?: string;
    gramSabhaName?: string;
  }
): string {
  const sanitize = (val?: string) => {
    if (!val || !val.trim()) return '';
    return val
      .trim()
      .replace(/[/\\:*?"<>|]/g, '')
      .replace(/\s+/g, '_')
      .replace(/_{2,}/g, '_')
      .slice(0, 50);
  };

  if (formType === 'FORM_A') {
    const name = sanitize(formData?.claimantName);
    return name ? `FRA_Form_A_${name}.pdf` : `FRA_Form_A_Claimant.pdf`;
  } else if (formType === 'FORM_B') {
    const name = sanitize(formData?.communityName);
    return name ? `FRA_Form_B_${name}.pdf` : `FRA_Form_B_Community.pdf`;
  } else {
    const name = sanitize(formData?.gramSabhaName);
    return name ? `FRA_Form_C_${name}.pdf` : `FRA_Form_C_Gram_Sabha.pdf`;
  }
}

/**
 * Resolves the target DOM element across all possible form container IDs.
 */
function resolveTargetElement(elementId: string): HTMLElement | null {
  const candidateIds = [
    elementId,
    'printable-official-fra-form',
    'mobile-offscreen-printable-form',
    'mobile-offscreen-form-inner',
    'mobile-modal-printable-form',
    'claims-register-print-sheet',
    'frc-letter-official-document'
  ];

  for (const id of candidateIds) {
    const el = document.getElementById(id);
    if (el && el.innerHTML.trim().length > 0) return el;
  }

  // Fallback: query for .official-a4-page
  const firstPage = document.querySelector('.official-a4-page');
  if (firstPage && firstPage.parentElement) {
    return firstPage.parentElement;
  }

  return null;
}

/**
 * COMPLETE STATUTORY & TAILWIND LAYOUT STYLESHEET
 * Provides all layout, flex, grid, spacing, border, and typography classes
 * used by FRA Forms A, B, C, Claims Register, and FRC Official Notices.
 * 100% standalone, pure CSS, zero modern CSS tokens that trip html2canvas.
 */
const STATUTORY_MASTER_LAYOUT_CSS = `
  *, *::before, *::after {
    box-sizing: border-box !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
    color-scheme: light !important;
  }

  html, body {
    margin: 0 !important;
    padding: 0 !important;
    background-color: #ffffff !important;
    color: #000000 !important;
    width: 794px !important;
    font-family: "Times New Roman", Times, "Noto Serif", "Noto Sans Devanagari", Georgia, serif !important;
    font-size: 11.5px !important;
    line-height: 1.35 !important;
    -webkit-font-smoothing: antialiased !important;
  }

  #fra-capture-root {
    width: 794px !important;
    margin: 0 auto !important;
    background-color: #ffffff !important;
    color: #000000 !important;
  }

  .official-a4-page {
    width: 794px !important;
    max-width: 794px !important;
    min-width: 794px !important;
    height: 1123px !important;
    min-height: 1123px !important;
    max-height: 1123px !important;
    margin: 0 auto !important;
    padding: 36px 44px 30px 44px !important;
    box-sizing: border-box !important;
    background-color: #ffffff !important;
    color: #000000 !important;
    position: relative !important;
    overflow: hidden !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: space-between !important;
    page-break-after: always !important;
    break-after: page !important;
  }

  /* FLEXBOX UTILITIES */
  .flex { display: flex !important; }
  .inline-flex { display: inline-flex !important; }
  .flex-col { flex-direction: column !important; }
  .flex-row { flex-direction: row !important; }
  .flex-wrap { flex-wrap: wrap !important; }
  .flex-1 { flex: 1 1 0% !important; }
  .flex-auto { flex: 1 1 auto !important; }
  .flex-initial { flex: 0 1 auto !important; }
  .shrink-0, .flex-shrink-0 { flex-shrink: 0 !important; }
  .grow { flex-grow: 1 !important; }

  .items-start { align-items: flex-start !important; }
  .items-center { align-items: center !important; }
  .items-end { align-items: flex-end !important; }
  .items-baseline { align-items: baseline !important; }
  .items-stretch { align-items: stretch !important; }

  .justify-start { justify-content: flex-start !important; }
  .justify-end { justify-content: flex-end !important; }
  .justify-center { justify-content: center !important; }
  .justify-between { justify-content: space-between !important; }
  .justify-around { justify-content: space-around !important; }

  /* GRID UTILITIES */
  .grid { display: grid !important; }
  .grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)) !important; }
  .grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
  .grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
  .grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; }
  .grid-cols-12 { grid-template-columns: repeat(12, minmax(0, 1fr)) !important; }

  /* GAPS */
  .gap-0 { gap: 0 !important; }
  .gap-0\\.5 { gap: 0.125rem !important; }
  .gap-1 { gap: 0.25rem !important; }
  .gap-1\\.5 { gap: 0.375rem !important; }
  .gap-2 { gap: 0.5rem !important; }
  .gap-2\\.5 { gap: 0.625rem !important; }
  .gap-3 { gap: 0.75rem !important; }
  .gap-4 { gap: 1rem !important; }
  .gap-6 { gap: 1.5rem !important; }
  .gap-x-1 { column-gap: 0.25rem !important; }
  .gap-x-2 { column-gap: 0.5rem !important; }
  .gap-x-4 { column-gap: 1rem !important; }
  .gap-x-6 { column-gap: 1.5rem !important; }
  .gap-y-0\\.5 { row-gap: 0.125rem !important; }
  .gap-y-1 { row-gap: 0.25rem !important; }
  .gap-y-2 { row-gap: 0.5rem !important; }

  /* SPACE-Y UTILITIES */
  .space-y-0 > :not([hidden]) ~ :not([hidden]) { margin-top: 0 !important; }
  .space-y-0\\.5 > :not([hidden]) ~ :not([hidden]) { margin-top: 0.125rem !important; }
  .space-y-1 > :not([hidden]) ~ :not([hidden]) { margin-top: 0.25rem !important; }
  .space-y-1\\.5 > :not([hidden]) ~ :not([hidden]) { margin-top: 0.375rem !important; }
  .space-y-2 > :not([hidden]) ~ :not([hidden]) { margin-top: 0.5rem !important; }
  .space-y-2\\.5 > :not([hidden]) ~ :not([hidden]) { margin-top: 0.625rem !important; }
  .space-y-3 > :not([hidden]) ~ :not([hidden]) { margin-top: 0.75rem !important; }

  /* WIDTHS */
  .w-auto { width: auto !important; }
  .w-full { width: 100% !important; }
  .w-5 { width: 1.25rem !important; }
  .w-6 { width: 1.5rem !important; }
  .w-8 { width: 2rem !important; }
  .w-12 { width: 3rem !important; }
  .w-16 { width: 4rem !important; }
  .w-20 { width: 5rem !important; }
  .w-24 { width: 6rem !important; }
  .w-32 { width: 8rem !important; }
  .w-36 { width: 9rem !important; }
  .w-40 { width: 10rem !important; }
  .w-44 { width: 11rem !important; }
  .w-48 { width: 12rem !important; }
  .w-52 { width: 13rem !important; }
  .w-56 { width: 14rem !important; }
  .w-60 { width: 15rem !important; }
  .w-64 { width: 16rem !important; }
  .w-80 { width: 20rem !important; }

  .min-w-0 { min-width: 0 !important; }
  .min-w-\\[150px\\] { min-width: 150px !important; }
  .min-w-\\[180px\\] { min-width: 180px !important; }
  .min-w-\\[200px\\] { min-width: 200px !important; }
  .max-w-full { max-width: 100% !important; }

  /* HEIGHTS */
  .h-auto { height: auto !important; }
  .h-full { height: 100% !important; }
  .h-8 { height: 2rem !important; }
  .h-10 { height: 2.5rem !important; }
  .h-12 { height: 3rem !important; }
  .min-h-\\[16px\\] { min-height: 16px !important; }
  .min-h-\\[18px\\] { min-height: 18px !important; }
  .min-h-\\[20px\\] { min-height: 20px !important; }
  .min-h-\\[22px\\] { min-height: 22px !important; }
  .min-h-\\[24px\\] { min-height: 24px !important; }
  .min-h-\\[32px\\] { min-height: 32px !important; }

  /* PADDINGS */
  .p-0 { padding: 0 !important; }
  .p-0\\.5 { padding: 0.125rem !important; }
  .p-1 { padding: 0.25rem !important; }
  .p-1\\.5 { padding: 0.375rem !important; }
  .p-2 { padding: 0.5rem !important; }
  .p-2\\.5 { padding: 0.625rem !important; }
  .p-3 { padding: 0.75rem !important; }
  .p-4 { padding: 1rem !important; }
  .px-1 { padding-left: 0.25rem !important; padding-right: 0.25rem !important; }
  .px-1\\.5 { padding-left: 0.375rem !important; padding-right: 0.375rem !important; }
  .px-2 { padding-left: 0.5rem !important; padding-right: 0.5rem !important; }
  .px-3 { padding-left: 0.75rem !important; padding-right: 0.75rem !important; }
  .px-4 { padding-left: 1rem !important; padding-right: 1rem !important; }
  .py-0\\.5 { padding-top: 0.125rem !important; padding-bottom: 0.125rem !important; }
  .py-1 { padding-top: 0.25rem !important; padding-bottom: 0.25rem !important; }
  .py-1\\.5 { padding-top: 0.375rem !important; padding-bottom: 0.375rem !important; }
  .py-2 { padding-top: 0.5rem !important; padding-bottom: 0.5rem !important; }
  .pt-0\\.5 { padding-top: 0.125rem !important; }
  .pt-1 { padding-top: 0.25rem !important; }
  .pt-1\\.5 { padding-top: 0.375rem !important; }
  .pt-2 { padding-top: 0.5rem !important; }
  .pt-3 { padding-top: 0.75rem !important; }
  .pt-4 { padding-top: 1rem !important; }
  .pb-0\\.5 { padding-bottom: 0.125rem !important; }
  .pb-1 { padding-bottom: 0.25rem !important; }
  .pb-1\\.5 { padding-bottom: 0.375rem !important; }
  .pb-2 { padding-bottom: 0.5rem !important; }
  .pl-0\\.5 { padding-left: 0.125rem !important; }
  .pl-1 { padding-left: 0.25rem !important; }
  .pl-2 { padding-left: 0.5rem !important; }
  .pl-3 { padding-left: 0.75rem !important; }
  .pl-4 { padding-left: 1rem !important; }
  .pl-6 { padding-left: 1.5rem !important; }
  .pl-8 { padding-left: 2rem !important; }
  .pr-1 { padding-right: 0.25rem !important; }
  .pr-2 { padding-right: 0.5rem !important; }

  /* MARGINS */
  .m-0 { margin: 0 !important; }
  .my-0\\.5 { margin-top: 0.125rem !important; margin-bottom: 0.125rem !important; }
  .my-1 { margin-top: 0.25rem !important; margin-bottom: 0.25rem !important; }
  .my-1\\.5 { margin-top: 0.375rem !important; margin-bottom: 0.375rem !important; }
  .my-2 { margin-top: 0.5rem !important; margin-bottom: 0.5rem !important; }
  .mx-auto { margin-left: auto !important; margin-right: auto !important; }
  .mt-0\\.5 { margin-top: 0.125rem !important; }
  .mt-1 { margin-top: 0.25rem !important; }
  .mt-1\\.5 { margin-top: 0.375rem !important; }
  .mt-2 { margin-top: 0.5rem !important; }
  .mt-3 { margin-top: 0.75rem !important; }
  .mt-4 { margin-top: 1rem !important; }
  .mt-auto { margin-top: auto !important; }
  .mb-0\\.5 { margin-bottom: 0.125rem !important; }
  .mb-1 { margin-bottom: 0.25rem !important; }
  .mb-2 { margin-bottom: 0.5rem !important; }
  .ml-1 { margin-left: 0.25rem !important; }
  .ml-2 { margin-left: 0.5rem !important; }
  .ml-auto { margin-left: auto !important; }
  .mr-1 { margin-right: 0.25rem !important; }

  /* TYPOGRAPHY */
  .text-\\[8px\\] { font-size: 8px !important; }
  .text-\\[8\\.5px\\] { font-size: 8.5px !important; }
  .text-\\[9px\\] { font-size: 9px !important; }
  .text-\\[9\\.5px\\] { font-size: 9.5px !important; }
  .text-\\[10px\\] { font-size: 10px !important; }
  .text-\\[10\\.5px\\] { font-size: 10.5px !important; }
  .text-\\[11px\\] { font-size: 11px !important; }
  .text-\\[11\\.5px\\] { font-size: 11.5px !important; }
  .text-\\[12px\\] { font-size: 12px !important; }
  .text-\\[13px\\] { font-size: 13px !important; }
  .text-\\[14px\\] { font-size: 14px !important; }
  .text-xs { font-size: 0.75rem !important; line-height: 1rem !important; }
  .text-sm { font-size: 0.875rem !important; line-height: 1.25rem !important; }
  .text-base { font-size: 1rem !important; line-height: 1.5rem !important; }
  .text-lg { font-size: 1.125rem !important; line-height: 1.75rem !important; }

  .font-normal { font-weight: 400 !important; }
  .font-medium { font-weight: 500 !important; }
  .font-semibold { font-weight: 600 !important; }
  .font-bold { font-weight: 700 !important; }

  .uppercase { text-transform: uppercase !important; }
  .lowercase { text-transform: lowercase !important; }
  .capitalize { text-transform: capitalize !important; }
  .italic { font-style: italic !important; }
  .not-italic { font-style: normal !important; }

  .tracking-wide { letter-spacing: 0.025em !important; }
  .tracking-wider { letter-spacing: 0.05em !important; }
  .tracking-tight { letter-spacing: -0.025em !important; }

  .leading-none { line-height: 1 !important; }
  .leading-tight { line-height: 1.25 !important; }
  .leading-snug { line-height: 1.375 !important; }
  .leading-normal { line-height: 1.5 !important; }
  .leading-relaxed { line-height: 1.625 !important; }

  .text-left { text-align: left !important; }
  .text-center { text-align: center !important; }
  .text-right { text-align: right !important; }
  .text-justify { text-align: justify !important; }

  .text-black { color: #000000 !important; }
  .text-slate-900 { color: #0f172a !important; }
  .text-slate-800 { color: #1e293b !important; }
  .text-slate-700 { color: #334155 !important; }
  .text-slate-600 { color: #475569 !important; }
  .text-slate-500 { color: #64748b !important; }
  .text-amber-800 { color: #92400e !important; }
  .text-emerald-800 { color: #065f46 !important; }
  .text-blue-800 { color: #1e40af !important; }

  /* BORDERS */
  .border { border: 1px solid #000000 !important; }
  .border-0 { border-width: 0 !important; }
  .border-t { border-top: 1px solid #000000 !important; }
  .border-b { border-bottom: 1px solid #000000 !important; }
  .border-l { border-left: 1px solid #000000 !important; }
  .border-r { border-right: 1px solid #000000 !important; }

  .border-black { border-color: #000000 !important; }
  .border-black\\/20 { border-color: rgba(0, 0, 0, 0.2) !important; }
  .border-black\\/30 { border-color: rgba(0, 0, 0, 0.3) !important; }
  .border-black\\/40 { border-color: rgba(0, 0, 0, 0.4) !important; }
  .border-slate-300 { border-color: #cbd5e1 !important; }
  .border-slate-400 { border-color: #94a3b8 !important; }
  .border-slate-600 { border-color: #475569 !important; }
  .border-slate-700 { border-color: #334155 !important; }
  .border-dashed { border-style: dashed !important; }

  .rounded-none { border-radius: 0 !important; }
  .rounded-sm { border-radius: 0.125rem !important; }
  .rounded { border-radius: 0.25rem !important; }
  .rounded-md { border-radius: 0.375rem !important; }
  .rounded-lg { border-radius: 0.5rem !important; }

  /* BACKGROUNDS */
  .bg-white { background-color: #ffffff !important; }
  .bg-slate-50 { background-color: #f8fafc !important; }
  .bg-slate-100 { background-color: #f1f5f9 !important; }
  .bg-slate-200 { background-color: #e2e8f0 !important; }
  .bg-amber-50 { background-color: #fffbeb !important; }
  .bg-emerald-50 { background-color: #ecfdf5 !important; }
  .bg-transparent { background-color: transparent !important; }

  /* TABLES */
  table {
    width: 100% !important;
    border-collapse: collapse !important;
    border-spacing: 0 !important;
    background-color: #ffffff !important;
    color: #000000 !important;
  }
  th {
    border: 1px solid #000000 !important;
    padding: 4px 6px !important;
    background-color: #f1f5f9 !important;
    color: #000000 !important;
    font-weight: 700 !important;
    text-align: left !important;
  }
  td {
    border: 1px solid #000000 !important;
    padding: 4px 6px !important;
    background-color: #ffffff !important;
    color: #000000 !important;
    vertical-align: top !important;
  }

  /* OVERFLOW & MISC */
  .overflow-hidden { overflow: hidden !important; }
  .overflow-visible { overflow: visible !important; }
  .truncate { overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important; }
  .shadow-none { box-shadow: none !important; }
  .shadow-sm, .shadow-md, .shadow-lg, .shadow-xl, .shadow-2xl { box-shadow: none !important; }

  .print-avoid-break, .fra-major-section, .fra-form-signatures, .fra-qr-verification-block {
    page-break-inside: avoid !important;
    break-inside: avoid !important;
  }

  /* HIDE INTERACTIVE UI IN PRINT/PDF */
  button, nav, header, .sticky, .fra-precision-grid, [data-ignore-pdf="true"], .hidden-in-pdf {
    display: none !important;
  }
`;

/**
 * Extracts and sanitizes rules from live document stylesheets, combining them with master layout CSS.
 */
function getConsolidatedSanitizedStyles(): string {
  let docStyles = '';
  try {
    for (let i = 0; i < document.styleSheets.length; i++) {
      try {
        const sheet = document.styleSheets[i];
        const rules = sheet.cssRules || sheet.rules;
        if (rules) {
          for (let j = 0; j < rules.length; j++) {
            const rule = rules[j];
            // Include utility classes and key definitions
            if (rule.cssText && !rule.cssText.includes('@keyframes')) {
              docStyles += rule.cssText + '\n';
            }
          }
        }
      } catch {
        // Ignore CORS cross-origin stylesheet access restrictions
      }
    }
  } catch (e) {
    console.warn('Could not read document.styleSheets:', e);
  }

  // Sanitize all modern CSS features that break html2canvas / svg parsers
  const sanitizedDocStyles = docStyles
    .replace(/@property[^{]+{[^}]+}/gi, '')
    .replace(/oklch\([^)]+\)/gi, '#000000')
    .replace(/color-mix\([^)]+\)/gi, '#1e293b')
    .replace(/light-dark\(([^,]+),[^)]+\)/gi, '$1');

  return `${STATUTORY_MASTER_LAYOUT_CSS}\n${sanitizedDocStyles}`;
}

/**
 * ISOLATED IFRAME CAPTURE ENGINE:
 * Clones the target DOM into a clean, unstyled iframe with statutory layout CSS.
 * Preserves 100% of the visual layout, flexbox alignments, grid rows, and table widths.
 */
async function captureElementViaIsolatedIframe(
  targetElement: HTMLElement,
  onProgress?: (step: string) => void
): Promise<HTMLCanvasElement[]> {
  if (onProgress) onProgress('Creating clean isolated rendering sandbox...');

  // 1. Create a clean hidden iframe
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.top = '-9999px';
  iframe.style.left = '-9999px';
  iframe.style.width = '794px';
  iframe.style.height = '1123px';
  iframe.style.border = 'none';
  iframe.style.visibility = 'hidden';
  iframe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(iframe);

  try {
    const iframeWindow = iframe.contentWindow;
    const iframeDoc = iframe.contentDocument || iframeWindow?.document;
    if (!iframeDoc || !iframeWindow) {
      throw new Error('Failed to initialize isolated render sandbox');
    }

    // 2. Clone the target element
    const clonedNode = targetElement.cloneNode(true) as HTMLElement;

    // Reset zoom/transform on cloned node
    const zoomLayers = clonedNode.querySelectorAll('.fra-print-zoom-layer');
    zoomLayers.forEach((zl) => {
      if (zl instanceof HTMLElement) {
        zl.style.transform = 'none';
        zl.style.webkitTransform = 'none';
      }
    });

    const masterCss = getConsolidatedSanitizedStyles();

    // 3. Write clean document with consolidated statutory CSS
    iframeDoc.open();
    iframeDoc.write(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8">
          <title>FRA Statutory Export</title>
          <style>${masterCss}</style>
        </head>
        <body>
          <div id="fra-capture-root">
            ${clonedNode.outerHTML}
          </div>
        </body>
      </html>
    `);
    iframeDoc.close();

    // 4. Wait for fonts & layout inside iframe
    if (iframeDoc.fonts) {
      try {
        await iframeDoc.fonts.ready;
      } catch {
        // ignore
      }
    }
    await new Promise((resolve) => setTimeout(resolve, 300));

    // 5. Query for pages in the isolated iframe
    const pageElements = Array.from(iframeDoc.querySelectorAll<HTMLElement>('.official-a4-page'));
    const captureTargets =
      pageElements.length > 0
        ? pageElements
        : [iframeDoc.getElementById('fra-capture-root') || iframeDoc.body];

    const canvases: HTMLCanvasElement[] = [];

    for (let i = 0; i < captureTargets.length; i++) {
      if (onProgress) onProgress(`Rasterizing Page ${i + 1} of ${captureTargets.length}...`);
      const target = captureTargets[i];

      const canvas = await html2canvas(target, {
        scale: 4,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123,
        windowWidth: 794,
        windowHeight: 1123
      });

      canvases.push(canvas);
    }

    return canvases;
  } finally {
    // Always clean up the temporary iframe
    setTimeout(() => {
      if (document.body.contains(iframe)) {
        document.body.removeChild(iframe);
      }
    }, 1500);
  }
}

/**
 * SVG FOREIGN OBJECT FALLBACK ENGINE:
 * Native browser rasterization that uses the browser's own layout engine with master layout CSS.
 */
async function captureElementViaSvgForeignObject(
  element: HTMLElement,
  width = 794,
  height = 1123,
  scale = 2
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not initialize 2D canvas context');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const clone = element.cloneNode(true) as HTMLElement;
  clone.style.transform = 'none';
  clone.style.width = `${width}px`;
  clone.style.backgroundColor = '#ffffff';

  const masterCss = getConsolidatedSanitizedStyles();
  const serialized = new XMLSerializer().serializeToString(clone);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <foreignObject width="100%" height="100%">
        <div xmlns="http://www.w3.org/1999/xhtml" style="background:#ffffff;color:#000000;width:${width}px;height:${height}px;font-family:'Times New Roman',Times,'Noto Serif','Noto Sans Devanagari',Georgia,serif;">
          <style>${masterCss}</style>
          ${serialized}
        </div>
      </foreignObject>
    </svg>
  `;

  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

/**
 * Universal Safe File Download Trigger:
 * Executes file download reliably across desktop, Android Chrome, iOS Safari, and iframe environments.
 */
export function triggerDirectPdfDownload(blob: Blob, filename: string): boolean {
  const cleanFilename = filename.toLowerCase().endsWith('.pdf') ? filename : `${filename}.pdf`;

  try {
    const blobUrl = URL.createObjectURL(blob);

    // Method 1: Invisible Download Anchor
    const anchor = document.createElement('a');
    anchor.style.display = 'none';
    anchor.style.position = 'fixed';
    anchor.style.left = '-9999px';
    anchor.href = blobUrl;
    anchor.download = cleanFilename;
    anchor.setAttribute('download', cleanFilename);

    document.body.appendChild(anchor);
    anchor.click();

    setTimeout(() => {
      if (document.body.contains(anchor)) {
        document.body.removeChild(anchor);
      }
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
    }, 1000);

    return true;
  } catch (err) {
    console.warn('Anchor download failed, attempting Data URL fallback:', err);
    try {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        const fallbackA = document.createElement('a');
        fallbackA.style.display = 'none';
        fallbackA.href = dataUrl;
        fallbackA.download = cleanFilename;
        fallbackA.setAttribute('download', cleanFilename);
        document.body.appendChild(fallbackA);
        fallbackA.click();
        setTimeout(() => {
          if (document.body.contains(fallbackA)) {
            document.body.removeChild(fallbackA);
          }
        }, 1000);
      };
      reader.readAsDataURL(blob);
      return true;
    } catch (err2) {
      console.error('All direct download attempts failed:', err2);
      try {
        const blobUrl = URL.createObjectURL(blob);
        window.open(blobUrl, '_blank');
        return true;
      } catch {
        return false;
      }
    }
  }
}

/**
 * High-Reliability Universal PDF Generator:
 * Generates an official A4 PDF (210mm x 297mm) and triggers download on both Mobile & PC.
 */
export async function generateMobileOptimizedPdf(
  elementId: string,
  filename: string,
  onProgress?: (step: string) => void
): Promise<MobilePdfResult> {
  const cleanFilename = filename.toLowerCase().endsWith('.pdf') ? filename : `${filename}.pdf`;

  try {
    if (onProgress) onProgress('Locating form document in DOM...');

    if (typeof document !== 'undefined' && document.fonts) {
      try {
        await document.fonts.ready;
      } catch {
        // ignore
      }
    }

    const rootElement = resolveTargetElement(elementId);
    if (!rootElement) {
      throw new Error(`Statutory form element #${elementId} is not mounted in the DOM.`);
    }

    let canvases: HTMLCanvasElement[] = [];

    // 1. Primary Engine: Isolated Sandbox Iframe with Complete Layout CSS
    try {
      canvases = await captureElementViaIsolatedIframe(rootElement, onProgress);
    } catch (iframeErr) {
      console.warn('Sandbox iframe capture failed, trying native SVG ForeignObject fallback:', iframeErr);
      if (onProgress) onProgress('Applying native SVG rasterizer...');
      const pages = Array.from(rootElement.querySelectorAll<HTMLElement>('.official-a4-page'));
      const targets = pages.length > 0 ? pages : [rootElement];
      for (const t of targets) {
        const c = await captureElementViaSvgForeignObject(t, 794, 1123, 2);
        canvases.push(c);
      }
    }

    if (!canvases || canvases.length === 0) {
      throw new Error('Canvas capture resulted in 0 pages.');
    }

    if (onProgress) onProgress('Assembling official A4 PDF binary...');

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true
    });

    const pdfPageWidthMm = 210;
    const pdfPageHeightMm = 297;

    for (let i = 0; i < canvases.length; i++) {
      if (i > 0) {
        pdf.addPage('a4', 'portrait');
      }
      const pageCanvas = canvases[i];
      const pageImgData = pageCanvas.toDataURL('image/jpeg', 1.0);
      
      // Calculate proportional height to prevent squashing
      const imgWidthMm = pdfPageWidthMm;
      const imgHeightMm = (pageCanvas.height * imgWidthMm) / pageCanvas.width;
      
      pdf.addImage(pageImgData, 'JPEG', 0, 0, imgWidthMm, imgHeightMm, undefined, 'FAST');
    }

    if (onProgress) onProgress('Finalizing PDF...');

    let finalPdfBlob = pdf.output('blob');

    let canNativeShare = false;
    if (typeof navigator !== 'undefined' && navigator.share && navigator.canShare) {
      try {
        const testFile = new File([finalPdfBlob], cleanFilename, { type: 'application/pdf' });
        canNativeShare = navigator.canShare({ files: [testFile] });
      } catch {
        canNativeShare = false;
      }
    }

    const blobUrl = URL.createObjectURL(finalPdfBlob);

    // Trigger Safe Anchor Download
    triggerDirectPdfDownload(finalPdfBlob, cleanFilename);

    if (onProgress) onProgress('Download initiated!');

    return {
      success: true,
      blob: finalPdfBlob,
      blobUrl,
      filename: cleanFilename,
      canNativeShare
    };
  } catch (err: any) {
    console.error('Universal PDF Generation Error:', err);
    return {
      success: false,
      filename: cleanFilename,
      canNativeShare: false,
      error: err?.message || 'Failed to generate PDF'
    };
  }
}

/**
 * Direct Programmatic PDF Download (Single call wrapper)
 */
export async function generateAndDownloadPdf(elementId: string, filename: string): Promise<boolean> {
  const res = await generateMobileOptimizedPdf(elementId, filename);
  return res.success;
}

/**
 * 100% Vector, Ultra-High Quality, Interactive Fillable & Editable AcroForm PDF Generator & Downloader.
 * Generates an editable PDF where users can click and edit any field directly inside Adobe Acrobat, Chrome, Foxit, WPS, etc.
 */
export async function downloadEditableAcroFormPdf(
  formType: FormType,
  formData: FormAData | FormBData | FormCData,
  lang: 'en' | 'hi' = 'en',
  customFilename?: string,
  onProgress?: (step: string) => void
): Promise<MobilePdfResult> {
  const defaultFilename = getOfficialPdfFilename(formType, formData as any);
  const baseName = customFilename || defaultFilename;
  const cleanFilename = baseName.toLowerCase().endsWith('.pdf') ? baseName : `${baseName}.pdf`;

  try {
    if (onProgress) onProgress('Compiling 100% Vector Editable Form Fields (AcroForm)...');

    const pdfBytes = await generateEditableFormPdf(formType, formData, lang);
    const pdfBlob = new Blob([pdfBytes], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(pdfBlob);

    if (onProgress) onProgress('Saving Interactive Fillable PDF...');

    let canNativeShare = false;
    if (typeof navigator !== 'undefined' && navigator.share && navigator.canShare) {
      try {
        const testFile = new File([pdfBlob], cleanFilename, { type: 'application/pdf' });
        canNativeShare = navigator.canShare({ files: [testFile] });
      } catch {
        canNativeShare = false;
      }
    }

    // Trigger Direct Download
    triggerDirectPdfDownload(pdfBlob, cleanFilename);

    if (onProgress) onProgress('Download initiated!');

    return {
      success: true,
      blob: pdfBlob,
      blobUrl,
      filename: cleanFilename,
      canNativeShare
    };
  } catch (err: any) {
    console.error('Editable AcroForm PDF Generation Error:', err);
    // Fallback to high-res capture if AcroForm fails
    return await generateMobileOptimizedPdf('printable-official-fra-form', cleanFilename, onProgress);
  }
}

/**
 * Mobile Native Share Sheet Helper
 */
export async function sharePdfViaMobile(blob: Blob, filename: string): Promise<boolean> {
  try {
    const file = new File([blob], filename, { type: 'application/pdf' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        title: filename,
        text: 'Forest Rights Act (FRA) Official Prescribed Claim Form',
        files: [file]
      });
      return true;
    }
  } catch (err) {
    console.warn('Native mobile share dismissed or failed:', err);
  }
  return false;
}

/**
 * Direct Browser Print Trigger:
 * Isolates the official statutory A4 document using an isolated print frame and triggers native browser printing.
 * This guarantees 100% exclusion of all surrounding interface, headers, tools, and sidebars.
 */
export async function triggerDirectPrint(elementId: string = 'printable-official-fra-form'): Promise<void> {
  if (typeof window === 'undefined') return;

  // 1. Ensure fonts are fully ready for crisp printing
  if (document.fonts) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  const targetEl = resolveTargetElement(elementId);

  // If a target printable element is found, use an isolated print iframe
  if (targetEl) {
    try {
      // Remove any existing print iframes
      const existingIframe = document.getElementById('fra-isolated-print-frame');
      if (existingIframe && existingIframe.parentNode) {
        existingIframe.parentNode.removeChild(existingIframe);
      }

      const printIframe = document.createElement('iframe');
      printIframe.id = 'fra-isolated-print-frame';
      printIframe.setAttribute('title', 'FRA Official Form Print Engine');
      printIframe.style.position = 'fixed';
      printIframe.style.right = '0';
      printIframe.style.bottom = '0';
      printIframe.style.width = '0';
      printIframe.style.height = '0';
      printIframe.style.border = '0';
      printIframe.style.visibility = 'hidden';
      printIframe.style.zIndex = '-9999';
      document.body.appendChild(printIframe);

      const iframeDoc = printIframe.contentWindow?.document || printIframe.contentDocument;
      if (iframeDoc) {
        iframeDoc.open();

        // Deep clone target element
        const clonedEl = targetEl.cloneNode(true) as HTMLElement;
        clonedEl.querySelectorAll('.no-print, button, [data-ignore-pdf="true"], .precision-grid-overlay').forEach((n) => n.remove());

        iframeDoc.write(`
          <!DOCTYPE html>
          <html lang="en">
            <head>
              <meta charset="utf-8">
              <title>Forest Rights Act (FRA) Prescribed Official Form</title>
              <style>
                @page {
                  size: A4 portrait;
                  margin: 8mm 10mm 8mm 10mm;
                }
                *, *::before, *::after {
                  box-sizing: border-box !important;
                  -webkit-print-color-adjust: exact !important;
                  print-color-adjust: exact !important;
                }
                html, body {
                  background: #ffffff !important;
                  background-color: #ffffff !important;
                  color: #000000 !important;
                  margin: 0 !important;
                  padding: 0 !important;
                  width: 100% !important;
                  font-family: "Times New Roman", Times, "Noto Serif", "Noto Sans Devanagari", Georgia, serif !important;
                  font-size: 11pt !important;
                  line-height: 1.35 !important;
                }
                ${STATUTORY_MASTER_LAYOUT_CSS}
                .official-a4-page {
                  width: 100% !important;
                  max-width: 100% !important;
                  min-width: 100% !important;
                  height: auto !important;
                  min-height: auto !important;
                  max-height: none !important;
                  margin: 0 auto 0 auto !important;
                  padding: 6mm 8mm 6mm 8mm !important;
                  box-sizing: border-box !important;
                  background: #ffffff !important;
                  color: #000000 !important;
                  page-break-after: always !important;
                  break-after: page !important;
                  overflow: visible !important;
                }
                .official-a4-page:last-child {
                  page-break-after: auto !important;
                  break-after: auto !important;
                }
                .no-print, button, [data-ignore-pdf="true"], .precision-grid-overlay {
                  display: none !important;
                }
                table, th, td {
                  border-color: #000000 !important;
                  color: #000000 !important;
                }
                table {
                  border-collapse: collapse !important;
                  width: 100% !important;
                }
                th {
                  background-color: #f8fafc !important;
                  border: 1px solid #000000 !important;
                }
                td {
                  background-color: #ffffff !important;
                  border: 1px solid #000000 !important;
                }
              </style>
            </head>
            <body>
              ${clonedEl.outerHTML}
            </body>
          </html>
        `);
        iframeDoc.close();

        setTimeout(() => {
          try {
            printIframe.contentWindow?.focus();
            printIframe.contentWindow?.print();
          } catch (printErr) {
            console.warn('Iframe print failed, falling back to window.print():', printErr);
            window.focus();
            window.print();
          } finally {
            setTimeout(() => {
              if (document.body.contains(printIframe)) {
                document.body.removeChild(printIframe);
              }
            }, 5000);
          }
        }, 250);
        return;
      }
    } catch (err) {
      console.warn('Direct isolated iframe print creation error:', err);
    }
  }

  // Fallback to window.print() if element not resolvable
  document.documentElement.setAttribute('data-printing-active', 'true');
  if (elementId) {
    document.documentElement.setAttribute('data-print-target', elementId);
  }

  setTimeout(() => {
    try {
      window.focus();
      window.print();
    } catch (e) {
      console.warn('Native window.print() fallback execution error:', e);
    } finally {
      setTimeout(() => {
        document.documentElement.removeAttribute('data-printing-active');
        document.documentElement.removeAttribute('data-print-target');
      }, 1200);
    }
  }, 75);
}

/**
 * Generates and triggers browser download of the 100% Vector & Interactive Fillable AcroForm
 * FRA Claim Documents Index PDF (with Claimant Signature Block).
 */
export async function downloadEditableDocumentsIndexPdf(
  data: FrcLetterData,
  filename?: string
): Promise<void> {
  const bytes = await generateEditableDocumentsIndexPdf(data, 'en');
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename || `FRA_Claim_Documents_Index_${(data.claimantName || 'Claimant').replace(/\s+/g, '_')}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}


import React, { useState } from 'react';
import { FormType, FormAData, FormBData, FormCData, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { 
  downloadEditableAcroFormPdf,
  generateMobileOptimizedPdf, 
  triggerDirectPrint, 
  getOfficialPdfFilename 
} from '../utils/pdfGenerator';
import { PrintContainer } from './PrintContainer';
import { PrecisionGridHelper } from './PrecisionGridHelper';
import { ClaimVerificationQrBlock } from './ClaimVerificationQrBlock';
import { VerificationSummaryModal } from './VerificationSummaryModal';
import { getVerificationPayload, VerificationPayload } from '../utils/qrCodeGenerator';
import { 
  Printer, 
  Download, 
  ArrowLeft, 
  ZoomIn, 
  ZoomOut, 
  Check, 
  CheckCircle2, 
  ShieldCheck, 
  RefreshCw, 
  Bug, 
  Ruler, 
  Sliders,
  Crosshair,
  QrCode
} from 'lucide-react';

interface OfficialFormPreviewProps {
  formType: FormType;
  formAData: FormAData;
  formBData: FormBData;
  formCData: FormCData;
  onBackToEdit?: () => void;
  language: Language;
  embedded?: boolean;
  hideHeader?: boolean;
  statutoryLangOverride?: 'en' | 'hi';
  zoomLevelOverride?: number;
  containerId?: string;
  onOpenPrintDebugger?: () => void;
  showPrecisionGridOverride?: boolean;
  onOpenVerificationSummary?: (payload: VerificationPayload) => void;
}

export const OfficialFormPreview: React.FC<OfficialFormPreviewProps> = ({
  formType,
  formAData,
  formBData,
  formCData,
  onBackToEdit,
  language,
  embedded = false,
  hideHeader = false,
  statutoryLangOverride,
  zoomLevelOverride,
  containerId = 'printable-official-fra-form',
  onOpenPrintDebugger,
  showPrecisionGridOverride,
  onOpenVerificationSummary: parentOnOpenVerification
}) => {
  const t = TRANSLATIONS[language];
  const [internalZoomLevel, setInternalZoomLevel] = useState<number>(100);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [generationStep, setGenerationStep] = useState<string>('');
  const [internalStatutoryLang, setInternalStatutoryLang] = useState<'en' | 'hi'>('en');
  const [verificationModalOpen, setVerificationModalOpen] = useState<boolean>(false);
  const [activeVerificationPayload, setActiveVerificationPayload] = useState<VerificationPayload | null>(null);

  // Precision Grid Helper States
  const [showPrecisionGrid, setShowPrecisionGrid] = useState<boolean>(false);
  const [gridSpacing, setGridSpacing] = useState<'1mm' | '5mm' | '10mm' | '8px' | '12px' | '16px'>('5mm');
  const [showBaselines, setShowBaselines] = useState<boolean>(true);
  const [showMargins, setShowMargins] = useState<boolean>(true);
  const [showFieldBoxes, setShowFieldBoxes] = useState<boolean>(false);
  const [baselineOffset, setBaselineOffset] = useState<number>(0);

  const statutoryLang = statutoryLangOverride ?? internalStatutoryLang;
  const zoomLevel = zoomLevelOverride ?? internalZoomLevel;
  const isGridActive = showPrecisionGridOverride ?? showPrecisionGrid;

  const currentFormData = formType === 'FORM_A' ? formAData : (formType === 'FORM_B' ? formBData : formCData);

  const handleOpenVerification = (payload?: VerificationPayload) => {
    const targetPayload = payload || getVerificationPayload(formType, currentFormData);
    if (parentOnOpenVerification) {
      parentOnOpenVerification(targetPayload);
    } else {
      setActiveVerificationPayload(targetPayload);
      setVerificationModalOpen(true);
    }
  };

  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  // Official Statutory FRA Gazette A4 PDF (100% Vector, Fillable & Editable AcroForm PDF)
  const handleDownload = async () => {
    setIsGeneratingPdf(true);
    setGenerationStep('Formatting Official A4 Gazette Editable PDF...');
    setDownloadSuccess(false);
    
    const nameData = formType === 'FORM_A' 
      ? { claimantName: formAData.claimantName } 
      : formType === 'FORM_B' 
      ? { communityName: formBData.communityName } 
      : { gramSabhaName: formCData.gramSabhaName };
    const filename = getOfficialPdfFilename(formType, nameData);
    
    // Use the html2canvas based generator to ensure exact visual parity with the DOM preview
    const result = await generateMobileOptimizedPdf(
      'printable-official-fra-form',
      filename,
      (step) => setGenerationStep(step)
    );

    setIsGeneratingPdf(false);
    setGenerationStep('');

    if (result.success) {
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    }
  };

  const handlePrint = () => {
    triggerDirectPrint(containerId);
  };

  if (embedded || hideHeader) {
    return (
      <div className="relative">
        <PrintContainer id={containerId} zoomLevel={zoomLevel}>
          {formType === 'FORM_A' && renderOfficialFormA(formAData, statutoryLang, baselineOffset, handleOpenVerification)}
          {formType === 'FORM_B' && renderOfficialFormB(formBData, statutoryLang, baselineOffset, handleOpenVerification)}
          {formType === 'FORM_C' && renderOfficialFormC(formCData, statutoryLang, baselineOffset, handleOpenVerification)}
        </PrintContainer>
        {isGridActive && (
          <PrecisionGridHelper
            showGrid={true}
            showBaselines={showBaselines}
            showMargins={showMargins}
            showFieldBoxes={showFieldBoxes}
            gridSpacing={gridSpacing}
            baselineOffset={baselineOffset}
            onBaselineOffsetChange={setBaselineOffset}
            interactiveInspector={true}
            activeForm={formType}
          />
        )}
      </div>
    );
  }

  return (
    <div className="bg-slate-800 min-h-screen pb-16 official-preview-view-root">
      {/* Top Floating Control Bar */}
      <div id="preview-control-bar" className="sticky top-14 z-30 bg-slate-900 border-b border-slate-700 px-4 py-3 shadow-md no-print">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Back to Edit */}
          <div className="flex items-center gap-2">
            {onBackToEdit && (
              <button
                id="preview-back-to-edit-btn"
                onClick={onBackToEdit}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg border border-slate-600 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t.editForm}</span>
              </button>
            )}
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-300 font-medium pl-2 border-l border-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Official Prescribed Format</span>
            </div>
          </div>

          {/* Statutory Language Toggle & Zoom */}
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg bg-slate-800 border border-slate-700 p-0.5 text-xs font-semibold">
              <button
                onClick={() => setInternalStatutoryLang('en')}
                className={`px-2.5 py-1 rounded cursor-pointer ${
                  statutoryLang === 'en' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                English Format
              </button>
              <button
                onClick={() => setInternalStatutoryLang('hi')}
                className={`px-2.5 py-1 rounded cursor-pointer ${
                  statutoryLang === 'hi' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                हिन्दी प्रारूप
              </button>
            </div>

            {/* Precision Grid Helper Toggle */}
            <button
              id="btn-toggle-precision-grid"
              onClick={() => setShowPrecisionGrid((prev) => !prev)}
              title="Toggle High-Precision Grid Helper & Baseline Alignment Overlay"
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                showPrecisionGrid
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/50 shadow-xs'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              }`}
            >
              <Ruler className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Precision Grid</span>
            </button>

            {/* Zoom Controls */}
            <div className="hidden md:inline-flex items-center rounded-lg bg-slate-800 border border-slate-700 p-0.5 text-xs text-slate-300">
              <button
                onClick={() => setInternalZoomLevel(prev => Math.max(60, prev - 10))}
                className="p-1 hover:text-white cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 font-mono">{zoomLevel}%</span>
              <button
                onClick={() => setInternalZoomLevel(prev => Math.min(130, prev + 10))}
                className="p-1 hover:text-white cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Actions: Download PDF, Print & Debugger */}
          <div className="flex items-center gap-2 relative">
            {onOpenPrintDebugger && (
              <button
                id="btn-inspect-print-layout"
                onClick={onOpenPrintDebugger}
                title="Inspect @media print Layout & Diagnostics"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-bold rounded-lg border border-amber-500/40 shadow-xs transition-colors cursor-pointer"
              >
                <Bug className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Inspect Print Layout</span>
              </button>
            )}

            <button
              id="btn-preview-qr-verify"
              onClick={() => handleOpenVerification()}
              title="View Digital QR Code & Statutory Verification Summary"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 text-xs font-bold rounded-lg border border-emerald-500/40 shadow-xs transition-colors cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">QR Verification</span>
            </button>

            <button
              id="btn-print-official"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 text-white text-xs font-bold rounded-lg border border-emerald-400/40 shadow-xs transition-all cursor-pointer hover:scale-[1.02]"
              title="Direct Print statutory official form on standard A4 paper"
            >
              <Printer className="w-4 h-4 text-emerald-200" />
              <span>{t.directA4Print || t.printOfficialForm}</span>
            </button>

            <button
              id="btn-download-official-pdf"
              onClick={handleDownload}
              disabled={isGeneratingPdf}
              className={`flex items-center gap-2 px-4 py-1.5 text-white text-xs font-bold rounded-lg shadow-sm transition-colors cursor-pointer ${
                downloadSuccess
                  ? 'bg-teal-600 hover:bg-teal-500'
                  : 'bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700'
              }`}
            >
              {isGeneratingPdf ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>{generationStep || 'Generating Official PDF...'}</span>
                </>
              ) : downloadSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                  <span>PDF Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.downloadOfficialPdf}</span>
                  <span className="sm:hidden">Download PDF</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Precision Grid Calibration Sub-Bar (When Grid is Active) */}
      {showPrecisionGrid && (
        <div id="precision-grid-control-bar" className="sticky top-[108px] z-20 bg-slate-900/95 border-b border-cyan-500/30 px-4 py-2 text-xs text-slate-200 shadow-lg no-print">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-cyan-400 font-bold uppercase tracking-wider text-[11.5px] flex items-center gap-1">
                <Crosshair className="w-3.5 h-3.5" />
                Precision Grid Calibration:
              </span>
              
              <div className="flex items-center bg-slate-800 rounded-md border border-slate-700 p-0.5">
                {(['1mm', '5mm', '10mm', '8px', '12px'] as const).map((spacing) => (
                  <button
                    key={spacing}
                    onClick={() => setGridSpacing(spacing)}
                    className={`px-2 py-0.5 text-[12.5px] font-mono rounded cursor-pointer ${
                      gridSpacing === spacing ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {spacing}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showBaselines}
                  onChange={(e) => setShowBaselines(e.target.checked)}
                  className="rounded accent-rose-500 w-3.5 h-3.5"
                />
                <span className="text-rose-300 text-[12.5px] font-medium">Laser Baselines</span>
              </label>

              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMargins}
                  onChange={(e) => setShowMargins(e.target.checked)}
                  className="rounded accent-emerald-500 w-3.5 h-3.5"
                />
                <span className="text-emerald-300 text-[12.5px] font-medium">Marginal Guides</span>
              </label>

              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showFieldBoxes}
                  onChange={(e) => setShowFieldBoxes(e.target.checked)}
                  className="rounded accent-amber-500 w-3.5 h-3.5"
                />
                <span className="text-amber-300 text-[12.5px] font-medium">Field Outlines</span>
              </label>

              {/* Baseline Fine-Tuning Slider */}
              <div className="flex items-center gap-2 bg-slate-800 px-2 py-1 rounded-md border border-slate-700">
                <Sliders className="w-3 h-3 text-cyan-400" />
                <span className="text-[11.5px] text-slate-400">Baseline Δ:</span>
                <input
                  type="range"
                  min="-3"
                  max="3"
                  step="0.5"
                  value={baselineOffset}
                  onChange={(e) => setBaselineOffset(parseFloat(e.target.value))}
                  className="w-16 accent-cyan-400 h-1 cursor-pointer"
                />
                <span className="font-mono text-[11.5px] font-bold text-cyan-300 min-w-[28px]">
                  {baselineOffset > 0 ? `+${baselineOffset}` : baselineOffset}px
                </span>
                {baselineOffset !== 0 && (
                  <button
                    onClick={() => setBaselineOffset(0)}
                    className="text-[9px] text-slate-400 hover:text-cyan-300 underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Official Form Printable Canvas Container */}
      <div className="max-w-4xl mx-auto px-2 sm:px-4 pt-6 flex justify-center">
        <div className="relative">
          <PrintContainer id={containerId} zoomLevel={zoomLevel}>
            {formType === 'FORM_A' && renderOfficialFormA(formAData, statutoryLang, baselineOffset, handleOpenVerification)}
            {formType === 'FORM_B' && renderOfficialFormB(formBData, statutoryLang, baselineOffset, handleOpenVerification)}
            {formType === 'FORM_C' && renderOfficialFormC(formCData, statutoryLang, baselineOffset, handleOpenVerification)}
          </PrintContainer>

          {showPrecisionGrid && (
            <PrecisionGridHelper
              showGrid={true}
              showBaselines={showBaselines}
              showMargins={showMargins}
              showFieldBoxes={showFieldBoxes}
              gridSpacing={gridSpacing}
              baselineOffset={baselineOffset}
              onBaselineOffsetChange={setBaselineOffset}
              interactiveInspector={true}
              activeForm={formType}
            />
          )}
        </div>
      </div>

      {/* Interactive Verification Summary Modal */}
      <VerificationSummaryModal
        isOpen={verificationModalOpen}
        onClose={() => setVerificationModalOpen(false)}
        payload={activeVerificationPayload}
        language={language}
        onDownloadPdf={handleDownload}
        onPrint={handlePrint}
      />
    </div>
  );
};

// ==========================================
// RENDER OFFICIAL FORM A (EXACT STATUTORY GAZETTE REPLICA)
// ==========================================
function renderOfficialFormA(
  data: FormAData,
  lang: 'en' | 'hi',
  _baselineOffset: number = 0,
  onOpenVerification?: (payload?: VerificationPayload) => void
) {
  const isHi = lang === 'hi';
  const validFamilyMembers = (data.familyMembers || []).filter(
    m => (m.name && m.name.trim().length > 0) || (m.relationship && m.relationship.trim().length > 0)
  );

  return (
    <div
      className="official-a4-page bg-white text-black shadow-2xl border border-slate-300 flex flex-col justify-between"
      style={{
        width: '794px',
        minHeight: '1123px',
        boxSizing: 'border-box',
        padding: '16px 36px 12px 36px',
        backgroundColor: '#ffffff',
        color: '#000000',
        position: 'relative',
        fontSize: '11.5px',
        lineHeight: '1.35',
        fontFamily: '"Times New Roman", Times, "Noto Serif", Georgia, serif'
      }}
    >
      <div className="space-y-1.5">
        {/* Top Right Ministry Header */}
        <div className="text-right text-[11.5px] leading-tight text-black pb-0.5 font-medium">
          <div>The Scheduled Tribes and Other Traditional Forest Dwellers</div>
          <div>(Recognition of Forest Rights) Rules, 2008</div>
          <div>Government of India</div>
          <div>Ministry of Tribal Affairs</div>
        </div>

        {/* Center Title Header */}
        <div className="text-center pt-1 pb-1.5 border-b border-black/30">
          <div className="text-[12px] font-bold tracking-wider uppercase">
            {isHi ? "परिशिष्ट - I" : "ANNEXURE - I"}
          </div>
          <div className="text-[12.5px] font-bold">
            {isHi ? "[देखें नियम 6(1)]" : "[See rule 6(1)]"}
          </div>
          <div className="text-[13px] font-bold uppercase tracking-wide mt-0.5">
            {isHi ? "प्रपत्र - क" : "FORM – A"}
          </div>
          <div className="text-[12px] font-bold uppercase tracking-wide mt-0.5">
            {isHi ? "वन भूमि के अधिकारों के लिए दावा प्रपत्र" : "CLAIM FORM FOR RIGHTS TO FOREST LAND"}
          </div>
          <div className="text-[12.5px] font-bold">
            {isHi ? "[देखें नियम 11(1)(क)]" : "[See rule 11(1)(a)]"}
          </div>
        </div>

        {/* Numbered Items 1 to 10 */}
        <div id="form-a-section-particulars" data-section="form-a-particulars" className="fra-major-section fra-form-a-particulars space-y-1 text-[13px] pl-0.5 pt-1">
          {/* 1. Name of claimant */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">1.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "दावेदार(रों) का नाम:" : "Name of the claimant (s):"}</span>
            <div data-acroform-field="claimant_name" data-acroform-value={data.claimantName || ""} className="flex-1 pb-0.5 min-h-[20px] font-bold text-black leading-none">
              {data.claimantName && data.claimantName.trim() ? data.claimantName : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 2. Name of spouse */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">2.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "पति / पत्नी का नाम:" : "Name of the spouse:"}</span>
            <div data-acroform-field="spouse_name" data-acroform-value={data.spouseName || ""} className="flex-1 pb-0.5 min-h-[20px] font-semibold text-black leading-none">
              {data.spouseName && data.spouseName.trim() ? data.spouseName : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 3. Name of father/ mother */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">3.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "माता / पिता का नाम:" : "Name of father/ mother:"}</span>
            <div data-acroform-field="father_mother_name" data-acroform-value={data.fatherOrMotherName || ""} className="flex-1 pb-0.5 min-h-[20px] font-semibold text-black leading-none">
              {data.fatherOrMotherName && data.fatherOrMotherName.trim() ? data.fatherOrMotherName : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 4. Address */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">4.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "पता:" : "Address:"}</span>
            <div data-acroform-field="address" data-acroform-value={data.address ? `${data.address}${data.pinCode ? ` - ${data.pinCode}` : ""}` : ""} className="flex-1 pb-0.5 min-h-[20px] font-normal text-black leading-none">
              {data.address && data.address.trim() ? `${data.address}${data.pinCode ? ` - ${data.pinCode}` : ""}` : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 5. Village */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">5.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "ग्राम:" : "Village:"}</span>
            <div data-acroform-field="village" data-acroform-value={data.village || ""} className="flex-1 pb-0.5 min-h-[20px] font-medium text-black leading-none">
              {data.village && data.village.trim() ? data.village : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 6. Gram Panchayat */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">6.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "ग्राम पंचायत:" : "Gram Panchayat:"}</span>
            <div data-acroform-field="gram_panchayat" data-acroform-value={data.gramPanchayat || ""} className="flex-1 pb-0.5 min-h-[20px] font-medium text-black leading-none">
              {data.gramPanchayat && data.gramPanchayat.trim() ? data.gramPanchayat : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 7. Tehsil/ Taluka */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">7.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "तहसील / तालुका:" : "Tehsil/ Taluka:"}</span>
            <div data-acroform-field="tehsil" data-acroform-value={data.tehsil || ""} className="flex-1 pb-0.5 min-h-[20px] font-medium text-black leading-none">
              {data.tehsil && data.tehsil.trim() ? data.tehsil : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 8. District */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">8.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "जिला:" : "District:"}</span>
            <div data-acroform-field="district" data-acroform-value={data.district ? `${data.district}${data.state ? `, ${data.state}` : ""}` : ""} className="flex-1 pb-0.5 min-h-[20px] font-medium text-black leading-none">
              {data.district && data.district.trim() ? `${data.district}${data.state ? `, ${data.state}` : ""}` : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 9. Category Status */}
          <div className="space-y-0.5 pt-0.5">
            <div className="flex items-end gap-1.5">
              <span className="w-5 shrink-0 font-medium">9.</span>
              <span className="w-52 shrink-0 font-medium">(a) {isHi ? "अनुसूचित जनजाति:" : "Scheduled Tribe:"}</span>
              <div data-acroform-field="st_status" data-acroform-value={data.isScheduledTribe === true ? `Yes${data.stCommunityName ? ` (${data.stCommunityName})` : ""}` : (data.isScheduledTribe === false ? "No" : "")} className="flex-1 pb-0.5 min-h-[20px] font-bold text-black leading-none">
                {data.isScheduledTribe === true ? (
                  <span>Yes {data.stCommunityName ? `(${data.stCommunityName})` : ""}</span>
                ) : data.isScheduledTribe === false ? (
                  <span>No</span>
                ) : (
                  <span>Yes / No</span>
                )}
              </div>
            </div>

            <div className="flex items-end gap-1.5 pl-6">
              <span className="w-52 shrink-0 font-medium">(b) {isHi ? "अन्य पारंपरिक वन निवासी:" : "Other Traditional Forest Dweller:"}</span>
              <div data-acroform-field="otfd_status" data-acroform-value={data.isOtherTraditionalForestDweller === true ? `Yes${data.otfdGenerationProofYears ? ` (${data.otfdGenerationProofYears} yrs/gen)` : ""}` : (data.isOtherTraditionalForestDweller === false ? "No" : "")} className="flex-1 pb-0.5 min-h-[20px] font-bold text-black leading-none">
                {data.isOtherTraditionalForestDweller === true ? (
                  <span>Yes {data.otfdGenerationProofYears ? `(${data.otfdGenerationProofYears} yrs/gen)` : ""}</span>
                ) : data.isOtherTraditionalForestDweller === false ? (
                  <span>No</span>
                ) : (
                  <span>Yes / No</span>
                )}
              </div>
            </div>
          </div>

          {/* 10. Family Members */}
          <div className="pt-1">
            <div className="flex items-center gap-1.5">
              <span className="w-5 shrink-0 font-medium">10.</span>
              <span className="font-medium">
                {isHi
                  ? "परिवार के अन्य सदस्यों के नाम एवं आयु:"
                  : "Name of other members in the family with age:"}
              </span>
              <span className="text-[11.5px] italic text-slate-700 ml-1">
                {isHi ? "(बच्चों और वयस्क आश्रितों सहित)" : "(including children and adult dependents)"}
              </span>
            </div>

            {/* Rendered family member inline/list */}
            <div className="pl-6 pt-1 text-[12.5px]">
              <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                {[0, 1, 2, 3, 4].map((idx) => {
                  const m = validFamilyMembers[idx];
                  if (m) {
                    return (
                      <div key={m.id || idx} data-acroform-field={`family_member_${idx + 1}`} data-acroform-value={`${m.name} (${m.relationship || "Member"}, ${m.age ? `${m.age} yrs` : ""}${m.dependent ? ", Dep." : ""})`} className="flex items-end gap-1 pb-0.5 min-h-[18px]">
                        <span className="font-bold text-[12.5px]">{idx + 1}.</span>
                        <span className="font-bold text-black text-[12.5px] leading-none">{m.name}</span>
                        <span className="text-slate-800 text-[11.5px] ml-auto shrink-0 font-normal leading-none">
                          ({m.relationship || "Member"}, {m.age ? `${m.age} yrs` : ""}{m.dependent ? ", Dep." : ""})
                        </span>
                      </div>
                    );
                  } else {
                    return (
                      <div key={`empty-${idx}`} data-acroform-field={`family_member_${idx + 1}`} data-acroform-value="" className="flex items-end pb-0.5 min-h-[18px] text-[12px] text-slate-500">
                        {idx + 1}. ........................................................................
                      </div>
                    );
                  }
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Nature of claim on land Box (Bordered Full Box) */}
        <div id="form-a-section-nature-of-claim" data-section="form-a-nature-of-claim" className="fra-major-section fra-form-a-nature-of-claim border border-black p-2 my-1 text-[12px] leading-tight space-y-1 bg-white">
          <div className="font-bold text-[12.5px] uppercase tracking-wide border-b border-black/20 pb-0.5">
            {isHi ? "भूमि पर दावे की प्रकृति:" : "Nature of claim on land:"}
          </div>

          {/* Box Item 1 */}
          <div className="space-y-0.5 pl-1">
            <div className="font-medium flex items-baseline justify-between">
              <span>1. {isHi ? "अधिगृहीत वन भूमि का विस्तार" : "Extent of forest land occupied"}</span>
              {data.landExtent.totalArea && (
                <span data-acroform-field="total_area" data-acroform-value={data.landExtent.totalArea || ""} className="font-bold text-black text-[12.5px] px-1.5 pb-0.5">Total: {data.landExtent.totalArea}</span>
              )}
            </div>
            <div className="pl-3 space-y-2">
              <div className="flex items-end gap-2">
                <span className="w-44 shrink-0 font-medium">{isHi ? "a) आवास हेतु" : "a) for habitation"}</span>
                <div data-acroform-field="habitation_area" data-acroform-value={data.landExtent.habitationArea ? `${data.landExtent.habitationArea}` : ""} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                  {data.landExtent.habitationArea ? `: ${data.landExtent.habitationArea}` : <span>&nbsp;</span>}
                </div>
              </div>
              <div className="flex items-end gap-2">
                <span className="w-44 shrink-0 font-medium">{isHi ? "b) काश्तकारी हेतु, यदि कोई हो:" : "b) for self-cultivation, if any:"}</span>
                <div data-acroform-field="cultivation_area" data-acroform-value={data.landExtent.cultivationArea ? `${data.landExtent.cultivationArea}` : ""} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                  {data.landExtent.cultivationArea ? `: ${data.landExtent.cultivationArea}` : <span>&nbsp;</span>}
                </div>
              </div>
              <div className="text-[11px] text-slate-700 italic">
                {isHi ? "(अधिनियम की धारा 3(1) (क) देखें)" : "(See Section 3(1) (a) of the Act)"}
              </div>
            </div>
          </div>

          {/* Box Item 2 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">2. {isHi ? "विवादित भूमि, यदि कोई हो:" : "Disputed lands if any:"}</span>
              <div data-acroform-field="disputed_lands" data-acroform-value={data.natureOfClaim.disputedLand ? (data.natureOfClaim.disputedLandDetails || "Yes (Claimed)") : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                {data.natureOfClaim.disputedLand ? (data.natureOfClaim.disputedLandDetails || "Yes (Claimed)") : "Nil"}
              </div>
            </div>
            <div className="pl-3 text-[11px] text-slate-700 italic pt-0.5">
              {isHi ? "(अधिनियम की धारा 3(1) (च) देखें)" : "(See Section 3(1) (f) of the Act)"}
            </div>
          </div>

          {/* Box Item 3 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">3. {isHi ? "पट्टे/ पट्टेदारी/ अनुदान, यदि कोई हो:" : "Pattas/ leases/ grants, if any:"}</span>
              <div data-acroform-field="pattas_leases" data-acroform-value={data.natureOfClaim.pattasLeasesGrants ? (data.natureOfClaim.pattasLeasesDetails || "Yes (Attached)") : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                {data.natureOfClaim.pattasLeasesGrants ? (data.natureOfClaim.pattasLeasesDetails || "Yes (Attached)") : "Nil"}
              </div>
            </div>
            <div className="pl-3 text-[11px] text-slate-700 italic pt-0.5">
              {isHi ? "(अधिनियम की धारा 3(1) (छ) देखें)" : "(See Section 3(1) (g) of the Act)"}
            </div>
          </div>

          {/* Box Item 4 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">4. {isHi ? "यथास्थान पुनर्वास या वैकल्पिक भूमि हेतु भूमि, यदि कोई हो:" : "Land for in situ rehabilitation or alternative land, if any:"}</span>
              <div data-acroform-field="rehabilitation_land" data-acroform-value={data.natureOfClaim.displacementWithoutCompensation ? (data.natureOfClaim.displacementDetails || "Yes (Applicable)") : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                {data.natureOfClaim.displacementWithoutCompensation ? (data.natureOfClaim.displacementDetails || "Yes (Applicable)") : "Nil"}
              </div>
            </div>
            <div className="pl-3 text-[11px] text-slate-700 italic pt-0.5">
              {isHi ? "(अधिनियम की धारा 3(1) (ड) देखें)" : "(See Section 3(1) (m) of the Act)"}
            </div>
          </div>

          {/* Box Item 5 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">5. {isHi ? "वह भूमि जहाँ से बिना भूमि प्रतिकर के विस्थापित किया गया:" : "Land from where displaced without land compensation:"}</span>
              <div data-acroform-field="displaced_land" data-acroform-value={data.natureOfClaim.displacementDetails ? data.natureOfClaim.displacementDetails : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                {data.natureOfClaim.displacementDetails ? data.natureOfClaim.displacementDetails : "Nil"}
              </div>
            </div>
            <div className="pl-3 text-[11px] text-slate-700 italic pt-0.5">
              {isHi ? "(अधिनियम की धारा 4(8) देखें)" : "(See Section 4(8) of the Act)"}
            </div>
          </div>

          {/* Box Item 6 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">6. {isHi ? "वन ग्रामों में भूमि का विस्तार, यदि कोई हो:" : "Extent of land in forest villages, if any:"}</span>
              <div data-acroform-field="forest_village_land" data-acroform-value={data.natureOfClaim.forestVillageLand ? (data.natureOfClaim.forestVillageDetails || "Yes (Attached)") : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                {data.natureOfClaim.forestVillageLand ? (data.natureOfClaim.forestVillageDetails || "Yes (Attached)") : "Nil"}
              </div>
            </div>
            <div className="pl-3 text-[11px] text-slate-700 italic pt-0.5">
              {isHi ? "(अधिनियम की धारा 3(1) (ज) देखें)" : "(See Section 3(1) (h) of the Act)"}
            </div>
          </div>

          {/* Box Item 7 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">7. {isHi ? "कोई अन्य पारंपरिक अधिकार, यदि कोई हो:" : "Any other traditional right, if any:"}</span>
              <div data-acroform-field="other_traditional_rights" data-acroform-value={data.natureOfClaim.otherTraditionalRights ? (data.natureOfClaim.otherTraditionalRightsDetails || "Yes") : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                {data.natureOfClaim.otherTraditionalRights ? (data.natureOfClaim.otherTraditionalRightsDetails || "Yes") : "Nil"}
              </div>
            </div>
            <div className="pl-3 text-[11px] text-slate-700 italic pt-0.5">
              {isHi ? "(अधिनियम की धारा 3(1) (ठ) देखें)" : "(See Section 3(1) (l) of the Act)"}
            </div>
          </div>

          {/* Box Item 8 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">8. {isHi ? "समर्थन में साक्ष्य:" : "Evidence in support:"}</span>
              <div data-acroform-field="evidence_support" data-acroform-value={data.evidence.govtRecords || data.evidence.physicalStructures || data.evidence.elderStatements || data.evidence.traditionalStructures || data.evidence.otherEvidence ? "Enclosed as per Rule 13 (Govt records, elder statements & site proof)" : "As per Rule 13 (Enclosed)"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none truncate">
                {data.evidence.govtRecords || data.evidence.physicalStructures || data.evidence.elderStatements || data.evidence.traditionalStructures || data.evidence.otherEvidence ? "Enclosed as per Rule 13 (Govt records, elder statements & site proof)" : "As per Rule 13 (Enclosed)"}
              </div>
            </div>
            <div className="pl-3 text-[11px] text-slate-700 italic pt-0.5">
              {isHi ? "(नियम 13 देखें)" : "(See Rule 13)"}
            </div>
          </div>

          {/* Box Item 9 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">9. {isHi ? "अन्य कोई सूचना:" : "Any other information:"}</span>
              <div data-acroform-field="other_info" data-acroform-value={data.otherInformation && data.otherInformation.trim() ? data.otherInformation : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                {data.otherInformation && data.otherInformation.trim() ? data.otherInformation : "Nil"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Signature Area */}
      <div id="form-a-section-signatures" data-section="form-a-signatures" className="fra-major-section fra-form-a-signatures print-avoid-break pt-3 mt-auto">
        <div className="flex justify-between items-end gap-4">
          <div className="text-[12.5px] space-y-2">
            <div className="flex items-end gap-2">
              <span className="font-medium w-24">{isHi ? "स्थान (Place):" : "Place:"}</span>
              <div data-acroform-field="submission_place" data-acroform-value={data.placeOfSubmission || ""} className="min-w-[150px] pb-0.5 min-h-[20px] font-semibold text-black leading-none">
                {data.placeOfSubmission || <span>&nbsp;</span>}
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-medium w-24">{isHi ? "दिनांक (Date):" : "Date:"}</span>
              <div data-acroform-field="submission_date" data-acroform-value={data.dateOfSubmission || ""} className="min-w-[150px] pb-0.5 min-h-[20px] font-semibold text-black leading-none">
                {data.dateOfSubmission || <span>&nbsp;</span>}
              </div>
            </div>
          </div>

          <div className="text-left font-bold text-[13px] leading-tight">
            <div>{isHi ? "दावेदार(रों) के हस्ताक्षर / अंगूठे का निशान:" : "Signature/ Thumb Impression"}</div>
            <div>{isHi ? "" : "of the Claimant(s):"}</div>
            <div className="w-60 h-10 border-b border-black mt-1 flex items-end justify-center pb-0.5 text-[11.5px] text-slate-500 font-normal italic">
              (Signature / Thumb impression)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// RENDER OFFICIAL FORM B (EXACT STATUTORY GAZETTE REPLICA)
// ==========================================
function renderOfficialFormB(
  data: FormBData,
  lang: 'en' | 'hi',
  _baselineOffset: number = 0,
  onOpenVerification?: (payload?: VerificationPayload) => void
) {
  const isHi = lang === 'hi';

  return (
    <div
      className="official-a4-page bg-white text-black shadow-2xl border border-slate-300 flex flex-col justify-between"
      style={{
        width: '794px',
        minHeight: '1123px',
        boxSizing: 'border-box',
        padding: '16px 36px 12px 36px',
        backgroundColor: '#ffffff',
        color: '#000000',
        position: 'relative',
        fontSize: '11.5px',
        lineHeight: '1.35',
        fontFamily: '"Times New Roman", Times, "Noto Serif", Georgia, serif'
      }}
    >
      <div className="space-y-1.5">
        {/* Top Right Ministry Header */}
        <div className="text-right text-[11.5px] leading-tight text-black pb-0.5 font-medium">
          <div>The Scheduled Tribes and Other Traditional Forest Dwellers</div>
          <div>(Recognition of Forest Rights) Rules, 2008</div>
          <div>Government of India</div>
          <div>Ministry of Tribal Affairs</div>
        </div>

        {/* Center Title Header */}
        <div className="text-center pt-1 pb-1.5 border-b border-black/30">
          <div className="text-[13px] font-bold uppercase tracking-wide">
            {isHi ? "प्रपत्र – ख" : "FORM – B"}
          </div>
          <div className="text-[12px] font-bold uppercase tracking-wide mt-0.5">
            {isHi ? "सामुदायिक अधिकारों के लिए दावा प्रपत्र" : "CLAIM FORM FOR COMMUNITY RIGHTS"}
          </div>
          <div className="text-[12.5px] font-bold">
            {isHi ? "[देखें नियम 11(1) (क) एवं (4)]" : "[See rule 11(1) (a) and (4)]"}
          </div>
        </div>

        {/* Numbered Items 1 to 5 */}
        <div id="form-b-section-particulars" data-section="form-b-particulars" className="fra-major-section fra-form-b-particulars space-y-1 text-[13px] pl-0.5 pt-1">
          {/* 1. Name of the claimant(s) */}
          <div className="space-y-0.5">
            <div className="flex items-end gap-1.5 py-0.5">
              <span className="w-5 shrink-0 font-medium">1.</span>
              <span className="w-52 shrink-0 font-medium">{isHi ? "दावेदार(रों) का नाम:" : "Name of the claimant(s):"}</span>
              <div data-acroform-field="community_name" data-acroform-value={data.communityName || ""} className="flex-1 pb-0.5 min-h-[20px] font-bold text-black leading-none">
                {data.communityName && data.communityName.trim() ? data.communityName : <span>&nbsp;</span>}
              </div>
            </div>

            <div className="pl-6 space-y-0.5 pt-0.5">
              <div className="flex items-end gap-2">
                <span className="w-48 shrink-0 font-medium">a. FDST community:</span>
                <div data-acroform-field="fdst_status" data-acroform-value={data.isFDSTCommunity === true ? "Yes" : (data.isFDSTCommunity === false ? "No" : "")} className="flex-1 pb-0.5 min-h-[18px] font-bold text-black leading-none">
                  {data.isFDSTCommunity === true ? "Yes" : data.isFDSTCommunity === false ? "No" : "Yes / No"}
                </div>
              </div>
              <div className="flex items-end gap-2">
                <span className="w-48 shrink-0 font-medium">b. OTFD community:</span>
                <div data-acroform-field="otfd_status" data-acroform-value={data.isOTFDCommunity === true ? "Yes" : (data.isOTFDCommunity === false ? "No" : "")} className="flex-1 pb-0.5 min-h-[18px] font-bold text-black leading-none">
                  {data.isOTFDCommunity === true ? "Yes" : data.isOTFDCommunity === false ? "No" : "Yes / No"}
                </div>
              </div>
            </div>
          </div>

          {/* 2. Village */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">2.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "ग्राम:" : "Village:"}</span>
            <div data-acroform-field="village" data-acroform-value={data.village || ""} className="flex-1 pb-0.5 min-h-[20px] font-medium text-black leading-none">
              {data.village && data.village.trim() ? data.village : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 3. Gram Panchayat */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">3.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "ग्राम पंचायत:" : "Gram Panchayat:"}</span>
            <div data-acroform-field="gram_panchayat" data-acroform-value={data.gramPanchayat || ""} className="flex-1 pb-0.5 min-h-[20px] font-medium text-black leading-none">
              {data.gramPanchayat && data.gramPanchayat.trim() ? data.gramPanchayat : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 4. Tehsil/ Taluka */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">4.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "तहसील / तालुका:" : "Tehsil/ Taluka:"}</span>
            <div data-acroform-field="tehsil" data-acroform-value={data.tehsil || ""} className="flex-1 pb-0.5 min-h-[20px] font-medium text-black leading-none">
              {data.tehsil && data.tehsil.trim() ? data.tehsil : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 5. District */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">5.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "जिला:" : "District:"}</span>
            <div data-acroform-field="district" data-acroform-value={data.district ? `${data.district}${data.state ? `, ${data.state}` : ""}` : ""} className="flex-1 pb-0.5 min-h-[20px] font-medium text-black leading-none">
              {data.district && data.district.trim() ? `${data.district}${data.state ? `, ${data.state}` : ""}` : <span>&nbsp;</span>}
            </div>
          </div>
        </div>

        {/* Nature of community rights enjoyed Box (Bordered Full Box) */}
        <div id="form-b-section-nature-of-rights" data-section="form-b-nature-of-rights" className="fra-major-section fra-form-b-nature-of-rights border border-black p-2.5 my-1 text-[12.5px] leading-tight space-y-1.5 bg-white">
          <div className="font-bold text-[13px] uppercase tracking-wide border-b border-black/30 pb-0.5">
            {isHi ? "उपभोग किए जाने वाले सामुदायिक अधिकारों की प्रकृति:" : "Nature of community rights enjoyed:"}
          </div>

          {/* Box Item 1 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">1. {isHi ? "निस्तार जैसे सामुदायिक अधिकार, यदि कोई हो:" : "Community rights such as nistar, if any:"}</span>
              <div data-acroform-field="nistar_rights" data-acroform-value={data.communityRights.nistarRights ? (data.communityRights.nistarDetails || "Claimed (Attached)") : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                {data.communityRights.nistarRights ? (data.communityRights.nistarDetails || "Claimed (Attached)") : "Nil"}
              </div>
            </div>
            <div className="pl-3 text-[11px] text-slate-700 italic pt-0.5">
              {isHi ? "(अधिनियम की धारा 3(1) (ख) देखें)" : "(See Section 3(1) (b) of the Act)"}
            </div>
          </div>

          {/* Box Item 2 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">2. {isHi ? "लघु वनोपज पर अधिकार, यदि कोई हो:" : "Rights over minor forest produce, if any:"}</span>
              <div data-acroform-field="mfp_rights" data-acroform-value={data.communityRights.minorForestProduce ? (data.communityRights.mfpDetails || "Claimed (Ownership, collection & disposal)") : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                {data.communityRights.minorForestProduce ? (data.communityRights.mfpDetails || "Claimed (Ownership, collection & disposal)") : "Nil"}
              </div>
            </div>
            <div className="pl-3 text-[11px] text-slate-700 italic pt-0.5">
              {isHi ? "(अधिनियम की धारा 3(1) (ग) देखें)" : "(See Section 3(1) (c) of the Act)"}
            </div>
          </div>

          {/* Box Item 3 */}
          <div className="pl-1 pt-0.5 space-y-2">
            <div className="font-medium">
              3. {isHi ? "सामुदायिक अधिकार" : "Community rights"}
            </div>
            <div className="pl-3 space-y-2">
              <div className="flex items-end gap-2">
                <span className="w-80 shrink-0">a. uses or entitlements (fish, water bodies), if any:</span>
                <div data-acroform-field="water_bodies_rights" data-acroform-value={data.communityRights.waterBodiesAndFishing ? (data.communityRights.waterBodiesDetails || "Yes (Water bodies & fisheries)") : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                  {data.communityRights.waterBodiesAndFishing ? (data.communityRights.waterBodiesDetails || "Yes (Water bodies & fisheries)") : "Nil"}
                </div>
              </div>
              <div className="flex items-end gap-2">
                <span className="w-80 shrink-0">b. Grazing, if any:</span>
                <div data-acroform-field="grazing_rights" data-acroform-value={data.communityRights.grazingAndPastoral ? (data.communityRights.grazingDetails || "Yes (Community grazing)") : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                  {data.communityRights.grazingAndPastoral ? (data.communityRights.grazingDetails || "Yes (Community grazing)") : "Nil"}
                </div>
              </div>
              <div className="flex items-end gap-2">
                <span className="w-80 shrink-0">c. Traditional resource access for nomadic and pastoralist, if any:</span>
                <div data-acroform-field="nomadic_rights" data-acroform-value={data.communityRights.nomadicAccess ? (data.communityRights.nomadicDetails || "Yes (Seasonal access)") : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                  {data.communityRights.nomadicAccess ? (data.communityRights.nomadicDetails || "Yes (Seasonal access)") : "Nil"}
                </div>
              </div>
              <div className="text-[11px] text-slate-700 italic pt-0.5">
                {isHi ? "(अधिनियम की धारा 3(1) (छ) देखें)" : "(See Section 3(1) (g) of the Act)"}
              </div>
            </div>
          </div>

          {/* Box Item 4 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">
                4. {isHi ? "पीटीजी और पूर्व-कृषि समुदायों के लिए पर्यावास और निवास के सामुदायिक पट्टे, यदि कोई हो:" : "Community tenures of habitat and habitation for PTGs and pre-agricultural communities, if any:"}
              </span>
              <div data-acroform-field="ptg_habitat" data-acroform-value={data.communityRights.ptgHabitatHabitation ? (data.communityRights.ptgHabitatDetails || "Yes (Applicable)") : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                {data.communityRights.ptgHabitatHabitation ? (data.communityRights.ptgHabitatDetails || "Yes (Applicable)") : "Nil"}
              </div>
            </div>
            <div className="pl-3 text-[11px] text-slate-700 italic pt-0.5">
              {isHi ? "(अधिनियम की धारा 3(1) (ड) देखें)" : "(See Section 3(1) (e) of the Act)"}
            </div>
          </div>

          {/* Box Item 5 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">
                5. {isHi ? "जैव विविधता, बौद्धिक संपदा और पारंपरिक ज्ञान तक पहुंच का अधिकार, यदि कोई हो:" : "Right to access biodiversity, intellectual property and traditional knowledge, if any:"}
              </span>
              <div data-acroform-field="biodiversity_knowledge" data-acroform-value={data.communityRights.biodiversityTraditionalKnowledge ? (data.communityRights.biodiversityDetails || "Yes (Documented)") : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                {data.communityRights.biodiversityTraditionalKnowledge ? (data.communityRights.biodiversityDetails || "Yes (Documented)") : "Nil"}
              </div>
            </div>
            <div className="pl-3 text-[11px] text-slate-700 italic pt-0.5">
              {isHi ? "(अधिनियम की धारा 3(1)(ट) देखें)" : "(See Section 3(1)(k) of the Act)"}
            </div>
          </div>

          {/* Box Item 6 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">6. {isHi ? "कोई अन्य पारंपरिक अधिकार, यदि कोई हो:" : "Other traditional right, if any:"}</span>
              <div data-acroform-field="other_customary_rights" data-acroform-value={data.communityRights.otherCustomaryRights ? (data.communityRights.otherCustomaryDetails || "Yes") : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                {data.communityRights.otherCustomaryRights ? (data.communityRights.otherCustomaryDetails || "Yes") : "Nil"}
              </div>
            </div>
            <div className="pl-3 text-[11px] text-slate-700 italic pt-0.5">
              {isHi ? "(अधिनियम की धारा 3(1)(ठ) देखें)" : "(See Section 3(1)(l) of the Act)"}
            </div>
          </div>

          {/* Box Item 7 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">7. {isHi ? "समर्थन में साक्ष्य:" : "Evidence in support:"}</span>
              <div data-acroform-field="evidence_support" data-acroform-value={data.evidence.communityRecords || data.evidence.elderVillageStatements || data.evidence.physicalSacredSites ? "Enclosed as per Rule 13 (Nistar records, resolution & site proof)" : "As per Rule 13 (Enclosed)"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none truncate">
                {data.evidence.communityRecords || data.evidence.elderVillageStatements || data.evidence.physicalSacredSites ? "Enclosed as per Rule 13 (Nistar records, resolution & site proof)" : "As per Rule 13 (Enclosed)"}
              </div>
            </div>
            <div className="pl-3 text-[11px] text-slate-700 italic pt-0.5">
              {isHi ? "(नियम 13 देखें)" : "(See Rule 13)"}
            </div>
          </div>

          {/* Box Item 8 */}
          <div className="pl-1 pt-0.5">
            <div className="flex items-end gap-2">
              <span className="font-medium shrink-0">8. {isHi ? "अन्य कोई सूचना:" : "Any other information:"}</span>
              <div data-acroform-field="other_info" data-acroform-value={data.otherInformation && data.otherInformation.trim() ? data.otherInformation : "Nil"} className="flex-1 pb-0.5 min-h-[18px] font-semibold text-black leading-none">
                {data.otherInformation && data.otherInformation.trim() ? data.otherInformation : "Nil"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Signature Area */}
      <div id="form-b-section-signatures" data-section="form-b-signatures" className="fra-major-section fra-form-b-signatures print-avoid-break pt-3 mt-auto">
        <div className="flex justify-between items-end gap-4">
          <div className="text-[12.5px] space-y-2">
            <div className="flex items-end gap-2">
              <span className="font-medium w-24">{isHi ? "स्थान (Place):" : "Place:"}</span>
              <div data-acroform-field="submission_place" data-acroform-value={data.placeOfSubmission || ""} className="min-w-[150px] pb-0.5 min-h-[20px] font-semibold text-black leading-none">
                {data.placeOfSubmission || <span>&nbsp;</span>}
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-medium w-24">{isHi ? "दिनांक (Date):" : "Date:"}</span>
              <div data-acroform-field="submission_date" data-acroform-value={data.dateOfSubmission || ""} className="min-w-[150px] pb-0.5 min-h-[20px] font-semibold text-black leading-none">
                {data.dateOfSubmission || <span>&nbsp;</span>}
              </div>
            </div>
          </div>

          <div className="text-left font-bold text-[13px] leading-tight">
            <div>{isHi ? "दावेदार(रों) के हस्ताक्षर / अंगूठे का निशान:" : "Signature/ Thumb Impression"}</div>
            <div>{isHi ? "" : "of the Claimant (s):"}</div>
            <div className="w-60 h-10 border-b border-black mt-1 flex items-end justify-center pb-0.5 text-[11.5px] text-slate-500 font-normal italic">
              (Signature / Thumb impression)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// RENDER OFFICIAL FORM C (EXACT STATUTORY GAZETTE REPLICA)
// ==========================================
function renderOfficialFormC(
  data: FormCData,
  lang: 'en' | 'hi',
  _baselineOffset: number = 0,
  onOpenVerification?: (payload?: VerificationPayload) => void
) {
  const isHi = lang === 'hi';

  return (
    <div
      className="official-a4-page bg-white text-black shadow-2xl border border-slate-300 flex flex-col justify-between"
      style={{
        width: '794px',
        minHeight: '1123px',
        boxSizing: 'border-box',
        padding: '16px 36px 12px 36px',
        backgroundColor: '#ffffff',
        color: '#000000',
        position: 'relative',
        fontSize: '11.5px',
        lineHeight: '1.35',
        fontFamily: '"Times New Roman", Times, "Noto Serif", Georgia, serif'
      }}
    >
      <div className="space-y-1.5">
        {/* Top Right Ministry Header */}
        <div className="text-right text-[11.5px] leading-tight text-black pb-0.5 font-medium">
          <div>The Scheduled Tribes and Other Traditional Forest Dwellers</div>
          <div>(Recognition of Forest Rights) Rules, 2008</div>
          <div>Government of India</div>
          <div>Ministry of Tribal Affairs</div>
        </div>

        {/* Center Title Header */}
        <div className="text-center pt-1 pb-1.5 border-b border-black/30">
          <div className="text-[13px] font-bold uppercase tracking-wide">
            <sup>24</sup>{isHi ? "प्रपत्र – ग" : "FORM – C"}
          </div>
          <div className="text-[12px] font-bold uppercase tracking-wide mt-0.5">
            {isHi
              ? "सामुदायिक वन संसाधन के अधिकारों के लिए दावा प्रपत्र"
              : "CLAIM FORM FOR RIGHTS TO COMMUNITY FOREST RESOURCE"}
          </div>
          <div className="text-[12.5px] font-bold">
            {isHi
              ? "[अधिनियम की धारा 3(1)(झ) तथा नियम 11(1) और 4(क) देखें]"
              : "[See section 3(1) (i) of the Act and rule 11(1) and 4(a)]"}
          </div>
        </div>

        {/* Numbered Items 1 to 5 */}
        <div id="form-c-section-particulars" data-section="form-c-particulars" className="fra-major-section fra-form-c-particulars space-y-1 text-[13px] pl-0.5 pt-1">
          {/* 1. Village/Gram Sabha */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">1.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "ग्राम / ग्राम सभा:" : "Village/Gram Sabha:"}</span>
            <div data-acroform-field="village_gram_sabha" data-acroform-value={data.village || data.gramSabhaName || ""} className="flex-1 pb-0.5 min-h-[20px] font-bold text-black leading-none">
              {data.village || data.gramSabhaName ? (data.village || data.gramSabhaName) : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 2. Gram Panchayat */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">2.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "ग्राम पंचायत:" : "Gram Panchayat:"}</span>
            <div data-acroform-field="gram_panchayat" data-acroform-value={data.gramPanchayat || ""} className="flex-1 pb-0.5 min-h-[20px] font-medium text-black leading-none">
              {data.gramPanchayat && data.gramPanchayat.trim() ? data.gramPanchayat : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 3. Tehsil / Taluka */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">3.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "तहसील / तालुका:" : "Tehsil / Taluka:"}</span>
            <div data-acroform-field="tehsil" data-acroform-value={data.tehsil || ""} className="flex-1 pb-0.5 min-h-[20px] font-medium text-black leading-none">
              {data.tehsil && data.tehsil.trim() ? data.tehsil : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 4. District */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">4.</span>
            <span className="w-52 shrink-0 font-medium">{isHi ? "जिला:" : "District:"}</span>
            <div data-acroform-field="district" data-acroform-value={data.district ? `${data.district}${data.state ? `, ${data.state}` : ""}` : ""} className="flex-1 pb-0.5 min-h-[20px] font-medium text-black leading-none">
              {data.district && data.district.trim() ? `${data.district}${data.state ? `, ${data.state}` : ""}` : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 5. Name(s) of members of the gram sabha */}
          <div className="space-y-0.5 pt-0.5">
            <div className="flex items-start gap-1.5">
              <span className="w-5 shrink-0 font-medium">5.</span>
              <div className="text-justify leading-snug">
                <span>
                  {isHi
                    ? "ग्राम सभा के सदस्यों के नाम [प्रत्येक सदस्य के नाम के आगे अनुसूचित जनजाति / अन्य पारंपरिक वन निवासी की स्थिति दर्शाते हुए अलग शीट संलग्न करें]। "
                    : "Name(s) of members of the gram sabha [Attach as separate sheet, with status of Scheduled Tribes / Other Traditional Forest Dwellers indicated next to each member]."}
                </span>
                <div className="pt-0.5 text-slate-700 italic text-[11.5px]">
                  {isHi
                    ? "दावा करने के लिए कुछ अनुसूचित जनजातियों / अन्य पारंपरिक वन निवासियों की उपस्थिति पर्याप्त है।"
                    : "Presence of few Scheduled Tribes / Other Traditional forest Dwellers is sufficient to make the claim."}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gram Sabha Resolution Paragraph */}
        <div id="form-c-section-resolution" data-section="form-c-resolution" className="fra-major-section fra-form-c-resolution-section space-y-1 text-[12.5px] leading-relaxed text-justify pl-0.5 pt-1">
          <p>
            {isHi
              ? "हम, इस ग्राम सभा के अधोहस्ताक्षरी निवासी सर्वसम्मति से संकल्प पारित करते हैं कि नीचे दिए गए विवरण और संलग्न नक्शे में दर्शाया गया क्षेत्र हमारा सामुदायिक वन संसाधन है, जिसके लिए हम धारा 3(1)(झ) के तहत अपने वन अधिकारों की मान्यता का दावा कर रहे हैं।"
              : "We, the undersigned residents of this Gram Sabha hereby resolve that the area detailed below and in the attached map comprises our Community Forest Resource over which we are claiming recognition of our forest rights under section 3(1)(i)."}
          </p>
          <p className="text-[11.5px] text-slate-700 italic leading-snug">
            {isHi
              ? "[सामुदायिक वन संसाधन का एक नक्शा संलग्न करें, जिसमें गाँव की पारंपरिक या प्रथागत सीमाओं के भीतर स्थान, लैंडमार्क या देहाती समुदायों के मामले में परिदृश्य का मौसमी उपयोग दिखाया गया हो, जिस तक समुदाय की पारंपरिक पहुंच थी और जिसे वे पारंपरिक रूप से स्थायी उपयोग के लिए संरक्षित, पुनर्जीवित और प्रबंधित कर रहे हैं। कृपया ध्यान दें कि यह मौजूदा कानूनी सीमाओं के अनुरूप होना आवश्यक नहीं है।]"
              : "[Attach a map of the community forest resource, showing location, landmarks within the traditional or customary boundaries of the village or seasonal use of landscape in the case of pastoral communities to which the community had traditional access and which they have been traditionally protecting, regenerating, conserving and managing for sustainable use. Please note that this need not correspond to existing legal boundaries.]"}
          </p>
        </div>

        {/* Numbered Items 6 to 8 */}
        <div className="space-y-1 text-[13px] pl-0.5 pt-1">
          {/* 6. Khasra / Compartment No.(s) */}
          <div className="flex items-end gap-1.5 py-0.5">
            <span className="w-5 shrink-0 font-medium">6.</span>
            <span className="font-medium mr-1">
              {isHi
                ? "खसरा / कम्पार्टमेंट संख्या(एँ), यदि कोई हो और यदि ज्ञात हो:"
                : "Khasra / Compartment No.(s), if any and if known:"}
            </span>
            <div data-acroform-field="compartment_numbers" data-acroform-value={data.cfrDescription.compartmentNumbers || ""} className="flex-1 pb-0.5 min-h-[20px] font-semibold text-black leading-none">
              {data.cfrDescription.compartmentNumbers ? data.cfrDescription.compartmentNumbers : <span>&nbsp;</span>}
            </div>
          </div>

          {/* 7. Bordering Villages */}
          <div className="space-y-0.5 pt-0.5">
            <div className="flex items-center gap-1.5">
              <span className="w-5 shrink-0 font-medium">7.</span>
              <span className="font-medium">
                {isHi ? "सीमावर्ती गाँव:" : "Bordering Villages:"}
              </span>
            </div>
            <div className="pl-6 space-y-1 text-[12.5px] pt-0.5">
              <div className="flex items-end gap-1.5">
                <span className="w-6 shrink-0">(i)</span>
                <div data-acroform-field="bordering_village_1" data-acroform-value={data.borderingVillages?.[0] || ""} className="flex-1 pb-0.5 min-h-[18px] font-medium text-black leading-none">
                  {data.borderingVillages?.[0] || <span>&nbsp;</span>}
                </div>
              </div>
              <div className="flex items-end gap-1.5">
                <span className="w-6 shrink-0">(ii)</span>
                <div data-acroform-field="bordering_village_2" data-acroform-value={data.borderingVillages?.[1] || ""} className="flex-1 pb-0.5 min-h-[18px] font-medium text-black leading-none">
                  {data.borderingVillages?.[1] || <span>&nbsp;</span>}
                </div>
              </div>
              <div className="flex items-end gap-1.5">
                <span className="w-6 shrink-0">(iii)</span>
                <div data-acroform-field="bordering_village_3" data-acroform-value={data.borderingVillages?.[2] || ""} className="flex-1 pb-0.5 min-h-[18px] font-medium text-black leading-none">
                  {data.borderingVillages?.[2] || <span>&nbsp;</span>}
                </div>
              </div>
              <div className="text-[11.5px] text-slate-700 italic pt-0.5">
                {isHi
                  ? "(इसमें किसी अन्य गाँव के साथ संसाधनों और जिम्मेदारियों को साझा करने से संबंधित जानकारी भी शामिल हो सकती है।)"
                  : "(This may also include information regarding sharing of resources and responsibilities with any other villages.)"}
              </div>
            </div>
          </div>

          {/* 8. List of Evidence in Support */}
          <div className="pt-1">
            <div className="flex items-center gap-1.5">
              <span className="w-5 shrink-0 font-medium">8.</span>
              <span className="font-medium mr-1">
                {isHi
                  ? "समर्थन में साक्ष्यों की सूची (कृपया नियम 13 देखें):"
                  : "List of Evidence in Support (Please see Rule 13):"}
              </span>
            </div>
            <div className="pl-6 text-[12.5px] font-semibold text-black pt-1">
              <div data-acroform-field="evidence_support" data-acroform-value={data.evidence.gramSabhaResolution || data.evidence.boundaryMapPrepared || data.evidence.elderTestimonies ? "1. Gram Sabha Resolution, 2. Boundary Map, 3. Elder Testimonies & Customary Evidence" : "Enclosed as per Rule 13 (Gram Sabha Resolution, Map & Customary Records)"} className="pb-0.5 min-h-[20px] leading-none">
                {data.evidence.gramSabhaResolution || data.evidence.boundaryMapPrepared || data.evidence.elderTestimonies ? (
                  <span>1. Gram Sabha Resolution, 2. Boundary Map, 3. Elder Testimonies & Customary Evidence</span>
                ) : (
                  <span className="text-slate-600 font-normal italic">Enclosed as per Rule 13 (Gram Sabha Resolution, Map & Customary Records)</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature & Footnote Section */}
      <div id="form-c-section-signatures" data-section="form-c-signatures" className="fra-major-section fra-form-c-signatures print-avoid-break pt-3 mt-auto space-y-2">
        <div className="flex justify-between items-end gap-4">
          <div className="text-[12.5px] space-y-2">
            <div className="flex items-end gap-2">
              <span className="font-medium w-24">{isHi ? "स्थान (Place):" : "Place:"}</span>
              <div data-acroform-field="submission_place" data-acroform-value={data.placeOfSubmission || ""} className="min-w-[150px] pb-0.5 min-h-[20px] font-semibold text-black leading-none">
                {data.placeOfSubmission || <span>&nbsp;</span>}
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-medium w-24">{isHi ? "दिनांक (Date):" : "Date:"}</span>
              <div data-acroform-field="submission_date" data-acroform-value={data.dateOfSubmission || ""} className="min-w-[150px] pb-0.5 min-h-[20px] font-semibold text-black leading-none">
                {data.dateOfSubmission || <span>&nbsp;</span>}
              </div>
            </div>
          </div>

          <div className="text-left font-bold text-[13px] leading-tight">
            <div>{isHi ? "दावेदार(रों) के हस्ताक्षर / अंगूठे का निशान:" : "Signature / Thumb impression"}</div>
            <div>{isHi ? "" : "of the Claimant(s):"}</div>
            <div className="w-60 h-10 border-b border-black mt-1 flex items-end justify-center pb-0.5 text-[11.5px] text-slate-500 font-normal italic">
              (Signature / Thumb impression)
            </div>
          </div>
        </div>

        {/* Footnote */}
        <div className="border-t border-black/30 pt-1 text-[11px] text-slate-700">
          <sup>24</sup> “Form C” in annexure 1 after Form B inserted by G.S.R. 669(E), dated on 06.09.2012
        </div>
      </div>
    </div>
  );
}


import React, { useState, useEffect, useRef } from 'react';
import { FormType, FormAData, FormBData, FormCData, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { 
  generateMobileOptimizedPdf, 
  downloadEditableAcroFormPdf,
  sharePdfViaMobile, 
  MobilePdfResult, 
  triggerDirectPrint, 
  getOfficialPdfFilename,
  triggerDirectPdfDownload 
} from '../utils/pdfGenerator';
import { OfficialFormPreview } from './OfficialFormPreview';
import {
  Download,
  Smartphone,
  Share2,
  CheckCircle2,
  Printer,
  ExternalLink,
  RefreshCw,
  X,
  ShieldCheck,
  FileCheck,
  AlertCircle,
  Eye,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Check,
  Edit3,
  FileText
} from 'lucide-react';

interface MobilePdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  formType: FormType;
  formAData: FormAData;
  formBData: FormBData;
  formCData: FormCData;
  language: Language;
}

export const MobilePdfModal: React.FC<MobilePdfModalProps> = ({
  isOpen,
  onClose,
  formType,
  formAData,
  formBData,
  formCData,
  language
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // Toggle preference for 'Preview before Download' (persisted in localStorage)
  const [previewBeforeDownload, setPreviewBeforeDownload] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('fra_mobile_preview_before_download');
      return saved !== null ? saved === 'true' : true;
    } catch {
      return true;
    }
  });

  const [activeTab, setActiveTab] = useState<'preview' | 'download'>('preview');
  const [pdfType, setPdfType] = useState<'gazette' | 'editable'>('editable');
  const [status, setStatus] = useState<'idle' | 'generating' | 'success' | 'error'>('idle');
  const [progressMsg, setProgressMsg] = useState<string>('');
  const [pdfResult, setPdfResult] = useState<MobilePdfResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [statutoryLang, setStatutoryLang] = useState<'en' | 'hi'>('en');
  const [zoomLevel, setZoomLevel] = useState<number>(55); // Default ~55% for mobile viewport fit
  const previewContainerRef = useRef<HTMLDivElement | null>(null);

  // Sync zoom level based on container width when opening or switching tabs
  const autoFitZoom = () => {
    if (previewContainerRef.current) {
      const containerWidth = previewContainerRef.current.clientWidth;
      if (containerWidth > 0) {
        // A4 page width is 794px, plus small padding
        const calculated = Math.min(100, Math.max(35, Math.floor(((containerWidth - 32) / 794) * 100)));
        setZoomLevel(calculated);
      }
    } else {
      // Fallback based on window width
      const winWidth = typeof window !== 'undefined' ? window.innerWidth : 400;
      if (winWidth < 480) {
        setZoomLevel(45);
      } else if (winWidth < 768) {
        setZoomLevel(60);
      } else {
        setZoomLevel(80);
      }
    }
  };

  // Toggle handler
  const handleTogglePreviewBeforeDownload = (enabled: boolean) => {
    setPreviewBeforeDownload(enabled);
    try {
      localStorage.setItem('fra_mobile_preview_before_download', String(enabled));
    } catch {
      // ignore localStorage exceptions
    }
  };

  // Initialize or reset when modal opens
  useEffect(() => {
    if (isOpen) {
      autoFitZoom();
      if (previewBeforeDownload) {
        setActiveTab('preview');
        setStatus('idle');
      } else {
        setActiveTab('download');
        startMobileGeneration();
      }
    } else {
      setStatus('idle');
      setProgressMsg('');
      setPdfResult(null);
      setErrorMessage('');
    }
  }, [isOpen, formType]);

  // Adjust zoom when tab switches to preview
  useEffect(() => {
    if (activeTab === 'preview' && isOpen) {
      setTimeout(autoFitZoom, 100);
    }
  }, [activeTab, isOpen]);

  const startMobileGeneration = async (chosenType?: 'editable' | 'gazette') => {
    const targetType = chosenType || pdfType;
    if (chosenType) setPdfType(chosenType);

    setActiveTab('download');
    setStatus('generating');
    setProgressMsg(targetType === 'editable' ? 'Compiling 100% Vector Editable AcroForm PDF...' : (t.preparingMobilePdf || 'Preparing official prescribed A4 layout...'));
    setErrorMessage('');

    // Brief delay to ensure offscreen/onscreen DOM container is mounted
    await new Promise((resolve) => setTimeout(resolve, 300));

    const fullFormData =
      formType === 'FORM_A'
        ? formAData
        : formType === 'FORM_B'
        ? formBData
        : formCData;

    const nameData =
      formType === 'FORM_A'
        ? { claimantName: formAData.claimantName }
        : formType === 'FORM_B'
        ? { communityName: formBData.communityName }
        : { gramSabhaName: formCData.gramSabhaName };
    const filename = getOfficialPdfFilename(formType, nameData);

    let result: MobilePdfResult;

    if (targetType === 'editable') {
      result = await downloadEditableAcroFormPdf(
        formType,
        fullFormData,
        statutoryLang,
        filename,
        (step) => setProgressMsg(step)
      );
    } else {
      const targetElementId = document.getElementById('mobile-offscreen-printable-form')
        ? 'mobile-offscreen-printable-form'
        : document.getElementById('mobile-modal-printable-form')
        ? 'mobile-modal-printable-form'
        : 'printable-official-fra-form';

      result = await generateMobileOptimizedPdf(targetElementId, filename, (step) => {
        setProgressMsg(step);
      });
    }

    if (result.success) {
      setPdfResult(result);
      setStatus('success');
    } else {
      setStatus('error');
      setErrorMessage(result.error || 'Could not generate mobile PDF. Please try again.');
    }
  };

  const handleShare = async () => {
    if (pdfResult?.blob) {
      await sharePdfViaMobile(pdfResult.blob, pdfResult.filename);
    }
  };

  const handleDirectDownloadAgain = () => {
    if (pdfResult?.blob) {
      triggerDirectPdfDownload(pdfResult.blob, pdfResult.filename);
    } else {
      startMobileGeneration();
    }
  };

  const handleOpenInNewTab = () => {
    if (pdfResult?.blobUrl) {
      window.open(pdfResult.blobUrl, '_blank');
    }
  };

  const handleMobilePrint = () => {
    const targetElementId = document.getElementById('mobile-modal-printable-form')
      ? 'mobile-modal-printable-form'
      : document.getElementById('printable-official-fra-form')
      ? 'printable-official-fra-form'
      : 'mobile-offscreen-printable-form';
    triggerDirectPrint(targetElementId);
  };

  if (!isOpen) return null;

  const claimantTitle =
    formType === 'FORM_A'
      ? formAData.claimantName || 'Individual Forest Dweller Claim'
      : formType === 'FORM_B'
      ? formBData.gramSabhaName || 'Community Forest Rights'
      : formCData.gramSabhaName || 'Community Forest Resource (CFR)';

  return (
    <div
      id="mobile-pdf-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto animate-in fade-in duration-200"
    >
      {/* Clean Offscreen Container ensuring reliable capture in all scenarios */}
      <div
        id="mobile-offscreen-wrapper"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '794px',
          zIndex: -100,
          opacity: 1,
          pointerEvents: 'none',
          backgroundColor: '#ffffff'
        }}
        aria-hidden="true"
      >
        <div id="mobile-offscreen-printable-form">
          <OfficialFormPreview
            formType={formType}
            formAData={formAData}
            formBData={formBData}
            formCData={formCData}
            language={language}
            embedded={true}
            hideHeader={true}
            containerId="mobile-offscreen-form-inner"
            statutoryLangOverride={statutoryLang}
          />
        </div>
      </div>

      {/* Main Bottom Sheet / Modal Dialog */}
      <div
        id="mobile-pdf-modal-content"
        className="bg-slate-900 border border-slate-700 w-full sm:max-w-2xl rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden text-slate-100 max-h-[94vh] flex flex-col"
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 px-4 py-3 border-b border-emerald-800/40 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-600/30 border border-emerald-500/40 flex items-center justify-center text-emerald-300 shadow-inner">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white leading-tight">
                {t.mobilePdfModalTitle || 'Mobile PDF Generator & Downloader'}
              </h3>
              <p className="text-[10px] sm:text-[11px] text-emerald-300/90 font-medium flex items-center gap-1.5">
                <span>
                  {formType === 'FORM_A' && 'FORM A (IFR)'}
                  {formType === 'FORM_B' && 'FORM B (CR)'}
                  {formType === 'FORM_C' && 'FORM C (CFR)'}
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-300">Gazette A4</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sub-Header: 'Preview before Download' Toggle & Tab Switcher */}
        <div className="bg-slate-950/90 px-3 sm:px-4 py-2 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          {/* Tabs: Preview Layout vs Download */}
          <div className="inline-flex rounded-lg bg-slate-900 p-1 border border-slate-800">
            <button
              id="tab-mobile-preview"
              onClick={() => setActiveTab('preview')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'preview'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{t.previewLayoutTab || 'Preview Layout'}</span>
            </button>

            <button
              id="tab-mobile-download"
              onClick={() => {
                setActiveTab('download');
                if (status === 'idle') {
                  startMobileGeneration();
                }
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'download'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.downloadShareTab || 'Download & Share'}</span>
              {status === 'success' && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              )}
            </button>
          </div>

          {/* 'Preview before Download' Interactive Switch Toggle */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="toggle-preview-before-download"
              className="flex items-center gap-2 cursor-pointer select-none group"
              title="When enabled, allows reviewing the official layout and fields before downloading the PDF."
            >
              <span className="text-[11px] font-medium text-slate-300 group-hover:text-white transition-colors">
                {t.previewBeforeDownload || 'Preview before Download'}
              </span>

              <button
                id="toggle-preview-before-download"
                type="button"
                role="switch"
                aria-checked={previewBeforeDownload}
                onClick={() => handleTogglePreviewBeforeDownload(!previewBeforeDownload)}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  previewBeforeDownload ? 'bg-emerald-600' : 'bg-slate-700'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    previewBeforeDownload ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </label>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto flex flex-col min-h-[340px]">
          {/* TAB 1: INTERACTIVE STATUTORY A4 PREVIEW */}
          {activeTab === 'preview' && (
            <div className="flex-1 flex flex-col bg-slate-950 p-3 sm:p-4 space-y-3">
              {/* Preview Controls Bar */}
              <div className="bg-slate-900/90 rounded-xl p-2.5 border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                {/* Language Switch */}
                <div className="inline-flex rounded-lg bg-slate-800 p-0.5 border border-slate-700">
                  <button
                    onClick={() => setStatutoryLang('en')}
                    className={`px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer ${
                      statutoryLang === 'en'
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    English Format
                  </button>
                  <button
                    onClick={() => setStatutoryLang('hi')}
                    className={`px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer ${
                      statutoryLang === 'hi'
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    हिन्दी प्रारूप
                  </button>
                </div>

                {/* Zoom Controls */}
                <div className="flex items-center gap-1.5">
                  <div className="inline-flex items-center rounded-lg bg-slate-800 border border-slate-700 p-0.5 text-xs text-slate-300">
                    <button
                      onClick={() => setZoomLevel((prev) => Math.max(30, prev - 8))}
                      className="p-1 hover:text-white cursor-pointer"
                      title={t.zoomOut || 'Zoom out'}
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-1.5 font-mono text-[11px]">{zoomLevel}%</span>
                    <button
                      onClick={() => setZoomLevel((prev) => Math.min(110, prev + 8))}
                      className="p-1 hover:text-white cursor-pointer"
                      title={t.zoomIn || 'Zoom in'}
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={autoFitZoom}
                    className="p-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-300 hover:text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                    title="Fit to Screen"
                  >
                    <Maximize2 className="w-3 h-3 text-emerald-400" />
                    <span className="hidden sm:inline">{t.fitToScreen || 'Fit'}</span>
                  </button>
                </div>

                {/* Statutory verification badge */}
                <div className="hidden md:flex items-center gap-1.5 text-[11px] text-emerald-300 font-semibold bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded-md">
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span>{t.layoutVerified || 'Official A4 Layout Verified'}</span>
                </div>
              </div>

              {/* Scrollable Document Canvas Viewport */}
              <div
                ref={previewContainerRef}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl overflow-auto p-2 sm:p-4 flex justify-center items-start min-h-[300px] max-h-[52vh] shadow-inner touch-pan-x touch-pan-y"
              >
                <div
                  className="transition-transform duration-150 origin-top"
                  style={{
                    transform: `scale(${zoomLevel / 100})`,
                    marginBottom: `${Math.max(0, 1123 * (zoomLevel / 100) - 300)}px`
                  }}
                >
                  <OfficialFormPreview
                    formType={formType}
                    formAData={formAData}
                    formBData={formBData}
                    formCData={formCData}
                    language={language}
                    embedded={true}
                    hideHeader={true}
                    containerId="mobile-modal-printable-form"
                    statutoryLangOverride={statutoryLang}
                    zoomLevelOverride={100}
                  />
                </div>
              </div>

              {/* Preview Mode Action Footer */}
              <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
                <div className="text-[11px] text-slate-300 flex items-center gap-1.5 truncate max-w-full sm:max-w-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="truncate">
                    {t.previewBeforeDownloadDesc || 'Verified layout matches official FRA Rules 2008 & 2012'}
                  </span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    id="btn-preview-direct-print"
                    onClick={handleMobilePrint}
                    className="flex-1 sm:flex-initial px-3.5 py-2 bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 text-white border border-emerald-400/40 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer hover:scale-[1.02]"
                    title="Direct print this form on standard A4 paper"
                  >
                    <Printer className="w-3.5 h-3.5 text-emerald-200" />
                    <span>{t.directA4Print || 'Direct A4 Print'}</span>
                  </button>

                  <button
                    id="btn-confirm-and-download-pdf"
                    onClick={startMobileGeneration}
                    className="flex-1 sm:flex-initial px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-[0.98]"
                  >
                    <Download className="w-4 h-4" />
                    <span>{t.confirmAndDownloadPdf || 'Confirm & Download PDF'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PDF GENERATION, DOWNLOAD & MOBILE SHARING */}
          {activeTab === 'download' && (
            <div className="p-4 sm:p-5 space-y-4">
              {/* Claim Summary Badge */}
              <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/80 flex items-center justify-between text-xs">
                <div className="space-y-0.5 truncate pr-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Claimant / Community</span>
                  <p className="font-semibold text-white truncate text-sm">{claimantTitle}</p>
                </div>
                <button
                  onClick={() => setActiveTab('preview')}
                  className="shrink-0 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Review Layout</span>
                </button>
              </div>

              {/* PDF Format Selector */}
              {status !== 'generating' && (
                <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 space-y-2">
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Select PDF Format
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setPdfType('editable');
                        startMobileGeneration('editable');
                      }}
                      className={`p-2.5 rounded-lg border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                        pdfType === 'editable'
                          ? 'bg-emerald-950/80 border-emerald-500 text-white shadow-xs'
                          : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <div className="p-1.5 bg-emerald-500/20 text-emerald-300 rounded-md shrink-0 mt-0.5">
                        <Edit3 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-xs flex items-center gap-1.5">
                          <span>Editable Form (AcroForm)</span>
                          <span className="px-1 py-0.2 bg-emerald-500/30 text-emerald-300 rounded text-[9px] font-bold">Recommended</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          100% Vector crispness. Form fields & checkboxes are editable in Acrobat, Chrome & Mobile viewers.
                        </p>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setPdfType('gazette');
                        startMobileGeneration('gazette');
                      }}
                      className={`p-2.5 rounded-lg border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                        pdfType === 'gazette'
                          ? 'bg-cyan-950/80 border-cyan-500 text-white shadow-xs'
                          : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <div className="p-1.5 bg-cyan-500/20 text-cyan-300 rounded-md shrink-0 mt-0.5">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-xs">
                          Gazette Print PDF (High-Res)
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          300+ DPI statutory gazette replica with digital seal & QR block for physical submissions.
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Generating State */}
              {status === 'generating' && (
                <div className="py-6 text-center space-y-4">
                  <div className="relative inline-flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center">
                      <RefreshCw className="w-6 h-6 text-emerald-400 animate-spin" />
                    </div>
                    <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-sm font-bold text-white">Generating Mobile-Optimized PDF...</h4>
                    <p className="text-xs text-slate-300 font-mono transition-all">
                      {progressMsg || 'Rendering statutory elements...'}
                    </p>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
                    <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full animate-pulse rounded-full w-4/5" />
                  </div>

                  <p className="text-[11px] text-slate-400 italic">
                    Optimized for mobile download, WhatsApp sharing, and official A4 printing.
                  </p>
                </div>
              )}

              {/* Success State */}
              {status === 'success' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="bg-emerald-950/50 border border-emerald-500/40 rounded-xl p-4 text-center space-y-2">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-sm font-bold text-emerald-200">
                      {t.mobilePdfReady || 'Your Official PDF is ready!'}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Downloaded automatically to your device’s <strong>Downloads</strong> folder in high-contrast statutory format.
                    </p>
                    <div className="inline-block font-mono text-[11px] text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded border border-slate-700 truncate max-w-full">
                      {pdfResult?.filename}
                    </div>
                  </div>

                  {/* Mobile Action Buttons Grid */}
                  <div className="space-y-2.5 pt-1">
                    {/* Native Mobile Share Button (WhatsApp / Drive / Files) */}
                    {pdfResult?.canNativeShare && (
                      <button
                        id="mobile-modal-share-btn"
                        onClick={handleShare}
                        className="w-full py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98]"
                      >
                        <Share2 className="w-4 h-4" />
                        <span>{t.mobileShareBtn || 'Share / Save via Mobile (WhatsApp/Drive)'}</span>
                      </button>
                    )}

                    {/* Direct Download Again */}
                    <button
                      id="mobile-modal-redownload-btn"
                      onClick={handleDirectDownloadAgain}
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs flex items-center justify-center gap-2 transition-colors cursor-pointer active:scale-[0.98]"
                    >
                      <Download className="w-4 h-4" />
                      <span>{t.mobileDirectDownloadBtn || 'Download PDF File Again'}</span>
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        id="mobile-modal-open-tab-btn"
                        onClick={handleOpenInNewTab}
                        className="py-2 px-3 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
                        <span>{t.mobileOpenInTabBtn || 'Open in Tab'}</span>
                      </button>

                      <button
                        id="mobile-modal-print-btn"
                        onClick={handleMobilePrint}
                        className="py-2 px-3 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5 text-amber-400" />
                        <span>Print Direct</span>
                      </button>
                    </div>
                  </div>

                  {/* Instructions on submitting physical form */}
                  <div className="bg-slate-800/60 rounded-lg p-3 border border-slate-700/60 text-[11px] text-slate-300 space-y-1">
                    <div className="font-semibold text-white flex items-center gap-1.5">
                      <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Next Step for Submission:</span>
                    </div>
                    <p className="leading-normal text-slate-400">
                      Print the PDF, place physical signatures/thumb impressions, attach supporting documents, and submit to your local <strong>Gram Sabha / Forest Rights Committee (FRC)</strong>.
                    </p>
                  </div>
                </div>
              )}

              {/* Error State */}
              {status === 'error' && (
                <div className="py-4 space-y-3 text-center">
                  <div className="w-10 h-10 rounded-full bg-red-500/20 text-red-400 mx-auto flex items-center justify-center border border-red-500/30">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-bold text-red-300">Generation Notice</h4>
                  <p className="text-xs text-slate-300 px-2">{errorMessage}</p>

                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={startMobileGeneration}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Retry Generation</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('preview')}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Review Layout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-950 p-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-500">Help Desk: 7006824399</span>
            <span className="text-slate-700">•</span>
            <span className="text-[10px] text-slate-500">
              {previewBeforeDownload ? 'Preview Mode: On' : 'Direct Download: On'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};


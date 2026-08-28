import React, { useState, useEffect } from 'react';
import { FormType, FormAData, FormBData, FormCData, Language } from '../types';
import { VerificationPayload, generateQrCodeDataUrl, getVerificationPayload } from '../utils/qrCodeGenerator';
import {
  ShieldCheck,
  CheckCircle2,
  QrCode as QrIcon,
  Download,
  Printer,
  Copy,
  Check,
  ExternalLink,
  X,
  FileText,
  MapPin,
  User,
  Calendar,
  Layers,
  Award,
  Share2,
  TreePine,
  Edit3
} from 'lucide-react';

interface VerificationSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  payload: VerificationPayload | null;
  language: Language;
  onLoadIntoEditor?: (formType: FormType, data: any) => void;
  onDownloadPdf?: () => void;
  onPrint?: () => void;
}

export const VerificationSummaryModal: React.FC<VerificationSummaryModalProps> = ({
  isOpen,
  onClose,
  payload,
  language,
  onLoadIntoEditor,
  onDownloadPdf,
  onPrint
}) => {
  const [copied, setCopied] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    if (payload?.verificationUrl) {
      generateQrCodeDataUrl(payload.verificationUrl, { width: 320, margin: 1 })
        .then((url) => setQrDataUrl(url))
        .catch(() => {});
    }
  }, [payload]);

  if (!isOpen || !payload) return null;

  const handleCopyLink = () => {
    if (payload.verificationUrl) {
      navigator.clipboard.writeText(payload.verificationUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        
        {/* Header with Statutory Verification Banner */}
        <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 border-b border-emerald-500/30 p-4 sm:p-5 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0 shadow-xs">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold uppercase tracking-wider mb-1 border border-emerald-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Digital Form Reference Generated</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white leading-tight">
                FRA Claim Digital Summary
              </h2>
              <p className="text-xs text-slate-400">
                Ministry of Tribal Affairs • Forest Rights Act, 2006 (Rules 2008 / 2012)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-xs sm:text-sm">
          
          {/* Main Verification Certificate Card */}
          <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 space-y-4">
            
            {/* Top Reference Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-700">
              <div>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Claim Reference ID</span>
                <div className="text-base sm:text-lg font-mono font-bold text-emerald-400">
                  {payload.claimRef}
                </div>
              </div>

              <div className="text-right">
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Form & Right Type</span>
                <div className="font-bold text-slate-200">
                  {payload.formName}
                </div>
              </div>
            </div>

            {/* Grid of Verified Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              
              <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-700/60 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                  <User className="w-3.5 h-3.5 text-teal-400" />
                  <span>Claimant / Community Name:</span>
                </div>
                <div className="text-sm font-bold text-white pl-5">
                  {payload.claimantOrGramSabha}
                </div>
                {payload.fatherOrSpouse && (
                  <div className="text-xs text-slate-300 pl-5">
                    {payload.fatherOrSpouse}
                  </div>
                )}
              </div>

              <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-700/60 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>Statutory Category:</span>
                </div>
                <div className="text-sm font-bold text-amber-300 pl-5">
                  {payload.category}
                </div>
              </div>

              <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-700/60 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  <span>Location Particulars:</span>
                </div>
                <div className="text-xs font-semibold text-slate-200 pl-5 space-y-0.5">
                  <div><strong>Village:</strong> {payload.village || 'N/A'} • <strong>GP:</strong> {payload.gramPanchayat || 'N/A'}</div>
                  <div><strong>Tehsil:</strong> {payload.tehsil || 'N/A'} • <strong>District:</strong> {payload.district || 'N/A'}</div>
                  <div><strong>State:</strong> {payload.state || 'N/A'}</div>
                </div>
              </div>

              <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-700/60 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                  <TreePine className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Occupied / Claimed Forest Area:</span>
                </div>
                <div className="text-sm font-bold text-emerald-300 pl-5">
                  {payload.landArea || 'As per Gram Sabha resolution'}
                </div>
                {payload.khasraOrCompartment && (
                  <div className="text-xs text-slate-400 pl-5">
                    Khasra/Compt: {payload.khasraOrCompartment}
                  </div>
                )}
              </div>

            </div>

            {/* Verification Metadata & QR Code Section */}
            <div className="bg-slate-900/90 border border-slate-700 rounded-xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-20 h-20 bg-white p-1 rounded-lg border border-slate-600 shrink-0 shadow-sm flex items-center justify-center">
                  {qrDataUrl ? (
                    <img src={qrDataUrl} alt="QR Code" className="w-full h-full object-contain" />
                  ) : (
                    <QrIcon className="w-8 h-8 text-slate-400 animate-pulse" />
                  )}
                </div>

                <div className="space-y-1 text-xs">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Digital Reference Hash</span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    {payload.securityHash}
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>Submission Date: <strong>{payload.submissionDate}</strong></span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyLink}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg text-xs font-bold text-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Link Copied!' : 'Copy Reference URL'}</span>
                </button>
              </div>
            </div>

            {/* Official Legal Guidance Note */}
            <div className="text-[11px] text-slate-400 leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-800">
              <strong>Important Note:</strong> This is a digital reference copy generated by the application. It reflects the claim particulars entered for the Forest Rights Committee (FRC). This is NOT an official government certificate. Title recognition is finalized only pursuant to statutory Gram Sabha approval and DLC certification.
            </div>

          </div>

        </div>

        {/* Modal Bottom Actions */}
        <div className="bg-slate-950 border-t border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {onLoadIntoEditor && (
              <button
                onClick={() => {
                  onLoadIntoEditor(payload.formType, payload);
                  onClose();
                }}
                className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Open in Form Editor</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {onPrint && (
              <button
                onClick={() => {
                  onClose();
                  onPrint();
                }}
                className="px-3.5 py-2 bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 text-white border border-emerald-400/40 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer hover:scale-[1.02]"
                title="Direct print official statutory form on A4 paper"
              >
                <Printer className="w-3.5 h-3.5 text-emerald-200" />
                <span>Direct A4 Print</span>
              </button>
            )}

            {onDownloadPdf && (
              <button
                onClick={() => {
                  onClose();
                  onDownloadPdf();
                }}
                className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Reference PDF</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

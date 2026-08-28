import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Phone, MessageSquare, Shield, Clock, HelpCircle, X, Copy, Check, Info, FileText, CheckCircle2 } from 'lucide-react';

interface HelpDeskModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: Language;
  onOpenFrcLetters?: () => void;
  onOpenRegister?: () => void;
}

export const HelpDeskModal: React.FC<HelpDeskModalProps> = ({
  isOpen,
  onClose,
  currentLanguage,
  onOpenFrcLetters,
  onOpenRegister
}) => {
  const t = TRANSLATIONS[currentLanguage];
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);

  if (!isOpen) return null;

  const phone1 = "7006824399";
  const phone2 = "9797504466";

  const handleCopy = (num: string) => {
    navigator.clipboard.writeText(num);
    setCopiedNumber(num);
    setTimeout(() => setCopiedNumber(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl shadow-2xl w-full max-w-2xl text-white overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 px-6 py-4 border-b border-emerald-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span>{t.helpDeskTitle}</span>
                <span className="text-[11px] bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded-full font-semibold">
                  Active Helpline
                </span>
              </h2>
              <p className="text-xs text-slate-300">
                {t.helpDeskSubtitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800/80 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Primary Helpline Phone Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Contact Card 1 */}
            <div className="bg-slate-800/90 border border-emerald-500/30 rounded-xl p-4 flex flex-col justify-between hover:border-emerald-400/60 transition-all shadow-md">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                    Primary Helpline (1)
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-300 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-700/50">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Available
                  </span>
                </div>
                <div className="text-2xl font-black tracking-wide text-white font-mono my-1">
                  +91 {phone1}
                </div>
                <p className="text-xs text-slate-300 mb-4">
                  FRA Form Filling & Verification Support / दावा प्रपत्र व FRC परामर्श
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-700/60">
                <a
                  href={`tel:${phone1}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-colors shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`https://wa.me/91${phone1}?text=${encodeURIComponent('Hello, I need assistance regarding Forest Rights Act (FRA) form filling and FRC documentation.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold rounded-lg transition-colors"
                  title="Chat on WhatsApp"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-300" />
                  <span>WhatsApp</span>
                </a>
                <button
                  onClick={() => handleCopy(phone1)}
                  className="p-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs"
                  title="Copy Number"
                >
                  {copiedNumber === phone1 ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Contact Card 2 */}
            <div className="bg-slate-800/90 border border-emerald-500/30 rounded-xl p-4 flex flex-col justify-between hover:border-emerald-400/60 transition-all shadow-md">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                    Secondary Helpline (2)
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-300 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-700/50">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Available
                  </span>
                </div>
                <div className="text-2xl font-black tracking-wide text-white font-mono my-1">
                  +91 {phone2}
                </div>
                <p className="text-xs text-slate-300 mb-4">
                  Gram Sabha, SDLC & Documentation Help / ग्राम सभा व विधिक सहायता
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-700/60">
                <a
                  href={`tel:${phone2}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-colors shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`https://wa.me/91${phone2}?text=${encodeURIComponent('Hello, I need help with FRA Claim Records & FRC Official Letters.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold rounded-lg transition-colors"
                  title="Chat on WhatsApp"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-300" />
                  <span>WhatsApp</span>
                </a>
                <button
                  onClick={() => handleCopy(phone2)}
                  className="p-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs"
                  title="Copy Number"
                >
                  {copiedNumber === phone2 ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

          </div>

          {/* Quick Help Desk Services Provided */}
          <div className="bg-slate-800/50 border border-slate-700/80 rounded-xl p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Available Statutory & Procedural Guidance (सहायता विषय)</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-medium">Form A, B & C Online Filling:</strong>
                  Help with boundary description, ST/OTFD 75-year criteria, and family details.
                </div>
              </div>

              <div className="flex items-start gap-2 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-medium">Rule 13 Evidence Checklist:</strong>
                  Guidance on voter lists, forest fines, elder statements & traditional signs.
                </div>
              </div>

              <div className="flex items-start gap-2 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-medium">FRC Official Letters & Notices:</strong>
                  Drafting spot inspection notices, Panchnama, and Gram Sabha resolutions.
                </div>
              </div>

              <div className="flex items-start gap-2 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-medium">Claims Record Register:</strong>
                  Assistance in tracking submitted claims through SDLC and DLC stages.
                </div>
              </div>
            </div>
          </div>

          {/* Quick Action Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-emerald-950/40 border border-emerald-700/40 rounded-xl text-xs">
            <div className="flex items-center gap-2 text-emerald-200">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Helpline Hours: <strong>9:00 AM – 7:00 PM IST</strong> (Mon to Sat)</span>
            </div>
            <div className="flex items-center gap-2">
              {onOpenFrcLetters && (
                <button
                  onClick={() => { onClose(); onOpenFrcLetters(); }}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-lg text-xs font-semibold"
                >
                  Open FRC Letters
                </button>
              )}
              {onOpenRegister && (
                <button
                  onClick={() => { onClose(); onOpenRegister(); }}
                  className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold"
                >
                  Open Claims Register
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-950 px-6 py-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-slate-400" />
            <span>Direct helpline for Forest Rights Committee & Claimants</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

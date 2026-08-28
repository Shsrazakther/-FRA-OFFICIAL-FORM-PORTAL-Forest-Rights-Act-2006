import React, { useState } from 'react';
import { StatutoryConfig, INITIAL_STATUTORY_CONFIG } from '../data/adminSettings';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { ShieldCheck, ExternalLink, HelpCircle, FileText, CheckCircle2, Save, X, BookOpen, AlertOctagon } from 'lucide-react';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({ isOpen, onClose, language }) => {
  if (!isOpen) return null;

  const t = TRANSLATIONS[language];
  const [config, setConfig] = useState<StatutoryConfig>(() => {
    const saved = localStorage.getItem('fra_admin_statutory_config');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_STATUTORY_CONFIG;
      }
    }
    return INITIAL_STATUTORY_CONFIG;
  });

  const [activeTab, setActiveTab] = useState<'gazette' | 'faqs' | 'disclaimer'>('gazette');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveConfig = () => {
    localStorage.setItem('fra_admin_statutory_config', JSON.stringify(config));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-bold text-base">
                Statutory Compliance & Ministry Source Management
              </h3>
              <p className="text-xs text-slate-300">
                Official Gazette Notifications, Version Verification & Legal Guidelines
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="bg-slate-100 px-6 pt-3 flex gap-4 border-b border-slate-200 text-xs font-bold">
          <button
            onClick={() => setActiveTab('gazette')}
            className={`pb-2.5 border-b-2 transition-colors ${
              activeTab === 'gazette'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Gazette & Ministry Sources
          </button>
          <button
            onClick={() => setActiveTab('faqs')}
            className={`pb-2.5 border-b-2 transition-colors ${
              activeTab === 'faqs'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Statutory FAQs & Guidance
          </button>
          <button
            onClick={() => setActiveTab('disclaimer')}
            className={`pb-2.5 border-b-2 transition-colors ${
              activeTab === 'disclaimer'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Legal Disclaimer & Rules
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs text-slate-700">
          {activeTab === 'gazette' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Form Statutory Version:</label>
                  <input
                    type="text"
                    value={config.formVersion}
                    onChange={(e) => setConfig({ ...config, formVersion: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Last Verified Date:</label>
                  <input
                    type="text"
                    value={config.lastVerifiedDate}
                    onChange={(e) => setConfig({ ...config, lastVerifiedDate: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Official Government Ministry Source:</label>
                <input
                  type="text"
                  value={config.sourceMinistry}
                  onChange={(e) => setConfig({ ...config, sourceMinistry: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Ministry Portal URL:</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={config.sourcePortalUrl}
                    onChange={(e) => setConfig({ ...config, sourcePortalUrl: e.target.value })}
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg bg-white font-mono"
                  />
                  <a
                    href={config.sourcePortalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-300 flex items-center gap-1 font-bold text-slate-700"
                  >
                    <span>Visit</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Gazette citations */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <h4 className="font-bold text-slate-900 uppercase tracking-wide">
                  Statutory Gazette Citations
                </h4>
                <div className="space-y-1.5 text-slate-700">
                  <div><strong>Act:</strong> {config.gazetteNotifications.actNo}</div>
                  <div><strong>Enactment:</strong> {config.gazetteNotifications.actDate}</div>
                  <div><strong>Rules 2008:</strong> {config.gazetteNotifications.rules2008}</div>
                  <div><strong>Amendment Rules 2012:</strong> {config.gazetteNotifications.rules2012}</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'faqs' && (
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 uppercase tracking-wide">
                Statutory Clarifications & Citizens FAQ
              </h4>
              <div className="space-y-3">
                {config.faqs.map((faq, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="font-bold text-slate-900 text-sm flex items-start gap-2">
                      <HelpCircle className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{faq.question[language]}</span>
                    </div>
                    <p className="text-xs text-slate-600 pl-6 leading-relaxed">
                      {faq.answer[language]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'disclaimer' && (
            <div className="space-y-4">
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <AlertOctagon className="w-5 h-5 text-amber-700 shrink-0" />
                  <span>Mandatory Legal Disclaimer under FRA 2006</span>
                </div>
                <p className="leading-relaxed">
                  {t.legalDisclaimerBody}
                </p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <h4 className="font-bold text-slate-900 uppercase tracking-wide">
                  Statutory Submission Hierarchy
                </h4>
                <ol className="list-decimal list-inside space-y-1.5 text-slate-700 pl-1">
                  <li><strong>Step 1: Gram Sabha / FRC:</strong> Citizen submits printed & signed claim form with evidence envelope.</li>
                  <li><strong>Step 2: Physical Verification:</strong> Forest Rights Committee verifies boundaries on site with Forest & Revenue officials.</li>
                  <li><strong>Step 3: Gram Sabha Resolution:</strong> Gram Sabha convenes and passes resolution approving or modifying claim.</li>
                  <li><strong>Step 4: SDLC (Sub-Divisional Level Committee):</strong> Examines resolution and forwards to DLC.</li>
                  <li><strong>Step 5: DLC (District Level Committee):</strong> Final authority to issue official Record of Rights (Title Patta).</li>
                </ol>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-100 p-4 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={handleSaveConfig}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs shadow-xs"
          >
            <Save className="w-4 h-4" />
            <span>Save Admin Configurations</span>
          </button>

          {savedSuccess && (
            <span className="text-emerald-700 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Config Saved!</span>
            </span>
          )}

          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg text-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

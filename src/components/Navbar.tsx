import React from 'react';
import { FormType, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { 
  FileText, Save, FolderOpen, ShieldCheck, Printer, Eye, HelpCircle, 
  Layers, FileCheck, Phone, Database, Mail, Bug, QrCode, Settings, BookOpen,
  Sparkles, LogIn, LogOut, User as UserIcon, Cloud, Smartphone, Download
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  currentFormType: FormType;
  currentLanguage: Language;
  onSelectForm: (type: FormType) => void;
  onLanguageChange: (lang: Language) => void;
  onSaveDraft: () => void;
  onOpenDrafts: () => void;
  onOpenSupportingDocs: () => void;
  onOpenAdmin: () => void;
  onOpenPreview: () => void;
  onDirectPrint: () => void;
  onOpenHelpDesk: () => void;
  onOpenFrcLetters: () => void;
  onOpenClaimsRegister: () => void;
  onOpenFraInfo?: () => void;
  onOpenAiAssistant?: () => void;
  onOpenInstallModal?: () => void;
  activeView: 'editor' | 'preview' | 'fra-info';
  onToggleView: () => void;
  onOpenPrintDebugger?: () => void;
  onOpenVerificationSummary?: () => void;
  onOpenSettings?: () => void;
  onOpenDashboard?: () => void;
  onOpenAuth?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentFormType,
  currentLanguage,
  onSelectForm,
  onLanguageChange,
  onSaveDraft,
  onOpenDrafts,
  onOpenSupportingDocs,
  onOpenAdmin,
  onOpenPreview,
  onDirectPrint,
  onOpenHelpDesk,
  onOpenFrcLetters,
  onOpenClaimsRegister,
  onOpenFraInfo,
  onOpenAiAssistant,
  onOpenInstallModal,
  activeView,
  onToggleView,
  onOpenPrintDebugger,
  onOpenVerificationSummary,
  onOpenSettings,
  onOpenDashboard,
  onOpenAuth
}) => {
  const t = TRANSLATIONS[currentLanguage];
  const { user, signIn, signOut } = useAuth();

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-40 border-b border-slate-700 shadow-md">
      {/* Top Gazette & Help Desk Bar */}
      <div className="bg-emerald-800 px-3 sm:px-4 py-1.5 text-xs text-emerald-100 flex flex-wrap items-center justify-between gap-2 border-b border-emerald-700">
        <div className="flex items-center gap-2 font-medium">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
          <span className="tracking-wide text-[11px] sm:text-xs">
            {t.officialGazetteTag}
          </span>
        </div>

        {/* Prominent Help Desk Phone Numbers */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs">
          <button 
            id="top-helpdesk-btn"
            onClick={onOpenHelpDesk}
            className="flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-400/40 rounded-full font-bold text-white shadow-xs transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-300 animate-bounce" />
            <span className="text-[11px] font-sans">
              Help Desk: <span className="text-emerald-200">7006824399</span> / <span className="text-emerald-200">9797504466</span>
            </span>
          </button>

          {/* 📚 FRA Information Button in Top Bar */}
          {onOpenFraInfo && (
            <button
              id="top-fra-info-btn"
              onClick={onOpenFraInfo}
              className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold text-[11px] transition-all cursor-pointer ${
                activeView === 'fra-info'
                  ? 'bg-emerald-400 text-slate-950 shadow-md ring-2 ring-white/50'
                  : 'bg-emerald-500/30 hover:bg-emerald-500/50 text-white border border-emerald-300/40'
              }`}
              title="Open Official FRA Law, Sections, Evidence & Guide Portal"
            >
              <BookOpen className="w-3 h-3 text-emerald-100" />
              <span>📚 FRA Information</span>
            </button>
          )}

          {onOpenVerificationSummary && (
            <button
              id="top-qr-verify-btn"
              onClick={onOpenVerificationSummary}
              className="flex items-center gap-1 px-2.5 py-0.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 rounded-full font-bold text-[11px] transition-colors cursor-pointer"
              title="Verify Claim Record & Check Digital Token"
            >
              <QrCode className="w-3 h-3 text-emerald-300" />
              <span>Verify Claim (QR)</span>
            </button>
          )}

          {/* 📲 Install App Button in Top Bar */}
          {onOpenInstallModal && (
            <button
              id="top-install-app-btn"
              onClick={onOpenInstallModal}
              className="flex items-center gap-1 px-2.5 py-0.5 bg-emerald-400 text-slate-950 hover:bg-emerald-300 rounded-full font-black text-[11px] transition-all shadow-md cursor-pointer animate-pulse"
              title="Install App on Phone / PC for 100% Offline Access"
            >
              <Smartphone className="w-3 h-3 text-slate-950" />
              <span>📲 Install App (PWA)</span>
            </button>
          )}

          <button 
            onClick={onOpenAdmin}
            className="hover:underline flex items-center gap-1 text-emerald-200 hover:text-white text-[11px]"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>MoTA Guidelines</span>
          </button>

          {onOpenPrintDebugger && (
            <button
              id="top-print-debugger-btn"
              onClick={onOpenPrintDebugger}
              className="flex items-center gap-1 px-2 py-0.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/40 rounded-full font-bold text-[11px] transition-colors"
              title="Open Print Media Layout Debugger"
            >
              <Bug className="w-3 h-3 text-amber-300" />
              <span>Print Debugger</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Portal Identification */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center shadow-inner border border-emerald-400/30">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold tracking-tight text-white flex items-center gap-2">
              <span>FRA Official Form Portal</span>
              <span className="text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-1.5 py-0.5 rounded">
                Govt. Formats
              </span>
            </h1>
            <p className="text-[11px] text-slate-300 hidden md:block">
              Forest Rights Act, 2006 (Rules 2008 & 2012)
            </p>
          </div>
        </div>

        {/* Action Controls & Navigation */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {/* Form Tabs Switcher */}
          <div className="inline-flex rounded-lg bg-slate-800 p-1 border border-slate-700">
            <button
              id="nav-btn-forma"
              onClick={() => onSelectForm('FORM_A')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                currentFormType === 'FORM_A'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
              }`}
            >
              FORM A (IFR)
            </button>
            <button
              id="nav-btn-formb"
              onClick={() => onSelectForm('FORM_B')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                currentFormType === 'FORM_B'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
              }`}
            >
              FORM B (CR)
            </button>
            <button
              id="nav-btn-formc"
              onClick={() => onSelectForm('FORM_C')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                currentFormType === 'FORM_C'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
              }`}
            >
              FORM C (CFR)
            </button>
          </div>

          {/* New Statutory Features: AI Assistant, FRC Letters, Claims Registry & FRA Information */}
          <div className="flex items-center gap-1.5">
            {onOpenAiAssistant && (
              <button
                id="nav-ai-assistant-btn"
                onClick={onOpenAiAssistant}
                title="FRA Gemini AI Legal Assistant, Evidence Checker & Smart Form Auto-Filler"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-teal-500/20 via-emerald-500/20 to-teal-500/20 hover:from-teal-500/30 hover:to-emerald-500/30 border border-emerald-400/60 text-emerald-200 hover:text-white rounded-lg text-xs font-extrabold shadow-sm transition-all cursor-pointer hover:scale-[1.02]"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                <span>✨ AI Assistant</span>
              </button>
            )}

            {onOpenFraInfo && (
              <button
                id="nav-fra-info-btn"
                onClick={onOpenFraInfo}
                title="FRA Information Portal: Law, Sections, Evidence & Guidelines"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer ${
                  activeView === 'fra-info'
                    ? 'bg-emerald-400 text-slate-950 ring-2 ring-white/70 shadow-md font-extrabold'
                    : 'bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/60 text-emerald-200'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 text-emerald-300" />
                <span>📚 FRA Info</span>
              </button>
            )}

            <button
              id="nav-frc-letters-btn"
              onClick={onOpenFrcLetters}
              title={t.frcLettersTitle}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-teal-950/70 hover:bg-teal-900 border border-teal-500/50 text-teal-200 text-xs font-bold rounded-lg transition-colors shadow-xs"
            >
              <Mail className="w-3.5 h-3.5 text-teal-400" />
              <span className="hidden sm:inline">FRC Letters</span>
            </button>

            <button
              id="nav-claims-registry-btn"
              onClick={onOpenClaimsRegister}
              title={t.claimsRegisterTitle}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-blue-950/70 hover:bg-blue-900 border border-blue-500/50 text-blue-200 text-xs font-bold rounded-lg transition-colors shadow-xs"
            >
              <Database className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">दावा पंजी</span>
            </button>
          </div>

          {/* Language Selector */}
          <div className="inline-flex rounded-md bg-slate-800 border border-slate-700 p-0.5 text-xs font-medium">
            <button
              onClick={() => onLanguageChange('en')}
              className={`px-2 py-1 rounded ${
                currentLanguage === 'en' ? 'bg-slate-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => onLanguageChange('hi')}
              className={`px-2 py-1 rounded ${
                currentLanguage === 'hi' ? 'bg-slate-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              हिन्दी
            </button>
            <button
              onClick={() => onLanguageChange('ur')}
              className={`px-2 py-1 rounded ${
                currentLanguage === 'ur' ? 'bg-slate-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              اردو
            </button>
          </div>

          {/* Quick Draft Actions */}
          <div className="flex items-center gap-1">
            <button
              id="nav-save-draft-btn"
              onClick={onSaveDraft}
              title={t.saveDraft}
              className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 text-xs font-medium rounded-lg transition-colors"
            >
              <Save className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden lg:inline">{t.saveDraft}</span>
            </button>

            <button
              id="nav-open-drafts-btn"
              onClick={onOpenDrafts}
              title={t.loadDraft}
              className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 text-xs font-medium rounded-lg transition-colors"
            >
              <FolderOpen className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden lg:inline">{t.loadDraft}</span>
            </button>

            <button
              id="nav-helpdesk-btn-main"
              onClick={onOpenHelpDesk}
              title="FRA Help Desk Support"
              className="flex items-center gap-1 px-2.5 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg transition-colors shadow-xs"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Help Desk</span>
            </button>
          </div>

          {/* View Toggle / Preview Action */}
          <div className="flex items-center gap-1.5 pl-1 border-l border-slate-700">
            {activeView === 'editor' ? (
              <button
                id="nav-preview-btn"
                onClick={onOpenPreview}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{t.previewAndDownload}</span>
              </button>
            ) : (
              <button
                id="nav-edit-mode-btn"
                onClick={onToggleView}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{t.editForm}</span>
              </button>
            )}

            <button
              id="nav-print-direct-btn"
              onClick={onDirectPrint}
              title={t.directA4Print || "Direct A4 Print Official Form"}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 border border-emerald-400/50 text-white font-bold text-xs rounded-lg transition-all shadow-xs cursor-pointer hover:scale-[1.02]"
            >
              <Printer className="w-3.5 h-3.5 text-emerald-200" />
              <span className="hidden md:inline">{t.directA4Print || 'Direct A4 Print'}</span>
              <span className="md:hidden">A4 Print</span>
            </button>

            {onOpenPrintDebugger && (
              <button
                id="nav-print-debug-icon-btn"
                onClick={onOpenPrintDebugger}
                title="Inspect Print Media Layout & Run Diagnostics"
                className="p-1.5 bg-slate-800 hover:bg-amber-950/60 border border-amber-500/40 text-amber-300 rounded-lg transition-colors cursor-pointer"
              >
                <Bug className="w-3.5 h-3.5" />
              </button>
            )}

            {onOpenSettings && (
              <button
                id="nav-settings-btn"
                onClick={onOpenSettings}
                title="App Settings & Troubleshooting"
                className="p-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Google Cloud Auth Sync */}
            {user ? (
              <div className="relative group flex items-center">
                <div className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 border border-emerald-500/40 px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'User'}
                      className="w-6 h-6 rounded-full border border-slate-600"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-[10px] font-bold text-white border border-emerald-500">
                      {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
                    </div>
                  )}
                  <div className="hidden lg:flex flex-col text-left mr-1">
                    <span className="text-[11px] font-bold text-white truncate max-w-[100px]">
                      {user.displayName?.split(' ')[0] || 'User'}
                    </span>
                    <span className="text-[9px] text-slate-400 truncate max-w-[100px]">
                      {user.email}
                    </span>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><path d="m6 9 6 6 6-6"/></svg>
                </div>
                
                {/* Dropdown Menu */}
                <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                   <div className="p-3 border-b border-slate-100 bg-slate-50">
                     <p className="text-sm font-bold text-slate-800 truncate">{user.displayName || 'User'}</p>
                     <p className="text-xs text-slate-500 truncate">{user.email}</p>
                   </div>
                   <div className="py-1">
                     <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-emerald-600 transition-colors flex items-center gap-2">
                       <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                       My Profile
                     </button>
                     <button onClick={onOpenDashboard} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-emerald-600 transition-colors flex items-center gap-2">
                       <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                       My Claims
                     </button>
                     <button onClick={onOpenClaimsRegister} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-emerald-600 transition-colors flex items-center gap-2">
                       <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
                       My Records
                     </button>
                   </div>
                   <div className="border-t border-slate-100 py-1">
                     <button onClick={signOut} className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 transition-colors flex items-center gap-2">
                       <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                       Logout
                     </button>
                   </div>
                </div>
              </div>
            ) : null}
        
          </div>
        </div>
      </div>
    </header>
  );
};

import React, { useState } from 'react';
import { 
  Menu, X, Home, FileText, Users, Trees, ClipboardList, BookOpen, 
  Settings, LogOut, HelpCircle, FileCheck2, Database, Mail, Sparkles, Printer, User as UserIcon,
  BarChart3, Activity, ShieldCheck, Smartphone, Download, Cable
} from 'lucide-react';
import { PortalLogo } from './PortalLogo';
import { Footer } from './Footer';
import { LanguageSelector } from './LanguageSelector';
import { FormType, Language } from '../types';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from '../context/LanguageContext';

interface SidebarLayoutProps {
  children: React.ReactNode;
  currentFormType: FormType;
  currentLanguage?: Language;
  onSelectForm: (type: FormType) => void;
  onLanguageChange?: (lang: Language) => void;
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
  onOpenUsbExport?: () => void;
  activeView: 'dashboard' | 'editor' | 'preview' | 'fra-info';
  onToggleView: () => void;
  onOpenPrintDebugger?: () => void;
  onOpenVerificationSummary?: () => void;
  onOpenSettings?: () => void;
  onOpenDashboard?: () => void;
  onOpenAuth?: () => void;
  onOpenDocuments?: () => void;
  onOpenReports?: () => void;
  onOpenActivityLogs?: () => void;
  onOpenProfile?: () => void;
  // Custom action for top bar
  activeClaimantName?: string;
  onSaveToClaimant?: () => void;
}

export const SidebarLayout: React.FC<SidebarLayoutProps> = ({
  children,
  currentFormType,
  activeView,
  onSelectForm,
  onOpenDashboard,
  onOpenDrafts,
  onOpenClaimsRegister,
  onOpenFrcLetters,
  onOpenFraInfo,
  onOpenHelpDesk,
  onOpenAiAssistant,
  onOpenInstallModal,
  onOpenUsbExport,
  onOpenSettings,
  onOpenAdmin,
  onOpenAuth,
  onOpenDocuments,
  onOpenReports,
  onOpenActivityLogs,
  onOpenProfile,
  activeClaimantName,
  onSaveToClaimant
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user, profile, signOut } = useAuth();
  const { t, isRTL } = useTranslation();

  const closeSidebar = () => setIsSidebarOpen(false);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleNav = (action: () => void) => {
    action();
    if (window.innerWidth < 1024) closeSidebar();
  };

  const isActive = (view: string, formType?: FormType) => {
    if (activeView === view) {
      if (formType) return currentFormType === formType;
      return true;
    }
    return false;
  };

  const NavItem = ({ active, icon: Icon, label, onClick }: { active: boolean, icon: any, label: string, onClick: () => void }) => (
    <button
      onClick={() => handleNav(onClick)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold text-left mb-1 text-xs cursor-pointer
      ${active ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 shadow-inner' : 'text-slate-300 hover:bg-slate-800 hover:text-white border border-transparent'}`}
    >
      <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-emerald-400' : 'text-slate-400'}`} />
      <span className="truncate">{label}</span>
    </button>
  );

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 flex font-sans selection:bg-emerald-500 selection:text-white ${isRTL ? 'rtl' : 'ltr'}`}>
      
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeSidebar}
          aria-label="Close navigation menu"
        />
      )}

      {/* Sidebar Panel */}
      <aside 
        className={`fixed inset-y-0 ${isRTL ? 'right-0' : 'left-0'} z-50 flex flex-col w-[85%] sm:w-80 bg-slate-950 border-${isRTL ? 'l' : 'r'} border-slate-800 transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : isRTL ? 'translate-x-full' : '-translate-x-full'
        } overflow-y-auto ${isRTL ? 'lg:right-0' : 'lg:left-0'} ${isSidebarOpen ? 'lg:translate-x-0' : isRTL ? 'lg:translate-x-full' : 'lg:-translate-x-full'}`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-slate-800 sticky top-0 bg-slate-950 z-10 flex justify-between items-center">
          <div className="cursor-pointer" onClick={() => { onOpenDashboard && onOpenDashboard(); closeSidebar(); }}>
            <PortalLogo size="sm" variant="full" />
          </div>
          <button onClick={closeSidebar} className="p-1.5 text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer transition-colors" aria-label="Close navigation menu">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Profile */}
        {user ? (
          <div 
            onClick={() => onOpenProfile && handleNav(onOpenProfile)}
            className="p-4 border-b border-slate-800 bg-slate-900/50 hover:bg-slate-900 cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-3">
              {user.photoURL ? (
                <img src={user.photoURL} alt="User" className="w-10 h-10 rounded-full border-2 border-emerald-500/40 object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-white border-2 border-emerald-500">
                  {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
                </div>
              )}
              <div className="overflow-hidden min-w-0 flex-1">
                <p className="font-bold text-sm text-white truncate">{user.displayName || 'FRA Citizen'}</p>
                <p className="text-xs text-slate-400 truncate">{user.email}</p>
                <span className="inline-block mt-1 px-2 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-800/80 rounded text-[10px] font-bold uppercase tracking-wider">
                  {profile?.role || 'Citizen'}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 border-b border-slate-800 bg-slate-900/40 text-center">
            <p className="text-xs text-slate-300 mb-2">Guest Session</p>
            <button
              onClick={() => { closeSidebar(); onOpenAuth && onOpenAuth(); }}
              className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs rounded-xl font-bold transition-colors cursor-pointer"
            >
              Sign In with Google
            </button>
          </div>
        )}

        {/* Navigation Sections */}
        <div className="flex-1 py-4 px-3 overflow-y-auto space-y-5">
          
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-4">{t('navMainPortal')}</p>
            <NavItem 
              active={isActive('dashboard')} 
              icon={Home} 
              label={t('navDashboard')} 
              onClick={() => onOpenDashboard && onOpenDashboard()} 
            />
          </div>

          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-4">{t('navFraForms')}</p>
            <NavItem 
              active={isActive('editor', 'FORM_A') || isActive('preview', 'FORM_A')} 
              icon={FileText} 
              label={t('navFormA')} 
              onClick={() => onSelectForm('FORM_A')} 
            />
            <NavItem 
              active={isActive('editor', 'FORM_B') || isActive('preview', 'FORM_B')} 
              icon={Users} 
              label={t('navFormB')} 
              onClick={() => onSelectForm('FORM_B')} 
            />
            <NavItem 
              active={isActive('editor', 'FORM_C') || isActive('preview', 'FORM_C')} 
              icon={Trees} 
              label={t('navFormC')} 
              onClick={() => onSelectForm('FORM_C')} 
            />
          </div>

          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-4">{t('navClaimsAndRecords')}</p>
            <NavItem 
              active={false} 
              icon={ClipboardList} 
              label={t('navDrafts')} 
              onClick={onOpenDrafts} 
            />
            <NavItem 
              active={false} 
              icon={Database} 
              label={t('navClaimsRegister')} 
              onClick={onOpenClaimsRegister} 
            />
          </div>

          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-4">{t('navDocsAndReports')}</p>
            <NavItem 
              active={false} 
              icon={Printer} 
              label={t('navDocuments')} 
              onClick={() => onOpenDocuments && onOpenDocuments()} 
            />
            <NavItem 
              active={false} 
              icon={Mail} 
              label={t('navFrcLetters')} 
              onClick={onOpenFrcLetters} 
            />
            <NavItem 
              active={false} 
              icon={BarChart3} 
              label={t('navReports')} 
              onClick={() => onOpenReports && onOpenReports()} 
            />
            {onOpenUsbExport && (
              <button
                id="sidebar-usb-export-btn"
                onClick={() => handleNav(onOpenUsbExport)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all font-bold text-left mb-1 text-xs bg-gradient-to-r from-teal-950/90 to-slate-900 hover:from-teal-900 hover:to-slate-800 border border-teal-500/60 hover:border-teal-400 text-teal-300 shadow-sm cursor-pointer hover:scale-[1.02]"
              >
                <div className="flex items-center gap-3">
                  <Cable className="w-4 h-4 text-teal-400 animate-pulse" />
                  <span>🔌 Export APK via USB</span>
                </div>
                <span className="text-[10px] bg-teal-500/30 text-teal-200 border border-teal-400/40 px-2 py-0.5 rounded-full font-extrabold uppercase">
                  PC ➔ Phone
                </span>
              </button>
            )}
          </div>

          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-4">{t('navInfoAndHelp')}</p>
            <NavItem 
              active={isActive('fra-info')} 
              icon={BookOpen} 
              label={t('navFraGuide')} 
              onClick={() => onOpenFraInfo && onOpenFraInfo()} 
            />
            <NavItem 
              active={false} 
              icon={HelpCircle} 
              label={t('navHelpDesk')} 
              onClick={onOpenHelpDesk} 
            />
          </div>

          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-4">{t('navToolsAndAudit')}</p>
            <NavItem 
              active={false} 
              icon={Sparkles} 
              label={t('navAiAssistant')} 
              onClick={() => onOpenAiAssistant && onOpenAiAssistant()} 
            />
            <NavItem 
              active={false} 
              icon={Activity} 
              label={t('navActivityLog')} 
              onClick={() => onOpenActivityLogs && onOpenActivityLogs()} 
            />
            <NavItem 
              active={false} 
              icon={Settings} 
              label={t('navSettings')} 
              onClick={() => onOpenSettings && onOpenSettings()} 
            />
            {onOpenInstallModal && (
              <button
                id="sidebar-install-app-btn"
                onClick={() => handleNav(onOpenInstallModal)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all font-bold text-left mb-1 text-xs bg-gradient-to-r from-emerald-950/80 to-teal-950/80 hover:from-emerald-900 hover:to-teal-900 border border-emerald-500/50 text-emerald-300 shadow-sm cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Smartphone className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span>📲 Install App (PWA)</span>
                </div>
                <span className="text-[10px] bg-emerald-500/30 text-emerald-200 px-2 py-0.5 rounded-full font-extrabold uppercase">
                  Offline
                </span>
              </button>
            )}
            {(profile?.role === 'SUPER_ADMIN' || profile?.role === 'ADMIN') && (
              <NavItem 
                active={false} 
                icon={ShieldCheck} 
                label={t('navAdminPanel')} 
                onClick={onOpenAdmin} 
              />
            )}
          </div>
          
          {user && (
            <div className="pt-2 border-t border-slate-800">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-4">{t('navAccount')}</p>
              <NavItem 
                active={false} 
                icon={UserIcon} 
                label={t('myProfile')} 
                onClick={() => onOpenProfile && onOpenProfile()} 
              />
              <button
                onClick={() => { if (window.innerWidth < 1024) closeSidebar(); signOut(); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold text-left mb-1 text-xs text-rose-400 hover:bg-rose-950/30 hover:text-rose-300 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{t('logout')}</span>
              </button>
            </div>
          )}

        </div>
      </aside>

      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out ${
        isSidebarOpen ? (isRTL ? 'lg:mr-80' : 'lg:ml-80') : 'ml-0 mr-0'
      }`}>
        
        {/* Clean Header */}
        <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-30 shadow-sm">
          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button 
                onClick={toggleSidebar}
                className="p-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-xl transition-colors cursor-pointer"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              
              <div className="cursor-pointer" onClick={() => onOpenDashboard && onOpenDashboard()}>
                {/* Full on sm+, compact on mobile */}
                <div className="hidden sm:block">
                  <PortalLogo size="sm" variant="full" />
                </div>
                <div className="sm:hidden">
                  <PortalLogo size="sm" variant="compact" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {/* Contextual Actions */}
              {onSaveToClaimant && (
                <button
                  onClick={onSaveToClaimant}
                  className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs rounded-xl font-bold transition-colors shadow cursor-pointer"
                >
                  <FileCheck2 className="w-4 h-4" />
                  <span>{t('save')} to {activeClaimantName || 'Cloud'}</span>
                </button>
              )}

              {/* Install App Quick Action in Header */}
              {onOpenInstallModal && (
                <button
                  id="header-install-app-btn"
                  onClick={onOpenInstallModal}
                  title="Install FRA App on Mobile / PC (100% Offline Support)"
                  className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white rounded-xl font-bold text-xs shadow-md border border-emerald-400/40 transition-all hover:scale-105 cursor-pointer shrink-0"
                >
                  <Smartphone className="w-3.5 h-3.5 text-emerald-200 animate-pulse" />
                  <span className="hidden sm:inline">📲 Install App</span>
                  <span className="sm:hidden">📲 App</span>
                </button>
              )}

              {/* USB Export Quick Action in Header */}
              {onOpenUsbExport && (
                <button
                  id="header-usb-export-btn"
                  onClick={onOpenUsbExport}
                  title="Download & Transfer APK to Android Phone via USB Cable"
                  className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-gradient-to-r from-teal-700 to-cyan-800 hover:from-teal-600 hover:to-cyan-700 text-white rounded-xl font-bold text-xs shadow-md border border-teal-400/40 transition-all hover:scale-105 cursor-pointer shrink-0"
                >
                  <Cable className="w-3.5 h-3.5 text-teal-200 animate-pulse" />
                  <span className="hidden sm:inline">🔌 USB Export</span>
                  <span className="sm:hidden">🔌 USB</span>
                </button>
              )}

              {/* Multilingual Selector in Header */}
              <LanguageSelector variant="header" />
              
              {/* Profile Avatar (Top Right) */}
              {user && (
                <div 
                  className="w-8 h-8 rounded-full border border-slate-600 bg-emerald-600 flex items-center justify-center overflow-hidden cursor-pointer hover:border-emerald-400 transition-colors shrink-0"
                  onClick={() => onOpenProfile ? onOpenProfile() : toggleSidebar()}
                  title={t('myProfile')}
                  aria-label={t('myProfile')}
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <span className="text-white text-xs font-bold">{user.displayName?.charAt(0) || 'U'}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dynamic Main Views */}
        <main className="flex-1 overflow-x-hidden relative flex flex-col">
          <div className="flex-1">
            {children}
          </div>
          <div className="no-print">
            <Footer 
              onOpenHelpDesk={onOpenHelpDesk} 
              onOpenFraInfo={onOpenFraInfo} 
            />
          </div>
        </main>

      </div>
    </div>
  );
};

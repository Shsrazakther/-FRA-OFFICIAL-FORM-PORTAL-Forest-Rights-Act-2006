import React, { useState } from 'react';
import { 
  Smartphone, Download, CheckCircle2, Monitor, Apple, ExternalLink, 
  X, ShieldCheck, Zap, WifiOff, Cloud, FileText, ArrowRight, Info,
  Share, PlusSquare, MoreVertical, Layers, Cable
} from 'lucide-react';
import { usePwaInstall } from '../utils/usePwaInstall';
import { useTranslation } from '../context/LanguageContext';
import { downloadApkToPc } from '../utils/usbApkExporter';

interface InstallAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenUsbExport?: () => void;
}

export const InstallAppModal: React.FC<InstallAppModalProps> = ({
  isOpen,
  onClose,
  onOpenUsbExport
}) => {
  const { isInstallable, isInstalled, isIframe, platform, triggerInstall, openInNewTab } = usePwaInstall();
  const { currentLanguage } = useTranslation();
  const [activeTab, setActiveTab] = useState<'android' | 'ios' | 'desktop' | 'apk'>('android');
  const [installSuccess, setInstallSuccess] = useState(false);

  // Set initial tab based on detected platform
  React.useEffect(() => {
    if (platform === 'ios') setActiveTab('ios');
    else if (platform === 'android') setActiveTab('android');
    else if (platform === 'desktop') setActiveTab('desktop');
  }, [platform]);

  if (!isOpen) return null;

  const handleDirectInstall = async () => {
    const success = await triggerInstall();
    if (success) {
      setInstallSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700/80 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col text-slate-100 animate-in fade-in zoom-in-95 duration-200 my-auto">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-slate-900 px-6 py-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shadow-inner">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span>📲 Install FRA Official App</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded-full font-bold uppercase">
                  PWA & Offline Ready
                </span>
              </h2>
              <p className="text-xs text-slate-300">
                Install on your Mobile Phone, Tablet, or PC for 100% Offline Forest Access
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto max-h-[75vh] space-y-6">

          {/* If already installed banner */}
          {isInstalled && (
            <div className="p-4 bg-emerald-950/60 border border-emerald-500/40 rounded-2xl flex items-center gap-3 text-emerald-200 text-xs">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <strong className="text-white block font-bold">✓ App is Installed!</strong>
                <span>You are already running the FRA Official Portal in Standalone / Installed App mode with full offline capability.</span>
              </div>
            </div>
          )}

          {/* Quick 1-Click Install Banner (if browser prompt is ready) */}
          {isInstallable && !isInstalled && (
            <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-emerald-950/40 border border-emerald-400/40">
              <div className="space-y-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                  <span className="font-extrabold text-sm uppercase tracking-wide">1-Click Direct Install Ready</span>
                </div>
                <p className="text-xs text-emerald-100">
                  Click below to add the FRA Portal app directly to your home screen or desktop.
                </p>
              </div>
              <button
                onClick={handleDirectInstall}
                className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-slate-100 text-slate-900 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:scale-105 transition-all cursor-pointer shrink-0"
              >
                <Download className="w-4 h-4 text-emerald-600" />
                <span>Install Now</span>
              </button>
            </div>
          )}

          {/* If inside an iframe (AI Studio preview), show Open Full Tab notice */}
          {isIframe && (
            <div className="p-4 bg-blue-950/40 border border-blue-800/60 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-blue-200">
              <div className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-bold">Running inside Preview Tab:</strong>
                  <span>To let your browser install the app icon to your Home Screen, open the portal in a full browser tab.</span>
                </div>
              </div>
              <button
                onClick={openInNewTab}
                className="w-full sm:w-auto px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in Full Tab</span>
              </button>
            </div>
          )}

          {/* Key App Advantages Bento */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3 bg-slate-800/60 border border-slate-700/60 rounded-2xl space-y-1">
              <WifiOff className="w-5 h-5 text-emerald-400 mx-auto" />
              <p className="text-[11px] font-bold text-white">100% Offline</p>
              <p className="text-[10px] text-slate-400">Fill forms in deep forest areas</p>
            </div>
            <div className="p-3 bg-slate-800/60 border border-slate-700/60 rounded-2xl space-y-1">
              <Zap className="w-5 h-5 text-amber-400 mx-auto" />
              <p className="text-[11px] font-bold text-white">Instant Launch</p>
              <p className="text-[10px] text-slate-400">0 MB storage, native speed</p>
            </div>
            <div className="p-3 bg-slate-800/60 border border-slate-700/60 rounded-2xl space-y-1">
              <Cloud className="w-5 h-5 text-blue-400 mx-auto" />
              <p className="text-[11px] font-bold text-white">Cloud Sync</p>
              <p className="text-[10px] text-slate-400">Auto-syncs when online</p>
            </div>
            <div className="p-3 bg-slate-800/60 border border-slate-700/60 rounded-2xl space-y-1">
              <FileText className="w-5 h-5 text-teal-400 mx-auto" />
              <p className="text-[11px] font-bold text-white">Print A4 PDF</p>
              <p className="text-[10px] text-slate-400">Court-ready official formats</p>
            </div>
          </div>

          {/* Installation Instructions by Platform */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Installation Instructions by Device:
              </p>
            </div>

            {/* Platform Tabs */}
            <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-950 rounded-2xl border border-slate-800">
              <button
                onClick={() => setActiveTab('android')}
                className={`py-2 px-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'android'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Android</span>
              </button>
              <button
                onClick={() => setActiveTab('ios')}
                className={`py-2 px-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'ios'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <Apple className="w-3.5 h-3.5" />
                <span>iPhone / iPad</span>
              </button>
              <button
                onClick={() => setActiveTab('desktop')}
                className={`py-2 px-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'desktop'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>PC / Mac</span>
              </button>
              <button
                onClick={() => setActiveTab('apk')}
                className={`py-2 px-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'apk'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Native APK</span>
              </button>
            </div>

            {/* Tab Contents */}
            <div className="p-5 bg-slate-950/70 border border-slate-800 rounded-2xl text-xs space-y-4">
              
              {activeTab === 'android' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                    <Smartphone className="w-4 h-4" />
                    <span>How to Install on Android (Chrome, Brave, Samsung Internet)</span>
                  </div>
                  <ol className="space-y-2.5 text-slate-300 list-decimal list-inside pl-1">
                    <li className="leading-relaxed">
                      Open this website in <strong>Google Chrome</strong> or <strong>Samsung Internet</strong> on your phone.
                    </li>
                    <li className="leading-relaxed">
                      Tap the <strong className="inline-flex items-center gap-0.5 text-white bg-slate-800 px-1.5 py-0.5 rounded"><MoreVertical className="w-3 h-3 inline" /> 3 Dots Menu</strong> in the top-right corner of the browser.
                    </li>
                    <li className="leading-relaxed">
                      Select <strong className="text-emerald-300">"Install app"</strong> or <strong className="text-emerald-300">"Add to Home screen"</strong>.
                    </li>
                    <li className="leading-relaxed">
                      Tap <strong className="text-white">"Install"</strong>. The official FRA Portal icon will appear on your phone home screen!
                    </li>
                  </ol>
                </div>
              )}

              {activeTab === 'ios' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                    <Apple className="w-4 h-4" />
                    <span>How to Install on iPhone & iPad (Safari)</span>
                  </div>
                  <ol className="space-y-2.5 text-slate-300 list-decimal list-inside pl-1">
                    <li className="leading-relaxed">
                      Open this portal using the <strong>Apple Safari</strong> browser on your iPhone/iPad.
                    </li>
                    <li className="leading-relaxed">
                      Tap the <strong className="inline-flex items-center gap-0.5 text-white bg-slate-800 px-1.5 py-0.5 rounded"><Share className="w-3 h-3 inline" /> Share Icon</strong> at the bottom bar.
                    </li>
                    <li className="leading-relaxed">
                      Scroll down and tap <strong className="inline-flex items-center gap-0.5 text-emerald-300 bg-slate-800 px-1.5 py-0.5 rounded"><PlusSquare className="w-3 h-3 inline" /> "Add to Home Screen"</strong>.
                    </li>
                    <li className="leading-relaxed">
                      Tap <strong className="text-white">"Add"</strong> in the top-right corner. The app will launch as a standalone application!
                    </li>
                  </ol>
                </div>
              )}

              {activeTab === 'desktop' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                    <Monitor className="w-4 h-4" />
                    <span>How to Install on Windows PC, Mac & Laptop (Chrome / Edge)</span>
                  </div>
                  <ol className="space-y-2.5 text-slate-300 list-decimal list-inside pl-1">
                    <li className="leading-relaxed">
                      In <strong>Google Chrome</strong> or <strong>Microsoft Edge</strong>, look at the right side of the address/URL bar.
                    </li>
                    <li className="leading-relaxed">
                      Click the <strong className="text-emerald-300">Install Icon (⊕)</strong> or click the 3 dots menu `⋮` &gt; <strong>"Save and share"</strong> &gt; <strong>"Install FRA Official Form Portal"</strong>.
                    </li>
                    <li className="leading-relaxed">
                      Click <strong>"Install"</strong>. The app will open in its own clean window and be added to your Desktop/Start Menu.
                    </li>
                  </ol>
                </div>
              )}

              {activeTab === 'apk' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                    <Layers className="w-4 h-4" />
                    <span>Native Android App Package (APK & USB Sideload)</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    Download the standalone Android APK to install directly on any Android device or transfer via USB Cable:
                  </p>
                  <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
                    <li>Room SQLite Encrypted Database for 100% offline data entry</li>
                    <li>Android WorkManager background cloud sync every 15 minutes</li>
                    <li>Play Store Release specifications &amp; signing configs</li>
                  </ul>
                  <div className="pt-2 flex flex-wrap gap-2.5">
                    <button
                      onClick={() => downloadApkToPc('FRA_Official_Portal_Release.apk')}
                      className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs flex items-center gap-2 shadow-md transition-transform hover:scale-105 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Android APK (.apk)</span>
                    </button>
                    {onOpenUsbExport && (
                      <button
                        onClick={() => {
                          onClose();
                          onOpenUsbExport();
                        }}
                        className="px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white border border-teal-400/40 rounded-xl font-bold text-xs flex items-center gap-2 transition-transform hover:scale-105 cursor-pointer"
                      >
                        <Cable className="w-3.5 h-3.5 text-teal-200 animate-pulse" />
                        <span>🔌 PC ➔ Mobile USB Transfer Guide</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Hindi / Regional Quick Guide note */}
          <div className="p-3.5 bg-emerald-950/30 border border-emerald-800/40 rounded-2xl text-[11px] text-emerald-300 leading-relaxed">
            <strong>🇮🇳 ऐप इनस्टॉल कैसे करें:</strong> अपने मोबाइल ब्राउज़र (Chrome) के ऊपर 3 डॉट्स (⋮) पर क्लिक करें और <strong>"Install app"</strong> या <strong>"Add to Home screen"</strong> चुनें। इससे ऐप आपके फ़ोन की होम स्क्रीन पर आ जाएगी और बिना इंटरनेट भी काम करेगी।
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-950 px-6 py-4 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Encrypted • No Phone Memory Wasted • Safe</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-xs transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

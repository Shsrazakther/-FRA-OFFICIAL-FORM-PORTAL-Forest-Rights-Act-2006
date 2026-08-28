import React, { useState } from 'react';
import {
  Settings,
  AlertTriangle,
  RefreshCw,
  Trash2,
  X,
  HardDrive,
  CheckCircle,
  Download,
  Upload,
  ShieldCheck,
  FileJson,
  Smartphone,
  WifiOff,
  Cable
} from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onManualExport?: () => void;
  onOpenInstallModal?: () => void;
  onOpenUsbExport?: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onManualExport,
  onOpenInstallModal,
  onOpenUsbExport,
}) => {
  const [isClearing, setIsClearing] = useState(false);
  const [clearSuccess, setClearSuccess] = useState(false);
  const [restoreStatus, setRestoreStatus] = useState<string>('');

  if (!isOpen) return null;

  const handleClearData = () => {
    if (
      window.confirm(
        'Are you sure you want to clear all locally saved forms and drafts? This action cannot be undone.'
      )
    ) {
      setIsClearing(true);

      // Clear localStorage
      try {
        localStorage.clear();
        setClearSuccess(true);
        setTimeout(() => {
          setClearSuccess(false);
          setIsClearing(false);
          window.location.reload(); // Hard reload to apply changes and clear states
        }, 1500);
      } catch (err) {
        console.error('Failed to clear local storage:', err);
        setIsClearing(false);
      }
    }
  };

  const handleForceReload = () => {
    window.location.reload();
  };

  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200 border border-slate-200">
        {/* Header */}
        <div className="bg-slate-900 px-5 py-4 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-2.5 text-white">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
              <Settings className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base font-bold">App Settings & Storage</h2>
              <p className="text-[11px] text-slate-300">
                Manage local storage, cache, and troubleshooting utilities
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col gap-5 overflow-y-auto max-h-[75vh]">
          {/* Troubleshooting Info Alert */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex gap-3 text-amber-900 text-xs">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold mb-0.5">Need to reset or clear cache?</p>
              <p className="text-slate-600">
                If you encounter form corruption or unexpected rendering issues, you can clear local application storage or perform a fresh reload.
              </p>
            </div>
          </div>

          {/* App Installation & Offline Access */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2 border-b pb-2">
              <Smartphone className="w-4 h-4 text-emerald-600" />
              App Installation & Offline Access
            </h3>

            <div className="flex items-start justify-between gap-4 p-4 rounded-2xl border border-emerald-200 bg-emerald-50/60">
              <div>
                <h4 className="font-bold text-slate-900 text-xs flex items-center gap-2">
                  <span>Install FRA App on Phone / Computer</span>
                  <span className="text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold">Offline Ready</span>
                </h4>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  Install as a Progressive Web App (PWA) on Android, iOS, or PC to fill forms without internet connection in forest areas.
                </p>
              </div>
              {onOpenInstallModal && (
                <button
                  onClick={onOpenInstallModal}
                  className="shrink-0 flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-extrabold shadow-sm transition-all cursor-pointer hover:scale-105"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Install App</span>
                </button>
              )}
            </div>

            {onOpenUsbExport && (
              <div className="flex items-start justify-between gap-4 p-4 rounded-2xl border border-teal-200 bg-teal-50/60">
                <div>
                  <h4 className="font-bold text-slate-900 text-xs flex items-center gap-2">
                    <span>Direct USB Mobile App Transfer (PC ➔ Phone)</span>
                    <span className="text-[10px] bg-teal-600 text-white px-2 py-0.5 rounded-full font-bold">USB Cable</span>
                  </h4>
                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                    Connect your phone to PC using USB data cable and copy the Android APK directly into phone storage without internet.
                  </p>
                </div>
                <button
                  onClick={onOpenUsbExport}
                  className="shrink-0 flex items-center gap-1.5 px-3.5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-extrabold shadow-sm transition-all cursor-pointer hover:scale-105"
                >
                  <Cable className="w-3.5 h-3.5" />
                  <span>USB Export</span>
                </button>
              </div>
            )}
          </div>

          {/* Storage & Reset Actions */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2 border-b pb-2">
              <HardDrive className="w-4 h-4 text-slate-500" />
              Storage Management
            </h3>

            <div className="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-slate-200 bg-slate-50">
              <div>
                <h4 className="font-bold text-slate-800 text-xs">Clear Local Application Cache</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Wipes local browser drafts and resets the form inputs.
                </p>
              </div>
              <button
                onClick={handleClearData}
                disabled={isClearing || clearSuccess}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  clearSuccess
                    ? 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                    : 'bg-red-50 hover:bg-red-100 text-red-600 border border-red-200'
                }`}
              >
                {clearSuccess ? (
                  <>
                    <CheckCircle className="w-3.5 h-3.5" />
                    Cleared!
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear Cache
                  </>
                )}
              </button>
            </div>

            <div className="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-slate-200 bg-slate-50">
              <div>
                <h4 className="font-bold text-slate-800 text-xs">Force App Reload</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Refreshes the application fully if any scripts or print preview get stuck.
                </p>
              </div>
              <button
                onClick={handleForceReload}
                className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-xs font-bold text-slate-700 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reload App
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-xs">
          <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Local data is stored securely on your computer</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

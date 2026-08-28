declare global {
  interface Window {
    google: any;
  }
}

import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { PortalLogo } from './PortalLogo';
import { ShieldCheck, Lock, CheckCircle2, AlertCircle, ArrowRight, BookOpen, FileText, Trees, Smartphone, Download, Cable } from 'lucide-react';
import { InstallAppModal } from './InstallAppModal';
import { UsbPhoneExportModal } from './UsbPhoneExportModal';

export const Login: React.FC = () => {
  const { signIn, signInWithGsi } = useAuth();
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [usbExportModalOpen, setUsbExportModalOpen] = useState(false);

  useEffect(() => {
    const clientId = (import.meta as any).env.VITE_GOOGLE_CLIENT_ID;
    
    const renderGsiButton = () => {
      if (window.google?.accounts?.id && clientId) {
        try {
          window.google.accounts.id.initialize({
            client_id: clientId,
            callback: async (response: any) => {
              if (response.credential) {
                setIsSigningIn(true);
                setErrorMsg(null);
                try {
                  await signInWithGsi(response.credential);
                } catch (err: any) {
                  setErrorMsg(err?.message || 'Authentication error. Please try again.');
                } finally {
                  setIsSigningIn(false);
                }
              }
            }
          });
          const btnElem = document.getElementById('gsi-signin-container');
          if (btnElem) {
            btnElem.innerHTML = '';
            window.google.accounts.id.renderButton(btnElem, {
              theme: 'outline',
              size: 'large',
              type: 'standard',
              shape: 'rectangular',
              text: 'signin_with',
              logo_alignment: 'left',
              width: 320
            });
          }
        } catch (e) {
          console.warn('GSI Render error:', e);
        }
      }
    };

    if (window.google?.accounts?.id) {
      renderGsiButton();
    } else {
      const script = document.createElement('script');
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      script.onload = renderGsiButton;
      document.head.appendChild(script);
    }
  }, [signInWithGsi]);

  const handleDirectGoogleLogin = async () => {
    setIsSigningIn(true);
    setErrorMsg(null);
    try {
      await signIn();
    } catch (err: any) {
      setErrorMsg(err?.message || 'Google Sign-In failed. Please try again.');
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-between p-4 sm:p-8 relative overflow-hidden font-sans">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Spacer for vertical balance */}
      <div className="w-full h-2" />

      {/* Main Authentication Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden max-w-md w-full relative z-10 flex flex-col backdrop-blur-md my-auto">
        
        {/* Header Branding with Custom PortalLogo */}
        <div className="p-8 text-center bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-b border-slate-800/80 flex flex-col items-center">
          <div className="mb-4">
            <PortalLogo size="xl" variant="icon-only" />
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase">
            FRA OFFICIAL FORM PORTAL
          </h1>
          <p className="text-emerald-400 font-bold text-xs uppercase tracking-wider mt-1.5">
            Forest Rights Act, 2006
          </p>
          <p className="text-slate-400 text-xs mt-1">
            Official Form Filling & Claim Management Portal
          </p>
        </div>

        {/* Action Body */}
        <div className="p-8 sm:p-10 flex flex-col items-center bg-slate-900/90">
          
          {errorMsg && (
            <div className="w-full mb-6 p-3.5 bg-rose-950/40 border border-rose-800/60 rounded-xl text-rose-300 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* GIS Render Container if available */}
          <div id="gsi-signin-container" className="flex justify-center w-full min-h-[44px]"></div>

          {/* Primary High-Reliability Google Sign In Button */}
          <button
            id="google-signin-btn"
            onClick={handleDirectGoogleLogin}
            disabled={isSigningIn}
            className="w-full mt-3 py-3.5 px-6 bg-white hover:bg-slate-100 text-slate-900 rounded-xl font-bold text-sm flex items-center justify-center gap-3 shadow-lg shadow-slate-950/50 hover:shadow-xl transition-all border border-slate-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {/* Official Google G Logo */}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.35 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
              />
            </svg>
            <span>{isSigningIn ? 'Signing in with Google...' : 'Sign in with Google'}</span>
            <ArrowRight className="w-4 h-4 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* 📲 Install App (PWA & Offline) & 🔌 USB Transfer Buttons on Login Screen */}
          <div className="w-full mt-4 space-y-2">
            <button
              id="login-install-app-btn"
              onClick={() => setInstallModalOpen(true)}
              className="w-full py-2.5 px-4 bg-gradient-to-r from-emerald-950 to-teal-950 hover:from-emerald-900 hover:to-teal-900 border border-emerald-500/50 hover:border-emerald-400 text-emerald-300 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm hover:scale-[1.02]"
            >
              <Smartphone className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>📲 Install App (Offline & PWA Ready)</span>
            </button>

            <button
              id="login-usb-export-btn"
              onClick={() => setUsbExportModalOpen(true)}
              className="w-full py-2.5 px-4 bg-gradient-to-r from-teal-950 to-slate-900 hover:from-teal-900 hover:to-slate-800 border border-teal-500/50 hover:border-teal-400 text-teal-300 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm hover:scale-[1.02]"
            >
              <Cable className="w-4 h-4 text-teal-400 animate-pulse" />
              <span>🔌 PC ➔ Mobile Direct USB APK Download</span>
            </button>
          </div>

          {/* Explanatory security notes */}
          <div className="mt-6 pt-6 border-t border-slate-800 w-full text-center space-y-3">
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              "Sign in with your Google Account to securely access the FRA Portal."
            </p>
            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500">
              <Lock className="w-3.5 h-3.5 text-emerald-500" />
              <span>End-to-End User Workspace Isolation</span>
            </div>
          </div>
        </div>
      </div>

      {/* Install App Modal */}
      <InstallAppModal
        isOpen={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        onOpenUsbExport={() => {
          setInstallModalOpen(false);
          setUsbExportModalOpen(true);
        }}
      />

      {/* USB Transfer Modal */}
      <UsbPhoneExportModal
        isOpen={usbExportModalOpen}
        onClose={() => setUsbExportModalOpen(false)}
      />

      {/* Footer disclaimer & compliance reassurance */}
      <div className="mt-8 mb-2 text-center text-xs text-slate-500 flex flex-col items-center gap-1.5 relative z-10 max-w-lg">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>Statutory Compliance Facilitation • Forest Rights Act, 2006</span>
        </div>
        <p className="text-[10px] text-slate-600 leading-tight">
          Independent digital claim filing and documentation system for STs, OTFDs and Gram Sabhas.
        </p>
      </div>
    </div>
  );
};

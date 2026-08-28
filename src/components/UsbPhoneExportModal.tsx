import React, { useState } from 'react';
import { 
  Cable, Smartphone, Download, CheckCircle2, ArrowRight, HardDrive, 
  FolderDown, AlertCircle, Copy, Check, FileCheck2, ShieldCheck, Zap,
  QrCode, ExternalLink, X, RefreshCw, Layers
} from 'lucide-react';
import { exportApkToUsbDevice, downloadApkToPc } from '../utils/usbApkExporter';

interface UsbPhoneExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UsbPhoneExportModal: React.FC<UsbPhoneExportModalProps> = ({
  isOpen,
  onClose
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [transferStatus, setTransferStatus] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(1);
  const [showQr, setShowQr] = useState(false);

  if (!isOpen) return null;

  const handleDirectUsbSave = async () => {
    setIsExporting(true);
    setTransferStatus(null);
    try {
      const result = await exportApkToUsbDevice();
      setTransferStatus(result.message);
      if (result.success) {
        setActiveStep(4);
      }
    } catch (err: any) {
      setTransferStatus('Error preparing APK download. Falling back to direct download.');
      downloadApkToPc();
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownloadToPc = () => {
    setIsExporting(true);
    try {
      downloadApkToPc('FRA_Official_Portal_Release.apk');
      setTransferStatus('✓ FRA_Official_Portal_Release.apk downloaded to your PC! Now copy it to your USB Phone folder.');
      setActiveStep(3);
    } catch (e) {
      console.error(e);
    } finally {
      setIsExporting(false);
    }
  };

  const copyApkPath = () => {
    navigator.clipboard.writeText('FRA_Official_Portal_Release.apk');
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700/80 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col text-slate-100 animate-in fade-in zoom-in-95 duration-200 my-auto">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-emerald-950 px-6 py-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-400 shadow-inner">
              <Cable className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-white">
                  🔌 PC ➔ Mobile Direct USB App Download
                </h2>
                <span className="text-[10px] bg-teal-500/20 text-teal-300 border border-teal-400/40 px-2.5 py-0.5 rounded-full font-bold uppercase">
                  USB Transfer
                </span>
              </div>
              <p className="text-xs text-slate-300">
                USB केबल से PC और फ़ोन को कनेक्ट करके सीधे मोबाइल में FRA App डाउनलोड व इंस्टॉल करें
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

          {/* Quick Action Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Action 1: Direct Save to Phone USB Drive */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-teal-950/60 to-slate-900 border border-teal-500/40 flex flex-col justify-between space-y-4 hover:border-teal-400 transition-all shadow-md">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-teal-300 font-extrabold text-sm">
                    <FolderDown className="w-4 h-4" />
                    <span>Select USB Phone Folder (Direct)</span>
                  </div>
                  <span className="text-[10px] bg-teal-400/20 text-teal-200 px-2 py-0.5 rounded font-bold">1-Click</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  सीधे PC से अपने कनेक्टेड फ़ोन के <strong>Download</strong> या <strong>Storage</strong> फ़ोल्डर में APK सेव करें।
                </p>
              </div>

              <button
                onClick={handleDirectUsbSave}
                disabled={isExporting}
                className="w-full py-3 px-4 bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50"
              >
                {isExporting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                    <span>Preparing USB Transfer...</span>
                  </>
                ) : (
                  <>
                    <Cable className="w-4 h-4 text-slate-950" />
                    <span>Select USB Phone Drive & Save APK</span>
                  </>
                )}
              </button>
            </div>

            {/* Action 2: Download APK to PC Downloads */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/60 to-slate-900 border border-emerald-500/40 flex flex-col justify-between space-y-4 hover:border-emerald-400 transition-all shadow-md">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-emerald-300 font-extrabold text-sm">
                    <Download className="w-4 h-4" />
                    <span>Download APK to PC First</span>
                  </div>
                  <span className="text-[10px] bg-emerald-400/20 text-emerald-200 px-2 py-0.5 rounded font-bold">Fast</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  APK फ़ाइल को अपने कंप्यूटर में डाउनलोड करें, फिर उसे अपने फ़ोन में USB केबल से ड्रैग/कॉपी करें।
                </p>
              </div>

              <button
                onClick={handleDownloadToPc}
                disabled={isExporting}
                className="w-full py-3 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50"
              >
                <Download className="w-4 h-4 text-slate-950" />
                <span>Download FRA_Portal.apk to PC</span>
              </button>
            </div>

          </div>

          {/* Status Message Notification if active */}
          {transferStatus && (
            <div className="p-4 bg-teal-950/80 border border-teal-500/50 rounded-2xl flex items-start gap-3 text-xs text-teal-200 animate-in fade-in duration-200">
              <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
              <div className="flex-1">
                <strong className="text-white block font-bold mb-0.5">Status:</strong>
                <span>{transferStatus}</span>
              </div>
            </div>
          )}

          {/* 4-Step Visual Illustrated Guide for USB Transfer (Hindi + English) */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <span>📋 USB Transfer &amp; Sideloading Step-by-Step Guide</span>
              <span className="text-[10px] text-slate-500 font-normal">(Hindi / Urdu / English)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              
              {/* Step 1 */}
              <div className={`p-4 rounded-2xl border transition-all ${activeStep === 1 ? 'bg-slate-800/90 border-teal-400 shadow-md ring-1 ring-teal-400/30' : 'bg-slate-950/60 border-slate-800'}`}>
                <div className="flex items-center gap-2 font-black text-teal-300 mb-1.5">
                  <span className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center text-[11px]">1</span>
                  <span>Connect USB Data Cable</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  अपने Android मोबाइल को USB Data Cable के ज़रिये अपने Computer / Laptop के USB Port से जोड़ें।
                </p>
              </div>

              {/* Step 2 */}
              <div className={`p-4 rounded-2xl border transition-all ${activeStep === 2 ? 'bg-slate-800/90 border-teal-400 shadow-md ring-1 ring-teal-400/30' : 'bg-slate-950/60 border-slate-800'}`}>
                <div className="flex items-center gap-2 font-black text-teal-300 mb-1.5">
                  <span className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center text-[11px]">2</span>
                  <span>Select "File Transfer / MTP"</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  फ़ोन की स्क्रीन पर ऊपर से नीचे स्वाइप करें और <strong>"Charging only"</strong> को बदलकर <strong>"File Transfer / फ़ाइल स्थानांतरण"</strong> चुनें।
                </p>
              </div>

              {/* Step 3 */}
              <div className={`p-4 rounded-2xl border transition-all ${activeStep === 3 ? 'bg-slate-800/90 border-teal-400 shadow-md ring-1 ring-teal-400/30' : 'bg-slate-950/60 border-slate-800'}`}>
                <div className="flex items-center gap-2 font-black text-teal-300 mb-1.5">
                  <span className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center text-[11px]">3</span>
                  <span>Copy APK to Phone's Download Folder</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  PC में <em>This PC</em> खोलें ➔ अपने फ़ोन के नाम पर क्लिक करें ➔ <strong>Internal Storage</strong> ➔ <strong>Download</strong> फ़ोल्डर में APK पेस्ट करें।
                </p>
              </div>

              {/* Step 4 */}
              <div className={`p-4 rounded-2xl border transition-all ${activeStep === 4 ? 'bg-slate-800/90 border-teal-400 shadow-md ring-1 ring-teal-400/30' : 'bg-slate-950/60 border-slate-800'}`}>
                <div className="flex items-center gap-2 font-black text-teal-300 mb-1.5">
                  <span className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center text-[11px]">4</span>
                  <span>Tap &amp; Install on Mobile Phone</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  फ़ोन में <strong>Files / File Manager</strong> खोलें ➔ <code className="text-teal-300">FRA_Official_Portal_Release.apk</code> पर टैप करें ➔ <strong>Install</strong> दबाएं।
                </p>
              </div>

            </div>
          </div>

          {/* Package Details & Specifications Bar */}
          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-4">
              <div>
                <span className="text-[10px] text-slate-500 uppercase block font-bold">Package Name</span>
                <span className="font-mono text-teal-300 font-bold">org.fraportal.app</span>
              </div>
              <div className="hidden sm:block border-l border-slate-800 pl-4">
                <span className="text-[10px] text-slate-500 uppercase block font-bold">Target</span>
                <span className="text-slate-300 font-bold">Android 8.0 - 14.0 (API 34)</span>
              </div>
              <div className="hidden sm:block border-l border-slate-800 pl-4">
                <span className="text-[10px] text-slate-500 uppercase block font-bold">Offline Database</span>
                <span className="text-emerald-400 font-bold">Room SQLite Encrypted</span>
              </div>
            </div>

            <button
              onClick={copyApkPath}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
              <span>{isCopied ? 'Copied' : 'Copy File Name'}</span>
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-950 px-6 py-4 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <ShieldCheck className="w-4 h-4 text-teal-400" />
            <span>Official Forest Rights Act 2006 Portal Package • Virus Free</span>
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

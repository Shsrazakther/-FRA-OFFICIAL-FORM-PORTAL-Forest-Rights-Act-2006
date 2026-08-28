import React, { useState, useEffect } from 'react';
import { FormType, FormAData, FormBData, FormCData } from '../types';
import { getVerificationPayload, generateQrCodeDataUrl, VerificationPayload } from '../utils/qrCodeGenerator';
import { ShieldCheck, QrCode as QrIcon, ExternalLink } from 'lucide-react';

interface ClaimVerificationQrBlockProps {
  formType: FormType;
  data: FormAData | FormBData | FormCData;
  isHindi?: boolean;
  onOpenVerificationSummary?: (payload: VerificationPayload) => void;
  compact?: boolean;
  className?: string;
}

export const ClaimVerificationQrBlock: React.FC<ClaimVerificationQrBlockProps> = ({
  formType,
  data,
  isHindi = false,
  onOpenVerificationSummary,
  compact = false,
  className = ''
}) => {
  const [payload, setPayload] = useState<VerificationPayload>(() => getVerificationPayload(formType, data));
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    const newPayload = getVerificationPayload(formType, data);
    setPayload(newPayload);

    let isMounted = true;
    generateQrCodeDataUrl(newPayload.verificationUrl, { width: 300, margin: 1 })
      .then((url) => {
        if (isMounted) setQrDataUrl(url);
      })
      .catch((err) => {
        console.error('Error generating QR code:', err);
      });

    return () => {
      isMounted = false;
    };
  }, [formType, data]);

  const handleClick = (e: React.MouseEvent) => {
    if (onOpenVerificationSummary) {
      e.preventDefault();
      onOpenVerificationSummary(payload);
    }
  };

  return (
    <div
      id="fra-statutory-qr-verification-block"
      data-section="statutory-qr-verification"
      className={`border-t border-black/50 pt-2 mt-2 bg-white text-black print-avoid-break ${className}`}
      style={{
        backgroundColor: '#ffffff',
        color: '#000000',
        fontFamily: '"Times New Roman", Times, "Noto Serif", Georgia, serif'
      }}
    >
      <div className="flex items-center justify-between gap-3">
        {/* Left: Official QR Code */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            onClick={handleClick}
            className={`border border-black p-1 bg-white cursor-pointer transition-transform hover:scale-105 ${
              onOpenVerificationSummary ? 'title="Click to view digital verification summary"' : ''
            }`}
            style={{ width: compact ? '54px' : '64px', height: compact ? '54px' : '64px' }}
          >
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="FRA Claim Digital Verification QR Code"
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400">
                <QrIcon className="w-6 h-6 animate-pulse" />
              </div>
            )}
          </div>

          {/* QR Scan Instructions */}
          <div className="text-left space-y-0.5">
            <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-black">
              <ShieldCheck className="w-3 h-3 text-black shrink-0" />
              <span>{isHindi ? "डिजिटल फॉर्म संदर्भ (Digital Reference)" : "DIGITAL FORM REFERENCE"}</span>
            </div>
            <div className="text-[9px] font-semibold text-black leading-tight">
              {isHindi
                ? "उत्पन्न किए गए डिजिटल फॉर्म संदर्भ के लिए स्कैन करें"
                : "Scan to view digital form reference"}
            </div>
            <div className="text-[8.5px] text-slate-700 font-mono flex items-center gap-1.5 pt-0.5">
              <span>REF: <strong className="text-black font-bold">{payload.claimRef}</strong></span>
              <span>•</span>
              <span className="truncate max-w-[140px]">{payload.securityHash}</span>
            </div>
          </div>
        </div>

        {/* Right: Statutory Authority & Reference Portal */}
        <div className="text-right text-[8.5px] leading-tight text-slate-800 space-y-0.5">
          <div className="font-bold text-black text-[9px] uppercase">
            {isHindi ? "डिजिटल फॉर्म (Digital Form Copy)" : "DIGITAL FORM COPY"}
          </div>
          <div>The Scheduled Tribes & Other Traditional Forest Dwellers (FRA) Act, 2006</div>
          <div className="text-slate-600 font-mono text-[8px]">
            Generated Form Reference • Not an Official Verification
          </div>
        </div>
      </div>
    </div>
  );
};

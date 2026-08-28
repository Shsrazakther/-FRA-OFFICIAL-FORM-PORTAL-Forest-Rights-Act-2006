import React, { useState } from 'react';
import { PortalLogo } from './PortalLogo';
import { ShieldCheck, Info, FileText, HelpCircle, Mail, X, CheckCircle2, Lock, ExternalLink } from 'lucide-react';

interface FooterProps {
  onOpenHelpDesk?: () => void;
  onOpenFraInfo?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenHelpDesk,
  onOpenFraInfo
}) => {
  const [activeModal, setActiveModal] = useState<'ABOUT' | 'PRIVACY' | 'TERMS' | 'DISCLAIMER' | 'CONTACT' | null>(null);

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 text-xs font-sans mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
        
        {/* Main Footer Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          
          {/* Brand Info */}
          <div className="space-y-3 max-w-md">
            <PortalLogo size="md" variant="full" />
            <p className="text-slate-400 text-xs leading-relaxed">
              A modern, citizen-friendly digital facilitation platform assisting individual forest dwellers, village communities, and Gram Sabhas in preparing statutory Forest Rights Act (FRA), 2006 claim dossiers and FRC resolutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-300">
            <button
              onClick={() => setActiveModal('ABOUT')}
              className="hover:text-emerald-400 transition-colors cursor-pointer"
            >
              About
            </button>
            <span className="text-slate-700 hidden sm:inline">•</span>

            <button
              onClick={() => setActiveModal('PRIVACY')}
              className="hover:text-emerald-400 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span className="text-slate-700 hidden sm:inline">•</span>

            <button
              onClick={() => setActiveModal('TERMS')}
              className="hover:text-emerald-400 transition-colors cursor-pointer"
            >
              Terms of Use
            </button>
            <span className="text-slate-700 hidden sm:inline">•</span>

            <button
              onClick={() => setActiveModal('DISCLAIMER')}
              className="hover:text-emerald-400 transition-colors cursor-pointer text-amber-400/90"
            >
              Statutory Disclaimer
            </button>
            <span className="text-slate-700 hidden sm:inline">•</span>

            <button
              onClick={() => {
                if (onOpenHelpDesk) onOpenHelpDesk();
                else setActiveModal('ABOUT');
              }}
              className="hover:text-emerald-400 transition-colors cursor-pointer"
            >
              Help Desk
            </button>
            <span className="text-slate-700 hidden sm:inline">•</span>

            <button
              onClick={() => setActiveModal('CONTACT')}
              className="hover:text-emerald-400 transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>

        </div>

        {/* Clear Statutory Disclaimer Banner */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-400 leading-relaxed flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <p className="flex-1">
            <strong className="text-slate-200">Legal & Statutory Disclaimer: </strong>
            This is an independent digital claim facilitation and documentation portal designed to assist claimants, Gram Sabhas, and Forest Rights Committees under the Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006. This platform is not a government agency and does not issue statutory title deeds. Formal recognition and vesting of forest rights are decided solely by the competent Gram Sabha, Sub-Divisional Level Committee (SDLC), and District Level Committee (DLC) under the law.
          </p>
        </div>

        {/* Copyright & Technical Details */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 FRA Official Form Portal. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Lock className="w-3 h-3 text-emerald-500" />
              <span>AES-256 Encrypted Session</span>
            </span>
            <span>•</span>
            <span className="font-mono">Act No. 2 of 2007 Compliant</span>
          </div>
        </div>

      </div>

      {/* Info Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
            
            {/* Header */}
            <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                  {activeModal === 'ABOUT' && <Info className="w-5 h-5" />}
                  {activeModal === 'PRIVACY' && <Lock className="w-5 h-5" />}
                  {activeModal === 'TERMS' && <FileText className="w-5 h-5" />}
                  {activeModal === 'DISCLAIMER' && <ShieldCheck className="w-5 h-5" />}
                  {activeModal === 'CONTACT' && <Mail className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {activeModal === 'ABOUT' && 'About FRA Official Form Portal'}
                    {activeModal === 'PRIVACY' && 'Privacy & Data Security Policy'}
                    {activeModal === 'TERMS' && 'Terms of Service & Usage'}
                    {activeModal === 'DISCLAIMER' && 'Statutory Transparency & Legal Notice'}
                    {activeModal === 'CONTACT' && 'Portal Technical Support & Inquiries'}
                  </h3>
                  <p className="text-xs text-emerald-400 font-medium">
                    Forest Rights Act, 2006 Facilitation System
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 text-xs text-slate-300 leading-relaxed max-h-[70vh] overflow-y-auto">
              
              {activeModal === 'ABOUT' && (
                <div className="space-y-3">
                  <p>
                    The <strong>FRA Official Form Portal</strong> is an open, accessible digital platform built to simplify and streamline the statutory filing process under the <em>Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006</em> (FRA 2006).
                  </p>
                  <h4 className="font-bold text-white text-sm pt-2">Core Platform Capabilities:</h4>
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
                    <li>Accurate digital generation of prescribed statutory Form A (Individual Forest Rights), Form B (Community Rights), and Form C (Community Forest Resource).</li>
                    <li>Claimant dossier management with offline local drafts and private cloud synchronization.</li>
                    <li>Automated FRC (Forest Rights Committee) inquiry notices and verification checklists conforming to FRA Amendment Rules, 2012.</li>
                    <li>High-resolution, print-ready statutory forms formatted according to official gazette standards.</li>
                  </ul>
                </div>
              )}

              {activeModal === 'PRIVACY' && (
                <div className="space-y-3">
                  <p>
                    Your privacy and data security are our highest priority. All claim records, identity numbers, and location details entered into this portal are encrypted and stored in private user partitions.
                  </p>
                  <h4 className="font-bold text-white text-sm pt-2">Key Privacy Safeguards:</h4>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li><strong>User Isolation:</strong> Only the authenticated Google account that created a claimant record has read and write access to those documents.</li>
                    <li><strong>No Commercial Monetization:</strong> No personal or biometric data is ever sold, leased, or distributed to advertisers.</li>
                    <li><strong>Local Export & Deletion:</strong> You retain complete ownership of your data with the right to delete records or export PDFs at any time.</li>
                  </ul>
                </div>
              )}

              {activeModal === 'TERMS' && (
                <div className="space-y-3">
                  <p>
                    By using this portal, you agree to submit truthful, accurate information when preparing statutory claim dossiers.
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>This system facilitates form completion and PDF compilation. The applicant remains responsible for presenting physical signed copies to the relevant Gram Sabha.</li>
                    <li>You must not use this tool to file fraudulent claims or misrepresent tribal or OTFD occupancy status.</li>
                  </ul>
                </div>
              )}

              {activeModal === 'DISCLAIMER' && (
                <div className="space-y-3">
                  <div className="p-3.5 bg-amber-950/40 border border-amber-500/30 rounded-xl text-amber-300 font-semibold">
                    Important Transparency Statement:
                  </div>
                  <p>
                    This website is an independent digital tool designed for citizen facilitation. It is <strong>NOT</strong> an official agency of the Government of India or the Government of Jammu & Kashmir unless specific formal authorization is published.
                  </p>
                  <p>
                    The portal does not use official State emblems or Ashoka Lion Capital seals without authorization. The forms produced are digital renderings of public statutory formats specified in the Forest Rights Act, 2006 Gazette.
                  </p>
                </div>
              )}

              {activeModal === 'CONTACT' && (
                <div className="space-y-3">
                  <p>
                    For technical assistance, bug reports, or feedback regarding form layout generation:
                  </p>
                  <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700/60 space-y-2">
                    <p className="font-bold text-white">Technical Support Desk:</p>
                    <p className="font-mono text-emerald-400">support@fraportal.org</p>
                    <p className="text-slate-400 text-[11px]">Mon – Sat • 9:00 AM to 6:00 PM IST</p>
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </footer>
  );
};

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Claimant, FraClaim, UserDocument } from '../types';
import { 
  BarChart3, PieChart, Users, FileText, CheckCircle2, Clock, 
  MapPin, X, Download, Trees, ShieldCheck, Printer
} from 'lucide-react';

interface ReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReportsModal: React.FC<ReportsModalProps> = ({
  isOpen,
  onClose
}) => {
  const { fetchClaimants, fetchUserClaimsFromCloud, fetchUserDocuments } = useAuth();
  const [claimants, setClaimants] = useState<Claimant[]>([]);
  const [claims, setClaims] = useState<FraClaim[]>([]);
  const [documents, setDocuments] = useState<UserDocument[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      Promise.all([
        fetchClaimants(),
        fetchUserClaimsFromCloud(),
        fetchUserDocuments()
      ]).then(([c, clm, docs]) => {
        setClaimants(c || []);
        setClaims(clm || []);
        setDocuments(docs || []);
        setLoading(false);
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Breakdown metrics
  const totalClaimants = claimants.length;
  const activeClaimants = claimants.filter(c => c.status === 'ACTIVE').length;
  const archivedClaimants = claimants.filter(c => c.status === 'ARCHIVED').length;

  const formACount = claims.filter(c => c.formType === 'FORM_A').length;
  const formBCount = claims.filter(c => c.formType === 'FORM_B').length;
  const formCCount = claims.filter(c => c.formType === 'FORM_C').length;

  const draftClaims = claims.filter(c => c.status === 'DRAFT' || !c.status).length;
  const completedClaims = claims.filter(c => c.status === 'COMPLETED').length;

  // District distribution
  const districtMap: Record<string, number> = {};
  claimants.forEach(c => {
    const dist = c.district || 'Unassigned District';
    districtMap[dist] = (districtMap[dist] || 0) + 1;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-slate-950 p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                FRA Portal Statutory Reports & Analytics
              </h3>
              <p className="text-xs text-slate-400">
                Aggregated statistics on Forest Rights claims, claimant demographics, and filing statuses
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          
          {loading ? (
            <div className="p-12 text-center text-slate-400 space-y-2">
              <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs">Compiling statutory statistics from Firestore...</p>
            </div>
          ) : (
            <>
              {/* Stat Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-slate-800/60 border border-slate-700/60 rounded-2xl">
                  <span className="text-slate-400 text-[11px] font-medium block">Total Claimants</span>
                  <span className="text-2xl font-black text-white mt-1 block">{totalClaimants}</span>
                  <span className="text-[10px] text-emerald-400 mt-1 block font-semibold">
                    {activeClaimants} active • {archivedClaimants} archived
                  </span>
                </div>

                <div className="p-4 bg-slate-800/60 border border-slate-700/60 rounded-2xl">
                  <span className="text-slate-400 text-[11px] font-medium block">Form A (Individual)</span>
                  <span className="text-2xl font-black text-emerald-400 mt-1 block">{formACount}</span>
                  <span className="text-[10px] text-slate-400 mt-1 block">IFR Land Rights</span>
                </div>

                <div className="p-4 bg-slate-800/60 border border-slate-700/60 rounded-2xl">
                  <span className="text-slate-400 text-[11px] font-medium block">Form B (Community)</span>
                  <span className="text-2xl font-black text-teal-400 mt-1 block">{formBCount}</span>
                  <span className="text-[10px] text-slate-400 mt-1 block">MFP / Grazing Rights</span>
                </div>

                <div className="p-4 bg-slate-800/60 border border-slate-700/60 rounded-2xl">
                  <span className="text-slate-400 text-[11px] font-medium block">Form C (CFR Resource)</span>
                  <span className="text-2xl font-black text-emerald-300 mt-1 block">{formCCount}</span>
                  <span className="text-[10px] text-slate-400 mt-1 block">Gram Sabha CFR Areas</span>
                </div>
              </div>

              {/* Progress & Filing Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Status Breakdown */}
                <div className="p-5 bg-slate-800/40 border border-slate-700/60 rounded-2xl space-y-4">
                  <h4 className="font-bold text-white text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-400" />
                    <span>Claim Status Breakdown</span>
                  </h4>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-slate-300 font-semibold mb-1 text-[11px]">
                        <span>Completed / Finalized Claims</span>
                        <span className="text-teal-400">{completedClaims} ({claims.length ? Math.round((completedClaims / claims.length) * 100) : 0}%)</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                        <div 
                          className="bg-teal-500 h-full rounded-full transition-all"
                          style={{ width: `${claims.length ? (completedClaims / claims.length) * 100 : 0}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-slate-300 font-semibold mb-1 text-[11px]">
                        <span>Drafts / In-Progress Claims</span>
                        <span className="text-amber-400">{draftClaims} ({claims.length ? Math.round((draftClaims / claims.length) * 100) : 0}%)</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                        <div 
                          className="bg-amber-500 h-full rounded-full transition-all"
                          style={{ width: `${claims.length ? (draftClaims / claims.length) * 100 : 0}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* District Distribution */}
                <div className="p-5 bg-slate-800/40 border border-slate-700/60 rounded-2xl space-y-4">
                  <h4 className="font-bold text-white text-sm flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    <span>Geographic Distribution (Districts)</span>
                  </h4>

                  {Object.keys(districtMap).length === 0 ? (
                    <p className="text-slate-500 py-4 text-center">No district entries found in claimant profiles.</p>
                  ) : (
                    <div className="space-y-2">
                      {Object.entries(districtMap).map(([dist, count]) => (
                        <div key={dist} className="flex items-center justify-between p-2 bg-slate-800/70 rounded-xl">
                          <span className="text-slate-200 font-semibold">{dist}</span>
                          <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 font-bold rounded-md font-mono">
                            {count} {count === 1 ? 'claimant' : 'claimants'}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

              {/* Statutory Information Box */}
              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 text-[11px] leading-relaxed">
                <strong className="block font-bold mb-1">🏛️ Forest Rights Act (FRA), 2006 Statutory Guidelines:</strong>
                All claim records are processed in strict compliance with the Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006 and FRA Amendment Rules 2012. Data logged in this portal remains cryptographically isolated and belongs strictly to the authenticated applicant.
              </div>
            </>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

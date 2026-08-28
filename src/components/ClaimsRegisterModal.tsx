import React, { useState, useEffect } from 'react';
import { ClaimRecord, ClaimStatus, FormType, Language, FormAData, FormBData, FormCData } from '../types';
import { INITIAL_CLAIMS_REGISTRY, exportClaimsToCsv } from '../data/claimsRegisterData';
import { TRANSLATIONS } from '../data/translations';
import { 
  Database, Search, Filter, Plus, Download, Printer, Eye, Edit3, Trash2, 
  FileText, CheckCircle2, Clock, ArrowUpRight, X, AlertCircle, Save, Sparkles, Send, ShieldCheck, Cloud,
  Copy, CopyPlus
} from 'lucide-react';
import { triggerDirectPrint, generateAndDownloadPdf } from '../utils/pdfGenerator';
import { useAuth } from '../context/AuthContext';

interface ClaimsRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: Language;
  onLoadClaimIntoEditor: (formType: FormType, data: FormAData | FormBData | FormCData) => void;
  onOpenFrcLetterForClaim?: (record: ClaimRecord) => void;
}

const STORAGE_KEY = 'fra_central_claims_registry';

export const ClaimsRegisterModal: React.FC<ClaimsRegisterModalProps> = ({
  isOpen,
  onClose,
  currentLanguage,
  onLoadClaimIntoEditor,
  onOpenFrcLetterForClaim
}) => {
  const [records, setRecords] = useState<ClaimRecord[]>(INITIAL_CLAIMS_REGISTRY);

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | FormType>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | ClaimStatus>('ALL');
  const [selectedRecordForDetail, setSelectedRecordForDetail] = useState<ClaimRecord | null>(null);
  const [editingRecordStatus, setEditingRecordStatus] = useState<ClaimRecord | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Record Form State
  const [newClaimantName, setNewClaimantName] = useState('');
  const [newFormType, setNewFormType] = useState<FormType>('FORM_A');
  const [newCategory, setNewCategory] = useState<'ST' | 'OTFD' | 'COMMUNITY' | 'CFR'>('ST');
  const [newVillage, setNewVillage] = useState('');
  const [newLandArea, setNewLandArea] = useState('');
  const [newKhasra, setNewKhasra] = useState('');

  const { user, saveClaimToCloud, fetchUserClaimsFromCloud, deleteClaimFromCloud } = useAuth();

  useEffect(() => {
    if (user) {
      try {
        const saved = localStorage.getItem(`${user.uid}_${STORAGE_KEY}`);
        if (saved) {
          setRecords(JSON.parse(saved));
        } else {
          setRecords(INITIAL_CLAIMS_REGISTRY);
        }
      } catch (e) {
        console.error('Error loading claims registry:', e);
      }
    }
  }, [user]);



  // If user is authenticated, fetch and merge cloud claims on open
  useEffect(() => {
    if (isOpen && user) {
      fetchUserClaimsFromCloud().then((cloudClaims) => {
        if (cloudClaims && cloudClaims.length > 0) {
          setRecords((prev) => {
            const existingIds = new Set(prev.map((r) => r.id));
            const newToAdd = cloudClaims
              .filter((c) => !existingIds.has(c.id))
              .map((c) => ({
                id: c.id,
                formType: c.formType || 'FORM_A',
                claimantOrCommunityName: c.applicantName || 'Citizen Claimant',
                category: c.category || 'ST',
                village: c.village || '',
                gramPanchayat: c.gramPanchayat || '',
                tehsil: c.tehsil || '',
                district: c.district || '',
                state: c.state || '',
                landArea: c.claimedArea || '1.00 Hectare',
                khasraOrCompartment: 'Forest Land',
                submissionDate: c.createdAt?.split('T')[0] || new Date().toISOString().split('T')[0],
                status: (c.status as ClaimStatus) || 'SUBMITTED_TO_FRC',
                frcRemarks: 'Synced from Cloud Firestore record.',
                formData: c,
              }));
            return [...newToAdd, ...prev];
          });
        }
      }).catch((err) => console.error('Error fetching cloud claims:', err));
    }
  }, [isOpen, user]);

  // Persist to localStorage whenever records change
  useEffect(() => {
    try {
      if(user) localStorage.setItem(`\${user.uid}_\${STORAGE_KEY}`, JSON.stringify(records));
    } catch (e) {
      console.error('Error saving claims registry:', e);
    }
  }, [records]);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Filter records
  const filteredRecords = records.filter(r => {
    const matchesSearch = 
      r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.claimantOrCommunityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.village.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.khasraOrCompartment && r.khasraOrCompartment.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType = typeFilter === 'ALL' || r.formType === typeFilter;
    const matchesStatus = statusFilter === 'ALL' || r.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  const handleDeleteRecord = (id: string) => {
    if (window.confirm('Are you sure you want to delete this claim record from the registry?')) {
      setRecords(prev => prev.filter(r => r.id !== id));
      if (user) {
        deleteClaimFromCloud(id).catch((e) => console.error('Cloud delete error:', e));
      }
      showToast('Record removed from registry.');
      if (selectedRecordForDetail?.id === id) setSelectedRecordForDetail(null);
    }
  };

  const handleUpdateStatus = (status: ClaimStatus, remarks: string, pattaNo?: string) => {
    if (!editingRecordStatus) return;
    setRecords(prev => prev.map(r => {
      if (r.id === editingRecordStatus.id) {
        const updated = {
          ...r,
          status,
          frcRemarks: remarks,
          titlePattaNumber: pattaNo || r.titlePattaNumber
        };
        if (user) {
          saveClaimToCloud({
            id: updated.id,
            claimRef: updated.id,
            formType: updated.formType,
            applicantName: updated.claimantOrCommunityName,
            village: updated.village,
            gramPanchayat: updated.gramPanchayat,
            tehsil: updated.tehsil,
            district: updated.district,
            state: updated.state,
            claimedArea: updated.landArea,
            category: updated.category,
            status: updated.status,
            formData: JSON.stringify(updated.formData || updated),
          }).catch((err) => console.error('Cloud update error:', err));
        }
        return updated;
      }
      return r;
    }));
    setEditingRecordStatus(null);
    showToast('Claim status & FRC remarks updated successfully.');
  };

  const handleCreateNewRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClaimantName.trim() || !newVillage.trim()) {
      alert('Please fill in Claimant Name and Village.');
      return;
    }

    const newRecord: ClaimRecord = {
      id: `FRA-2026-${newFormType === 'FORM_A' ? 'A' : (newFormType === 'FORM_B' ? 'B' : 'C')}-${Math.floor(1000 + Math.random() * 9000)}`,
      formType: newFormType,
      claimantOrCommunityName: newClaimantName,
      category: newCategory,
      village: newVillage,
      gramPanchayat: newVillage,
      tehsil: 'Tehsil Area',
      district: 'District',
      state: 'State',
      landArea: newLandArea || '1.00 Hectare',
      khasraOrCompartment: newKhasra || 'Survey Area',
      submissionDate: new Date().toISOString().split('T')[0],
      status: 'SUBMITTED_TO_FRC',
      frcRemarks: 'Newly registered claim in Gram Sabha registry.',
      formData: {
        id: `draft_${Date.now()}`,
        formType: newFormType,
        village: newVillage,
        gramPanchayat: newVillage,
        tehsil: '',
        district: '',
        state: '',
        claimantName: newClaimantName
      } as any,
      supportingDocsCount: 1
    };

    setRecords(prev => [newRecord, ...prev]);
    if (user) {
      saveClaimToCloud({
        id: newRecord.id,
        claimRef: newRecord.id,
        formType: newRecord.formType,
        applicantName: newRecord.claimantOrCommunityName,
        village: newRecord.village,
        gramPanchayat: newRecord.gramPanchayat,
        tehsil: newRecord.tehsil,
        district: newRecord.district,
        state: newRecord.state,
        claimedArea: newRecord.landArea,
        category: newRecord.category,
        status: newRecord.status,
        formData: JSON.stringify(newRecord.formData),
      }).catch((e) => console.error('Cloud create error:', e));
    }
    setShowAddModal(false);
    setNewClaimantName('');
    setNewVillage('');
    setNewLandArea('');
    setNewKhasra('');
    showToast('New claim record registered successfully!');
  };

  const handleDuplicateClaim = (sourceRecord: ClaimRecord, loadImmediately: boolean = false) => {
    // 1. Generate a new statutory claim ID
    const prefix = sourceRecord.formType === 'FORM_A' ? 'A' : (sourceRecord.formType === 'FORM_B' ? 'B' : 'C');
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newId = `FRA-2026-${prefix}-${randomSuffix}`;
    const today = new Date().toISOString().split('T')[0];

    // 2. Clone the form data object deeply and tailor fields for starting a new application
    const rawData = sourceRecord.formData || {};
    const clonedFormData = JSON.parse(JSON.stringify(rawData));
    clonedFormData.id = `draft_${Date.now()}`;
    clonedFormData.dateOfSubmission = today;

    // Provide clear cloned titles based on Form Type
    let clonedName = sourceRecord.claimantOrCommunityName;
    if (sourceRecord.formType === 'FORM_A') {
      clonedName = sourceRecord.claimantOrCommunityName ? `${sourceRecord.claimantOrCommunityName} (Copy)` : 'New Claimant (Copy)';
      clonedFormData.claimantName = clonedName;
    } else if (sourceRecord.formType === 'FORM_B') {
      clonedName = sourceRecord.claimantOrCommunityName ? `${sourceRecord.claimantOrCommunityName} (Copy)` : 'Community Collective (Copy)';
      clonedFormData.communityName = clonedName;
    } else if (sourceRecord.formType === 'FORM_C') {
      clonedName = sourceRecord.claimantOrCommunityName ? `${sourceRecord.claimantOrCommunityName} (Copy)` : 'Gram Sabha (Copy)';
      clonedFormData.gramSabhaName = clonedName;
    }

    // 3. Construct the new ClaimRecord initialized in starting status
    const newRecord: ClaimRecord = {
      ...JSON.parse(JSON.stringify(sourceRecord)),
      id: newId,
      claimantOrCommunityName: clonedName,
      submissionDate: today,
      status: 'SUBMITTED_TO_FRC',
      frcVerificationDate: undefined,
      gramSabhaResolutionNo: undefined,
      gramSabhaResolutionDate: undefined,
      sdlcForwardingDate: undefined,
      titlePattaNumber: undefined,
      frcRemarks: `Cloned from claim record ${sourceRecord.id} as a starting template for a new application.`,
      formData: clonedFormData,
      supportingDocsCount: sourceRecord.supportingDocsCount || 1,
    };

    // 4. Save to local records and Firestore Cloud if authenticated
    setRecords((prev) => [newRecord, ...prev]);

    if (user) {
      saveClaimToCloud({
        id: newRecord.id,
        claimRef: newRecord.id,
        formType: newRecord.formType,
        applicantName: newRecord.claimantOrCommunityName,
        village: newRecord.village,
        gramPanchayat: newRecord.gramPanchayat,
        tehsil: newRecord.tehsil,
        district: newRecord.district,
        state: newRecord.state,
        claimedArea: newRecord.landArea,
        category: newRecord.category,
        status: newRecord.status,
        formData: JSON.stringify(newRecord.formData),
      }).catch((e) => console.error('Cloud duplicate save error:', e));
    }

    if (loadImmediately) {
      onLoadClaimIntoEditor(newRecord.formType, newRecord.formData);
      onClose();
    } else {
      showToast(`Claim ${sourceRecord.id} duplicated as ${newId}! Ready as new template.`);
    }

    return newRecord;
  };

  const handleResetToSample = () => {
    if (window.confirm('Reset registry to official verified sample records?')) {
      setRecords(INITIAL_CLAIMS_REGISTRY);
      showToast('Registry restored to verified sample data.');
    }
  };

  const getStatusBadge = (status: ClaimStatus) => {
    switch (status) {
      case 'SUBMITTED_TO_FRC':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30"><Clock className="w-3 h-3" /> Submitted to FRC</span>;
      case 'FIELD_VERIFIED':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30"><CheckCircle2 className="w-3 h-3" /> Field Verified</span>;
      case 'GRAM_SABHA_APPROVED':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"><CheckCircle2 className="w-3 h-3" /> Gram Sabha Approved</span>;
      case 'FORWARDED_TO_SDLC':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30"><ArrowUpRight className="w-3 h-3" /> Forwarded to SDLC</span>;
      case 'DLC_APPROVED_TITLE_ISSUED':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-500/30 text-teal-200 border border-teal-400/50"><ShieldCheck className="w-3 h-3 text-teal-400" /> Title Patta Issued</span>;
      case 'UNDER_INQUIRY_MODIFICATION':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30"><AlertCircle className="w-3 h-3" /> Under Inquiry</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full text-[11px] bg-slate-700 text-slate-300">{status}</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl shadow-2xl w-full max-w-7xl text-white overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 px-6 py-4 border-b border-emerald-500/30 flex items-center justify-between no-print">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span>FRA Central Claims Record Registry (दावा पंजी)</span>
                <span className="text-[10px] bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded-full font-semibold">
                  Rule 11(3) Statutory Register
                </span>
              </h2>
              <p className="text-xs text-slate-300">
                Official register keeping records of all filled & submitted Individual (Form A), Community (Form B) & CFR (Form C) claims
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => generateAndDownloadPdf('claims-register-print-sheet', `FRA_Claims_Register_${new Date().toISOString().split('T')[0]}`)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-lg text-xs font-semibold transition-colors"
              title="Download Statutory Claims Register as A4 PDF"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Download PDF</span>
            </button>
            <button
              onClick={() => triggerDirectPrint('claims-register-print-sheet')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 text-white border border-emerald-400/40 rounded-lg text-xs font-bold shadow-xs transition-all cursor-pointer hover:scale-[1.02]"
              title="Direct Print Statutory Claims Register on A4 paper"
            >
              <Printer className="w-3.5 h-3.5 text-emerald-200" />
              <span>Direct A4 Print</span>
            </button>
            <button
              onClick={() => exportClaimsToCsv(records)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-lg text-xs font-semibold transition-colors"
              title="Export to Excel CSV"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shadow-xs transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Record New Claim</span>
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Toast */}
        {toastMessage && (
          <div className="bg-emerald-600 text-white px-4 py-2 text-xs font-semibold flex items-center justify-between animate-in slide-in-from-top duration-200 no-print">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)}><X className="w-3.5 h-3.5" /></button>
          </div>
        )}

        {/* Top Filter & Metrics Bar */}
        <div className="p-4 sm:p-5 bg-slate-950/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 no-print">
          
          {/* Search Box */}
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by Claimant Name, Claim Ref ID, Village, Khasra..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="flex items-center gap-1 bg-slate-800 border border-slate-700 rounded-xl p-1">
              <span className="text-slate-400 px-2 text-[11px] font-medium">Type:</span>
              {(['ALL', 'FORM_A', 'FORM_B', 'FORM_C'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                    typeFilter === t ? 'bg-emerald-600 text-white font-bold' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {t === 'ALL' ? 'All' : (t === 'FORM_A' ? 'Form A' : (t === 'FORM_B' ? 'Form B' : 'Form C'))}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 bg-slate-800 border border-slate-700 rounded-xl p-1">
              <span className="text-slate-400 px-2 text-[11px] font-medium">Status:</span>
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value as any)}
                className="bg-slate-900 border-0 rounded-lg text-xs text-slate-200 px-2 py-1 focus:ring-0"
              >
                <option value="ALL">All Statuses</option>
                <option value="SUBMITTED_TO_FRC">Submitted to FRC</option>
                <option value="FIELD_VERIFIED">Field Verified</option>
                <option value="GRAM_SABHA_APPROVED">Gram Sabha Approved</option>
                <option value="FORWARDED_TO_SDLC">Forwarded to SDLC</option>
                <option value="DLC_APPROVED_TITLE_ISSUED">Title Patta Issued</option>
                <option value="UNDER_INQUIRY_MODIFICATION">Under Inquiry</option>
              </select>
            </div>
          </div>

        </div>

        {/* Records Table View */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-900">
          
          {filteredRecords.length === 0 ? (
            <div className="text-center py-16 text-slate-400 space-y-3">
              <Database className="w-12 h-12 mx-auto text-slate-600" />
              <div className="text-sm font-semibold text-white">No claim records found matching criteria</div>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Try clearing search or filters, or add a new claim to the register.
              </p>
              <button
                onClick={() => { setSearchQuery(''); setTypeFilter('ALL'); setStatusFilter('ALL'); }}
                className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-700/80 shadow-md">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-950/90 text-slate-300 font-bold uppercase tracking-wider text-[10px] border-b border-slate-700">
                    <th className="p-3">Claim ID / Form</th>
                    <th className="p-3">Claimant / Community Name</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Village & Panchayat</th>
                    <th className="p-3">Claimed Area</th>
                    <th className="p-3">Submission Date</th>
                    <th className="p-3">Statutory Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-900/60">
                  {filteredRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-slate-800/60 transition-colors">
                      
                      {/* ID & Form */}
                      <td className="p-3 font-mono">
                        <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                          <span>{record.id}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-sans">
                          {record.formType === 'FORM_A' ? 'Form A (IFR)' : (record.formType === 'FORM_B' ? 'Form B (CR)' : 'Form C (CFR)')}
                        </span>
                      </td>

                      {/* Name & Spouse */}
                      <td className="p-3">
                        <div className="font-semibold text-white">{record.claimantOrCommunityName}</div>
                        {record.spouseOrRepName && (
                          <div className="text-[11px] text-slate-400">Spouse / Rep: {record.spouseOrRepName}</div>
                        )}
                      </td>

                      {/* Category */}
                      <td className="p-3">
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 border border-slate-700 text-slate-300">
                          {record.category}
                        </span>
                      </td>

                      {/* Village */}
                      <td className="p-3 text-slate-300">
                        <div>{record.village}</div>
                        <div className="text-[10px] text-slate-500">{record.tehsil}, {record.district}</div>
                      </td>

                      {/* Land Area */}
                      <td className="p-3">
                        <div className="font-semibold text-slate-200">{record.landArea}</div>
                        {record.khasraOrCompartment && (
                          <div className="text-[10px] text-slate-400">{record.khasraOrCompartment}</div>
                        )}
                      </td>

                      {/* Submission Date */}
                      <td className="p-3 text-slate-400 font-mono text-[11px]">
                        {record.submissionDate}
                      </td>

                      {/* Status */}
                      <td className="p-3">
                        {getStatusBadge(record.status)}
                        {record.titlePattaNumber && (
                          <div className="text-[10px] text-teal-400 font-mono mt-0.5">Patta: {record.titlePattaNumber}</div>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="p-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          
                          {/* Load in Editor */}
                          <button
                            type="button"
                            onClick={() => {
                              onLoadClaimIntoEditor(record.formType, record.formData);
                              onClose();
                            }}
                            className="p-1.5 bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white rounded-lg transition-colors"
                            title="Load claim data into active form editor"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>

                          {/* Duplicate / Clone Claim */}
                          <button
                            type="button"
                            id={`btn-duplicate-claim-${record.id}`}
                            onClick={() => handleDuplicateClaim(record, false)}
                            className="p-1.5 bg-indigo-900/30 hover:bg-indigo-700 text-indigo-300 hover:text-white rounded-lg transition-colors cursor-pointer"
                            title="Duplicate Claim: Clone this record as a starting template for a new application"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>

                          {/* View Details */}
                          <button
                            type="button"
                            onClick={() => setSelectedRecordForDetail(record)}
                            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors"
                            title="View Full Record Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {/* Change Status */}
                          <button
                            type="button"
                            onClick={() => setEditingRecordStatus(record)}
                            className="p-1.5 bg-blue-900/30 hover:bg-blue-800 text-blue-300 hover:text-white rounded-lg transition-colors"
                            title="Update FRC Status & Remarks"
                          >
                            <Clock className="w-3.5 h-3.5" />
                          </button>

                          {/* Generate Official FRC Letter */}
                          {onOpenFrcLetterForClaim && (
                            <button
                              type="button"
                              onClick={() => {
                                onOpenFrcLetterForClaim(record);
                              }}
                              className="p-1.5 bg-teal-900/30 hover:bg-teal-700 text-teal-300 hover:text-white rounded-lg transition-colors"
                              title="Generate Official FRC Letter / Notice for this claim"
                            >
                              <FileText className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {/* Delete */}
                          <button
                            type="button"
                            onClick={() => handleDeleteRecord(record.id)}
                            className="p-1.5 hover:bg-rose-900/40 text-slate-500 hover:text-rose-300 rounded-lg transition-colors"
                            title="Delete record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-950 px-6 py-3 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-3">
          <div className="flex items-center gap-4">
            <span>Total Records: <strong className="text-white">{records.length}</strong></span>
            <button
              onClick={handleResetToSample}
              className="text-xs text-slate-500 hover:text-slate-300 underline"
            >
              Reset to Verified Sample Register
            </button>
          </div>
          
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium transition-colors"
          >
            Close Register
          </button>
        </div>

      </div>

      {/* Detail Modal Subview */}
      {selectedRecordForDetail && (
        <div className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-2xl w-full text-white space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-emerald-400 font-mono">{selectedRecordForDetail.id}</h3>
                <p className="text-xs text-slate-400">{selectedRecordForDetail.claimantOrCommunityName} — {selectedRecordForDetail.village}</p>
              </div>
              <button onClick={() => setSelectedRecordForDetail(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-800 p-3 rounded-lg">
                <span className="text-slate-400 block text-[11px]">Form Type:</span>
                <strong className="text-white">{selectedRecordForDetail.formType}</strong>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg">
                <span className="text-slate-400 block text-[11px]">Category:</span>
                <strong className="text-white">{selectedRecordForDetail.category}</strong>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg">
                <span className="text-slate-400 block text-[11px]">Land Area:</span>
                <strong className="text-white">{selectedRecordForDetail.landArea}</strong>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg">
                <span className="text-slate-400 block text-[11px]">Submission Date:</span>
                <strong className="text-white">{selectedRecordForDetail.submissionDate}</strong>
              </div>
            </div>

            <div className="bg-slate-800/80 p-3 rounded-lg text-xs space-y-1">
              <span className="text-slate-400 block font-semibold">FRC Verification & Progression Notes:</span>
              <p className="text-slate-200 leading-relaxed">{selectedRecordForDetail.frcRemarks || 'No remarks recorded yet.'}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  id="btn-detail-duplicate-claim"
                  onClick={() => {
                    const cloned = handleDuplicateClaim(selectedRecordForDetail, false);
                    setSelectedRecordForDetail(cloned);
                  }}
                  className="px-3 py-1.5 bg-indigo-950/70 hover:bg-indigo-800 border border-indigo-500/40 text-indigo-200 hover:text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Duplicate and save to claims registry"
                >
                  <Copy className="w-3.5 h-3.5 text-indigo-300" />
                  <span>Duplicate Record</span>
                </button>

                <button
                  type="button"
                  id="btn-detail-duplicate-and-edit"
                  onClick={() => {
                    handleDuplicateClaim(selectedRecordForDetail, true);
                  }}
                  className="px-3 py-1.5 bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer hover:scale-[1.02]"
                  title="Clone this claim and immediately open in Form Editor as a new application"
                >
                  <CopyPlus className="w-3.5 h-3.5 text-emerald-200" />
                  <span>Duplicate & Load in Editor</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    onLoadClaimIntoEditor(selectedRecordForDetail.formType, selectedRecordForDetail.formData);
                    setSelectedRecordForDetail(null);
                    onClose();
                  }}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Load into Form Editor</span>
                </button>
                <button
                  onClick={() => setSelectedRecordForDetail(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Status Modal Subview */}
      {editingRecordStatus && (
        <div className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-lg w-full text-white space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Update FRC Statutory Status</h3>
              <button onClick={() => setEditingRecordStatus(null)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const form = e.target as any;
              handleUpdateStatus(form.status.value, form.remarks.value, form.pattaNo?.value);
            }} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Current Statutory Progression Status:</label>
                <select
                  name="status"
                  defaultValue={editingRecordStatus.status}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-xs text-white"
                >
                  <option value="SUBMITTED_TO_FRC">1. Submitted to FRC</option>
                  <option value="FIELD_VERIFIED">2. Field Verification Completed</option>
                  <option value="GRAM_SABHA_APPROVED">3. Approved by Gram Sabha</option>
                  <option value="FORWARDED_TO_SDLC">4. Forwarded to SDLC</option>
                  <option value="DLC_APPROVED_TITLE_ISSUED">5. DLC Approved - Title Patta Issued</option>
                  <option value="UNDER_INQUIRY_MODIFICATION">6. Under Inquiry / Modification</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Title Patta Number (if issued):</label>
                <input
                  type="text"
                  name="pattaNo"
                  defaultValue={editingRecordStatus.titlePattaNumber || ''}
                  placeholder="e.g. CG-DHM-IFR-2026-0042"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">FRC Verification Remarks & Panchnama Details:</label>
                <textarea
                  name="remarks"
                  rows={3}
                  defaultValue={editingRecordStatus.frcRemarks || ''}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-xs text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold"
                >
                  Save Progression Status
                </button>
                <button
                  type="button"
                  onClick={() => setEditingRecordStatus(null)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add New Record Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-lg w-full text-white space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Record New Claim in Registry</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateNewRecord} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 mb-1">Form Type:</label>
                  <select
                    value={newFormType}
                    onChange={e => setNewFormType(e.target.value as FormType)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-xs text-white"
                  >
                    <option value="FORM_A">Form A (Individual - IFR)</option>
                    <option value="FORM_B">Form B (Community - CR)</option>
                    <option value="FORM_C">Form C (CFR Resource)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Category:</label>
                  <select
                    value={newCategory}
                    onChange={e => setNewCategory(e.target.value as any)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-xs text-white"
                  >
                    <option value="ST">Scheduled Tribe (ST)</option>
                    <option value="OTFD">OTFD (75 Years Proof)</option>
                    <option value="COMMUNITY">Community Collective</option>
                    <option value="CFR">CFR Committee</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Claimant / Community Name:</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rameshwar Mandavi"
                  value={newClaimantName}
                  onChange={e => setNewClaimantName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 mb-1">Village:</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Birgudi"
                    value={newVillage}
                    onChange={e => setNewVillage(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Claimed Land Area:</label>
                  <input
                    type="text"
                    placeholder="e.g. 1.75 Ha (4.32 Acres)"
                    value={newLandArea}
                    onChange={e => setNewLandArea(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Khasra / Compartment Number:</label>
                <input
                  type="text"
                  placeholder="e.g. Khasra 114/2, Compartment RF-245"
                  value={newKhasra}
                  onChange={e => setNewKhasra(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-xs text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold"
                >
                  Save Record to Registry
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Hidden during screen viewing, visible and formatted during Print */}
      <div id="claims-register-print-sheet" className="hidden print:block p-6 bg-white text-black font-serif">
        <div className="text-center border-b-2 border-black pb-4 mb-4">
          <h1 className="text-lg font-bold uppercase tracking-wider">Forest Rights Act, 2006 — Central Claims Register (दावा पंजी)</h1>
          <p className="text-xs text-gray-700 mt-1">Rule 11(3) & 12(1) Statutory Claims Record Register — Gram Sabha / FRC</p>
          <div className="flex justify-between text-xs mt-3 px-2 font-sans font-medium text-gray-800">
            <span><strong>Total Registered Claims:</strong> {records.length}</span>
            <span><strong>Date of Print:</strong> {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</span>
          </div>
        </div>

        <table className="w-full border-collapse border border-black text-[10px] text-left">
          <thead>
            <tr className="bg-gray-100 border-b border-black">
              <th className="border border-black p-1.5 font-bold">#</th>
              <th className="border border-black p-1.5 font-bold">Claim Ref ID</th>
              <th className="border border-black p-1.5 font-bold">Claimant / Community</th>
              <th className="border border-black p-1.5 font-bold">Type</th>
              <th className="border border-black p-1.5 font-bold">Category</th>
              <th className="border border-black p-1.5 font-bold">Village & Panchayat</th>
              <th className="border border-black p-1.5 font-bold">Land Extent</th>
              <th className="border border-black p-1.5 font-bold">Khasra / Comp.</th>
              <th className="border border-black p-1.5 font-bold">Submission</th>
              <th className="border border-black p-1.5 font-bold">Current Status & Remarks</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec, idx) => (
              <tr key={rec.id} className="border-b border-black">
                <td className="border border-black p-1.5 text-center font-mono">{idx + 1}</td>
                <td className="border border-black p-1.5 font-mono font-bold">{rec.id}</td>
                <td className="border border-black p-1.5 font-semibold">{rec.claimantOrCommunityName}</td>
                <td className="border border-black p-1.5">{rec.formType.replace('_', ' ')}</td>
                <td className="border border-black p-1.5">{rec.category}</td>
                <td className="border border-black p-1.5">{rec.village}, {rec.gramPanchayat}</td>
                <td className="border border-black p-1.5 font-medium">{rec.landArea}</td>
                <td className="border border-black p-1.5">{rec.khasraOrCompartment || '-'}</td>
                <td className="border border-black p-1.5 whitespace-nowrap">{rec.submissionDate}</td>
                <td className="border border-black p-1.5">
                  <span className="font-semibold block">{rec.status.replace(/_/g, ' ')}</span>
                  {rec.titlePattaNumber && <span className="block text-[9px] text-gray-700">Patta: {rec.titlePattaNumber}</span>}
                  {rec.frcRemarks && <span className="block text-[9px] text-gray-600 italic mt-0.5">{rec.frcRemarks}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-8 pt-6 border-t border-black grid grid-cols-3 text-center text-xs font-semibold print-avoid-break">
          <div>
            <div className="h-10"></div>
            <p className="border-t border-black pt-1 inline-block px-4">Signature / Seal<br />FRC Secretary (सचिव)</p>
          </div>
          <div>
            <div className="h-10"></div>
            <p className="border-t border-black pt-1 inline-block px-4">Signature / Seal<br />FRC Chairperson (अध्यक्ष)</p>
          </div>
          <div>
            <div className="h-10"></div>
            <p className="border-t border-black pt-1 inline-block px-4">Signature / Seal<br />Gram Pradhan / Sarpanch</p>
          </div>
        </div>
      </div>

    </div>
  );
};

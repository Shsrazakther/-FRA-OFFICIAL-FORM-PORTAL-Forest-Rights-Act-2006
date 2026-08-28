import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from '../context/LanguageContext';
import { Claimant, FormType, FraClaim, UserDocument } from '../types';
import { 
  Users, Search, Plus, Archive, FileText, Download, Edit2, Trash2,
  FileCheck2, Clock, FolderOpen, ArrowRight, Trees, Sparkles, Filter,
  CheckCircle2, AlertCircle, Printer, X, Eye, Phone, MapPin, BookOpen,
  HelpCircle, ShieldCheck, Mail, FileSpreadsheet, Smartphone, Zap, WifiOff, Cable
} from 'lucide-react';
import { PortalLogo } from './PortalLogo';

interface DashboardProps {
  onOpenClaimant: (claimant: Claimant, formType?: FormType) => void;
  onSelectForm?: (type: FormType) => void;
  onOpenDrafts: () => void;
  onOpenDocuments: () => void;
  onOpenClaimsRegister?: () => void;
  onOpenReports?: () => void;
  onOpenHelpDesk?: () => void;
  onOpenFraInfo?: () => void;
  onOpenInstallModal?: () => void;
  onOpenUsbExport?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  onOpenClaimant, 
  onSelectForm, 
  onOpenDrafts,
  onOpenDocuments,
  onOpenClaimsRegister,
  onOpenReports,
  onOpenHelpDesk,
  onOpenFraInfo,
  onOpenInstallModal,
  onOpenUsbExport
}) => {
  const { user, profile, fetchClaimants, saveClaimant, deleteClaimant, fetchUserClaimsFromCloud, fetchUserDocuments } = useAuth();
  const { t, isRTL } = useTranslation();
  
  const [claimants, setClaimants] = useState<Claimant[]>([]);
  const [claims, setClaims] = useState<FraClaim[]>([]);
  const [documents, setDocuments] = useState<UserDocument[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Search & Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'ARCHIVED' | 'COMPLETED' | 'DRAFT'>('ALL');
  const [sortBy, setSortBy] = useState<'date' | 'name'>('date');
  
  // Create / Edit Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClaimant, setEditingClaimant] = useState<Claimant | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    fatherHusbandName: '',
    village: '',
    panchayat: '',
    tehsil: '',
    district: 'Jammu',
    mobile: '',
    targetForm: 'FORM_A' as FormType
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const [claimantData, claimsData, docsData] = await Promise.all([
        fetchClaimants(),
        fetchUserClaimsFromCloud(),
        fetchUserDocuments()
      ]);
      setClaimants(claimantData || []);
      setClaims(claimsData || []);
      setDocuments(docsData || []);
    } catch (e) {
      console.error('Error loading dashboard data:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreateModal = (targetForm: FormType = 'FORM_A') => {
    setEditingClaimant(null);
    setFormData({
      name: '',
      fatherHusbandName: '',
      village: '',
      panchayat: '',
      tehsil: '',
      district: 'Jammu',
      mobile: '',
      targetForm
    });
    setIsModalOpen(true);
  };

  const openEditModal = (claimant: Claimant) => {
    setEditingClaimant(claimant);
    setFormData({
      name: claimant.name || '',
      fatherHusbandName: claimant.fatherHusbandName || '',
      village: claimant.village || '',
      panchayat: claimant.panchayat || '',
      tehsil: claimant.tehsil || '',
      district: claimant.district || 'Jammu',
      mobile: claimant.mobile || '',
      targetForm: 'FORM_A'
    });
    setIsModalOpen(true);
  };

  const handleSaveClaimant = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const now = new Date().toISOString();
    let claimantId = editingClaimant ? editingClaimant.claimantId : '';
    
    if (!claimantId) {
      const randNum = String(Math.floor(100000 + Math.random() * 900000));
      claimantId = `FRA-JK-2026-${randNum}`;
    }

    const savedRecord: Claimant = {
      claimantId,
      userId: user?.uid || '',
      name: formData.name.trim(),
      fatherHusbandName: formData.fatherHusbandName.trim(),
      village: formData.village.trim(),
      panchayat: formData.panchayat.trim(),
      tehsil: formData.tehsil.trim(),
      district: formData.district.trim(),
      mobile: formData.mobile.trim(),
      status: editingClaimant ? editingClaimant.status : 'ACTIVE',
      createdAt: editingClaimant ? editingClaimant.createdAt : now,
      updatedAt: now,
    };

    await saveClaimant(savedRecord);
    setIsModalOpen(false);
    await loadData();

    // If new claimant creation, open the form directly
    if (!editingClaimant) {
      onOpenClaimant(savedRecord, formData.targetForm);
    }
  };

  const handleArchive = async (claimant: Claimant) => {
    const nextStatus = claimant.status === 'ARCHIVED' ? 'ACTIVE' : 'ARCHIVED';
    const updated = { 
      ...claimant, 
      status: nextStatus as any, 
      updatedAt: new Date().toISOString() 
    };
    await saveClaimant(updated);
    await loadData();
  };

  const handleDelete = async (claimantId: string) => {
    if (window.confirm('Are you sure you want to delete this claimant record? This will permanently remove all associated claim forms.')) {
      await deleteClaimant(claimantId);
      await loadData();
    }
  };

  // Real Database Statistics
  const totalClaimantsCount = claimants.length;
  const draftClaimsCount = claims.filter(c => c.status === 'DRAFT' || !c.status).length;
  const completedClaimsCount = claims.filter(c => c.status === 'COMPLETED').length;
  const totalDocsCount = documents.length;

  // Filtered and Sorted Claimants
  const filteredClaimants = claimants.filter(c => {
    const matchesSearch = 
      c.name.toLowerCase().includes(search.toLowerCase()) || 
      c.claimantId.toLowerCase().includes(search.toLowerCase()) ||
      (c.village && c.village.toLowerCase().includes(search.toLowerCase())) ||
      (c.panchayat && c.panchayat.toLowerCase().includes(search.toLowerCase())) ||
      (c.district && c.district.toLowerCase().includes(search.toLowerCase())) ||
      (c.mobile && c.mobile.includes(search));

    if (!matchesSearch) return false;

    if (statusFilter === 'ALL') return true;
    return c.status === statusFilter;
  }).sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    }
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
      
      {/* ========================================================================= */}
      {/* 1. WELCOME MESSAGE                                                        */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <span>{t('welcome')}, {user?.displayName || profile?.displayName || 'FRA Citizen'}</span>
            <span className="text-xl">👋</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Signed in as <strong className="text-slate-300">{user?.email}</strong> • Role: <span className="font-mono text-emerald-400 font-bold">{profile?.role || 'NORMAL_USER'}</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Secure Cloud Workspace Active</span>
          </span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. PROFESSIONAL RESPONSIVE HERO BANNER                                    */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden">
        
        {/* Subtle decorative vector backdrop with natural curves & forest silhouettes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
          <svg className="w-full h-full object-cover" viewBox="0 0 1200 400" fill="none" preserveAspectRatio="xMidYMid slice">
            {/* Background Mountain Contours */}
            <path d="M0 320L180 230L360 290L540 180L720 270L900 190L1080 280L1200 210V400H0V320Z" fill="#064E3B" opacity="0.4" />
            <path d="M0 350L140 280L320 330L500 240L680 310L860 250L1040 320L1200 270V400H0V350Z" fill="#047857" opacity="0.4" />
            {/* Geometric Pine Tree Silhouettes */}
            <path d="M850 360L870 310H860L875 270H865L880 230L895 270H885L900 310H890L910 360Z" fill="#059669" opacity="0.5" />
            <path d="M920 370L945 300H935L955 250H945L965 200L985 250H975L995 300H985L1010 370Z" fill="#10B981" opacity="0.3" />
            <path d="M1030 360L1050 315H1042L1055 275H1047L1060 235L1073 275H1065L1078 315H1070L1090 360Z" fill="#047857" opacity="0.5" />
          </svg>
        </div>

        {/* Ambient radial glow */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          
          {/* Text Content */}
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <Trees className="w-3.5 h-3.5" />
              <span>FOREST RIGHTS ACT, 2006</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight uppercase">
              {t('heroTitle')}
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic">
              "{t('heroDescription')}"
            </p>

            {/* Banner Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-new-claim-btn"
                onClick={() => openCreateModal('FORM_A')}
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold text-sm shadow-xl shadow-emerald-950/60 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>+ {t('newClaim')}</span>
              </button>

              <button
                id="hero-my-claims-btn"
                onClick={() => {
                  const el = document.getElementById('claimants-table-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-800/90 hover:bg-slate-700 text-slate-100 border border-slate-700 hover:border-slate-600 rounded-2xl font-bold text-sm transition-all cursor-pointer"
              >
                <Users className="w-4 h-4 text-emerald-400" />
                <span>{t('myClaims')}</span>
              </button>
            </div>
          </div>

          {/* Clean Vector Graphic / Emblem Visual (Desktop & Tablet) */}
          <div className="hidden sm:flex shrink-0 items-center justify-center lg:pr-4">
            <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-3xl bg-gradient-to-tr from-slate-900 to-slate-950 p-1 border border-slate-700/80 shadow-2xl flex items-center justify-center">
              <div className="w-full h-full rounded-[22px] bg-slate-950/90 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-teal-400/5 pointer-events-none" />
                <PortalLogo size="xl" variant="icon-only" />
                <span className="text-[11px] font-black text-white mt-2 tracking-wider uppercase">FRA PORTAL</span>
                <span className="text-[9px] text-emerald-400 font-bold uppercase">Act of 2006</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2.5. MOBILE & DESKTOP APP INSTALL BANNER                                  */}
      {/* ========================================================================= */}
      {onOpenInstallModal && (
        <div 
          onClick={onOpenInstallModal}
          className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-500/40 hover:border-emerald-400 p-4 sm:p-5 rounded-3xl cursor-pointer shadow-lg hover:shadow-emerald-950/50 transition-all flex flex-col md:flex-row items-center justify-between gap-4 group"
        >
          <div className="flex items-center gap-4 text-left w-full md:w-auto">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-105 transition-transform">
              <Smartphone className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-black text-white group-hover:text-emerald-300 transition-colors">
                  📲 Install FRA Portal App (PWA & Offline Ready)
                </h3>
                <span className="text-[10px] bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 px-2 py-0.5 rounded-full font-bold uppercase">
                  100% Offline
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Add to your phone or desktop for instant zero-lag form filling in remote forest & tribal areas.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
            {onOpenUsbExport && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenUsbExport();
                }}
                className="w-full sm:w-auto px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl font-extrabold text-xs flex items-center justify-center gap-2 shadow-md transition-all hover:scale-105 cursor-pointer border border-teal-400/40"
              >
                <Cable className="w-4 h-4 text-teal-200 animate-pulse" />
                <span>🔌 PC ➔ Mobile USB Export</span>
              </button>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenInstallModal();
              }}
              className="w-full sm:w-auto px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-extrabold text-xs flex items-center justify-center gap-2 shadow-md transition-all hover:scale-105 cursor-pointer"
            >
              <Download className="w-4 h-4 text-slate-950" />
              <span>Install App (PWA)</span>
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. QUICK ACTIONS (4 Cards)                                                */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Quick Action 1: New Claim */}
        <div 
          onClick={() => openCreateModal('FORM_A')}
          className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 p-5 rounded-2xl cursor-pointer hover:bg-slate-800/80 transition-all group shadow-md flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Plus className="w-6 h-6" />
            </div>
            <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
              ➕ NEW CLAIM
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Create a new claimant record and start statutory filing
            </p>
          </div>
        </div>

        {/* Quick Action 2: My Claims */}
        <div 
          onClick={() => {
            const el = document.getElementById('claimants-table-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="bg-slate-900/90 border border-slate-800 hover:border-teal-500/50 p-5 rounded-2xl cursor-pointer hover:bg-slate-800/80 transition-all group shadow-md flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6" />
            </div>
            <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-teal-400 group-hover:translate-x-1 transition-all" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white group-hover:text-teal-300 transition-colors">
              📋 MY CLAIMS
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              View & manage all your registered claimant records ({totalClaimantsCount})
            </p>
          </div>
        </div>

        {/* Quick Action 3: Continue Draft */}
        <div 
          onClick={onOpenDrafts}
          className="bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 p-5 rounded-2xl cursor-pointer hover:bg-slate-800/80 transition-all group shadow-md flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Clock className="w-6 h-6" />
            </div>
            <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
              📝 CONTINUE DRAFT
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Resume incomplete claims & local device snapshots
            </p>
          </div>
        </div>

        {/* Quick Action 4: Documents */}
        <div 
          onClick={onOpenDocuments}
          className="bg-slate-900/90 border border-slate-800 hover:border-blue-500/50 p-5 rounded-2xl cursor-pointer hover:bg-slate-800/80 transition-all group shadow-md flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Printer className="w-6 h-6" />
            </div>
            <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors">
              📄 DOCUMENTS
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              View generated PDFs, FRC letters & print records
            </p>
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 4. CLAIMS OVERVIEW (Real Database Statistics)                              */}
      {/* ========================================================================= */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-wider">
            CLAIMS OVERVIEW
          </h2>
          <span className="text-xs text-emerald-400 flex items-center gap-1 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Synced with Firestore DB</span>
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <span className="text-xs text-slate-400 block font-medium">Total Claimants</span>
                <span className="text-2xl font-extrabold text-white mt-0.5 block">{totalClaimantsCount}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <span className="text-xs text-slate-400 block font-medium">Draft Claims</span>
                <span className="text-2xl font-extrabold text-amber-400 mt-0.5 block">{draftClaimsCount}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
                <FileCheck2 className="w-5 h-5 text-teal-400" />
              </div>
              <div>
                <span className="text-xs text-slate-400 block font-medium">Completed Claims</span>
                <span className="text-2xl font-extrabold text-teal-400 mt-0.5 block">{completedClaimsCount}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <span className="text-xs text-slate-400 block font-medium">Generated Documents</span>
                <span className="text-2xl font-extrabold text-blue-400 mt-0.5 block">{totalDocsCount}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. RECENT CLAIMANTS (Search, Filter, Sort & Table)                        */}
      {/* ========================================================================= */}
      <div id="claimants-table-section" className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl space-y-0">
        
        {/* Table Header Controls */}
        <div className="p-5 sm:p-6 border-b border-slate-800 bg-slate-900/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-400" />
              <span>Recent Claimants & Dossier Management</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Showing {filteredClaimants.length} of {claimants.length} total saved claimants
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none transition-colors"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
            >
              <option value="ALL">{t('filterAll')}</option>
              <option value="ACTIVE">{t('filterActive')}</option>
              <option value="COMPLETED">{t('filterCompleted')}</option>
              <option value="DRAFT">{t('filterDraft')}</option>
              <option value="ARCHIVED">{t('filterArchived')}</option>
            </select>

            {/* Sort Filter */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
            >
              <option value="date">{t('sortByDate')}</option>
              <option value="name">{t('sortByName')}</option>
            </select>

            <button
              onClick={() => openCreateModal('FORM_A')}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{t('registerClaimantBtn')}</span>
            </button>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-12 text-center text-slate-400 space-y-2">
              <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs">Loading claimant database records...</p>
            </div>
          ) : filteredClaimants.length === 0 ? (
            <div className="p-12 text-center text-slate-400 space-y-4">
              <div className="w-14 h-14 rounded-full bg-slate-800 text-slate-500 flex items-center justify-center mx-auto">
                <Users className="w-7 h-7" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-300">
                  {search ? 'No claimant records found matching your search.' : 'No claimant records yet. Create your first claimant to begin.'}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Claimants hold individual or community statutory forest rights files.
                </p>
              </div>
              <button
                onClick={() => openCreateModal('FORM_A')}
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>+ New Claim</span>
              </button>
            </div>
          ) : (
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="text-[11px] text-slate-400 uppercase bg-slate-950/60 border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Claim ID</th>
                  <th className="px-5 py-3.5">Claimant Name & Relative</th>
                  <th className="px-5 py-3.5">Village / Panchayat / Tehsil</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Last Updated</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredClaimants.map(claimant => (
                  <tr key={claimant.claimantId} className="hover:bg-slate-800/40 transition-colors">
                    
                    {/* Unique Claim ID */}
                    <td className="px-5 py-4 font-mono font-bold text-emerald-400">
                      {claimant.claimantId}
                    </td>

                    {/* Name & Father/Husband */}
                    <td className="px-5 py-4">
                      <div className="font-bold text-white text-sm">{claimant.name}</div>
                      {claimant.fatherHusbandName && (
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          S/o, D/o, W/o: {claimant.fatherHusbandName}
                        </div>
                      )}
                      {claimant.mobile && (
                        <div className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <Phone className="w-3 h-3" />
                          <span>{claimant.mobile}</span>
                        </div>
                      )}
                    </td>

                    {/* Location */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1 text-slate-200">
                        <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{claimant.village || 'Village N/A'}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {claimant.panchayat ? `Panchayat: ${claimant.panchayat}` : ''}
                        {claimant.tehsil ? ` • Tehsil: ${claimant.tehsil}` : ''}
                        {claimant.district ? ` • ${claimant.district}` : ''}
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wide uppercase ${
                        claimant.status === 'ACTIVE' 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                          : claimant.status === 'COMPLETED'
                          ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                          : claimant.status === 'ARCHIVED'
                          ? 'bg-slate-600/30 text-slate-400 border border-slate-600/40'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}>
                        {claimant.status || 'ACTIVE'}
                      </span>
                    </td>

                    {/* Last Updated */}
                    <td className="px-5 py-4 text-slate-400 font-mono text-[11px]">
                      {new Date(claimant.updatedAt).toLocaleDateString()}
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        
                        {/* Open Form */}
                        <button
                          onClick={() => onOpenClaimant(claimant, 'FORM_A')}
                          className="px-2.5 py-1.5 bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white rounded-lg transition-colors font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                          title="Open Claimant Forms"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Open Form</span>
                        </button>

                        {/* Edit Info */}
                        <button
                          onClick={() => openEditModal(claimant)}
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors cursor-pointer"
                          title="Edit Claimant Details"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        {/* Archive / Restore */}
                        <button
                          onClick={() => handleArchive(claimant)}
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 rounded-lg transition-colors cursor-pointer"
                          title={claimant.status === 'ARCHIVED' ? 'Restore Claimant' : 'Archive Claimant'}
                        >
                          <Archive className="w-3.5 h-3.5" />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => handleDelete(claimant.claimantId)}
                          className="p-1.5 bg-rose-950/40 hover:bg-rose-900/60 text-rose-400 rounded-lg transition-colors cursor-pointer"
                          title="Permanently Delete Claimant"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 6. START A NEW FRA FORM (Dedicated Visual Icons)                          */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
            <span>Start a New FRA Form</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Select the statutory prescribed schedule form under the Forest Rights Act, 2006
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* FORM A: Individual Forest Rights (IFR) */}
          <div className="bg-slate-900 border border-slate-800 hover:border-emerald-500/60 rounded-3xl p-6 shadow-lg flex flex-col justify-between transition-all group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  FORM A
                </span>
                {/* Bespoke Visual Icon for Form A: Document + Individual / Home / Land Rights */}
                <div className="w-11 h-11 rounded-2xl bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center p-2 text-emerald-400 group-hover:scale-105 transition-transform">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <circle cx="12" cy="14" r="2" />
                    <path d="M9 19c0-1.66 1.34-3 3-3s3 1.34 3 3" />
                  </svg>
                </div>
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                Individual Forest Rights (IFR)
              </h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                For individual STs & Other Traditional Forest Dwellers (OTFD) claiming self-cultivation forest land & homestead rights under Sec 3(1)(a).
              </p>
            </div>
            <button
              onClick={() => {
                if (claimants.length > 0 && onSelectForm) {
                  onSelectForm('FORM_A');
                } else {
                  openCreateModal('FORM_A');
                }
              }}
              className="mt-6 w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Start Form A</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* FORM B: Community Rights (CR) */}
          <div className="bg-slate-900 border border-slate-800 hover:border-teal-500/60 rounded-3xl p-6 shadow-lg flex flex-col justify-between transition-all group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-teal-500/20 text-teal-400 border border-teal-500/30">
                  FORM B
                </span>
                {/* Bespoke Visual Icon for Form B: Community + People + Forest / Grazing */}
                <div className="w-11 h-11 rounded-2xl bg-teal-950/80 border border-teal-500/30 flex items-center justify-center p-2 text-teal-400 group-hover:scale-105 transition-transform">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    <path d="M19 14l2 2 3-3" />
                  </svg>
                </div>
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-teal-300 transition-colors">
                Community Rights (CR)
              </h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                For village communities claiming grazing, minor forest produce (MFP), fish water bodies, seasonal access, and sacred groves under Sec 3(1).
              </p>
            </div>
            <button
              onClick={() => {
                if (claimants.length > 0 && onSelectForm) {
                  onSelectForm('FORM_B');
                } else {
                  openCreateModal('FORM_B');
                }
              }}
              className="mt-6 w-full py-2.5 px-4 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Start Form B</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* FORM C: Community Forest Resource (CFR) */}
          <div className="bg-slate-900 border border-slate-800 hover:border-emerald-600/60 rounded-3xl p-6 shadow-lg flex flex-col justify-between transition-all group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  FORM C
                </span>
                {/* Bespoke Visual Icon for Form C: Forest Resource Area + Gram Sabha Canopy */}
                <div className="w-11 h-11 rounded-2xl bg-emerald-950/80 border border-emerald-600/30 flex items-center justify-center p-2 text-emerald-400 group-hover:scale-105 transition-transform">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <path d="M12 2L4 12h4l-2 6h12l-2-6h4z" />
                    <path d="M12 18v4" />
                    <circle cx="12" cy="7" r="1.5" fill="currentColor" />
                    <path d="M7 21h10" />
                  </svg>
                </div>
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                Community Forest Resource (CFR)
              </h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                For Gram Sabha claiming statutory rights to protect, regenerate, conserve or manage community forest resource areas under Sec 3(1)(i).
              </p>
            </div>
            <button
              onClick={() => {
                if (claimants.length > 0 && onSelectForm) {
                  onSelectForm('FORM_C');
                } else {
                  openCreateModal('FORM_C');
                }
              }}
              className="mt-6 w-full py-2.5 px-4 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Start Form C</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 7. HELP & RESOURCES SECTION                                               */}
      {/* ========================================================================= */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <span>Help & Statutory Resources</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Guidance manuals, statutory evidence checklists, and official procedure notes
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          
          <div 
            onClick={() => onOpenFraInfo && onOpenFraInfo()}
            className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 cursor-pointer transition-all hover:bg-slate-800/80 space-y-2 group"
          >
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>FRA Act 2006 & Rules 2012</span>
            </div>
            <p className="text-xs text-slate-400">
              Overview of statutory sections, OTFD 75-year rule criteria, and Gram Sabha powers.
            </p>
          </div>

          <div 
            onClick={() => onOpenHelpDesk && onOpenHelpDesk()}
            className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-teal-500/40 cursor-pointer transition-all hover:bg-slate-800/80 space-y-2 group"
          >
            <div className="flex items-center gap-2 text-teal-400 font-bold text-xs">
              <HelpCircle className="w-4 h-4" />
              <span>Evidence & Document Checklist</span>
            </div>
            <p className="text-xs text-slate-400">
              List of admissible evidentiary documents under Rule 13 (elder statements, receipts, survey records).
            </p>
          </div>

          <div 
            onClick={() => onOpenDocuments && onOpenDocuments()}
            className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 cursor-pointer transition-all hover:bg-slate-800/80 space-y-2 group"
          >
            <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
              <Mail className="w-4 h-4" />
              <span>FRC Notices & Verification Letters</span>
            </div>
            <p className="text-xs text-slate-400">
              Pre-formatted intimation letters to Forest Department & Revenue Officials for field joint verification.
            </p>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* Create / Edit Claimant Record Modal                                      */}
      {/* ========================================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
            
            {/* Header */}
            <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">
                  {editingClaimant ? 'Edit Claimant Record' : 'Create New Claimant Profile'}
                </h3>
                <p className="text-xs text-emerald-400 font-medium mt-0.5">
                  Forest Rights Act, 2006 Statutory Registration
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSaveClaimant} className="p-6 space-y-4 text-xs">
              
              <div>
                <label className="block font-bold text-slate-300 mb-1">
                  Full Name of Claimant / Gram Sabha <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Ghulam Mohammad Sheikh"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">
                  Father's / Husband's / Mother's Name
                </label>
                <input
                  type="text"
                  value={formData.fatherHusbandName}
                  onChange={e => setFormData({ ...formData, fatherHusbandName: e.target.value })}
                  placeholder="e.g. Abdul Rahim Sheikh"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Village / Gaon / Mauza
                  </label>
                  <input
                    type="text"
                    value={formData.village}
                    onChange={e => setFormData({ ...formData, village: e.target.value })}
                    placeholder="e.g. Surankote"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Gram Panchayat / Halqa
                  </label>
                  <input
                    type="text"
                    value={formData.panchayat}
                    onChange={e => setFormData({ ...formData, panchayat: e.target.value })}
                    placeholder="e.g. Panchayat Halqa A"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Tehsil
                  </label>
                  <input
                    type="text"
                    value={formData.tehsil}
                    onChange={e => setFormData({ ...formData, tehsil: e.target.value })}
                    placeholder="e.g. Haveli"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    District
                  </label>
                  <input
                    type="text"
                    value={formData.district}
                    onChange={e => setFormData({ ...formData, district: e.target.value })}
                    placeholder="e.g. Poonch / Rajouri / Anantnag"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">
                  Mobile Number / Contact
                </label>
                <input
                  type="text"
                  value={formData.mobile}
                  onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                  placeholder="e.g. 9858XXXXXX"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none text-xs"
                />
              </div>

              {!editingClaimant && (
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Initial Target Statutory Form
                  </label>
                  <select
                    value={formData.targetForm}
                    onChange={e => setFormData({ ...formData, targetForm: e.target.value as FormType })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none text-xs"
                  >
                    <option value="FORM_A">Form A — Individual Forest Rights (IFR)</option>
                    <option value="FORM_B">Form B — Community Rights (CR)</option>
                    <option value="FORM_C">Form C — Community Forest Resource (CFR)</option>
                  </select>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs shadow-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{editingClaimant ? 'Save Changes' : 'Create & Start Form'}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};


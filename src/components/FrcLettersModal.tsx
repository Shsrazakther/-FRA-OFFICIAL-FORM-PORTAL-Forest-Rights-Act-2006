import React, { useState } from 'react';
import { Language, FormType, FormAData, FormBData, FormCData, FrcLetterType, FrcLetterData } from '../types';
import { FRC_LETTERS_LIST, DEFAULT_FRC_LETTER_DATA } from '../data/frcLettersData';
import { FRC_COMMON_TRANSLATIONS } from '../data/frcLettersTranslations';
import { FileText, Printer, Download, Sparkles, X, ShieldCheck, ChevronRight, Languages, RefreshCw, Edit3 } from 'lucide-react';
import { generateAndDownloadPdf, triggerDirectPrint, downloadEditableDocumentsIndexPdf } from '../utils/pdfGenerator';
import { FrcDocumentsIndexEditor, FrcDocumentsIndexPreview } from './FrcDocumentsIndexView';



function SdlcClaimantsEditor({ letterData, setLetterData, previewLanguage }: { letterData: any, setLetterData: any, previewLanguage: string }) {
  const addClaimant = () => {
    setLetterData((prev: any) => ({
      ...prev,
      sdlcClaimantsList: [
        ...(prev.sdlcClaimantsList || []),
        { id: Date.now().toString() + Math.random().toString(), name: '', parentage: '', caste: '', address: '', claimType: 'IFR' }
      ]
    }));
  };

  const updateClaimant = (id: string, field: string, value: string) => {
    setLetterData((prev: any) => ({
      ...prev,
      sdlcClaimantsList: (prev.sdlcClaimantsList || []).map((c: any) => c.id === id ? { ...c, [field]: value } : c)
    }));
  };

  const removeClaimant = (id: string) => {
    setLetterData((prev: any) => ({
      ...prev,
      sdlcClaimantsList: (prev.sdlcClaimantsList || []).filter((c: any) => c.id !== id)
    }));
  };

  const list = letterData.sdlcClaimantsList || [];

  return (
    <div className="mt-4 pt-4 border-t border-slate-800">
      <div className="flex items-center justify-between mb-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
          {previewLanguage === 'en' ? 'Claimants List (SDLC)' : 'दावेदारों की सूची (SDLC)'}
        </label>
        <button type="button" onClick={addClaimant} className="px-2 py-1 bg-emerald-600/20 text-emerald-400 text-[10px] font-bold rounded border border-emerald-500/30 hover:bg-emerald-600/30">
          + ADD CLAIMANT
        </button>
      </div>
      <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
        {list.length === 0 && <div className="text-[11px] text-slate-500 italic">No claimants added yet. Click Add.</div>}
        {list.map((c: any, index: number) => (
          <div key={c.id} className="bg-slate-800 border border-slate-700 rounded p-2 text-xs relative">
             <button onClick={() => removeClaimant(c.id)} className="absolute top-1 right-1 text-red-400 hover:text-red-300">
               <X className="w-3.5 h-3.5" />
             </button>
             <div className="font-bold text-slate-400 mb-1">Claimant #{index + 1}</div>
             <div className="grid grid-cols-2 gap-2 mb-2">
               <input type="text" placeholder="Name" value={c.name} onChange={e => updateClaimant(c.id, 'name', e.target.value)} className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white" />
               <input type="text" placeholder="Father/Spouse" value={c.parentage} onChange={e => updateClaimant(c.id, 'parentage', e.target.value)} className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white" />
             </div>
             <div className="grid grid-cols-3 gap-2">
               <input type="text" placeholder="Caste/Category" value={c.caste} onChange={e => updateClaimant(c.id, 'caste', e.target.value)} className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white col-span-1" />
               <input type="text" placeholder="Address" value={c.address} onChange={e => updateClaimant(c.id, 'address', e.target.value)} className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white col-span-2" />
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}



function FrcMembersEditor({ letterData, setLetterData, previewLanguage }: { letterData: any, setLetterData: any, previewLanguage: string }) {
  const addMember = () => {
    setLetterData((prev: any) => ({
      ...prev,
      frcCommitteeMembers: [
        ...(prev.frcCommitteeMembers || []),
        { id: Date.now().toString() + Math.random().toString(), name: '', designation: 'Member / सदस्य' }
      ]
    }));
  };

  const updateMember = (id: string, field: string, value: string) => {
    setLetterData((prev: any) => ({
      ...prev,
      frcCommitteeMembers: (prev.frcCommitteeMembers || []).map((m: any) => m.id === id ? { ...m, [field]: value } : m)
    }));
  };

  const removeMember = (id: string) => {
    setLetterData((prev: any) => ({
      ...prev,
      frcCommitteeMembers: (prev.frcCommitteeMembers || []).filter((m: any) => m.id !== id)
    }));
  };

  const list = letterData.frcCommitteeMembers || [];

  return (
    <div className="mt-4 pt-4 border-t border-slate-800">
      <div className="flex items-center justify-between mb-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
          {previewLanguage === 'en' ? 'FRC Committee Members' : 'वन अधिकार समिति सदस्य'}
        </label>
        <button type="button" onClick={addMember} className="px-2 py-1 bg-emerald-600/20 text-emerald-400 text-[10px] font-bold rounded border border-emerald-500/30 hover:bg-emerald-600/30">
          + ADD MEMBER
        </button>
      </div>
      <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
        {list.length === 0 && <div className="text-[11px] text-slate-500 italic">No members added yet. Click Add.</div>}
        {list.map((m: any, index: number) => (
          <div key={m.id} className="bg-slate-800 border border-slate-700 rounded p-2 text-xs relative">
             <button onClick={() => removeMember(m.id)} className="absolute top-1 right-1 text-red-400 hover:text-red-300">
               <X className="w-3.5 h-3.5" />
             </button>
             <div className="font-bold text-slate-400 mb-1">Member #{index + 1}</div>
             <div className="grid grid-cols-5 gap-2">
               <input type="text" placeholder="Name" value={m.name} onChange={e => updateMember(m.id, 'name', e.target.value)} className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white col-span-3" />
               <input type="text" placeholder="Designation" value={m.designation} onChange={e => updateMember(m.id, 'designation', e.target.value)} className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white col-span-2" />
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface FrcLettersModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: Language;
  activeFormData?: FormAData | FormBData | FormCData;
  activeFormType?: FormType;
}

export const FrcLettersModal: React.FC<FrcLettersModalProps> = ({
  isOpen,
  onClose,
  currentLanguage,
  activeFormData,
  activeFormType
}) => {
  const [selectedType, setSelectedType] = useState<FrcLetterType>('FRA_CLAIM_DOCUMENTS_INDEX');
  const [letterData, setLetterData] = useState<FrcLetterData>(DEFAULT_FRC_LETTER_DATA);
  const [previewLanguage, setPreviewLanguage] = useState<Language>(currentLanguage || 'hi');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  if (!isOpen) return null;

  const currentMeta = FRC_LETTERS_LIST.find(l => l.type === selectedType) || FRC_LETTERS_LIST[0];
  const t = FRC_COMMON_TRANSLATIONS[previewLanguage] || FRC_COMMON_TRANSLATIONS.hi;
  const isRtl = previewLanguage === 'ur';

  const handleTypeChange = (type: FrcLetterType) => {
    setSelectedType(type);
    setLetterData(prev => ({
      ...prev,
      letterType: type,
      letterNo: `FRC/2026/${type.substring(0, 4)}-${Math.floor(100 + Math.random() * 900)}`
    }));
  };

  const handleAutoFillFromActiveForm = () => {
    if (!activeFormData) return;
    
    let claimantName = '';
    let fatherName = '';
    let category = '';
    let landArea = '';
    let khasra = '';
    let claimType = '';

    if (activeFormData.formType === 'FORM_A') {
      const f = activeFormData as FormAData;
      claimantName = f.claimantName || 'Claimant Name';
      fatherName = f.fatherOrMotherName || '';
      category = f.isScheduledTribe ? `Scheduled Tribe (${f.stCommunityName || 'ST'})` : (f.isOtherTraditionalForestDweller ? 'OTFD (75 Years Proof)' : 'Forest Dweller');
      landArea = f.landExtent?.totalArea || '1.50 Hectares';
      khasra = f.landExtent?.khasraNo ? `Khasra No. ${f.landExtent.khasraNo}` : (f.landExtent?.compartmentNo ? `Compt. ${f.landExtent.compartmentNo}` : '');
      claimType = 'Form A - Individual Forest Right (IFR)';
    } else if (activeFormData.formType === 'FORM_B') {
      const f = activeFormData as FormBData;
      claimantName = f.communityName || 'Gram Sabha Community';
      category = 'Community Rights [Sec 3(1)(b)-(m)]';
      landArea = f.extentOfAreaClaimed || 'Community Forest Area';
      claimType = 'Form B - Community Rights (CR)';
    } else if (activeFormData.formType === 'FORM_C') {
      const f = activeFormData as FormCData;
      claimantName = f.gramSabhaName || 'Gram Sabha CFR Committee';
      category = 'Community Forest Resource [Sec 3(1)(i)]';
      landArea = f.cfrDescription?.approxAreaHectares || 'CFR Area';
      khasra = f.cfrDescription?.compartmentNumbers || '';
      claimType = 'Form C - Community Forest Resource (CFR)';
    }

    setLetterData(prev => ({
      ...prev,
      claimantName: claimantName || prev.claimantName,
      claimantFatherName: fatherName || prev.claimantFatherName,
      claimantCategory: category || prev.claimantCategory,
      claimType: claimType || prev.claimType,
      landArea: landArea || prev.landArea,
      compartmentKhasraNo: khasra || prev.compartmentKhasraNo,
      village: activeFormData.village || prev.village,
      gramPanchayat: activeFormData.gramPanchayat || prev.gramPanchayat,
      tehsil: activeFormData.tehsil || prev.tehsil,
      district: activeFormData.district || prev.district,
      state: activeFormData.state || prev.state,
      gramSabhaName: `Gram Sabha ${activeFormData.village || prev.village}`
    }));
  };

  const handleClearAllFields = () => {
    setLetterData({
      letterType: selectedType,
      letterNo: `FRC/2026/${selectedType.substring(0, 4)}-${Math.floor(100 + Math.random() * 900)}`,
      date: new Date().toISOString().split('T')[0],
      gramSabhaName: '',
      village: '',
      gramPanchayat: '',
      tehsil: '',
      district: '',
      state: '',
      claimantName: '',
      claimantFatherName: '',
      claimantCategory: '',
      claimRefNo: '',
      claimType: '',
      landArea: '',
      compartmentKhasraNo: '',
      verificationDate: '',
      verificationTime: '',
      venueOrSpot: '',
      forestOfficerNameOrBeat: '',
      revenuePatwariName: '',
      frcPesidentName: '',
      frcSecretaryName: '',
      gramSabhaResolutionNo: '',
      gramSabhaDate: '',
      totalPresentMembers: '',
      approvalRemarks: '',
      sdlcOfficerTitle: '',
      customNotes: ''
    });
  };

  const handleResetSampleData = () => {
    setLetterData({
      ...DEFAULT_FRC_LETTER_DATA,
      letterType: selectedType
    });
  };

  const handlePrint = () => {
    triggerDirectPrint('frc-letter-official-document');
  };

  const handleDownloadPdf = async () => {
    setIsGeneratingPdf(true);
    const dateStr = new Date().toISOString().slice(0, 10);
    if (selectedType === 'FRA_CLAIM_DOCUMENTS_INDEX') {
      try {
        await downloadEditableDocumentsIndexPdf(letterData, `FRA_Claim_Documents_Index_${(letterData.claimantName || 'Claimant').replace(/\s+/g, '_')}_${dateStr}.pdf`);
      } catch (e) {
        console.warn('AcroForm generation failed, falling back to html2canvas PDF:', e);
        const filename = `FRA_Claim_Documents_Index_${previewLanguage}_${dateStr}.pdf`;
        await generateAndDownloadPdf('frc-letter-official-document', filename);
      }
    } else {
      const filename = `FRC_Official_Letter_${selectedType}_${previewLanguage}_${dateStr}.pdf`;
      await generateAndDownloadPdf('frc-letter-official-document', filename);
    }
    setIsGeneratingPdf(false);
  };

  const handleDownloadEditablePdf = async () => {
    setIsGeneratingPdf(true);
    const dateStr = new Date().toISOString().slice(0, 10);
    try {
      await downloadEditableDocumentsIndexPdf(letterData, `FRA_Claim_Documents_Index_Fillable_${dateStr}.pdf`);
    } catch (e) {
      console.warn('Direct AcroForm generation fallback:', e);
      const filename = `FRA_Claim_Documents_Index_${dateStr}.pdf`;
      await generateAndDownloadPdf('frc-letter-official-document', filename);
    }
    setIsGeneratingPdf(false);
  };

  // Helper to get letter meta title in current preview language
  const getFormatTitle = (meta: typeof currentMeta) => {
    if (previewLanguage === 'en') return meta.titleEn;
    if (previewLanguage === 'ur') return meta.titleUr;
    return meta.titleHi;
  };

  const getFormatRuleRef = (meta: typeof currentMeta) => {
    if (previewLanguage === 'en') return meta.ruleRefEn;
    return meta.ruleRefHi;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl shadow-2xl w-full max-w-6xl text-white overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 px-5 py-3.5 border-b border-emerald-500/30 flex items-center justify-between no-print">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span>FRC Official Statutory Letters & Notices</span>
                <span className="text-[10px] bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded-full font-semibold">
                  FRA Rules 2008 / 2012
                </span>
              </h2>
              <p className="text-xs text-slate-300">
                Official prescribed correspondence formats for Forest Rights Committees & Gram Sabhas
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Body: 2 columns (Left: Selector & Data Inputs, Right: Official Letterhead Preview) */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Left Column: Form Format Selection & Field Editors */}
          <div className="lg:col-span-5 p-4 sm:p-5 border-r border-slate-800 bg-slate-950/60 overflow-y-auto space-y-4 no-print">
            
            {/* Action Buttons: Auto Fill, Clear All, Reset Sample & Direct Print */}
            <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200">Form Data Actions (डेटा व प्रिंट नियंत्रण)</span>
                <span className="text-[10px] text-emerald-400 font-semibold">Direct A4 Ready</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                <button
                  type="button"
                  onClick={handleAutoFillFromActiveForm}
                  className="flex items-center justify-center gap-1 px-2 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold rounded-lg shadow-xs transition-colors"
                  title="Fill with current active form data"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Auto-Fill</span>
                </button>
                <button
                  type="button"
                  onClick={handleClearAllFields}
                  className="flex items-center justify-center gap-1 px-2 py-1.5 bg-rose-900/60 hover:bg-rose-800 text-rose-200 border border-rose-700/60 text-[11px] font-semibold rounded-lg shadow-xs transition-colors"
                  title="Clear all fields to type fresh text"
                >
                  <X className="w-3 h-3" />
                  <span>Clear</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetSampleData}
                  className="flex items-center justify-center gap-1 px-2 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 text-[11px] font-semibold rounded-lg shadow-xs transition-colors"
                  title="Reset to default sample data"
                >
                  <span>Sample</span>
                </button>
                <button
                  type="button"
                  id="frc-letter-top-direct-print-btn"
                  onClick={handlePrint}
                  className="flex items-center justify-center gap-1 px-2 py-1.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white border border-emerald-400/40 text-[11px] font-bold rounded-lg shadow-xs transition-all cursor-pointer hover:scale-[1.02]"
                  title="Direct print this statutory letter on A4 paper"
                >
                  <Printer className="w-3 h-3 text-emerald-200" />
                  <span>A4 Print</span>
                </button>
              </div>
            </div>

            {/* Letter Format Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Select Official Statutory Letter Format (7 Formats):
              </label>
              <div className="space-y-1.5">
                {FRC_LETTERS_LIST.map((letter) => {
                  const isSelected = letter.type === selectedType;
                  return (
                    <button
                      key={letter.type}
                      type="button"
                      onClick={() => handleTypeChange(letter.type)}
                      className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex items-start justify-between gap-2 ${
                        isSelected
                          ? 'bg-emerald-900/40 border-emerald-500 text-emerald-100 font-bold shadow-xs'
                          : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <div>
                        <div className="font-semibold text-white">
                          {previewLanguage === 'en' ? letter.titleEn : (previewLanguage === 'ur' ? letter.titleUr : letter.titleHi)}
                        </div>
                        <div className="text-[10px] text-emerald-400 mt-1 font-mono">
                          {previewLanguage === 'en' ? letter.ruleRefEn : (previewLanguage === 'ur' ? (letter.ruleRefUr || letter.ruleRefHi) : letter.ruleRefHi)}
                        </div>
                      </div>
                      <ChevronRight className={`w-4 h-4 mt-1 shrink-0 ${isSelected ? 'text-emerald-400' : 'text-slate-500'}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Editable Fields for Letter Details */}
            {selectedType === 'FRA_CLAIM_DOCUMENTS_INDEX' ? (
              <FrcDocumentsIndexEditor letterData={letterData} setLetterData={setLetterData} previewLanguage={previewLanguage} />
            ) : (
              <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-4 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 pb-2 border-b border-slate-800">{previewLanguage === 'en' ? 'Letterhead & Statutory Field Details' : (previewLanguage === 'ur' ? 'لیٹر ہیڈ اور فیلڈ کی تفصیلات' : 'लेटरहेड एवं सांविधिक संपादन विवरण')}</h3>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">{previewLanguage === 'en' ? 'Letter / Ref No.:' : (previewLanguage === 'ur' ? 'مراسلہ / حوالہ نمبر:' : 'पत्र क्रमांक (Ref No.):')}</label>
                    <input
                      type="text"
                      value={letterData.letterNo || ''}
                      onChange={e => setLetterData(prev => ({ ...prev, letterNo: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                      placeholder="e.g. FRC/2026/042"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">{previewLanguage === 'en' ? 'Date:' : (previewLanguage === 'ur' ? 'تاریخ:' : 'दिनांक:')}</label>
                    <input
                      type="date"
                      value={letterData.date || ''}
                      onChange={e => setLetterData(prev => ({ ...prev, date: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:bg-slate-900 focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">{previewLanguage === 'en' ? 'Gram Sabha / FRC Name:' : (previewLanguage === 'ur' ? 'گرام سبھا / FRC کا نام:' : 'ग्राम सभा / FRC का नाम:')}</label>
                  <input
                    type="text"
                    value={letterData.gramSabhaName || ''}
                    onChange={e => setLetterData(prev => ({ ...prev, gramSabhaName: e.target.value }))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                    placeholder="e.g. Gram Sabha Birgudi"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">{previewLanguage === 'en' ? 'Village:' : (previewLanguage === 'ur' ? 'گاؤں:' : 'गाँव (Village):')}</label>
                    <input
                      type="text"
                      value={letterData.village || ''}
                      onChange={e => setLetterData(prev => ({ ...prev, village: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                      placeholder="e.g. Birgudi"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">{previewLanguage === 'en' ? 'Gram Panchayat:' : (previewLanguage === 'ur' ? 'گرام پنچایت:' : 'ग्राम पंचायत (GP):')}</label>
                    <input
                      type="text"
                      value={letterData.gramPanchayat || ''}
                      onChange={e => setLetterData(prev => ({ ...prev, gramPanchayat: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                      placeholder="e.g. Birgudi"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Tehsil (तहसील):</label>
                    <input
                      type="text"
                      value={letterData.tehsil || ''}
                      onChange={e => setLetterData(prev => ({ ...prev, tehsil: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                      placeholder="e.g. Nagri"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">District (ज़िला):</label>
                    <input
                      type="text"
                      value={letterData.district || ''}
                      onChange={e => setLetterData(prev => ({ ...prev, district: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                      placeholder="e.g. Dhamtari"
                    />
                  </div>
                </div>

                {selectedType !== 'REQUEST_SPECIAL_GRAM_SABHA' && (
                <>
                {selectedType !== 'NOTICE_SITE_VERIFICATION' && selectedType !== 'FORWARDING_LETTER_TO_SDLC' && (
                  <>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Claimant / Rep Name (दावेदार):</label>
                    <input
                      type="text"
                      value={letterData.claimantName || ''}
                      onChange={e => setLetterData(prev => ({ ...prev, claimantName: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                      placeholder="e.g. Ramu Ram Kamar"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Father / Spouse Name:</label>
                    <input
                      type="text"
                      value={letterData.claimantFatherName || ''}
                      onChange={e => setLetterData(prev => ({ ...prev, claimantFatherName: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                      placeholder="e.g. Sukhram Kamar"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Claim Ref / Reg No (पंजीकरण सं.):</label>
                    <input
                      type="text"
                      value={letterData.claimRefNo || ''}
                      onChange={e => setLetterData(prev => ({ ...prev, claimRefNo: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                      placeholder="e.g. FRA-2026-A-0042"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Land Extent / Area (रकबा):</label>
                    <input
                      type="text"
                      value={letterData.landArea || ''}
                      onChange={e => setLetterData(prev => ({ ...prev, landArea: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                      placeholder="e.g. 1.65 Hectares"
                    />
                  </div>
                </div>
                </>
                )}

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Verification / Meeting Date:</label>
                    <input
                      type="date"
                      value={letterData.verificationDate || ''}
                      onChange={e => setLetterData(prev => ({ ...prev, verificationDate: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:bg-slate-900 focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Forest Beat / Ranger Office:</label>
                    <input
                      type="text"
                      value={letterData.forestOfficerNameOrBeat || ''}
                      onChange={e => setLetterData(prev => ({ ...prev, forestOfficerNameOrBeat: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                      placeholder="e.g. Forest Beat Officer (Nagri Range)"
                    />
                  </div>
                </div>
                </>
                )}

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">FRC Chairperson Name:</label>
                    <input
                      type="text"
                      value={letterData.frcPesidentName || ''}
                      onChange={e => setLetterData(prev => ({ ...prev, frcPesidentName: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                      placeholder="e.g. Sukhdev Sori"
                    />
                  </div>
                  {selectedType !== 'REQUEST_SPECIAL_GRAM_SABHA' && (
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">{previewLanguage === 'en' ? 'FRC Secretary Name:' : (previewLanguage === 'ur' ? 'FRC سیکرٹری کا نام:' : 'FRC सचिव का नाम:')}</label>
                    <input
                      type="text"
                      value={letterData.frcSecretaryName || ''}
                      onChange={e => setLetterData(prev => ({ ...prev, frcSecretaryName: e.target.value }))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                      placeholder="e.g. Devnath Mandavi"
                    />
                  </div>
                  )}
                </div>

                {selectedType !== 'REQUEST_SPECIAL_GRAM_SABHA' && (
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Custom Notes / Specific Order (अतिरिक्त टिप्पणी):</label>
                  <textarea
                    rows={2}
                    value={letterData.customNotes || ''}
                    onChange={e => setLetterData(prev => ({ ...prev, customNotes: e.target.value }))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                    placeholder="e.g. सभी साक्ष्य व नियम 13 के तहत प्रमाण पत्र संलग्न हैं।"
                  />
                </div>
                )}
                {selectedType === 'FORWARDING_LETTER_TO_SDLC' && (
                  <SdlcClaimantsEditor letterData={letterData} setLetterData={setLetterData} previewLanguage={previewLanguage} />
                )}
                {selectedType === 'FRC_RECOMMENDATION_LETTER' && (
                  <FrcMembersEditor letterData={letterData} setLetterData={setLetterData} previewLanguage={previewLanguage} />
                )}
              </div>
            )}

            {/* Direct A4 Print Action Prompt Card for Letters */}
            <div className="bg-gradient-to-r from-emerald-950/90 to-teal-950/90 border border-emerald-500/50 rounded-xl p-3.5 flex items-center justify-between gap-2 text-white shadow-lg">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shrink-0">
                  <Printer className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-emerald-100">
                    {previewLanguage === 'hi' ? 'पत्र विवरण भरा गया? सीधा A4 प्रिंट करें' : (previewLanguage === 'ur' ? 'تفصیلات مکمل؟ براہ راست A4 پرنٹ' : 'Letter Details Ready for A4 Print')}
                  </div>
                  <div className="text-[10px] text-slate-300">
                    {previewLanguage === 'hi' ? 'आधिकारिक लेटरहेड फॉर्मेट में सीधा A4 प्रिंट निकालें।' : (previewLanguage === 'ur' ? 'سرکاری لیٹر پیڈ پر فوری پرنٹ کریں۔' : 'Prints exact official letterhead format directly to A4.')}
                  </div>
                </div>
              </div>

              <button
                type="button"
                id="frc-letter-bottom-direct-print-btn"
                onClick={handlePrint}
                className="px-3.5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold rounded-lg shadow-md border border-emerald-400/40 flex items-center gap-1.5 transition-all cursor-pointer hover:scale-[1.02] shrink-0"
              >
                <Printer className="w-3.5 h-3.5 text-emerald-100" />
                <span>{previewLanguage === 'hi' ? 'सीधा A4 प्रिंट' : (previewLanguage === 'ur' ? 'براہ راست A4 پرنٹ' : 'Direct A4 Print')}</span>
              </button>
            </div>

          </div>

          {/* Right Column: High-Fidelity Official Letter Preview */}
          <div className="lg:col-span-7 p-4 sm:p-6 bg-slate-900 overflow-y-auto flex flex-col justify-between">
            
            {/* Top Toolbar for Preview: Language Switcher & Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800 no-print">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <Languages className="w-4 h-4" />
                  <span>Letter Language:</span>
                </div>
                <div className="inline-flex rounded-lg bg-slate-800 p-0.5 border border-slate-700 text-xs shadow-inner">
                  <button
                    type="button"
                    onClick={() => setPreviewLanguage('hi')}
                    className={`px-3 py-1 rounded-md transition-all ${
                      previewLanguage === 'hi'
                        ? 'bg-emerald-600 text-white font-bold shadow-xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    हिन्दी
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewLanguage('en')}
                    className={`px-3 py-1 rounded-md transition-all ${
                      previewLanguage === 'en'
                        ? 'bg-emerald-600 text-white font-bold shadow-xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewLanguage('ur')}
                    className={`px-3 py-1 rounded-md transition-all ${
                      previewLanguage === 'ur'
                        ? 'bg-emerald-600 text-white font-bold shadow-xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    اردو
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  id="frc-letter-right-direct-print-btn"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 border border-emerald-400/40 text-white text-xs font-bold rounded-lg shadow-sm transition-all cursor-pointer hover:scale-[1.02]"
                  title="Direct Print statutory official letterhead on A4 paper"
                >
                  <Printer className="w-3.5 h-3.5 text-emerald-200" />
                  <span>{previewLanguage === 'hi' ? 'सीधा A4 प्रिंट' : (previewLanguage === 'ur' ? 'براہ راست A4 پرنٹ' : 'Direct A4 Print')}</span>
                </button>
                {selectedType === 'FRA_CLAIM_DOCUMENTS_INDEX' && (
                  <button
                    type="button"
                    onClick={handleDownloadEditablePdf}
                    disabled={isGeneratingPdf}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-amber-600 to-emerald-600 hover:from-amber-500 hover:to-emerald-500 text-white text-xs font-bold rounded-lg shadow-sm transition-colors disabled:opacity-50"
                    title="Download 100% Fillable Vector PDF with Interactive Form Fields"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                    <span>Download Fillable AcroForm PDF</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isGeneratingPdf}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg shadow-sm transition-colors disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isGeneratingPdf ? 'Generating PDF...' : 'Download A4 PDF'}</span>
                </button>
              </div>
            </div>

            {/* Official Letter A4 Canvas */}
            <div className="bg-slate-200 p-2 sm:p-4 rounded-xl flex justify-center shadow-inner overflow-x-auto">
              <div
                id="frc-letter-official-document"
                dir={isRtl ? 'rtl' : 'ltr'}
                className={`bg-white text-black p-8 sm:p-10 rounded-sm shadow-xl w-full max-w-[210mm] min-h-[297mm] text-[13px] leading-relaxed border border-gray-400 ${
                  isRtl ? 'font-sans text-right' : 'font-serif'
                }`}
                style={{ boxSizing: 'border-box' }}
              >
                
                {selectedType === 'FRA_CLAIM_DOCUMENTS_INDEX' ? (
                  <FrcDocumentsIndexPreview letterData={letterData} previewLanguage={previewLanguage} />
                ) : selectedType === 'REQUEST_SPECIAL_GRAM_SABHA' ? (
                  <div className={`flex flex-col h-full text-[15px] leading-relaxed text-black ${isRtl ? 'font-sans' : 'font-serif'}`}>
                    {/* Header */}
                    <div className="text-center border-b-2 border-black pb-4 mb-6">
                      <div className="font-bold text-lg uppercase tracking-wider text-black">
                        {previewLanguage === 'en' && 'OFFICE OF THE FOREST RIGHTS COMMITTEE (FRC)'}
                        {previewLanguage === 'hi' && 'कार्यालय वन अधिकार समिति (FRC)'}
                        {previewLanguage === 'ur' && 'دفتر فارسٹ رائٹس کمیٹی (FRC)'}
                      </div>
                      <div className="text-sm font-semibold text-gray-800 mt-1">
                        {previewLanguage === 'en' && 'Village Level Statutory Committee under FRA, 2006'}
                        {previewLanguage === 'hi' && 'वन अधिकार अधिनियम, 2006 के तहत ग्राम स्तरीय सांविधिक समिति'}
                        {previewLanguage === 'ur' && 'فارسٹ رائٹس ایکٹ 2006 کے تحت گاؤں کی سطح پر قانونی کمیٹی'}
                      </div>
                      <div className="text-sm text-gray-800 mt-2">
                        {t.villageLabel}: <strong>{letterData.village}</strong>, 
                        {t.gpLabel}: <strong>{letterData.gramPanchayat}</strong>, 
                        {t.tehsilLabel}: <strong>{letterData.tehsil}</strong>, 
                        {t.districtLabel}: <strong>{letterData.district}</strong>
                      </div>
                    </div>
                    
                    {/* Dispatch & Date Bar */}
                    <div className="flex justify-between items-center text-sm font-bold mb-8">
                      <div>
                        {t.refNoLabel}: <strong className="font-mono">{letterData.letterNo || "FRC/2026/042"}</strong>
                      </div>
                      <div>
                        {t.dateLabel}: <strong>{letterData.date || "2026-08-26"}</strong>
                      </div>
                    </div>

                    {/* To Section */}
                    <div className="mb-8 space-y-1">
                      <div>{t.toLabel}</div>
                      <div className="font-bold">
                        {previewLanguage === 'en' && 'The Block Development Officer (BDO),'}
                        {previewLanguage === 'hi' && 'खण्ड विकास अधिकारी (BDO),'}
                        {previewLanguage === 'ur' && 'بلاک ڈیولپمنٹ آفیسر (BDO)،'}
                      </div>
                      <div className="font-bold">
                        {previewLanguage === 'en' ? 'Block' : (previewLanguage === 'ur' ? 'بلاک' : 'विकास खण्ड')} <strong>{letterData.tehsil}</strong>, 
                        {t.districtLabel} <strong>{letterData.district}</strong>.
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="mb-8 text-justify">
                      <span className="font-bold">{t.subjectLabel}:</span> 
                      {previewLanguage === 'en' && ' Request to convene a Special Gram Sabha Meeting for the verification and approval of Forest Rights claims under the Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006.'}
                      {previewLanguage === 'hi' && ' अनुसूचित जनजाति एवं अन्य पारंपरिक वन निवासी (वन अधिकारों की मान्यता) अधिनियम, 2006 के तहत वन अधिकार दावों के सत्यापन एवं अनुमोदन हेतु विशेष ग्राम सभा बैठक आयोजित करने बाबत।'}
                      {previewLanguage === 'ur' && ' درج فہرست قبائل اور دیگر روایتی جنگلاتی باشندے (تسلیم شدہ جنگلاتی حقوق) ایکٹ 2006 کے تحت فارسٹ رائٹس دعووں کی تصدیق اور منظوری کے لیے خصوصی گرام سبھا میٹنگ منعقد کرنے کے سلسلے میں۔'}
                    </div>

                    {/* Salutation */}
                    <div className="mb-4">
                      {previewLanguage === 'en' && 'Respected Sir/Madam,'}
                      {previewLanguage === 'hi' && 'महोदय / महोदया,'}
                      {previewLanguage === 'ur' && 'جناب / محترمہ،'}
                    </div>

                    {/* Body */}
                    <div className="space-y-6 text-justify flex-grow">
                      <p>
                        {previewLanguage === 'en' && <>With reference to the subject cited above, it is respectfully submitted that the Forest Rights Committee (FRC) of Village <strong>{letterData.village}</strong> has completed the physical verification and documentation of the individual and community forest rights claims as per Rule 11 and Rule 12 of the FRA Rules, 2008 & 2012 Amendments.</>}
                        {previewLanguage === 'hi' && <>उपरोक्त विषयांतर्गत सविनय निवेदन है कि ग्राम <strong>{letterData.village}</strong> की वन अधिकार समिति (FRC) ने वन अधिकार नियम, 2008 और 2012 संशोधन के नियम 11 और नियम 12 के अनुसार व्यक्तिगत एवं सामुदायिक वन अधिकार दावों का भौतिक सत्यापन और दस्तावेजीकरण पूर्ण कर लिया है।</>}
                        {previewLanguage === 'ur' && <>مذکورہ بالا عنوان کے حوالے سے مؤدبانہ گزارش ہے کہ گاؤں <strong>{letterData.village}</strong> کی فارسٹ رائٹس کمیٹی (FRC) نے فارسٹ رائٹس رولز 2008 اور 2012 ترمیم کے قاعدہ 11 اور 12 کے مطابق انفرادی اور اجتماعی فارسٹ رائٹس دعووں کی فزیکل تصدیق اور دستاویزات سازی مکمل کر لی ہے۔</>}
                      </p>
                      <p>
                        {previewLanguage === 'en' && 'To proceed with the final statutory approval and passing of the resolution, a Special Gram Sabha meeting is required. As per the mandatory guidelines, a statutory quorum of 50% (including at least one-third women members) must be present.'}
                        {previewLanguage === 'hi' && 'अंतिम विधिक अनुमोदन और प्रस्ताव पारित करने के लिए एक विशेष ग्राम सभा बैठक की आवश्यकता है। अनिवार्य दिशा-निर्देशों के अनुसार, 50% कोरम (जिसमें कम से कम एक-तिहाई महिला सदस्य शामिल हों) की उपस्थिति अनिवार्य है।'}
                        {previewLanguage === 'ur' && 'حتمی قانونی منظوری اور قرار داد منظور کرنے کے لیے خصوصی گرام سبھا میٹنگ کی ضرورت ہے۔ لازمی ہدایات کے مطابق 50٪ کورم (جس میں کم از کم ایک تہائی خواتین ارکان شامل ہوں) کی موجودگی لازمی ہے۔'}
                      </p>
                      <p>
                        {previewLanguage === 'en' && 'Therefore, you are requested to kindly issue an official notification to convene a Special Gram Sabha meeting in our village at the earliest convenient date. We also request you to depute an official observer from the block administration to oversee the proceedings and ensure compliance with the FRA guidelines.'}
                        {previewLanguage === 'hi' && 'अतः आपसे अनुरोध है कि कृपया जल्द से जल्द हमारे गाँव में एक विशेष ग्राम सभा बैठक आयोजित करने के लिए आधिकारिक अधिसूचना जारी करें। हम यह भी निवेदन करते हैं कि बैठक की कार्यवाही की निगरानी और एफआरए (FRA) दिशा-निर्देशों का अनुपालन सुनिश्चित करने के लिए ब्लॉक प्रशासन की ओर से एक आधिकारिक पर्यवेक्षक (Observer) नियुक्त करें।'}
                        {previewLanguage === 'ur' && 'لہٰذا، آپ سے گزارش ہے کہ جلد از جلد ہمارے گاؤں میں خصوصی گرام سبھا میٹنگ منعقد کرنے کے لیے سرکاری نوٹیفکیشن جاری کریں۔ ہم یہ بھی گزارش کرتے ہیں کہ کارروائی کی نگرانی اور ایف آر اے (FRA) ہدایات پر عمل درآمد یقینی بنانے کے لیے بلاک انتظامیہ کی جانب سے ایک سرکاری مبصر (Observer) مقرر کیا جائے۔'}
                      </p>
                      <p>
                        {previewLanguage === 'en' && 'We look forward to your prompt and positive action in this regard.'}
                        {previewLanguage === 'hi' && 'हम इस संबंध में आपकी त्वरित एवं सकारात्मक कार्यवाही की अपेक्षा करते हैं।'}
                        {previewLanguage === 'ur' && 'ہم اس سلسلے میں آپ کی فوری اور مثبت کارروائی کے منتظر ہیں۔'}
                      </p>
                      <p>
                        {previewLanguage === 'en' && 'Thanking you,'}
                        {previewLanguage === 'hi' && 'सधन्यवाद,'}
                        {previewLanguage === 'ur' && 'شکریہ،'}
                      </p>
                    </div>

                    {/* Footer/Signatures */}
                    <div className={`mt-16 flex ${isRtl ? 'justify-start' : 'justify-end'}`}>
                      <div className={isRtl ? 'text-left' : 'text-right'}>
                        <div className="mb-16">
                          {previewLanguage === 'en' && 'Yours faithfully,'}
                          {previewLanguage === 'hi' && 'भवदीय,'}
                          {previewLanguage === 'ur' && 'نیاز مند،'}
                        </div>
                        <div className="font-bold">
                          <strong>{letterData.frcPesidentName}</strong>
                        </div>
                        <div>{t.chairpersonTitle}</div>
                        <div>{t.villageLabel} <strong>{letterData.village}</strong></div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Official Letterhead Header */}
                    <div className="text-center border-b-2 border-black pb-3 mb-4">
                      <div className="font-bold text-xs uppercase tracking-wider text-gray-800">
                        {t.officeTitle}
                      </div>
                      <div className="text-[11px] font-sans text-gray-600 mt-0.5">
                        {t.officeSub}
                      </div>
                      <div className="text-xs text-gray-700 font-sans mt-1">
                        {t.villageLabel}: <strong>{letterData.village}</strong>, {t.gpLabel}: <strong>{letterData.gramPanchayat}</strong>, 
                        {' '}{t.tehsilLabel}: <strong>{letterData.tehsil}</strong>, {t.districtLabel}: <strong>{letterData.district}</strong> ({letterData.state})
                      </div>
                      <div className="text-[11px] font-sans text-gray-600 mt-1 italic">
                        {t.actTitle}
                      </div>
                    </div>

                    {/* Dispatch & Date Bar */}
                    <div className="flex justify-between items-center text-xs font-sans mb-5 pb-1 border-b border-gray-300">
                      <div>
                        {t.refNoLabel}: <strong className="font-mono">{letterData.letterNo}</strong>
                      </div>
                      <div>
                        {t.dateLabel}: <strong>{letterData.date}</strong>
                      </div>
                    </div>

                {/* Letter Content: Format 1 (CLAIMANT_ACKNOWLEDGMENT_RECEIPT) */}
                {selectedType === 'CLAIMANT_ACKNOWLEDGMENT_RECEIPT' && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <span className="inline-block border-2 border-black px-4 py-1 font-bold text-sm uppercase">
                        {previewLanguage === 'en' && 'CLAIMANT STATUTORY ACKNOWLEDGMENT & RECEIPT SLIP [Rule 11(3)]'}
                        {previewLanguage === 'hi' && 'दावा पावती रसीद / प्राप्ति पत्र [नियम 11(3)]'}
                        {previewLanguage === 'ur' && 'دعویٰ وصولیابی رسید سلپ / پاوتی [قاعدہ 11(3)]'}
                      </span>
                    </div>

                    <p className={isRtl ? 'text-justify' : 'indent-6 text-justify'}>
                      {previewLanguage === 'en' && 'This is to certify that under Rule 11 of the Forest Rights Rules, 2008, the claim application along with supporting evidentiary documents has been duly received from the following applicant / community:'}
                      {previewLanguage === 'hi' && 'प्रमाणित किया जाता है कि वन अधिकार अधिनियम, 2006 एवं नियम, 2008 के नियम 11 के तहत निम्नलिखित आवेदक / समुदाय से दावा प्रपत्र एवं संलग्न साक्ष्य प्राप्त कर लिए गए हैं:'}
                      {previewLanguage === 'ur' && 'تصدیق کی جاتی ہے کہ فارسٹ رائٹس ایکٹ 2006 اور قواعد 2008 کے قاعدہ 11 کے تحت درج ذیل درخواست گزار / برادری سے دعویٰ فارم بمعہ ثبوت باقاعدہ موصول کر لیا گیا ہے:'}
                    </p>

                    <table className="w-full border-collapse border border-black text-xs font-sans my-3">
                      <tbody>
                        <tr>
                          <td className="border border-black p-2 font-bold bg-gray-100 w-1/3">
                            {previewLanguage === 'en' ? 'Claimant Name:' : (previewLanguage === 'ur' ? 'دعویدار کا نام:' : 'दावेदार का नाम:')}
                          </td>
                          <td className="border border-black p-2 font-semibold">{letterData.claimantName}</td>
                        </tr>
                        <tr>
                          <td className="border border-black p-2 font-bold bg-gray-100">
                            {previewLanguage === 'en' ? "Father's / Spouse's Name:" : (previewLanguage === 'ur' ? 'والد / شوہر کا نام:' : 'पिता / पति का नाम:')}
                          </td>
                          <td className="border border-black p-2">{letterData.claimantFatherName}</td>
                        </tr>
                        <tr>
                          <td className="border border-black p-2 font-bold bg-gray-100">
                            {previewLanguage === 'en' ? 'Claim Registration No:' : (previewLanguage === 'ur' ? 'دعویٰ رجسٹریشن نمبر:' : 'दावा पंजीकरण क्रमांक:')}
                          </td>
                          <td className="border border-black p-2 font-mono font-bold text-emerald-900">{letterData.claimRefNo}</td>
                        </tr>
                        <tr>
                          <td className="border border-black p-2 font-bold bg-gray-100">
                            {previewLanguage === 'en' ? 'Type of Claim:' : (previewLanguage === 'ur' ? 'دعوے کی قسم:' : 'दावे का प्रकार:')}
                          </td>
                          <td className="border border-black p-2">{letterData.claimType}</td>
                        </tr>
                        <tr>
                          <td className="border border-black p-2 font-bold bg-gray-100">
                            {previewLanguage === 'en' ? 'Claimed Land Extent:' : (previewLanguage === 'ur' ? 'دعویٰ شدہ جنگلاتی رقبہ:' : 'दावाकृत वन भूमि विस्तार:')}
                          </td>
                          <td className="border border-black p-2">{letterData.landArea} ({letterData.compartmentKhasraNo})</td>
                        </tr>
                        <tr>
                          <td className="border border-black p-2 font-bold bg-gray-100">
                            {previewLanguage === 'en' ? 'Date of Receipt:' : (previewLanguage === 'ur' ? 'وصولی کی تاریخ:' : 'प्राप्ति दिनांक:')}
                          </td>
                          <td className="border border-black p-2">{letterData.date}</td>
                        </tr>
                        <tr>
                          <td className="border border-black p-2 font-bold bg-gray-100">
                            {previewLanguage === 'en' ? 'Attached Evidences (Rule 13):' : (previewLanguage === 'ur' ? 'منسلک ثبوت (قاعدہ 13):' : 'संलग्न साक्ष्य (नियम 13):')}
                          </td>
                          <td className="border border-black p-2">
                            {letterData.customNotes || (previewLanguage === 'en' ? 'Required documentary evidence under Rule 13 attached.' : (previewLanguage === 'ur' ? 'قاعدہ 13 کے تحت تمام ضروری دستاویزی ثبوت منسلک ہیں۔' : 'नियम 13 के तहत आवश्यक दस्तावेजी साक्ष्य संलग्न हैं।'))}
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    <p className="text-xs italic text-gray-700">
                      {previewLanguage === 'en' && 'Note: Please preserve this statutory receipt slip safely. The schedule for joint spot verification and the special Gram Sabha meeting will be intimated separately.'}
                      {previewLanguage === 'hi' && 'नोट: इस पावती रसीद को सुरक्षित रखें। स्थलीय सत्यापन की तिथि एवं ग्राम सभा की बैठक की सूचना पृथक से दी जाएगी।'}
                      {previewLanguage === 'ur' && 'نوٹ: یہ وصولیابی رسید محفوظ رکھیں۔ موقع پر تصدیق کی تاریخ اور گرام سبھا اجلاس کا نوٹس الگ سے جاری کیا جائے گا۔'}
                    </p>
                  </div>
                )}

                {/* Letter Content: Format 2 (NOTICE_SITE_VERIFICATION) */}
                {selectedType === 'NOTICE_SITE_VERIFICATION' && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <span className="inline-block border-2 border-black px-4 py-1 font-bold text-sm uppercase">
                        {previewLanguage === 'en' && 'NOTICE OF JOINT FIELD VERIFICATION & DEMARCATION [Rule 12(1)(a)]'}
                        {previewLanguage === 'hi' && 'स्थलीय सत्यापन एवं सीमांकन सूचना पत्र [नियम 12(1)(क)]'}
                        {previewLanguage === 'ur' && 'مشترکہ فیلڈ معائنہ و حد بندی نوٹس [قاعدہ 12(1)(الف)]'}
                      </span>
                    </div>

                    <div className="text-[13px] space-y-1 font-sans">
                      <div><strong>{t.toLabel}</strong></div>
                      <div>
                        1. {previewLanguage === 'en' ? 'The Tehsildar, Tehsil' : (previewLanguage === 'ur' ? 'تحصیلدار، تحصیل' : 'तहसीलदार, तहसील')}{' '}
                        <strong><span contentEditable suppressContentEditableWarning className="outline-none border-b border-transparent hover:border-gray-300 focus:border-black">{letterData.tehsil || '______'}</span></strong>
                      </div>
                      <div>
                        2. {previewLanguage === 'en' ? 'The Forest Range Officer (FRO), Range' : (previewLanguage === 'ur' ? 'فارسٹ رینج آفیسر، رینج' : 'वन परिक्षेत्र अधिकारी (FRO), परिक्षेत्र')}{' '}
                        <strong><span contentEditable suppressContentEditableWarning className="outline-none border-b border-transparent hover:border-gray-300 focus:border-black">{letterData.forestOfficerNameOrBeat || '______'}</span></strong>
                      </div>
                      <div>
                        3. {previewLanguage === 'en' ? 'The Block Development Officer (BDO), Block' : (previewLanguage === 'ur' ? 'بلاک ڈیولپمنٹ آفیسر، بلاک' : 'खण्ड विकास अधिकारी (BDO), विकास खण्ड')}{' '}
                        <strong><span contentEditable suppressContentEditableWarning className="outline-none border-b border-transparent hover:border-gray-300 focus:border-black">{letterData.tehsil || '______'}</span></strong>
                      </div>
                    </div>

                    <p className="text-justify font-bold text-[13px] mt-4 mb-2">
                      {previewLanguage === 'en' && `Subject: Notice for joint physical spot verification and demarcation of all pending FRA claims of Village `}
                      {previewLanguage === 'hi' && `विषय: ग्राम `}
                      {previewLanguage === 'ur' && `عنوان: گاؤں `}
                      <span contentEditable suppressContentEditableWarning className="outline-none border-b border-transparent hover:border-gray-300 focus:border-black">{letterData.village || '______'}</span>
                      {previewLanguage === 'en' && `.`}
                      {previewLanguage === 'hi' && ` के सभी लंबित वन अधिकार दावों के स्थलीय संयुक्त सत्यापन एवं सीमांकन बाबत।`}
                      {previewLanguage === 'ur' && ` کے تمام زیر التوا فارسٹ رائٹس دعووں کی موقع پر مشترکہ فزیکل تصدیق اور حد بندی کے سلسلے میں۔`}
                    </p>

                    <p className={isRtl ? 'text-justify' : 'text-justify indent-6'}>
                      {previewLanguage === 'en' && `In accordance with Rule 12(1)(a) of the Forest Rights Rules, 2008, notice is hereby given that the Forest Rights Committee (FRC) along with Forest, Revenue, and Panchayat department representatives will conduct joint on-site physical verification and boundary demarcation of all the pending individual and community forest rights claims of Village `}
                      {previewLanguage === 'hi' && `उपरोक्त विषयांतर्गत सूचित किया जाता है कि वन अधिकार नियम, 2008 के नियम 12(1)(क) के प्रावधानों के तहत वन अधिकार समिति द्वारा राजस्व, वन और पंचायत विभाग के प्रतिनिधियों के साथ ग्राम `}
                      {previewLanguage === 'ur' && `مذکورہ بالا عنوان کے تحت مطلع کیا جاتا ہے کہ فارسٹ رائٹس قواعد 2008 کے قاعدہ 12(1)(الف) کے تحت فارسٹ رائٹس کمیٹی محصول، جنگلات اور پنچایت محکموں کے نمائندوں کے ساتھ گاؤں `}
                      <strong><span contentEditable suppressContentEditableWarning className="outline-none border-b border-transparent hover:border-gray-300 focus:border-black">{letterData.village || '______'}</span></strong>
                      {previewLanguage === 'en' && ` as per the schedule detailed below:`}
                      {previewLanguage === 'hi' && ` के सभी लंबित व्यक्तिगत एवं सामुदायिक वन अधिकार दावों का संयुक्त भौतिक सत्यापन व सीमांकन किया जाना नियत किया गया है:`}
                      {previewLanguage === 'ur' && ` کے تمام زیر التوا انفرادی اور اجتماعی فارسٹ رائٹس دعووں کی فزیکل تصدیق اور حد بندی مندرجہ ذیل شیڈول کے مطابق کرے گی:`}
                    </p>

                    <div className="bg-gray-50 border border-black p-3 font-sans text-xs space-y-1 my-3">
                      <div>• <strong>{previewLanguage === 'en' ? 'Date of Inspection:' : (previewLanguage === 'ur' ? 'معائنہ کی تاریخ:' : 'सत्यापन की तिथि:')}</strong> <strong><span contentEditable suppressContentEditableWarning className="outline-none border-b border-transparent hover:border-gray-300 focus:border-black">{letterData.verificationDate || '___-___-____'}</span></strong></div>
                      <div>• <strong>{previewLanguage === 'en' ? 'Time:' : (previewLanguage === 'ur' ? 'وقت:' : 'समय:')}</strong> <strong><span contentEditable suppressContentEditableWarning className="outline-none border-b border-transparent hover:border-gray-300 focus:border-black">{letterData.verificationTime || '10:30 AM'}</span></strong></div>
                      <div>• <strong>{previewLanguage === 'en' ? 'Meeting Spot:' : (previewLanguage === 'ur' ? 'ملاقات کی جگہ:' : 'एकत्र होने का स्थान:')}</strong> <strong><span contentEditable suppressContentEditableWarning className="outline-none border-b border-transparent hover:border-gray-300 focus:border-black">{letterData.venueOrSpot || `Panchayat Bhavan`}</span></strong></div>
                    </div>

                    <p className="text-justify">
                      {previewLanguage === 'en' && 'You are requested to kindly depute the concerned field officials (Patwari, Forest Guard/Beat Officer, and Panchayat Secretary) to remain present at the spot on the scheduled date and time so that the joint verification Panchnama and mapping of all claims can be completed collectively.'}
                      {previewLanguage === 'hi' && 'अतः आपसे अनुरोध है कि कृपया संबंधित मैदानी अधिकारियों (पटवारी, वन रक्षक/बीट अधिकारी, एवं पंचायत सचिव) को निर्देशित करें कि वे निर्धारित तिथि व समय पर उपस्थित रहें, ताकि सभी दावों का संयुक्त मौका मुआयना, पंचनामा और सीमांकन का कार्य एक साथ पूर्ण किया जा सके।'}
                      {previewLanguage === 'ur' && 'لہٰذا آپ سے گزارش ہے کہ متعلقہ فیلڈ افسران (پٹواری، فارسٹ گارڈ/بیٹ آفیسر، اور پنچایت سیکرٹری) کو ہدایت دیں کہ وہ مقررہ تاریخ اور وقت پر موقع پر موجود رہیں، تاکہ تمام دعووں کا مشترکہ موقع معائنہ، پنچنامہ اور حد بندی کا کام ایک ساتھ مکمل کیا جا سکے۔'}
                    </p>
                  </div>
                )}

                {/* Letter Content: Format 3 (FRC_SPOT_INSPECTION_PANCHNAMA) */}
                {selectedType === 'FRC_SPOT_INSPECTION_PANCHNAMA' && (
                  <div className="space-y-3">
                    <div className="text-center">
                      <span className="inline-block border-2 border-black px-4 py-1 font-bold text-sm uppercase">
                        {previewLanguage === 'en' && 'JOINT FIELD INSPECTION PANCHNAMA & VERIFICATION REPORT [Rule 12(1)(b)]'}
                        {previewLanguage === 'hi' && 'संयुक्त मौका मुआयना पंचनामा व सत्यापन प्रतिवेदन [नियम 12(1)(ख)]'}
                        {previewLanguage === 'ur' && 'مشترکہ موقع معائنہ پنچنامہ و فیلڈ تصدیقی رپورٹ [قاعدہ 12(1)(ب)]'}
                      </span>
                    </div>

                    <p className={isRtl ? 'text-justify text-xs' : 'text-justify indent-6 text-xs'}>
                      {previewLanguage === 'en' && `Today on Date ${letterData.verificationDate}, in the presence of members of the Forest Rights Committee, Forest Department Representative, and Revenue Patwari, on-site physical inspection of the claimed forest land of Sh./Smt. ${letterData.claimantName} was conducted:`}
                      {previewLanguage === 'hi' && `आज दिनांक ${letterData.verificationDate} को वन अधिकार समिति, वन विभाग प्रतिनिधि एवं राजस्व विभाग प्रतिनिधि की उपस्थिति में दावेदार श्री/श्रीमती ${letterData.claimantName} के दावाकृत वन भूमि का मौके पर भौतिक निरीक्षण किया गया:`}
                      {previewLanguage === 'ur' && `آج مورخہ ${letterData.verificationDate} کو فارسٹ رائٹس کمیٹی، محکمہ جنگلات کے نمائندے اور محکمہ مال کے پٹواری کی موجودگی میں دعویدار جناب/محترمہ ${letterData.claimantName} کی دعویٰ شدہ اراضی کا موقع پر فزیکل معائنہ کیا گیا:`}
                    </p>

                    <div className="border border-black p-2.5 text-xs font-sans space-y-1.5 bg-gray-50">
                      <div>
                        1. <strong>{previewLanguage === 'en' ? 'Claimant Name & Category:' : (previewLanguage === 'ur' ? 'دعویدار کا نام و زمرہ:' : 'दावेदार का नाम व वर्ग:')}</strong> {letterData.claimantName} ({letterData.claimantCategory})
                      </div>
                      <div>
                        2. <strong>{previewLanguage === 'en' ? 'Claimed Land Extent:' : (previewLanguage === 'ur' ? 'دعویٰ شدہ رقبہ:' : 'दावाकृत रकबा:')}</strong> {letterData.landArea} ({letterData.compartmentKhasraNo})
                      </div>
                      <div>
                        3. <strong>{previewLanguage === 'en' ? 'Actual Physical Possession:' : (previewLanguage === 'ur' ? 'موقع پر اصل قبضہ:' : 'मौके पर वास्तविक दखल / काश्त:')}</strong> {previewLanguage === 'en' ? 'Personal cultivation / dwelling structure found in continuous physical occupation.' : (previewLanguage === 'ur' ? 'موقع پر روایتی کاشتکاری / رہائشی قبضہ پایا گیا۔' : 'मौके पर काबिज भूमि पर पारंपरिक खेती/आवास पाया गया।')}
                      </div>
                      <div>
                        4. <strong>{previewLanguage === 'en' ? 'Demarcated Boundaries:' : (previewLanguage === 'ur' ? 'حدود اربعہ:' : 'सीमाएं (चौहद्दी):')}</strong> {previewLanguage === 'en' ? 'North- Reserve Forest, South- Stream/Nala, East- Village Pathway, West- Adjacent Cultivation.' : (previewLanguage === 'ur' ? 'شمال- جنگلاتی اراضی، جنوب- نالہ، مشرق- راستہ، مغرب- ملحقہ کاشت۔' : 'उत्तर- वन भूमि, दक्षिण- नाला, पूर्व- मार्ग, पश्चिम- अन्य काश्त।')}
                      </div>
                      <div>
                        5. <strong>{previewLanguage === 'en' ? 'Evidence Prior to 13.12.2005:' : (previewLanguage === 'ur' ? '13-12-2005 سے قبل کے ثبوت:' : '13.12.2005 से पूर्व काश्त साक्ष्य:')}</strong> {previewLanguage === 'en' ? 'Verified through mature trees, earthen bunds, and statements of village elders.' : (previewLanguage === 'ur' ? 'پرانے درختوں، مینڈھ بندی اور بزرگوں کے بیانات سے تصدیق ہوئی۔' : 'पुराने फलदार वृक्ष, मेढ़-बंधान एवं बुजुर्गों की गवाही द्वारा पुष्टि।')}
                      </div>
                    </div>

                    <p className="text-xs text-justify">
                      <strong>{previewLanguage === 'en' ? 'Findings & Recommendation:' : (previewLanguage === 'ur' ? 'نتیجہ و سفارش:' : 'निष्कर्ष व अनुशंसा:')}</strong>{' '}
                      {previewLanguage === 'en' && 'The joint committee unanimously verified that the claim is bona fide, physically occupied, undisputed, and meets statutory criteria. Recommended for approval by the Gram Sabha.'}
                      {previewLanguage === 'hi' && 'समिति द्वारा सर्वसम्मति से पाया गया कि दावा सही, विवादरहित एवं विधिक मानदंडों के अनुरूप है। इसे ग्राम सभा के अनुमोदनार्थ प्रस्तुत किया जाता है।'}
                      {previewLanguage === 'ur' && 'کمیٹی نے متفقہ طور پر تصدیق کی کہ دعویٰ درست، بلا تنازعہ اور قانونی تقاضوں کے مطابق ہے۔ اسے گرام سبھا کی منظوری کے لیے پیش کیا جاتا ہے۔'}
                    </p>
                  </div>
                )}

                {/* Letter Content: Format 4 (NOTICE_GRAM_SABHA_MEETING) */}
                {selectedType === 'NOTICE_GRAM_SABHA_MEETING' && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <span className="inline-block border-2 border-black px-4 py-1 font-bold text-sm uppercase">
                        {previewLanguage === 'en' && 'NOTICE OF SPECIAL GRAM SABHA MEETING FOR FRA CLAIMS [Rule 11(4)]'}
                        {previewLanguage === 'hi' && 'ग्राम सभा विशेष बैठक सूचना पत्र [नियम 11(4)]'}
                        {previewLanguage === 'ur' && 'گرام سبھا خصوصی اجلاس نوٹس [قاعدہ 11(4)]'}
                      </span>
                    </div>

                    <p className={isRtl ? 'text-justify' : 'text-justify indent-6'}>
                      {previewLanguage === 'en' && 'Notice is hereby given to all residents of the village and FRA claimants that a Special Gram Sabha Meeting will be convened to examine, deliberate upon, and approve the Forest Rights claims verified by the FRC:'}
                      {previewLanguage === 'hi' && 'सर्वसाधारण ग्रामवासियों एवं वन अधिकार दावेदारों को सूचित किया जाता है कि वन अधिकार अधिनियम, 2006 के तहत प्राप्त दावों के परीक्षण, सत्यापन रिपोर्ट पर विचार एवं अनुमोदन हेतु ग्राम सभा की विशेष बैठक आयोजित की गई है:'}
                      {previewLanguage === 'ur' && 'تمام اہل دیہہ اور فارسٹ رائٹس دعویداروں کو مطلع کیا جاتا ہے کہ فارسٹ رائٹس ایکٹ 2006 کے تحت موصول شدہ دعووں کی جانچ، تصدیقی رپورٹ پر غور اور منظوری کے لیے گرام سبھا کا خصوصی اجلاس طلب کیا گیا ہے:'}
                    </p>

                    <div className="bg-gray-50 border border-black p-3 font-sans text-xs space-y-1 my-3">
                      <div>• <strong>{previewLanguage === 'en' ? 'Meeting Date:' : (previewLanguage === 'ur' ? 'اجلاس کی تاریخ:' : 'बैठक की तिथि:')}</strong> {letterData.gramSabhaDate}</div>
                      <div>• <strong>{previewLanguage === 'en' ? 'Time:' : (previewLanguage === 'ur' ? 'وقت:' : 'समय:')}</strong> {previewLanguage === 'en' ? '11:00 AM' : (previewLanguage === 'ur' ? 'صبح 11:00 بجے' : 'प्रातः 11:00 बजे')}</div>
                      <div>• <strong>{previewLanguage === 'en' ? 'Venue:' : (previewLanguage === 'ur' ? 'مقام:' : 'स्थान:')}</strong> {previewLanguage === 'en' ? `Gram Panchayat Bhawan / Community Hall, ${letterData.village}` : (previewLanguage === 'ur' ? `گرام پنچایت بھون، ${letterData.village}` : `ग्राम पंचायत भवन / सामुदायिक भवन, ${letterData.village}`)}</div>
                      <div>• <strong>{previewLanguage === 'en' ? 'Agenda:' : (previewLanguage === 'ur' ? 'ایجنڈا:' : 'कार्यसूची (Agenda):')}</strong> {previewLanguage === 'en' ? 'Scrutiny and formal resolution for approval of claims verified by FRC and forwarding to SDLC.' : (previewLanguage === 'ur' ? 'فارسٹ رائٹس کمیٹی کے تصدیق شدہ دعووں کی منظوری اور SDLC کو ترسیل۔' : 'वन अधिकार समिति द्वारा सत्यापित व्यक्तिगत एवं सामुदायिक दावों पर विचार, पारित प्रस्ताव एवं SDLC को प्रेषण।')}</div>
                    </div>

                    <p className="text-justify text-xs">
                      {previewLanguage === 'en' && 'Presence of all adult village members is mandatory, ensuring the statutory 50% quorum including at least one-third women members.'}
                      {previewLanguage === 'hi' && 'ग्राम के समस्त नागरिकों, विशेषकर 50% कोरम एवं महिलाओं की उपस्थिति अनिवार्य है।'}
                      {previewLanguage === 'ur' && 'گاؤں کے تمام شہریوں، بالخصوص 50 فیصد قانونی کورم اور کم از کم ایک تہائی خواتین کی شرکت لازمی ہے۔'}
                    </p>
                  </div>
                )}

                {/* Letter Content: Format 5 (GRAM_SABHA_RESOLUTION) */}
                {selectedType === 'GRAM_SABHA_RESOLUTION' && (
                  <div className="space-y-3">
                    <div className="text-center">
                      <span className="inline-block border-2 border-black px-4 py-1 font-bold text-sm uppercase">
                        {previewLanguage === 'en' && 'STATUTORY GRAM SABHA RESOLUTION (CLAIM APPROVAL) [Rule 12(3)]'}
                        {previewLanguage === 'hi' && 'ग्राम सभा पारित प्रस्ताव पत्र (दावा अनुमोदन) [नियम 12(3)]'}
                        {previewLanguage === 'ur' && 'گرام سبھا منظور شدہ قرار داد برائے دعویٰ منظوری [قاعدہ 12(3)]'}
                      </span>
                    </div>

                    <div className="flex justify-between text-xs font-sans border-b border-gray-300 pb-1">
                      <span>
                        {previewLanguage === 'en' ? 'Resolution No:' : (previewLanguage === 'ur' ? 'قرار داد نمبر:' : 'प्रस्ताव क्रमांक:')} <strong>{letterData.gramSabhaResolutionNo}</strong>
                      </span>
                      <span>
                        {previewLanguage === 'en' ? 'Meeting Date:' : (previewLanguage === 'ur' ? 'اجلاس کی تاریخ:' : 'बैठक दिनांक:')} <strong>{letterData.gramSabhaDate}</strong>
                      </span>
                    </div>

                    <p className={isRtl ? 'text-justify text-xs' : 'text-justify indent-6 text-xs'}>
                      {previewLanguage === 'en' && `Today on Date ${letterData.gramSabhaDate}, in the Special Gram Sabha meeting of ${letterData.gramSabhaName}, held with a total attendance of ${letterData.totalPresentMembers} members (fulfilling statutory quorum), the joint verification reports submitted by the Forest Rights Committee were considered.`}
                      {previewLanguage === 'hi' && `आज दिनांक ${letterData.gramSabhaDate} को ग्राम सभा ${letterData.gramSabhaName} की विशेष बैठक में कुल ${letterData.totalPresentMembers} सदस्यों (जिसमें विहित कोरम पूर्ण है) की उपस्थिति में वन अधिकार समिति द्वारा प्रस्तुत सत्यापन प्रतिवेदनों पर विचार किया गया।`}
                      {previewLanguage === 'ur' && `آج مورخہ ${letterData.gramSabhaDate} کو گرام سبھا ${letterData.gramSabhaName} کے خصوصی اجلاس میں کل ${letterData.totalPresentMembers} اراکین (قانونی کورم کے ساتھ) کی موجودگی میں فارسٹ رائٹس کمیٹی کی پیش کردہ تصدیقی رپورٹوں پر غور کیا گیا۔`}
                    </p>

                    <p className={isRtl ? 'text-justify text-xs' : 'text-justify indent-6 text-xs'}>
                      <strong>{previewLanguage === 'en' ? 'Unanimously Passed Resolution:' : (previewLanguage === 'ur' ? 'متفقہ منظور شدہ قرار داد:' : 'सर्वसम्मति से पारित प्रस्ताव:')}</strong>{' '}
                      {previewLanguage === 'en' && `The claim of Sh./Smt. ${letterData.claimantName} (Claim Reg No. ${letterData.claimRefNo}) for land extent of ${letterData.landArea} (${letterData.compartmentKhasraNo}) is found to be genuine, verified on ground, and fully eligible under FRA 2006. The Gram Sabha hereby unanimously APPROVES the claim and resolves to transmit the records to SDLC for title patta issuance.`}
                      {previewLanguage === 'hi' && `दावेदार श्री/श्रीमती ${letterData.claimantName} (दावा क्र. ${letterData.claimRefNo}) का दावा रकबा ${letterData.landArea} हेतु पूर्णतः सत्यापित एवं पात्र पाया गया। ग्राम सभा द्वारा इस दावे को सर्वसम्मति से अनुमोदित कर अनुविभागीय स्तरीय समिति (SDLC) को अग्रिम स्वीकृति एवं पट्टा जारी करने हेतु प्रेषित करने का निर्णय लिया गया।`}
                      {previewLanguage === 'ur' && `دعویدار جناب/محترمہ ${letterData.claimantName} (دعویٰ نمبر ${letterData.claimRefNo}) کا دعویٰ برائے رقبہ ${letterData.landArea} موقع پر مکمل تصدیق شدہ اور اہل پایا گیا۔ گرام سبھا اس دعوے کو متفقہ طور پر منظور کرتی ہے اور پٹہ اجراء کے لیے سب ڈویژنل لیول کمیٹی (SDLC) کو بھیجنے کا فیصلہ کرتی ہے۔`}
                    </p>

                    <div className="text-xs italic bg-gray-50 p-2 border border-gray-300">
                      {previewLanguage === 'en' ? 'Remarks:' : (previewLanguage === 'ur' ? 'ریمارکس:' : 'टिप्पणी:')} {letterData.approvalRemarks}
                    </div>
                  </div>
                )}

                {/* Letter Content: Format 6 (NOTICE_HEARING_MODIFICATION) */}
                {selectedType === 'NOTICE_HEARING_MODIFICATION' && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <span className="inline-block border-2 border-black px-4 py-1 font-bold text-sm uppercase">
                        {previewLanguage === 'en' && 'NOTICE OF OPPORTUNITY OF HEARING / CLARIFICATION [Rule 12(4)]'}
                        {previewLanguage === 'hi' && 'दावेदार को सुनवाई का अवसर / संशोधन सूचना [नियम 12(4)]'}
                        {previewLanguage === 'ur' && 'دعویدار کو سماعت کا موقع / وضاحت نوٹس [قاعدہ 12(4)]'}
                      </span>
                    </div>

                    <div className="text-xs font-sans">
                      <div><strong>{t.toLabel}</strong> {previewLanguage === 'en' ? 'Sh./Smt.' : (previewLanguage === 'ur' ? 'جناب/محترمہ' : 'श्री/श्रीमती')} <strong>{letterData.claimantName}</strong></div>
                      <div>{t.villageLabel}: {letterData.village}, {previewLanguage === 'en' ? 'Claim No:' : (previewLanguage === 'ur' ? 'دعویٰ نمبر:' : 'दावा क्र.:')} {letterData.claimRefNo}</div>
                    </div>

                    <p className={isRtl ? 'text-justify' : 'text-justify indent-6'}>
                      {previewLanguage === 'en' && `This is to notify that during the joint physical verification of your Forest Rights Claim Application No. ${letterData.claimRefNo}, certain boundary / area discrepancies or requirement of additional evidentiary documents were noted.`}
                      {previewLanguage === 'hi' && `सूचित किया जाता है कि आपके द्वारा प्रस्तुत दावा प्रपत्र ${letterData.claimRefNo} के स्थलीय सत्यापन दौरान सीमा / रकबा संबंधी कतिपय भिन्नता पाई गई है।`}
                      {previewLanguage === 'ur' && `مطلع کیا جاتا ہے کہ آپ کے فارسٹ رائٹس دعویٰ فارم نمبر ${letterData.claimRefNo} کے فیلڈ معائنہ کے دوران حدود / رقبہ کے حوالے سے کچھ تضاد یا اضافی دستاویزی ثبوت کی ضرورت پائی گئی ہے۔`}
                    </p>

                    <p className={isRtl ? 'text-justify' : 'text-justify indent-6'}>
                      {previewLanguage === 'en' && `Therefore, under Rule 12(4) of the Forest Rights Rules, 2008, you are hereby granted a statutory period of 15 days to appear before the Forest Rights Committee / Gram Sabha on Date ${letterData.verificationDate} to submit your explanation, counter-clarification, or supplemental evidence before final determination.`}
                      {previewLanguage === 'hi' && `अतः वन अधिकार नियम 12(4) के विधिक प्रावधानों के तहत आपको 15 दिवस का समय प्रदान किया जाता है कि आप दिनांक ${letterData.verificationDate} को ग्राम सभा / समिति के समक्ष उपस्थित होकर अपना स्पष्टीकरण अथवा आवश्यक पूरक साक्ष्य प्रस्तुत करें।`}
                      {previewLanguage === 'ur' && `لہٰذا فارسٹ رائٹس قواعد 2008 کے قاعدہ 12(4) کے تحت آپ کو 15 دن کی قانونی مہلت دی جاتی ہے کہ آپ مورخہ ${letterData.verificationDate} کو گرام سبھا / کمیٹی کے روبرو حاضر ہو کر اپنی وضاحت یا ضروری ثبوت پیش کریں۔`}
                    </p>
                  </div>
                )}

                {/* Letter Content: Format 7 (FORWARDING_LETTER_TO_SDLC) */}
                {selectedType === 'FORWARDING_LETTER_TO_SDLC' && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <span className="inline-block border-2 border-black px-4 py-1 font-bold text-sm uppercase">
                        {previewLanguage === 'en' && 'OFFICIAL FORWARDING LETTER OF CLAIMS TO SDLC [Section 6(2)]'}
                        {previewLanguage === 'hi' && 'अनुविभागीय स्तरीय समिति (SDLC) को दावा प्रेषण पत्र [धारा 6(2)]'}
                        {previewLanguage === 'ur' && 'سب ڈویژنل لیول کمیٹی (SDLC) کو دعویٰ جات ترسیل خط [دفعہ 6(2)]'}
                      </span>
                    </div>

                    <div className="text-xs font-sans space-y-0.5">
                      <div><strong>{t.toLabel}</strong></div>
                      <div>{letterData.sdlcOfficerTitle}</div>
                      <div>{t.tehsilLabel}: {letterData.tehsil}, {t.districtLabel}: {letterData.district}</div>
                    </div>

                    <p className="text-justify font-bold text-xs mt-2">
                      {previewLanguage === 'en' && 'Subject: Transmission of Gram Sabha approved Forest Rights claims portfolio, Panchnama, and resolutions for title patta records.'}
                      {previewLanguage === 'hi' && 'विषय: ग्राम सभा द्वारा अनुमोदित वन अधिकार दावों की पत्रावली एवं प्रस्ताव प्रेषण बाबत।'}
                      {previewLanguage === 'ur' && 'عنوان: گرام سبھا سے منظور شدہ فارسٹ رائٹس دعووں کے ریکارڈ، پنچنامہ اور قرار داد کی ترسیل کے سلسلے میں۔'}
                    </p>

                    <p className={isRtl ? 'text-justify text-xs' : 'text-justify indent-6 text-xs'}>
                      {previewLanguage === 'en' && `Sir/Madam, In accordance with Section 6(1) & 6(2) of the Forest Rights Act, 2006 and Rule 12 of the Forest Rights Rules, the Gram Sabha of ${letterData.gramSabhaName} in its meeting dated ${letterData.gramSabhaDate} has formally verified and approved the following claims under Resolution No. ${letterData.gramSabhaResolutionNo}. The complete original case files, joint Panchnama, evidence checklists, and resolution register are hereby forwarded for SDLC consideration and onward transmission to DLC for issuance of Forest Rights Title Pattas.`}
                      {previewLanguage === 'hi' && `महोदय, वन अधिकार अधिनियम, 2006 की धारा 6(1) एवं नियम 12 के तहत ग्राम सभा ${letterData.gramSabhaName} द्वारा विधिवत सत्यापित एवं पारित प्रस्ताव क्र. ${letterData.gramSabhaResolutionNo} दिनांक ${letterData.gramSabhaDate} के अनुसार अनुमोदित निम्नलिखित दावों की मूल पत्रावलियां संलग्न कर अग्रिम कार्रवाई एवं जिला स्तरीय समिति को अनुशंसित करने हेतु सादर प्रेषित हैं।`}
                      {previewLanguage === 'ur' && `جنابِ والا، فارسٹ رائٹس ایکٹ 2006 کی دفعہ 6(1) اور 6(2) اور قاعدہ 12 کے تحت گرام سبھا ${letterData.gramSabhaName} کے منظور شدہ قرار داد نمبر ${letterData.gramSabhaResolutionNo} مورخہ ${letterData.gramSabhaDate} کے مطابق مندرجہ ذیل دعووں کا اصل ریکارڈ، مشترکہ موقع پنچنامہ اور ثبوت برائے کارروائی و پٹہ اجراء بذریعہ ہذا ارسال خدمت ہے۔`}
                    </p>
                    
                    {letterData.sdlcClaimantsList && letterData.sdlcClaimantsList.length > 0 && (
                      <div className="mt-4">
                        <table className="w-full text-[10px] border-collapse border border-black text-left font-sans">
                          <thead>
                            <tr className="bg-gray-100">
                              <th className="border border-black p-1 text-center w-8">#</th>
                              <th className="border border-black p-1">{previewLanguage === 'en' ? 'Claimant Name' : (previewLanguage === 'hi' ? 'दावेदार का नाम' : 'دعویدار کا نام')}</th>
                              <th className="border border-black p-1">{previewLanguage === 'en' ? 'Father/Spouse' : (previewLanguage === 'hi' ? 'पिता/पति का नाम' : 'والد/شوہر')}</th>
                              <th className="border border-black p-1">{previewLanguage === 'en' ? 'Category/Caste' : (previewLanguage === 'hi' ? 'वर्ग/जाति' : 'ذات')}</th>
                              <th className="border border-black p-1">{previewLanguage === 'en' ? 'Address' : (previewLanguage === 'hi' ? 'पता' : 'پتہ')}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {letterData.sdlcClaimantsList.map((c: any, index: number) => (
                              <tr key={c.id}>
                                <td className="border border-black p-1 text-center">{index + 1}</td>
                                <td className="border border-black p-1">{c.name || '---'}</td>
                                <td className="border border-black p-1">{c.parentage || '---'}</td>
                                <td className="border border-black p-1">{c.caste || '---'}</td>
                                <td className="border border-black p-1">{c.address || '---'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

                {/* Letter Content: Format 8 (FRC_RECOMMENDATION_LETTER) */}
                {selectedType === 'FRC_RECOMMENDATION_LETTER' && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <span className="inline-block border-2 border-black px-4 py-1 font-bold text-sm uppercase">
                        {previewLanguage === 'en' && 'FOREST RIGHTS COMMITTEE RECOMMENDATION [Rule 11(2)]'}
                        {previewLanguage === 'hi' && 'वन अधिकार समिति अनुशंसा (ग्राम सभा को) [नियम 11(2)]'}
                        {previewLanguage === 'ur' && 'فارسٹ رائٹس کمیٹی کی سفارش (گرام سبھا کو) [قاعدہ 11(2)]'}
                      </span>
                    </div>

                    <div className="text-xs font-sans space-y-0.5">
                      <div><strong>{t.toLabel}</strong></div>
                      <div>{previewLanguage === 'en' ? 'The Gram Sabha,' : (previewLanguage === 'ur' ? 'گرام سبھا،' : 'ग्राम सभा,')}</div>
                      <div>{t.villageLabel}: <strong>{letterData.village}</strong>, {t.gpLabel}: <strong>{letterData.gramPanchayat}</strong></div>
                    </div>

                    <p className="text-justify font-bold text-xs mt-2">
                      {previewLanguage === 'en' && `Subject: Recommendation regarding the Forest Rights Claim of Sh./Smt. ${letterData.claimantName || '________'}.`}
                      {previewLanguage === 'hi' && `विषय: श्री/श्रीमती ${letterData.claimantName || '________'} के वन अधिकार दावे के अनुमोदन एवं अनुशंसा बाबत।`}
                      {previewLanguage === 'ur' && `عنوان: جناب/محترمہ ${letterData.claimantName || '________'} کے فارسٹ رائٹس دعوے کی سفارش کے سلسلے میں۔`}
                    </p>

                    <p className={isRtl ? 'text-justify text-xs leading-relaxed' : 'text-justify indent-6 text-xs leading-relaxed'}>
                      {previewLanguage === 'en' && `It is hereby submitted that the Forest Rights Committee has thoroughly verified the forest rights claim submitted by Sh./Smt. ${letterData.claimantName || '________'} (Claim Ref: ${letterData.claimRefNo || '________'}) for ${letterData.landArea || '________'} of forest land. Following the joint physical verification conducted on ${letterData.verificationDate || '________'} and upon examination of the submitted evidence, the Committee is satisfied with the claim's validity. Therefore, the Forest Rights Committee recommends this claim to the Gram Sabha for its final approval.`}
                      {previewLanguage === 'hi' && `निवेदन है कि वन अधिकार समिति द्वारा श्री/श्रीमती ${letterData.claimantName || '________'} (दावा क्र. ${letterData.claimRefNo || '________'}) द्वारा प्रस्तुत ${letterData.landArea || '________'} वन भूमि के दावे का विधिवत सत्यापन किया गया है। दिनांक ${letterData.verificationDate || '________'} को किए गए संयुक्त स्थलीय सत्यापन तथा साक्ष्यों के परीक्षण के उपरांत, समिति इस दावे को वैध पाती है। अतः वन अधिकार समिति इस दावे को अंतिम अनुमोदन हेतु ग्राम सभा को अनुशंसित करती है।`}
                      {previewLanguage === 'ur' && `گزارش ہے کہ فارسٹ رائٹس کمیٹی نے جناب/محترمہ ${letterData.claimantName || '________'} (دعویٰ نمبر ${letterData.claimRefNo || '________'}) کی جانب سے جمع کردہ ${letterData.landArea || '________'} اراضی کے دعوے کی مکمل تصدیق کی ہے۔ مورخہ ${letterData.verificationDate || '________'} کو کی گئی مشترکہ فزیکل تصدیق اور ثبوتوں کے جائزے کے بعد، کمیٹی اس دعوے کو درست تسلیم کرتی ہے۔ لہٰذا فارسٹ رائٹس کمیٹی اس دعوے کو حتمی منظوری کے لیے گرام سبھا کو سفارش کرتی ہے۔`}
                    </p>

                    <div className="mt-10 pt-4">
                      <div className="font-bold text-[11px] mb-8 text-center uppercase underline underline-offset-4">
                         {previewLanguage === 'en' && 'Signatures of Forest Rights Committee'}
                         {previewLanguage === 'hi' && 'वन अधिकार समिति के हस्ताक्षर'}
                         {previewLanguage === 'ur' && 'فارسٹ رائٹس کمیٹی کے دستخط'}
                      </div>
                      
                      {letterData.frcCommitteeMembers && letterData.frcCommitteeMembers.length > 0 && (
                        <div className="grid grid-cols-3 gap-x-4 gap-y-12 text-center font-sans text-xs mb-8">
                          {letterData.frcCommitteeMembers.map((m: any) => (
                            <div key={m.id} className="flex flex-col items-center justify-end">
                              <div className="font-bold border-t border-black pt-1 w-full max-w-[150px] truncate px-1">{m.name || '....................'}</div>
                              <div className="text-[10px] text-gray-700">{m.designation || 'Member'}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                                {/* Signatures & Seal Block */}
                <div className="mt-12 pt-6 border-t-2 border-black grid grid-cols-3 gap-4 text-center font-sans text-xs">
                  <div>
                    <div className="h-10"></div>
                    <div className="font-bold border-t border-black pt-1">
                      {letterData.frcSecretaryName}
                    </div>
                    <div className="text-[11px] text-gray-700">{t.secretaryTitle}</div>
                  </div>

                  <div className="flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full border border-dashed border-gray-400 flex items-center justify-center text-[10px] text-gray-500 font-mono text-center p-1">
                      {t.sealText}
                    </div>
                  </div>

                  <div>
                    <div className="h-10"></div>
                    <div className="font-bold border-t border-black pt-1">
                      {letterData.frcPesidentName}
                    </div>
                    <div className="text-[11px] text-gray-700">{t.chairpersonTitle}</div>
                  </div>
                </div>

                {/* Footer Gazette Legal Note */}
                <div className="mt-8 pt-2 border-t border-gray-300 text-[10px] text-gray-500 font-sans flex justify-between">
                  <span>{t.footerNote}</span>
                  <span>Ref: {getFormatRuleRef(currentMeta)}</span>
                </div>
              </>
            )}

          </div>
        </div>

          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-950 px-6 py-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Statutory compliant with Forest Rights Rules 2008 & 2012</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

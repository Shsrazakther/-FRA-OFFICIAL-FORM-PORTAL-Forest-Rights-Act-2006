import React, { useState, useEffect } from 'react';
import { FormType, Language, FormAData, FormBData, FormCData, SavedDraft, AttachedDoc, ClaimRecord } from './types';
import {
  DEFAULT_FORMA_DATA,
  DEFAULT_FORMB_DATA,
  DEFAULT_FORMC_DATA,
  SAMPLE_FORMA_DATA,
  OFFICIAL_METADATA
} from './data/officialFormsData';
import { TRANSLATIONS } from './data/translations';
import { Login } from './components/Login';
import { SidebarLayout } from './components/SidebarLayout';
import { FormSelector } from './components/FormSelector';
import { FormAEditor } from './components/FormAEditor';
import { FormBEditor } from './components/FormBEditor';
import { FormCEditor } from './components/FormCEditor';
import { OfficialFormPreview } from './components/OfficialFormPreview';
import { ValidationModal } from './components/ValidationModal';
import { DraftsModal } from './components/DraftsModal';
import { SupportingDocsManager } from './components/SupportingDocsManager';
import { AdminPanelModal } from './components/AdminPanelModal';
import { HelpDeskModal } from './components/HelpDeskModal';
import { FrcLettersModal } from './components/FrcLettersModal';
import { ClaimsRegisterModal } from './components/ClaimsRegisterModal';
import { MobilePdfModal } from './components/MobilePdfModal';
import { PrintPreviewDebuggerModal } from './components/PrintPreviewDebuggerModal';
import { VerificationSummaryModal } from './components/VerificationSummaryModal';
import { SettingsModal } from './components/SettingsModal';
import { FraInformationSection } from './components/FraInformationSection';
import { AiAssistantModal } from './components/AiAssistantModal';
import { Dashboard } from './components/Dashboard';
import { AuthModal } from './components/AuthModal';
import { MyDocumentsModal } from './components/MyDocumentsModal';
import { ReportsModal } from './components/ReportsModal';
import { ActivityLogModal } from './components/ActivityLogModal';
import { ProfileModal } from './components/ProfileModal';
import { InstallAppModal } from './components/InstallAppModal';
import { UsbPhoneExportModal } from './components/UsbPhoneExportModal';
import { useAuth } from './context/AuthContext';
import { useTranslation } from './context/LanguageContext';
import { getVerificationPayload, VerificationPayload } from './utils/qrCodeGenerator';
import { triggerDirectPrint } from './utils/pdfGenerator';
import {
  Eye,
  FileCheck2,
  Save,
  Printer,
  Download,
  Smartphone,
  ShieldCheck,
  HelpCircle,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  ExternalLink,
  BookOpen,
  Phone,
  Database,
  Mail,
  CheckCircle2,
  FileJson
} from 'lucide-react';
import { Claimant, FraClaim, UserDocument } from './types';

export default function App() {
  // Application State
  const [formType, setFormType] = useState<FormType>('FORM_A');
  const { language, setLanguage } = useTranslation();
  const [activeView, setActiveView] = useState<'dashboard' | 'editor' | 'preview' | 'fra-info'>('dashboard');
  const [activeClaimant, setActiveClaimant] = useState<Claimant | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const { fetchClaimsForClaimant, saveClaimForClaimant, saveClaimant } = useAuth();

  // Form Data States
  const [formAData, setFormAData] = useState<FormAData>(DEFAULT_FORMA_DATA);

  const [formBData, setFormBData] = useState<FormBData>(DEFAULT_FORMB_DATA);

  const [formCData, setFormCData] = useState<FormCData>(DEFAULT_FORMC_DATA);

  // Attached Documents State
  const [attachedDocs, setAttachedDocs] = useState<AttachedDoc[]>([]);

  // Saved Drafts
  const [savedDrafts, setSavedDrafts] = useState<SavedDraft[]>([]);

  // Modals state
  const [validationModalOpen, setValidationModalOpen] = useState(false);
  const [draftsModalOpen, setDraftsModalOpen] = useState(false);
  const [supportingDocsModalOpen, setSupportingDocsModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [helpDeskModalOpen, setHelpDeskModalOpen] = useState(false);
  const [frcLettersModalOpen, setFrcLettersModalOpen] = useState(false);
  const [claimsRegisterModalOpen, setClaimsRegisterModalOpen] = useState(false);
  const [mobilePdfModalOpen, setMobilePdfModalOpen] = useState(false);
  const [printDebuggerModalOpen, setPrintDebuggerModalOpen] = useState(false);
  const [verificationModalOpen, setVerificationModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [usbExportModalOpen, setUsbExportModalOpen] = useState(false);
  const [aiAssistantModalOpen, setAiAssistantModalOpen] = useState(false);
  const [documentsModalOpen, setDocumentsModalOpen] = useState(false);
  const [reportsModalOpen, setReportsModalOpen] = useState(false);
  const [activityLogModalOpen, setActivityLogModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [verificationPayload, setVerificationPayload] = useState<VerificationPayload | null>(null);
  const [toastNotification, setToastNotification] = useState<string | null>(null);

  const { user, loading, saveClaimToCloud, signOut } = useAuth();

  useEffect(() => {
    if (!user) {
      setActiveView('editor'); // fallback to editor if not logged in
    } else {
      setActiveView('dashboard');
    }
  }, [user]);

  const handleOpenClaimant = async (claimant: Claimant, targetForm: FormType = 'FORM_A') => {
    setActiveClaimant(claimant);
    setFormType(targetForm);
    setActiveView('editor');
    // Load their claims...
    const claims = await fetchClaimsForClaimant(claimant.claimantId);
    let aData = {
      ...DEFAULT_FORMA_DATA,
      claimantName: claimant.name || '',
      fatherOrMotherName: claimant.fatherHusbandName || '',
      village: claimant.village || '',
      gramPanchayat: claimant.panchayat || '',
      tehsil: claimant.tehsil || '',
      district: claimant.district || 'Jammu'
    };
    let bData = {
      ...DEFAULT_FORMB_DATA,
      communityName: claimant.name || '',
      village: claimant.village || '',
      gramPanchayat: claimant.panchayat || '',
      tehsil: claimant.tehsil || '',
      district: claimant.district || 'Jammu'
    };
    let cData = {
      ...DEFAULT_FORMC_DATA,
      gramSabhaName: claimant.name || '',
      village: claimant.village || '',
      gramPanchayat: claimant.panchayat || '',
      tehsil: claimant.tehsil || '',
      district: claimant.district || 'Jammu'
    };
    
    claims.forEach(c => {
      let parsed = {};
      try { parsed = JSON.parse(c.formData); } catch(e){}
      if (c.formType === 'FORM_A') aData = { ...aData, ...parsed };
      if (c.formType === 'FORM_B') bData = { ...bData, ...parsed };
      if (c.formType === 'FORM_C') cData = { ...cData, ...parsed };
    });
    
    setFormAData(aData);
    setFormBData(bData);
    setFormCData(cData);
    showToast('Loaded records for ' + claimant.name);
  };

  const handleSaveToClaimant = async () => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    if (!activeClaimant) {
      showToast('No active claimant selected. Please select one from the Dashboard first.');
      return;
    }
    
    // Save current active form
    const currentData = formType === 'FORM_A' ? formAData : formType === 'FORM_B' ? formBData : formCData;
    const claim: FraClaim = {
      claimId: `${activeClaimant.claimantId}-${formType}`,
      claimantId: activeClaimant.claimantId,
      userId: user.uid,
      formType: formType,
      formData: JSON.stringify(currentData),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    await saveClaimForClaimant(activeClaimant.claimantId, claim);
    
    // Also auto-update claimant base name from form A if it exists
    if (formType === 'FORM_A' && (currentData as any).claimantName) {
      const updatedClaimant = { ...activeClaimant, name: (currentData as any).claimantName, updatedAt: new Date().toISOString() };
      await saveClaimant(updatedClaimant);
      setActiveClaimant(updatedClaimant);
    }
    
    showToast('Saved successfully to cloud database!');
  };

  const showToast = (message: string) => {
    setToastNotification(message);
    setTimeout(() => {
      setToastNotification((prev) => (prev === message ? null : prev));
    }, 4500);
  };

  // Check URL parameters on mount for QR Code Verification & Direct Deep Linking
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search) {
      try {
        const params = new URLSearchParams(window.location.search);
        if (params.get('verify') === '1' || params.get('ref')) {
          const typeParam = (params.get('type') || 'FORM_A') as FormType;
          const ref = params.get('ref') || 'FRA/2026/A-00000';
          const name = params.get('name') || '';
          const vil = params.get('vil') || '';
          const gp = params.get('gp') || '';
          const teh = params.get('teh') || '';
          const dist = params.get('dist') || '';
          const st = params.get('st') || '';
          const area = params.get('area') || '';
          const date = params.get('date') || new Date().toISOString().split('T')[0];

          const payload: VerificationPayload = {
            claimRef: ref,
            formType: typeParam,
            formName: typeParam === 'FORM_A' 
              ? 'Form A - Individual Forest Rights (Section 3(1)(a))' 
              : (typeParam === 'FORM_B' 
                ? 'Form B - Community Forest Rights (Section 3(1)(b)-(m))' 
                : 'Form C - Community Forest Resource Rights (Section 3(1)(i))'),
            claimantOrGramSabha: name || 'Statutory Claimant Record',
            category: 'Scheduled Tribe / Traditional Forest Dweller',
            village: vil,
            gramPanchayat: gp,
            tehsil: teh,
            district: dist,
            state: st,
            landArea: area,
            submissionDate: date,
            securityHash: `REF-${ref.replace(/[^a-zA-Z0-9]/g, '')}`,
            verificationUrl: window.location.href
          };

          setVerificationPayload(payload);
          setVerificationModalOpen(true);
        }
      } catch (err) {
        console.error('Failed to parse URL verification parameters:', err);
      }
    }
  }, []);

  // Auto-Save Status & Timestamp State
  const [lastSaved, setLastSaved] = useState<Date | null>(() => new Date());
  const [saveState, setSaveState] = useState<'saving' | 'saved' | 'idle'>('saved');

  // Auto-Save Effects with reactive visual feedback
  useEffect(() => {
    setSaveState('saving');
    const timer = setTimeout(() => {
      if(user) localStorage.setItem(`\${user.uid}_fra_form_a_data`, JSON.stringify(formAData));
      setLastSaved(new Date());
      setSaveState('saved');
    }, 150);
    return () => clearTimeout(timer);
  }, [formAData, user]);

  useEffect(() => {
    setSaveState('saving');
    const timer = setTimeout(() => {
      if(user) localStorage.setItem(`\${user.uid}_fra_form_b_data`, JSON.stringify(formBData));
      setLastSaved(new Date());
      setSaveState('saved');
    }, 150);
    return () => clearTimeout(timer);
  }, [formBData, user]);

  useEffect(() => {
    setSaveState('saving');
    const timer = setTimeout(() => {
      if(user) localStorage.setItem(`\${user.uid}_fra_form_c_data`, JSON.stringify(formCData));
      setLastSaved(new Date());
      setSaveState('saved');
    }, 150);
    return () => clearTimeout(timer);
  }, [formCData, user]);

  useEffect(() => {
    setSaveState('saving');
    const timer = setTimeout(() => {
      if(user) localStorage.setItem(`\${user.uid}_fra_attached_docs`, JSON.stringify(attachedDocs));
      setLastSaved(new Date());
      setSaveState('saved');
    }, 150);
    return () => clearTimeout(timer);
  }, [attachedDocs, user]);

  useEffect(() => {
    setSaveState('saving');
    const timer = setTimeout(() => {
      if(user) localStorage.setItem(`\${user.uid}_fra_saved_drafts`, JSON.stringify(savedDrafts));
      setLastSaved(new Date());
      setSaveState('saved');
    }, 150);
    return () => clearTimeout(timer);
  }, [savedDrafts, user]);

  useEffect(() => {
    localStorage.setItem('fra_language', language);
  }, [language]);

  // Global Ctrl+P / Cmd+P shortcut handler: Ensures direct pristine A4 statutory form printing
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 'P')) {
        e.preventDefault();
        e.stopPropagation();
        handleDirectPrint();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [formType, formAData, formBData, formCData, language, activeView]);

  const t = TRANSLATIONS[language];

  // Actions
  const handleSelectForm = (type: FormType) => {
    setFormType(type);
    setActiveView('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadSample = () => {
    if (formType === 'FORM_A') {
      setFormAData(SAMPLE_FORMA_DATA);
    } else if (formType === 'FORM_B') {
      setFormBData({
        ...DEFAULT_FORMB_DATA,
        communityName: 'Gram Sabha Birgudi Tribal & Forest Dwellers Collective',
        village: 'Dhamtari Forest Village',
        gramPanchayat: 'Birgudi',
        tehsil: 'Nagri',
        district: 'Dhamtari',
        state: 'Chhattisgarh',
        isFDSTCommunity: true,
        fdstDetails: 'Gond and Baiga Scheduled Tribes',
        isOTFDCommunity: false,
        extentOfAreaClaimed: '450 Hectares (Customary Nistar & MFP collection forest)',
        boundaries: {
          north: 'Nagri Range reserve forest boundary pillar 1-18',
          south: 'Sitanadi wildlife sanctuary outer boundary nalla',
          east: 'Gatapar village revenue boundary',
          west: 'Karraghati hill ridge and traditional trail'
        },
        authorizedRepresentatives: 'Pradhan Gram Sabha & FRC Secretary',
        dateOfSubmission: new Date().toISOString().split('T')[0],
        placeOfSubmission: 'Dhamtari'
      });
    } else if (formType === 'FORM_C') {
      setFormCData({
        ...DEFAULT_FORMC_DATA,
        village: 'Dhamtari Forest Village',
        gramPanchayat: 'Birgudi',
        tehsil: 'Nagri',
        district: 'Dhamtari',
        state: 'Chhattisgarh',
        gramSabhaName: 'Gram Sabha Birgudi',
        cfrDescription: {
          approxAreaHectares: '850.50 Hectares',
          compartmentNumbers: 'Compt. RF-245, RF-246, RF-248 (Nagri Range)',
          prominentLandmarks: 'Buda Dev sacred grove, Dudh river source stream',
          boundaries: {
            north: 'Nagri Range reserve forest compartment 240',
            south: 'River Dudh seasonal course',
            east: 'Village Gatapar customary forest line',
            west: 'Reserve forest trench & fireline'
          }
        },
        managementPractices: {
          protectionConservationDetails: 'Community rotational patrolling (Thengpalli system), voluntary fire protection squad, seasonal restriction on green timber felling.',
          traditionalRulesRulesFollowed: 'Customary ban on cutting fruit trees (Mahua, Harra, Aonla), harvest of Tendu patta as per Gram Sabha resolution.',
          keySpeciesAndResourcesProtected: 'Sal, Teak, Mahua, Harra, Baheda, Tendu, bamboo clumps and perennial wildlife water holes.'
        },
        dateOfSubmission: new Date().toISOString().split('T')[0],
        placeOfSubmission: 'Dhamtari'
      });
    }
  };

  const handleResetForm = () => {
    if (window.confirm('Are you sure you want to reset all fields in this form?')) {
      if (formType === 'FORM_A') setFormAData(DEFAULT_FORMA_DATA);
      if (formType === 'FORM_B') setFormBData(DEFAULT_FORMB_DATA);
      if (formType === 'FORM_C') setFormCData(DEFAULT_FORMC_DATA);
    }
  };

  const handleSaveCurrentAsDraft = (title: string) => {
    const currentData =
      formType === 'FORM_A' ? formAData : formType === 'FORM_B' ? formBData : formCData;

    const newDraft: SavedDraft = {
      id: `draft-${Date.now()}`,
      formType,
      title,
      updatedAt: new Date().toLocaleString(),
      data: currentData,
      supportingDocs: attachedDocs
    };

    setSavedDrafts([newDraft, ...savedDrafts]);

    // If authenticated with Firebase, also persist claim/draft securely to Cloud Firestore
    if (user) {
      saveClaimToCloud({
        id: newDraft.id,
        claimRef: `FRA/${new Date().getFullYear()}/${formType === 'FORM_A' ? 'A' : formType === 'FORM_B' ? 'B' : 'C'}-${Date.now().toString().slice(-5)}`,
        formType,
        applicantName:
          formType === 'FORM_A'
            ? formAData.claimantName || 'Individual Claimant'
            : formType === 'FORM_B'
            ? formBData.communityName || 'Community Claim'
            : formCData.gramSabhaName || 'Gram Sabha CFR',
        village: currentData.village || '',
        gramPanchayat: currentData.gramPanchayat || '',
        tehsil: currentData.tehsil || '',
        district: currentData.district || '',
        state: currentData.state || '',
        claimedArea: (currentData as any).extentClaimedAcres || (currentData as any).extentClaimed || (currentData as any).forestLandArea || '',
        category: (currentData as any).category || 'ST',
        status: 'DRAFT',
        formData: JSON.stringify(currentData),
      }).catch((err) => console.error('Cloud Sync Error:', err));
    }
  };

  // Handler to apply Gemini AI extracted particulars to the active form
  const handleApplyAiExtractedFields = (targetType: FormType, fields: any) => {
    if (targetType === 'FORM_A') {
      setFormAData((prev) => ({
        ...prev,
        claimantName: fields.claimantName || prev.claimantName,
        spouseName: fields.spouseName || prev.spouseName,
        fatherOrMotherName: fields.fatherOrMotherName || prev.fatherOrMotherName,
        category: (fields.category === 'ST' || fields.category === 'OTFD') ? fields.category : prev.category,
        village: fields.village || prev.village,
        gramPanchayat: fields.gramPanchayat || prev.gramPanchayat,
        tehsil: fields.tehsil || prev.tehsil,
        district: fields.district || prev.district,
        state: fields.state || prev.state,
        extentClaimedAcres: fields.extentClaimedAcres || prev.extentClaimedAcres,
        extentClaimedHectares: fields.extentClaimedHectares || prev.extentClaimedHectares,
        compartmentOrKhasraNo: fields.compartmentOrKhasraNo || prev.compartmentOrKhasraNo,
        boundaryNorth: fields.boundaryNorth || prev.boundaryNorth,
        boundarySouth: fields.boundarySouth || prev.boundarySouth,
        boundaryEast: fields.boundaryEast || prev.boundaryEast,
        boundaryWest: fields.boundaryWest || prev.boundaryWest,
        natureOfRights: fields.natureOfRights || prev.natureOfRights,
        scheduledTribeName: fields.scheduledTribeName || prev.scheduledTribeName,
        otfdProofDetails: fields.otfdProofDetails || prev.otfdProofDetails,
        familyMembers: Array.isArray(fields.familyMembers) && fields.familyMembers.length > 0
          ? fields.familyMembers
          : prev.familyMembers,
      }));
    } else if (targetType === 'FORM_B') {
      setFormBData((prev) => ({
        ...prev,
        communityName: fields.communityName || prev.communityName,
        village: fields.village || prev.village,
        gramPanchayat: fields.gramPanchayat || prev.gramPanchayat,
        tehsil: fields.tehsil || prev.tehsil,
        district: fields.district || prev.district,
        state: fields.state || prev.state,
        extentClaimed: fields.extentClaimed || prev.extentClaimed,
      }));
    } else if (targetType === 'FORM_C') {
      setFormCData((prev) => ({
        ...prev,
        gramSabhaName: fields.gramSabhaName || prev.gramSabhaName,
        village: fields.village || prev.village,
        gramPanchayat: fields.gramPanchayat || prev.gramPanchayat,
        tehsil: fields.tehsil || prev.tehsil,
        district: fields.district || prev.district,
        state: fields.state || prev.state,
        customaryBoundaryDescription: fields.customaryBoundaryDescription || prev.customaryBoundaryDescription,
        forestLandArea: fields.forestLandArea || prev.forestLandArea,
      }));
    }
  };

  const handleLoadDraft = (draft: SavedDraft) => {
    setFormType(draft.formType);
    if (draft.formType === 'FORM_A') {
      setFormAData(draft.data as FormAData);
    } else if (draft.formType === 'FORM_B') {
      setFormBData(draft.data as FormBData);
    } else if (draft.formType === 'FORM_C') {
      setFormCData(draft.data as FormCData);
    }
    if (draft.supportingDocs) {
      setAttachedDocs(draft.supportingDocs);
    }
    setActiveView('editor');
  };

  const handleDeleteDraft = (id: string) => {
    setSavedDrafts(savedDrafts.filter((d) => d.id !== id));
  };

  const handleAddDoc = (doc: AttachedDoc) => {
    setAttachedDocs([...attachedDocs, doc]);
  };

  const handleRemoveDoc = (id: string) => {
    setAttachedDocs(attachedDocs.filter((d) => d.id !== id));
  };

  const handleOpenPreviewWithValidation = () => {
    setActiveView('preview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDirectPrint = () => {
    triggerDirectPrint('printable-official-fra-form');
  };

  // Handler to load a claim from the Registry into the active editor
  const handleLoadClaimIntoEditor = (selectedType: FormType, data: any) => {
    setFormType(selectedType);
    if (selectedType === 'FORM_A') {
      setFormAData(data);
    } else if (selectedType === 'FORM_B') {
      setFormBData(data);
    } else if (selectedType === 'FORM_C') {
      setFormCData(data);
    }
    setActiveView('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenVerificationSummary = (payload?: VerificationPayload) => {
    const targetPayload = payload || getVerificationPayload(
      formType,
      formType === 'FORM_A' ? formAData : (formType === 'FORM_B' ? formBData : formCData)
    );
    setVerificationPayload(targetPayload);
    setVerificationModalOpen(true);
  };

  const handleLoadVerifiedIntoEditor = (type: FormType, payload: any) => {
    setFormType(type);
    if (type === 'FORM_A') {
      setFormAData(prev => ({
        ...prev,
        claimantName: payload.claimantOrGramSabha || prev.claimantName,
        village: payload.village || prev.village,
        gramPanchayat: payload.gramPanchayat || prev.gramPanchayat,
        tehsil: payload.tehsil || prev.tehsil,
        district: payload.district || prev.district,
        state: payload.state || prev.state,
        dateOfSubmission: payload.submissionDate || prev.dateOfSubmission
      }));
    } else if (type === 'FORM_B') {
      setFormBData(prev => ({
        ...prev,
        communityName: payload.claimantOrGramSabha || prev.communityName,
        village: payload.village || prev.village,
        gramPanchayat: payload.gramPanchayat || prev.gramPanchayat,
        tehsil: payload.tehsil || prev.tehsil,
        district: payload.district || prev.district,
        state: payload.state || prev.state,
        dateOfSubmission: payload.submissionDate || prev.dateOfSubmission
      }));
    } else {
      setFormCData(prev => ({
        ...prev,
        gramSabhaName: payload.claimantOrGramSabha || prev.gramSabhaName,
        village: payload.village || prev.village,
        gramPanchayat: payload.gramPanchayat || prev.gramPanchayat,
        tehsil: payload.tehsil || prev.tehsil,
        district: payload.district || prev.district,
        state: payload.state || prev.state,
        dateOfSubmission: payload.submissionDate || prev.dateOfSubmission
      }));
    }
    setActiveView('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Current active form data for FRC letter auto-fill
  const activeFormData = formType === 'FORM_A' ? formAData : (formType === 'FORM_B' ? formBData : formCData);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-teal-300 font-bold text-sm">Authenticating secure session...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <SidebarLayout
      currentFormType={formType}
      currentLanguage={language}
      onSelectForm={handleSelectForm}
      onLanguageChange={setLanguage}
      onSaveDraft={() => handleSaveCurrentAsDraft(`My ${formType} Form - ${new Date().toLocaleDateString()}`)}
      onOpenDrafts={() => setDraftsModalOpen(true)}
      onOpenSupportingDocs={() => setSupportingDocsModalOpen(true)}
      onOpenAdmin={() => setAdminModalOpen(true)}
      onOpenPreview={handleOpenPreviewWithValidation}
      onDirectPrint={handleDirectPrint}
      onOpenHelpDesk={() => setHelpDeskModalOpen(true)}
      onOpenFrcLetters={() => setFrcLettersModalOpen(true)}
      onOpenClaimsRegister={() => setClaimsRegisterModalOpen(true)}
      onOpenFraInfo={() => setActiveView('fra-info')}
      onOpenAiAssistant={() => setAiAssistantModalOpen(true)}
      onOpenInstallModal={() => setInstallModalOpen(true)}
      onOpenUsbExport={() => setUsbExportModalOpen(true)}
      onOpenDocuments={() => setDocumentsModalOpen(true)}
      onOpenReports={() => setReportsModalOpen(true)}
      onOpenActivityLogs={() => setActivityLogModalOpen(true)}
      onOpenProfile={() => setProfileModalOpen(true)}
      activeView={activeView}
      onToggleView={() => setActiveView(activeView === 'editor' ? 'preview' : 'editor')}
      onOpenPrintDebugger={() => setPrintDebuggerModalOpen(true)}
      onOpenVerificationSummary={() => handleOpenVerificationSummary()}
      onOpenSettings={() => setSettingsModalOpen(true)}
      onOpenDashboard={() => setActiveView('dashboard')}
      onOpenAuth={() => setAuthModalOpen(true)}
      activeClaimantName={activeClaimant ? activeClaimant.name : undefined}
      onSaveToClaimant={handleSaveToClaimant}
    >
      {/* Main Content View */}
      {activeView === 'dashboard' && user ? (
        <main className="flex-1">
          <Dashboard 
            onOpenClaimant={handleOpenClaimant} 
            onSelectForm={handleSelectForm}
            onOpenDrafts={() => setDraftsModalOpen(true)}
            onOpenDocuments={() => setDocumentsModalOpen(true)}
            onOpenReports={() => setReportsModalOpen(true)}
            onOpenClaimsRegister={() => setClaimsRegisterModalOpen(true)}
            onOpenHelpDesk={() => setHelpDeskModalOpen(true)}
            onOpenFraInfo={() => setActiveView('fra-info')}
            onOpenInstallModal={() => setInstallModalOpen(true)}
            onOpenUsbExport={() => setUsbExportModalOpen(true)}
          />
        </main>
      ) : activeView === 'fra-info' ? (
        <main className="flex-1">
          <FraInformationSection
            initialLanguage={language}
            onNavigateToForm={(type) => {
              setFormType(type);
              setActiveView('editor');
            }}
            onBackToEditor={() => setActiveView('editor')}
          />
        </main>
      ) : activeView === 'editor' ? (
        <main id="app-main-editor-content" className="flex-1 pb-24 no-print">
          {/* Form Selector 3-Card Grid */}
          <div id="form-selector-section">
            <FormSelector
              currentFormType={formType}
              currentLanguage={language}
              onSelectForm={handleSelectForm}
              onLoadSample={handleLoadSample}
            />
          </div>

          {/* Form Editor Body Container */}
          <div className="max-w-4xl mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-6">
            {/* Editor Action Controls Bar */}
            <div className="bg-slate-800/90 border border-slate-700 rounded-xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                  <span className="text-xs sm:text-sm font-bold text-white">
                    {formType === 'FORM_A' && t.formATitle}
                    {formType === 'FORM_B' && t.formBTitle}
                    {formType === 'FORM_C' && t.formCTitle}
                  </span>
                </div>

                </div>

              <div className="flex items-center gap-2">
                <button
                  id="top-direct-print-btn"
                  onClick={handleDirectPrint}
                  className="px-3 py-1.5 bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 text-white text-xs font-bold rounded-lg border border-emerald-400/40 shadow-xs flex items-center gap-1.5 transition-all cursor-pointer hover:scale-[1.02]"
                  title="Direct print this form on A4 paper"
                >
                  <Printer className="w-3.5 h-3.5 text-emerald-200" />
                  <span>{t.directA4Print || 'Direct A4 Print'}</span>
                </button>

                <button
                  onClick={handleLoadSample}
                  className="px-2.5 py-1.5 bg-slate-700 hover:bg-slate-600 text-amber-300 text-xs font-semibold rounded-lg border border-slate-600 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.sampleDemo}</span>
                </button>

                <button
                  onClick={handleResetForm}
                  className="px-2.5 py-1.5 bg-slate-700 hover:bg-rose-900/60 text-slate-300 hover:text-rose-200 text-xs font-semibold rounded-lg border border-slate-600 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.clearForm}</span>
                </button>
              </div>
            </div>

            {/* Form Editor Subcomponents */}
            {formType === 'FORM_A' && (
              <FormAEditor
                data={formAData}
                onChange={setFormAData}
                language={language}
                onPreviewClick={handleOpenPreviewWithValidation}
                onDirectPrint={handleDirectPrint}
              />)}
            

            {formType === 'FORM_B' && (
              <FormBEditor
                data={formBData}
                onChange={setFormBData}
                language={language}
                onPreviewClick={handleOpenPreviewWithValidation}
                onDirectPrint={handleDirectPrint}
              />)}
            

            {formType === 'FORM_C' && (
              <FormCEditor
                data={formCData}
                onChange={setFormCData}
                language={language}
                onPreviewClick={handleOpenPreviewWithValidation}
                onDirectPrint={handleDirectPrint}
              />)}
            

            {/* Bottom Form Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSupportingDocsModalOpen(true)}
                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-teal-300 text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-2 transition-colors"
                >
                  <FileCheck2 className="w-4 h-4" />
                  <span>{t.supportingDocuments} ({attachedDocs.length})</span>
                </button>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-3">
                <button
                  id="bottom-editor-direct-print-btn"
                  onClick={handleDirectPrint}
                  className="px-4 py-2.5 bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 text-white text-xs font-bold rounded-xl border border-emerald-400/40 shadow-xs flex items-center gap-1.5 transition-all cursor-pointer hover:scale-[1.02]"
                  title="Direct print this form on A4 paper"
                >
                  <Printer className="w-4 h-4 text-emerald-200" />
                  <span>{t.directA4Print || 'Direct A4 Print'}</span>
                </button>

                <button
                  id="editor-mobile-download-pdf-btn"
                  onClick={() => setMobilePdfModalOpen(true)}
                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 text-xs font-bold rounded-xl border border-slate-600 shadow-xs flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  <span>{t.mobileDownloadPdf || 'Download PDF'}</span>
                </button>

                <button
                  onClick={() => handleSaveCurrentAsDraft(`Draft ${formType} - ${new Date().toLocaleDateString()}`)}
                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-600 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4 text-emerald-400" />
                  <span>{t.saveDraft}</span>
                </button>

                <button
                  id="bottom-btn-generate-pdf"
                  onClick={handleOpenPreviewWithValidation}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>{t.continueToPreview}</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      ) : (
        <main className="flex-1">
          <OfficialFormPreview
            formType={formType}
            formAData={formAData}
            formBData={formBData}
            formCData={formCData}
            onBackToEdit={() => setActiveView('editor')}
            language={language}
            onOpenPrintDebugger={() => setPrintDebuggerModalOpen(true)}
            onOpenVerificationSummary={handleOpenVerificationSummary}
          />
        </main>
      )}
      

      {/* Offscreen Standby Print Renderer (Ensures Direct A4 Print is 100% available at all times without switching view) */}
      {activeView !== 'preview' && (
        <div 
          id="offscreen-standby-print-container" 
          style={{ position: 'absolute', left: '-9999px', top: 0, width: '210mm', pointerEvents: 'none' }}
          aria-hidden="true"
        >
          <OfficialFormPreview
            formType={formType}
            formAData={formAData}
            formBData={formBData}
            formCData={formCData}
            language={language}
            embedded={true}
            hideHeader={true}
            containerId="printable-official-fra-form"
          />
        </div>)}

      {/* Sticky Bottom Bar for Mobile Ergonomics */}
      <div id="bottom-mobile-bar" className="fixed bottom-0 inset-x-0 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 p-2 sm:hidden z-30 flex items-center justify-between gap-1.5 shadow-lg">
        
          

        <button
          id="bottom-bar-download-pdf-btn"
          onClick={() => setMobilePdfModalOpen(true)}
          className="flex-1 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 active:from-teal-700 active:to-emerald-700 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1 shadow-md transition-transform active:scale-95 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>PDF</span>
        </button>

        <button
          onClick={() => handleSaveCurrentAsDraft(`Mobile Draft - ${new Date().toLocaleDateString()}`)}
          className="py-2 px-2.5 bg-slate-800 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 flex items-center justify-center gap-1 cursor-pointer"
        >
          <Save className="w-3.5 h-3.5 text-emerald-400" />
          <span>Save</span>
        </button>

        <button
          onClick={handleOpenPreviewWithValidation}
          className="py-2 px-3 bg-emerald-700 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1 shadow-xs cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{activeView === 'editor' ? 'Preview' : 'Edit'}</span>
        </button>

        <button
          onClick={handleDirectPrint}
          title="Print Form"
          className="py-2 px-2.5 bg-slate-800 text-emerald-400 text-xs font-bold rounded-lg border border-slate-700 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Official Footer with Statutory Disclaimer */}
      <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800 py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Statutory Authority & Prescribed Formats</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-400">
                Prescribed under the Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006 & Rules 2008 / Amendment Rules 2012 by the Ministry of Tribal Affairs (MoTA), Government of India.
              </p>
              <div className="text-[11px] text-slate-500">
                Version: <span className="font-mono text-slate-400">{OFFICIAL_METADATA.versionCode}</span> • Verified: {OFFICIAL_METADATA.lastVerifiedDate}
              </div>
            </div>

            <div className="space-y-2">
              <div className="font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>{t.legalDisclaimerTitle}</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-400">
                {t.legalDisclaimerBody}
              </p>
            </div>

            <div className="space-y-2">
              <div className="font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-teal-400" />
                <span>Help Desk & Official Resources</span>
              </div>
              <ul className="space-y-1.5 text-[11px]">
                <li>
                  <button
                    onClick={() => setActiveView('fra-info')}
                    className="hover:underline text-emerald-300 flex items-center gap-1 font-bold"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                    <span>📚 FRA Information & Rules Compendium</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setHelpDeskModalOpen(true)}
                    className="hover:underline text-emerald-400 flex items-center gap-1 font-semibold"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>FRA Help Desk: 7006824399 / 9797504466</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setFrcLettersModalOpen(true)}
                    className="hover:underline text-teal-300 flex items-center gap-1"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>FRC Statutory Letters & Notices (7 Formats)</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setClaimsRegisterModalOpen(true)}
                    className="hover:underline text-blue-300 flex items-center gap-1"
                  >
                    <Database className="w-3.5 h-3.5" />
                    <span>Central Claims Record Register (दावा पंजी)</span>
                  </button>
                </li>
                <li>
                  <a
                    href={OFFICIAL_METADATA.sourcePortalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline text-slate-400 flex items-center gap-1"
                  >
                    <span>Ministry of Tribal Affairs (FRA Official Portal)</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-900 text-center text-[11px] text-slate-600">
            {t.noSubmissionNotice}
          </div>
        </div>
      </footer>

      {/* Validation Modal */}
      <ValidationModal
        isOpen={validationModalOpen}
        onClose={() => setValidationModalOpen(false)}
        formType={formType}
        formAData={formAData}
        formBData={formBData}
        formCData={formCData}
        onProceedToPreview={() => {
          setValidationModalOpen(false);
          setActiveView('preview');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        language={language}
      />

      {/* Drafts Modal */}
      <DraftsModal
        isOpen={draftsModalOpen}
        onClose={() => setDraftsModalOpen(false)}
        savedDrafts={savedDrafts}
        onLoadDraft={handleLoadDraft}
        onSaveCurrentAsDraft={handleSaveCurrentAsDraft}
        onDeleteDraft={handleDeleteDraft}
        currentFormType={formType}
        language={language}
      />

      {/* Supporting Documents Modal */}
      <SupportingDocsManager
        isOpen={supportingDocsModalOpen}
        onClose={() => setSupportingDocsModalOpen(false)}
        attachedDocs={attachedDocs}
        onAddDoc={handleAddDoc}
        onRemoveDoc={handleRemoveDoc}
        formType={formType}
        language={language}
      />

      {/* Admin Panel Modal */}
      <AdminPanelModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        language={language}
      />

      {/* Help Desk Modal */}
      <HelpDeskModal
        isOpen={helpDeskModalOpen}
        onClose={() => setHelpDeskModalOpen(false)}
        currentLanguage={language}
      />

      {/* FRC Statutory Letters & Notices Modal */}
      <FrcLettersModal
        isOpen={frcLettersModalOpen}
        onClose={() => setFrcLettersModalOpen(false)}
        currentLanguage={language}
        activeFormData={activeFormData}
        activeFormType={formType}
      />

      {/* Claims Registry Modal */}
      <ClaimsRegisterModal
        isOpen={claimsRegisterModalOpen}
        onClose={() => setClaimsRegisterModalOpen(false)}
        currentLanguage={language}
        onLoadClaimIntoEditor={handleLoadClaimIntoEditor}
        onOpenFrcLetterForClaim={(record) => {
          setClaimsRegisterModalOpen(false);
          setFrcLettersModalOpen(true);
        }}
      />

      {/* Dedicated Mobile PDF Generation & Saving Modal */}
      <MobilePdfModal
        isOpen={mobilePdfModalOpen}
        onClose={() => setMobilePdfModalOpen(false)}
        formType={formType}
        formAData={formAData}
        formBData={formBData}
        formCData={formCData}
        language={language}
      />

      {/* Temporary & On-Demand Print Preview Debugging & Layout Unit Test Modal */}
      <PrintPreviewDebuggerModal
        isOpen={printDebuggerModalOpen}
        onClose={() => setPrintDebuggerModalOpen(false)}
        formType={formType}
        onFormTypeChange={(newType) => setFormType(newType)}
        formAData={formAData}
        formBData={formBData}
        formCData={formCData}
        language={language}
      />

      {/* Statutory Claim Record Verification Summary Modal */}
      <VerificationSummaryModal
        isOpen={verificationModalOpen}
        onClose={() => setVerificationModalOpen(false)}
        payload={verificationPayload}
        language={language}
        onLoadIntoEditor={handleLoadVerifiedIntoEditor}
        onDownloadPdf={() => setMobilePdfModalOpen(true)}
        onPrint={handleDirectPrint}
      />

      {/* Settings & Troubleshooting Modal */}
      <SettingsModal
        isOpen={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        onOpenInstallModal={() => {
          setSettingsModalOpen(false);
          setInstallModalOpen(true);
        }}
        onOpenUsbExport={() => {
          setSettingsModalOpen(false);
          setUsbExportModalOpen(true);
        }}
      />

      {/* Progressive Web App (PWA) & Offline Mobile / PC Installation Modal */}
      <InstallAppModal
        isOpen={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        onOpenUsbExport={() => {
          setInstallModalOpen(false);
          setUsbExportModalOpen(true);
        }}
      />

      {/* Direct PC to Mobile Phone USB Export / Transfer Modal */}
      <UsbPhoneExportModal
        isOpen={usbExportModalOpen}
        onClose={() => setUsbExportModalOpen(false)}
      />

      {/* User Documents Modal */}
      <MyDocumentsModal
        isOpen={documentsModalOpen}
        onClose={() => setDocumentsModalOpen(false)}
      />

      {/* Reports & Analytics Modal */}
      <ReportsModal
        isOpen={reportsModalOpen}
        onClose={() => setReportsModalOpen(false)}
      />

      {/* Activity Logs & Audit Trail Modal */}
      <ActivityLogModal
        isOpen={activityLogModalOpen}
        onClose={() => setActivityLogModalOpen(false)}
      />

      {/* User Profile Modal */}
      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
      />

      {/* Floating Toast Notification Banner */}
      {toastNotification && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 no-print toast-container animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-slate-900 border border-emerald-500/60 shadow-2xl px-4 py-2.5 rounded-xl text-xs text-white flex items-center gap-2.5 backdrop-blur-md">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-semibold">{toastNotification}</span>
          </div>
        </div>)}
      

      {/* FRA Gemini AI Statutory Legal Assistant & Smart Form Auto-Filler Modal */}
      <AiAssistantModal
        isOpen={aiAssistantModalOpen}
        onClose={() => setAiAssistantModalOpen(false)}
        currentFormType={formType}
        currentLanguage={language}
        onApplyExtractedFields={handleApplyAiExtractedFields}
      />

      {/* Floating AI Assistant Action Button (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-30 no-print flex flex-col items-end gap-2">
        <button
          id="floating-ai-assistant-btn"
          onClick={() => setAiAssistantModalOpen(true)}
          className="px-4 py-3 bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-700 hover:from-teal-500 hover:to-emerald-500 text-white rounded-full shadow-2xl border-2 border-emerald-300/40 font-bold text-xs flex items-center gap-2 hover:scale-105 transition-all cursor-pointer group animate-bounce"
          style={{ animationDuration: '3s' }}
          title="Open FRA Gemini AI Statutory Assistant (एआई सहायक)"
        >
          <Sparkles className="w-4 h-4 text-emerald-200 group-hover:rotate-180 transition-transform" />
          <span>✨ AI Assistant (FRA AI मार्गदर्शक)</span>
        </button>
      </div>
    </SidebarLayout>
  );
}

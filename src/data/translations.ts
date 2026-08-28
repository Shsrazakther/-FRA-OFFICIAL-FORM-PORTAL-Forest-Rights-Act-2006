import { Language } from '../types';

export interface TranslationSchema {
  // Portal & Header
  siteTitle: string;
  siteSubtitle: string;
  officialGazetteTag: string;
  language: string;
  welcome: string;
  welcomeUser: string;
  myProfile: string;
  logout: string;
  logoutConfirm: string;
  
  // Navigation Sections & Items
  navMainPortal: string;
  navDashboard: string;
  navFraForms: string;
  navFormA: string;
  navFormB: string;
  navFormC: string;
  navClaimsAndRecords: string;
  navDrafts: string;
  navClaimsRegister: string;
  navDocsAndReports: string;
  navDocuments: string;
  navFrcLetters: string;
  navReports: string;
  navInfoAndHelp: string;
  navFraGuide: string;
  navHelpDesk: string;
  navToolsAndAudit: string;
  navAiAssistant: string;
  navActivityLog: string;
  navSettings: string;
  navAdminPanel: string;
  navAccount: string;

  // Dashboard & Hero
  heroWelcomeBadge: string;
  heroTitle: string;
  heroDescription: string;
  newClaim: string;
  myClaims: string;
  statTotalClaimants: string;
  statActiveDrafts: string;
  statCompletedClaims: string;
  statGeneratedPdfs: string;
  quickFillForms: string;
  quickFillDesc: string;
  recentClaimantsHeading: string;
  recentClaimantsDesc: string;
  searchPlaceholder: string;
  filterAll: string;
  filterActive: string;
  filterArchived: string;
  filterCompleted: string;
  filterDraft: string;
  sortByDate: string;
  sortByName: string;
  registerClaimantBtn: string;
  noClaimantsFound: string;
  noClaimantsPrompt: string;
  actions: string;
  openForm: string;
  editClaimant: string;
  archiveClaimant: string;
  deleteClaimant: string;

  // Form Selector & Actions
  selectForm: string;
  fillOnline: string;
  previewAndDownload: string;
  printPdf: string;
  saveDraft: string;
  loadDraft: string;
  sampleDemo: string;
  clearForm: string;
  editForm: string;
  backToSelection: string;
  continueToPreview: string;
  downloadOfficialPdf: string;
  printOfficialForm: string;
  validationCheck: string;
  formStatusComplete: string;
  formStatusIncomplete: string;
  requiredFields: string;
  supportingDocuments: string;
  adminVerification: string;
  legalDisclaimerTitle: string;
  legalDisclaimerBody: string;
  noSubmissionNotice: string;
  officialWordingNote: string;

  // Forms Titles
  formATitle: string;
  formASubtitle: string;
  formBTitle: string;
  formBSubtitle: string;
  formCTitle: string;
  formCSubtitle: string;

  // Form Fields & Headings
  claimantDetailsHeading: string;
  nameOfClaimant: string;
  spouseName: string;
  fatherMotherName: string;
  address: string;
  village: string;
  gramPanchayat: string;
  tehsil: string;
  district: string;
  state: string;
  pinCode: string;
  categoryHeading: string;
  stQuestion: string;
  otfdQuestion: string;
  yes: string;
  no: string;
  stCertificateHelp: string;
  otfd75YearsHelp: string;
  familyMembersHeading: string;
  familyMembersNote: string;
  addFamilyMember: string;
  remove: string;
  name: string;
  relationship: string;
  age: string;
  dependent: string;
  
  extentOfLandHeading: string;
  habitationArea: string;
  cultivationArea: string;
  totalArea: string;
  khasraNo: string;
  compartmentNo: string;
  boundariesHeading: string;
  north: string;
  south: string;
  east: string;
  west: string;
  
  natureOfClaimHeading: string;
  natureOfClaimIntro: string;
  evidenceHeading: string;
  evidenceIntro: string;
  otherInfoHeading: string;
  signatureHeading: string;
  signatureBlankNote: string;
  dateAndPlace: string;
  date: string;
  place: string;
  
  formBCommunityHeading: string;
  formBCommunityDesc: string;
  formBClaimTypesHeading: string;
  formBClaimTypesNote: string;
  
  formCCfrHeading: string;
  formCCfrDesc: string;
  formCManagementHeading: string;
  frcMembersHeading: string;
  
  docsChecklistTitle: string;
  docsChecklistDesc: string;
  uploadDocumentNote: string;
  faqTitle: string;

  // FRC Letters & Registry
  frcLettersTitle: string;
  frcLettersSubtitle: string;
  claimsRegisterTitle: string;
  claimsRegisterSubtitle: string;
  helpDeskTitle: string;
  helpDeskSubtitle: string;
  helpDeskMobile1: string;
  helpDeskMobile2: string;
  helpDeskCall: string;
  helpDeskWhatsApp: string;
  addRecordToRegister: string;
  recordSuccessToast: string;
  autoSaved: string;
  saving: string;
  autoSavedDesc: string;
  justNow: string;
  mobileDownloadPdf: string;
  mobilePdfModalTitle: string;
  mobilePdfModalSubtitle: string;
  preparingMobilePdf: string;
  mobilePdfReady: string;
  mobileShareBtn: string;
  mobileDirectDownloadBtn: string;
  mobileOpenInTabBtn: string;
  previewBeforeDownload: string;
  previewBeforeDownloadDesc: string;
  confirmAndDownloadPdf: string;
  previewLayoutTab: string;
  downloadShareTab: string;
  layoutVerified: string;
  fitToScreen: string;
  zoomIn: string;
  zoomOut: string;
  directA4Print: string;

  // Notifications & System
  claimSavedSuccess: string;
  claimSaveFailed: string;
  claimDeletedSuccess: string;
  loadingData: string;
  save: string;
  cancel: string;
  confirm: string;
  close: string;
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    siteTitle: "Forest Rights Act (FRA) Official Form Portal",
    siteSubtitle: "Official prescribed format completion and high-fidelity PDF generator for Citizens, Gram Sabhas & Forest Rights Committees",
    officialGazetteTag: "Prescribed under FRA Rules 2008 & Amendment Rules 2012 (Ministry of Tribal Affairs, Govt. of India)",
    language: "Language",
    welcome: "Welcome",
    welcomeUser: "Welcome, {name}",
    myProfile: "My Profile",
    logout: "Logout",
    logoutConfirm: "Are you sure you want to log out from the portal?",

    navMainPortal: "Main Portal",
    navDashboard: "Dashboard",
    navFraForms: "Statutory FRA Forms",
    navFormA: "Form A — Individual Rights (IFR)",
    navFormB: "Form B — Community Rights (CR)",
    navFormC: "Form C — CFR Resource Area",
    navClaimsAndRecords: "Claims & Records",
    navDrafts: "My Drafts & Saved Claims",
    navClaimsRegister: "Claims Register & Record Book",
    navDocsAndReports: "Documents & Reports",
    navDocuments: "My Documents & PDFs",
    navFrcLetters: "FRC Official Notices & Letters",
    navReports: "Statutory Reports & Analytics",
    navInfoAndHelp: "Information & Help",
    navFraGuide: "FRA Act & Statutory Guide",
    navHelpDesk: "Help Desk & Instructions",
    navToolsAndAudit: "Tools & Audit",
    navAiAssistant: "AI Assistant",
    navActivityLog: "Activity Log & Audit Trail",
    navSettings: "Portal Settings",
    navAdminPanel: "Admin Panel",
    navAccount: "Account",

    heroWelcomeBadge: "Statutory Form Generator • Forest Rights Act, 2006",
    heroTitle: "Forest Rights Official Claim & Record System",
    heroDescription: "Manage claimant records, fill official FRA forms, save drafts, and generate high-fidelity gazette-compliant PDF documents from one place.",
    newClaim: "New Claim",
    myClaims: "My Claims",
    statTotalClaimants: "Total Claimants",
    statActiveDrafts: "Saved Drafts",
    statCompletedClaims: "Completed Claims",
    statGeneratedPdfs: "Generated PDFs",
    quickFillForms: "Statutory FRA Form Formats",
    quickFillDesc: "Select an official form to start filling in the prescribed Gazette layout",
    recentClaimantsHeading: "Claimant Records & Dossier Register",
    recentClaimantsDesc: "Search, view, manage, and continue drafts for all registered claimants in your jurisdiction",
    searchPlaceholder: "Search by claimant name, father/husband name, village, or mobile...",
    filterAll: "All Records",
    filterActive: "Active",
    filterArchived: "Archived",
    filterCompleted: "Completed",
    filterDraft: "Draft",
    sortByDate: "Sort by Date",
    sortByName: "Sort by Name",
    registerClaimantBtn: "+ Register New Claimant",
    noClaimantsFound: "No claimant records found matching your query.",
    noClaimantsPrompt: "Register a new claimant or clear search filters to get started.",
    actions: "Actions",
    openForm: "Open Form",
    editClaimant: "Edit Details",
    archiveClaimant: "Archive",
    deleteClaimant: "Delete",

    selectForm: "Select Form",
    fillOnline: "Fill Form Online",
    previewAndDownload: "Preview & Generate PDF",
    printPdf: "Print Form",
    saveDraft: "Save Draft",
    loadDraft: "Saved Drafts",
    sampleDemo: "Load Verified Sample",
    clearForm: "Reset Form",
    editForm: "Edit Form",
    backToSelection: "Change Form",
    continueToPreview: "Review & Generate Official PDF",
    downloadOfficialPdf: "Download Official A4 PDF",
    printOfficialForm: "Print Prescribed Layout",
    validationCheck: "Form Completion Check",
    formStatusComplete: "All mandatory statutory fields are complete.",
    formStatusIncomplete: "Please complete the required fields highlighted below before generating official PDF.",
    requiredFields: "Required statutory fields",
    supportingDocuments: "Supporting Documents Guide",
    adminVerification: "Statutory Source & Version",
    legalDisclaimerTitle: "Statutory Procedure Disclaimer",
    legalDisclaimerBody: "This portal assists in digital completion of official prescribed FRA claim forms. Generating this document does not automatically approve or decide the claim. The physical printed and signed claim form must be submitted to the local Gram Sabha / Forest Rights Committee (FRC) as per the statutory procedure under the Forest Rights Act, 2006.",
    noSubmissionNotice: "Non-Submitting Form Generator: Your data is processed securely in your browser to render the official prescribed government layout.",
    officialWordingNote: "Preserves 100% exact statutory layout, section numbering, legal clauses, and formatting prescribed by the Ministry of Tribal Affairs.",

    formATitle: "FORM A — Individual Forest Rights (IFR)",
    formASubtitle: "Claim Form for Rights to Forest Land [See Rule 11(1) & Sections 3(1)(a), (c), (d), (f), (g), (h), (m) of FRA 2006]",
    formBTitle: "FORM B — Community Rights (CR)",
    formBSubtitle: "Claim Form for Community Rights [See Rule 11(1) & Sections 3(1)(b)-(m) of FRA 2006]",
    formCTitle: "FORM C — Community Forest Resource (CFR)",
    formCSubtitle: "Claim Form for Rights to Community Forest Resource [See Rule 11(2A) & Section 3(1)(i) of FRA 2006 / 2012 Rules]",

    claimantDetailsHeading: "1. Claimant(s) & Location Information",
    nameOfClaimant: "Name of the claimant(s)",
    spouseName: "Name of the spouse",
    fatherMotherName: "Name of father / mother",
    address: "Permanent Address / Tola / Para",
    village: "Village",
    gramPanchayat: "Gram Panchayat",
    tehsil: "Tehsil / Taluka / Block",
    district: "District",
    state: "State",
    pinCode: "PIN Code",
    categoryHeading: "2. Forest Dweller Category Status",
    stQuestion: "(a) Scheduled Tribe (ST)?:",
    otfdQuestion: "(b) Other Traditional Forest Dweller (OTFD)?:",
    yes: "Yes",
    no: "No",
    stCertificateHelp: "Attach copy of ST Caste Certificate / Tribe verification",
    otfd75YearsHelp: "If Yes, proof of 3 generations (75 years prior to 13.12.2005) residence & forest dependence is required",
    familyMembersHeading: "3. Family Members Details",
    familyMembersNote: "Include spouse, children, elderly parents and all dependent members residing together.",
    addFamilyMember: "+ Add Family Member",
    remove: "Remove",
    name: "Name",
    relationship: "Relationship",
    age: "Age (Years)",
    dependent: "Dependent",
    
    extentOfLandHeading: "4. Extent of Forest Land Occupied",
    habitationArea: "(a) For Habitation (Area in Ha / Acres)",
    cultivationArea: "(b) For Self-cultivation (Area in Ha / Acres)",
    totalArea: "Total Area Occupied (Max 4 Ha / 10 Acres)",
    khasraNo: "Khasra / Plot / Survey No. (if known)",
    compartmentNo: "Forest Compartment No. / Range",
    boundariesHeading: "Boundaries of the Occupied Forest Land",
    north: "North Boundary",
    south: "South Boundary",
    east: "East Boundary",
    west: "West Boundary",
    
    natureOfClaimHeading: "5. Nature of Claim on Forest Land [Section 3(1)]",
    natureOfClaimIntro: "Select all statutory categories applicable to your occupation and traditional use:",
    evidenceHeading: "6. Evidence in Support of the Claim [Rule 13]",
    evidenceIntro: "Select available documentary / physical evidence and specify brief reference details:",
    otherInfoHeading: "7. Any Other Information / Customary Background",
    signatureHeading: "8. Signature / Thumb Impression of Claimant(s)",
    signatureBlankNote: "Official signature box is preserved blank in the generated PDF for physical signature/thumb impression before Gram Sabha submission.",
    dateAndPlace: "Date & Place of Filing",
    date: "Date",
    place: "Place",
    
    formBCommunityHeading: "Community & Gram Sabha Identification",
    formBCommunityDesc: "Claim on behalf of Gram Sabha / Forest Dwelling Community for shared customary forest rights.",
    formBClaimTypesHeading: "Statutory Categories of Community Rights [Section 3(1)]",
    formBClaimTypesNote: "Check all collective rights traditionally enjoyed by the community:",
    
    formCCfrHeading: "Community Forest Resource (CFR) Area Details",
    formCCfrDesc: "Claim for recognition of traditional customary boundary of forest resource for protection, regeneration and management under Sec 3(1)(i).",
    formCManagementHeading: "Customary Management & Protection Practices",
    frcMembersHeading: "Forest Rights Committee (FRC) & Gram Sabha Signatories",
    
    docsChecklistTitle: "Supporting Documents Envelope",
    docsChecklistDesc: "Checklist of documents to attach with the printed claim form when submitting to Gram Sabha / FRC.",
    uploadDocumentNote: "Supporting files uploaded here are saved for your personal record and document checklist. They are held in a separate envelope to keep the statutory claim form clean.",
    faqTitle: "Frequently Asked Questions & Legal Guidelines",

    frcLettersTitle: "FRC Official Letter & Notice Formats",
    frcLettersSubtitle: "Official correspondence templates for Forest Rights Committee & Gram Sabha (Notices, Panchnama, Resolutions & Forwarding letters)",
    claimsRegisterTitle: "FRA Claims Record Registry",
    claimsRegisterSubtitle: "Central digital register tracking all submitted Individual (Form A), Community (Form B) & CFR (Form C) claims",
    helpDeskTitle: "FRA Citizen & FRC Help Desk",
    helpDeskSubtitle: "Direct telephone and WhatsApp helpline for form filling, evidence checklist & FRC verification support",
    helpDeskMobile1: "7006824399",
    helpDeskMobile2: "9797504466",
    helpDeskCall: "Call Help Desk",
    helpDeskWhatsApp: "WhatsApp Support",
    addRecordToRegister: "Record in Registry",
    recordSuccessToast: "Claim record saved to Central FRA Registry successfully!",
    autoSaved: "Auto-saved",
    saving: "Saving changes...",
    autoSavedDesc: "All changes automatically saved to local storage",
    justNow: "Just now",
    mobileDownloadPdf: "Download PDF (Mobile)",
    mobilePdfModalTitle: "Mobile PDF Generator & Downloader",
    mobilePdfModalSubtitle: "Optimized high-compatibility PDF generation for mobile phones and tablets",
    preparingMobilePdf: "Preparing official prescribed A4 layout...",
    mobilePdfReady: "Your official PDF is ready!",
    mobileShareBtn: "Share / Save via Mobile",
    mobileDirectDownloadBtn: "Download PDF to Device",
    mobileOpenInTabBtn: "Open PDF in Browser",
    previewBeforeDownload: "Preview before Download",
    previewBeforeDownloadDesc: "Verify statutory layout and details before generating PDF",
    confirmAndDownloadPdf: "Confirm & Download PDF",
    previewLayoutTab: "Preview Layout",
    downloadShareTab: "Download & Share",
    layoutVerified: "Gazette A4 Layout Verified",
    fitToScreen: "Fit",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    directA4Print: "Direct A4 Print",

    claimSavedSuccess: "Claim saved successfully.",
    claimSaveFailed: "Unable to save. Please try again.",
    claimDeletedSuccess: "Claim deleted successfully.",
    loadingData: "Loading portal data...",
    save: "Save",
    cancel: "Cancel",
    confirm: "Confirm",
    close: "Close"
  },
  hi: {
    siteTitle: "वन अधिकार अधिनियम (FRA) आधिकारिक प्रपत्र पोर्टल",
    siteSubtitle: "नागरिकों, ग्राम सभाओं एवं वन अधिकार समितियों के लिए आधिकारिक विहित प्रारूप में प्रपत्र पूर्ति और उच्च गुणवत्ता पीडीएफ जनरेटर",
    officialGazetteTag: "वन अधिकार नियम 2008 एवं संशोधन नियम 2012 के तहत विहित (जनजातीय कार्य मंत्रालय, भारत सरकार)",
    language: "भाषा",
    welcome: "स्वागत है",
    welcomeUser: "{name} जी, आपका स्वागत है",
    myProfile: "मेरी प्रोफ़ाइल",
    logout: "लॉगआउट",
    logoutConfirm: "क्या आप निश्चित रूप से पोर्टल से लॉगआउट करना चाहते हैं?",

    navMainPortal: "मुख्य पोर्टल",
    navDashboard: "डैशबोर्ड",
    navFraForms: "विहित FRA प्रपत्र",
    navFormA: "प्रपत्र 'क' — व्यक्तिगत अधिकार (IFR)",
    navFormB: "प्रपत्र 'ख' — सामुदायिक अधिकार (CR)",
    navFormC: "प्रपत्र 'ग' — CFR संसाधन क्षेत्र",
    navClaimsAndRecords: "दावे एवं रिकॉर्ड",
    navDrafts: "मेरे ड्राफ्ट व सहेजे गए दावे",
    navClaimsRegister: "दावा पंजी एवं रिकॉर्ड बुक",
    navDocsAndReports: "दस्तावेज व रिपोर्ट",
    navDocuments: "मेरे दस्तावेज व पीडीएफ",
    navFrcLetters: "FRC आधिकारिक नोटिस व पत्र",
    navReports: "विधिक रिपोर्ट व आंकड़े",
    navInfoAndHelp: "जानकारी व सहायता",
    navFraGuide: "FRA अधिनियम व विधिक मार्गदर्शिका",
    navHelpDesk: "सहायता केंद्र व निर्देश",
    navToolsAndAudit: "टूल्स व ऑडिट",
    navAiAssistant: "एआई सहायक",
    navActivityLog: "गतिविधि लॉग व ऑडिट ट्रेल",
    navSettings: "पोर्टल सेटिंग्स",
    navAdminPanel: "एडमिन पैनल",
    navAccount: "खाता",

    heroWelcomeBadge: "विहित प्रपत्र जनरेटर • वन अधिकार अधिनियम, 2006",
    heroTitle: "वन अधिकार आधिकारिक दावा एवं रिकॉर्ड प्रणाली",
    heroDescription: "दावेदार रिकॉर्ड प्रबंधित करें, आधिकारिक FRA प्रपत्र भरें, ड्राफ्ट सहेजें और एक ही स्थान से उच्च गुणवत्ता राजपत्र-अनुरूप पीडीएफ दस्तावेज तैयार करें।",
    newClaim: "नया दावा",
    myClaims: "मेरे दावे",
    statTotalClaimants: "कुल दावेदार",
    statActiveDrafts: "सहेजे गए ड्राफ्ट",
    statCompletedClaims: "पूर्ण दावे",
    statGeneratedPdfs: "तैयार पीडीएफ",
    quickFillForms: "विहित FRA प्रपत्र प्रारूप",
    quickFillDesc: "आधिकारिक राजपत्र लेआउट में भरना शुरू करने के लिए प्रपत्र का चयन करें",
    recentClaimantsHeading: "दावेदार रिकॉर्ड एवं डॉजियर रजिस्टर",
    recentClaimantsDesc: "अपने अधिकार क्षेत्र के सभी पंजीकृत दावेदारों के रिकॉर्ड खोजें, देखें, प्रबंधित करें और ड्राफ्ट जारी रखें",
    searchPlaceholder: "दावेदार का नाम, पिता/पति का नाम, ग्राम या मोबाइल से खोजें...",
    filterAll: "सभी रिकॉर्ड",
    filterActive: "सक्रिय",
    filterArchived: "अभिलेखागार",
    filterCompleted: "पूर्ण",
    filterDraft: "ड्राफ्ट",
    sortByDate: "दिनांक अनुसार",
    sortByName: "नाम अनुसार",
    registerClaimantBtn: "+ नया दावेदार पंजीकृत करें",
    noClaimantsFound: "आपकी खोज के अनुसार कोई दावेदार रिकॉर्ड नहीं मिला।",
    noClaimantsPrompt: "आरंभ करने के लिए नया दावेदार पंजीकृत करें या फ़िल्टर साफ़ करें।",
    actions: "कार्रवाई",
    openForm: "प्रपत्र खोलें",
    editClaimant: "विवरण संपादित करें",
    archiveClaimant: "आर्काइव करें",
    deleteClaimant: "हटाएं",

    selectForm: "प्रपत्र चुनें",
    fillOnline: "ऑनलाइन प्रपत्र भरें",
    previewAndDownload: "पूर्वावलोकन एवं पीडीएफ",
    printPdf: "प्रपत्र प्रिंट करें",
    saveDraft: "ड्राफ्ट सहेजें",
    loadDraft: "सहेजे गए ड्राफ्ट",
    sampleDemo: "सत्यापित नमूना लोड करें",
    clearForm: "प्रपत्र रीसेट करें",
    editForm: "प्रपत्र संपादित करें",
    backToSelection: "प्रपत्र बदलें",
    continueToPreview: "जांचें एवं आधिकारिक पीडीएफ बनाएं",
    downloadOfficialPdf: "आधिकारिक A4 पीडीएफ डाउनलोड करें",
    printOfficialForm: "विहित प्रारूप प्रिंट करें",
    validationCheck: "प्रपत्र पूर्णता सत्यापन",
    formStatusComplete: "सभी अनिवार्य विधिक प्रविष्टियां पूर्ण हैं।",
    formStatusIncomplete: "आधिकारिक पीडीएफ डाउनलोड करने से पूर्व कृपया नीचे चिन्हित आवश्यक प्रविष्टियां पूरी करें।",
    requiredFields: "अनिवार्य विहित प्रविष्टियां",
    supportingDocuments: "संलग्नक दस्तावेज मार्गदर्शिका",
    adminVerification: "विधिक स्रोत एवं संस्करण",
    legalDisclaimerTitle: "विधिक प्रक्रिया अस्वीकरण",
    legalDisclaimerBody: "यह पोर्टल केवल आधिकारिक विहित FRA दावा प्रपत्रों को डिजिटल रूप से भरने में सहायता करता है। यह किसी दावे को स्वतः स्वीकृत या पात्र घोषित नहीं करता। अंतिम दावा प्रिंट एवं हस्ताक्षरित कर संबंधित ग्राम सभा / वन अधिकार समिति (FRC) को अधिनियम की विहित प्रक्रिया के अनुसार ही जमा करना होगा।",
    noSubmissionNotice: "सुरक्षित प्रपत्र जनरेटर: आपका डेटा सीधे ब्राउज़र में प्रोसेस होकर आधिकारिक सरकारी प्रारूप में तैयार होता है।",
    officialWordingNote: "जनजातीय कार्य मंत्रालय द्वारा अधिसूचित 100% मूल विधिक संरचना, धाराएं, अनुक्रमांक एवं बॉक्स प्रारूप को पूरी तरह सुरक्षित रखता है।",

    formATitle: "प्रपत्र 'क' (FORM A) — व्यक्तिगत वन अधिकार (IFR)",
    formASubtitle: "वन भूमि के अधिकारों के लिए दावा प्रपत्र [देखें नियम 11(1) एवं धारा 3(1)(क), (ग), (घ), (च), (छ), (ज), (ड) तथा 4(1)]",
    formBTitle: "प्रपत्र 'ख' (FORM B) — सामुदायिक वन अधिकार (CR)",
    formBSubtitle: "सामुदायिक अधिकारों के लिए दावा प्रपत्र [देखें नियम 11(1) एवं धारा 3(1)(ख) से (ड) तथा 4(1)]",
    formCTitle: "प्रपत्र 'ग' (FORM C) — सामुदायिक वन संसाधन अधिकार (CFR)",
    formCSubtitle: "सामुदायिक वन संसाधन के अधिकारों के लिए दावा प्रपत्र [देखें नियम 11(2क) एवं धारा 3(1)(झ) / संशोधन नियम 2012]",

    claimantDetailsHeading: "1. दावेदार(रों) एवं निवास का विवरण",
    nameOfClaimant: "दावेदार(रों) का नाम",
    spouseName: "पति / पत्नी का नाम",
    fatherMotherName: "माता / पिता का नाम",
    address: "स्थायी पता / टोला / पारा",
    village: "ग्राम",
    gramPanchayat: "ग्राम पंचायत",
    tehsil: "तहसील / तालुका / ब्लॉक",
    district: "जिला",
    state: "राज्य",
    pinCode: "पिन कोड",
    categoryHeading: "2. वन निवासी श्रेणी की स्थिति",
    stQuestion: "(क) क्या अनुसूचित जनजाति (ST) हैं?:",
    otfdQuestion: "(ख) क्या अन्य पारंपरिक वन निवासी (OTFD) हैं?:",
    yes: "हाँ",
    no: "नहीं",
    stCertificateHelp: "अनुसूचित जनजाति जाति प्रमाण पत्र की प्रति संलग्न करें",
    otfd75YearsHelp: "यदि हाँ, तो 13.12.2005 से पूर्व 3 पीढ़ियों (75 वर्ष) से निरंतर निवास का प्रमाण आवश्यक है",
    familyMembersHeading: "3. परिवार के अन्य सदस्यों का विवरण",
    familyMembersNote: "साथ रहने वाले पति/पत्नी, बच्चे, बुजुर्ग माता-पिता व सभी आश्रित सदस्यों को शामिल करें।",
    addFamilyMember: "+ सदस्य जोड़ें",
    remove: "हटाएं",
    name: "नाम",
    relationship: "नाता / संबंध",
    age: "आयु (वर्ष)",
    dependent: "आश्रित",
    
    extentOfLandHeading: "4. अधिगृहीत वन भूमि का विस्तार",
    habitationArea: "(क) आवास हेतु (क्षेत्रफल हेक्टेयर / एकड़)",
    cultivationArea: "(ख) स्वयं काश्तकारी/खेती हेतु (क्षेत्रफल)",
    totalArea: "कुल अधिगृहीत क्षेत्रफल (अधिकतम 4 हेक्टेयर)",
    khasraNo: "खसरा / प्लाट / सर्वे क्रमांक (यदि ज्ञात हो)",
    compartmentNo: "वन कक्ष क्रमांक (Compartment No.) / परिक्षेत्र",
    boundariesHeading: "अधिगृहीत वन भूमि की चौहद्दी (सीमाएं)",
    north: "उत्तर सीमा",
    south: "दक्षिण सीमा",
    east: "पूर्व सीमा",
    west: "पश्चिम सीमा",
    
    natureOfClaimHeading: "5. वन भूमि पर दावे की प्रकृति [धारा 3(1)]",
    natureOfClaimIntro: "अपने पारंपरिक उपयोग व कब्जे के अनुसार लागू विधिक विकल्पों का चयन करें:",
    evidenceHeading: "6. दावे के समर्थन में साक्ष्य [नियम 13]",
    evidenceIntro: "उपलब्ध दस्तावेजी/भौतिक साक्ष्यों को चुनें तथा संक्षिप्त विवरण दर्ज करें:",
    otherInfoHeading: "7. कोई अन्य पारंपरिक जानकारी / पृष्ठभूमि",
    signatureHeading: "8. दावेदार(रों) के हस्ताक्षर / अंगूठे का निशान",
    signatureBlankNote: "ग्राम सभा में जमा करने से पहले भौतिक हस्ताक्षर/अंगूठा लगाने के लिए आधिकारिक बॉक्स खाली रखा गया है।",
    dateAndPlace: "दावा प्रस्तुत करने का स्थान व दिनांक",
    date: "दिनांक",
    place: "स्थान",
    
    formBCommunityHeading: "सामुदायिक एवं ग्राम सभा पहचान",
    formBCommunityDesc: "साझा पारंपरिक वन अधिकारों हेतु ग्राम सभा / वन निवासी समुदाय की ओर से दावा।",
    formBClaimTypesHeading: "सामुदायिक अधिकारों की विधिक श्रेणियां [धारा 3(1)]",
    formBClaimTypesNote: "समुदाय द्वारा पारंपरिक रूप से उपभोग किए जाने वाले सभी अधिकारों को चिन्हित करें:",
    
    formCCfrHeading: "सामुदायिक वन संसाधन (CFR) क्षेत्र का विवरण",
    formCCfrDesc: "धारा 3(1)(झ) के तहत संरक्षण, पुनरुद्धार और प्रबंधन हेतु पारंपरिक सीमा का दावा।",
    formCManagementHeading: "पारंपरिक प्रबंधन एवं संरक्षण पद्धतियां",
    frcMembersHeading: "वन अधिकार समिति (FRC) एवं ग्राम सभा हस्ताक्षरकर्ता",
    
    docsChecklistTitle: "संलग्नक दस्तावेज लिफाफा (Checklist)",
    docsChecklistDesc: "ग्राम सभा / FRC को फॉर्म जमा करते समय संलग्न किए जाने वाले दस्तावेजों की सूची।",
    uploadDocumentNote: "यहाँ अपलोड किए गए दस्तावेज आपके रिकॉर्ड के लिए हैं, ताकि मूल सरकारी फॉर्म की विधिक संरचना प्रभावित न हो।",
    faqTitle: "अक्सर पूछे जाने वाले प्रश्न एवं विधिक मार्गदर्शिका",

    frcLettersTitle: "FRC आधिकारिक पत्र व नोटिस प्रारूप",
    frcLettersSubtitle: "वन अधिकार समिति एवं ग्राम सभा हेतु विहित पत्र प्रारूप (सत्यापन नोटिस, मौका पंचनामा, ग्राम सभा प्रस्ताव व प्रेषण पत्र)",
    claimsRegisterTitle: "FRA दावा पंजी व रिकॉर्ड रजिस्टर",
    claimsRegisterSubtitle: "भरे व जमा किए गए सभी व्यक्तिगत (फॉर्म A), सामुदायिक (फॉर्म B) व CFR (फॉर्म C) दावों का केंद्रीय डिजिटल रिकॉर्ड",
    helpDeskTitle: "FRA नागरिक व FRC सहायता केंद्र",
    helpDeskSubtitle: "फॉर्म भरने, स्थलीय सत्यापन, साक्ष्य सूची व FRC प्रक्रिया में त्वरित फोन एवं व्हाट्सएप सहायता",
    helpDeskMobile1: "7006824399",
    helpDeskMobile2: "9797504466",
    helpDeskCall: "कॉल सहायता केंद्र",
    helpDeskWhatsApp: "व्हाट्सएप सहायता",
    addRecordToRegister: "पंजी में रिकॉर्ड दर्ज करें",
    recordSuccessToast: "दावा रिकॉर्ड केंद्रीय FRA पंजी में सफलतापूर्वक दर्ज कर लिया गया है!",
    autoSaved: "स्वतः सहेजा गया (Auto-saved)",
    saving: "सहेजा जा रहा है...",
    autoSavedDesc: "सभी परिवर्तन स्थानीय स्टोरेज में सुरक्षित रूप से सहेजे गए हैं",
    justNow: "अभी",
    mobileDownloadPdf: "पीडीएफ डाउनलोड (Mobile PDF)",
    mobilePdfModalTitle: "मोबाइल पीडीएफ जनरेटर एवं डाउनलोडर",
    mobilePdfModalSubtitle: "मोबाइल फोन और टैबलेट के लिए अनुकूलित उच्च संगतता पीडीएफ जनरेटर",
    preparingMobilePdf: "आधिकारिक विहित A4 प्रारूप तैयार किया जा रहा है...",
    mobilePdfReady: "आपका आधिकारिक पीडीएफ तैयार है!",
    mobileShareBtn: "मोबाइल शेयर / सेव करें (WhatsApp / Drive)",
    mobileDirectDownloadBtn: "डिवाइस में पीडीएफ डाउनलोड करें",
    mobileOpenInTabBtn: "ब्राउज़र में खोलें",
    previewBeforeDownload: "डाउनलोड से पहले पूर्वावलोकन",
    previewBeforeDownloadDesc: "अंतिम पीडीएफ बनाने से पहले विहित प्रारूप और प्रविष्टियां जांचें",
    confirmAndDownloadPdf: "पुष्टि करें और पीडीएफ डाउनलोड करें",
    previewLayoutTab: "प्रारूप पूर्वावलोकन",
    downloadShareTab: "डाउनलोड एवं शेयर",
    layoutVerified: "राजपत्र A4 प्रारूप सत्यापित",
    fitToScreen: "फ़िट",
    zoomIn: "बड़ा करें",
    zoomOut: "छोटा करें",
    directA4Print: "सीधा A4 प्रिंट करें",

    claimSavedSuccess: "दावा सफलतापूर्वक सहेजा गया।",
    claimSaveFailed: "सहेजने में असमर्थ। कृपया पुनः प्रयास करें।",
    claimDeletedSuccess: "दावा सफलतापूर्वक हटा दिया गया।",
    loadingData: "पोर्टल डेटा लोड हो रहा है...",
    save: "सहेजें",
    cancel: "रद्द करें",
    confirm: "पुष्टि करें",
    close: "बंद करें"
  },
  ur: {
    siteTitle: "فارسٹ رائٹس ایکٹ (FRA) سرکاری کلیم فارم پورٹل",
    siteSubtitle: "شہریوں، گرام سبھاؤں اور فارسٹ رائٹس کمیٹیوں کے لیے باضابطہ سرکاری فارمیٹ میں فارم بھرنے اور پی ڈی ایف جنریٹر کا پورٹل",
    officialGazetteTag: "ایف آر اے رولز 2008 اور ترمیمی رولز 2012 کے تحت تجویز کردہ (وزارت امور قبائلی، حکومت ہند)",
    language: "زبان",
    welcome: "خوش آمدید",
    welcomeUser: "{name} صاحب، خوش آمدید",
    myProfile: "میری پروفائل",
    logout: "لاگ آؤٹ",
    logoutConfirm: "کیا آپ واقعی پورٹل سے لاگ آؤٹ کرنا چاہتے ہیں؟",

    navMainPortal: "مرکزی پورٹل",
    navDashboard: "ڈیش بورڈ",
    navFraForms: "سرکاری ایف آر اے فارم",
    navFormA: "فارم الف — انفرادی حقوق (IFR)",
    navFormB: "فارم ب — اجتماعی حقوق (CR)",
    navFormC: "فارم ج — سی ایف آر ریسورس ایریا",
    navClaimsAndRecords: "دعوے اور ریکارڈز",
    navDrafts: "میرے مسودات اور دعوے",
    navClaimsRegister: "کلیمز رجسٹر و ریکارڈ بک",
    navDocsAndReports: "دستاویزات اور رپورٹس",
    navDocuments: "میری دستاویزات اور پی ڈی ایف",
    navFrcLetters: "ایف آر سی سرکاری نوٹسز و خطوط",
    navReports: "قانونی رپورٹس و اعدادوشمار",
    navInfoAndHelp: "معلومات اور رہنمائی",
    navFraGuide: "ایف آر اے ایکٹ اور رہنما کتابچہ",
    navHelpDesk: "ہیلپ ڈیسک اور ہدایات",
    navToolsAndAudit: "ٹولز اور آڈٹ",
    navAiAssistant: "اے آئی اسسٹنٹ",
    navActivityLog: "سرگرمی لاگ اور آڈٹ ٹریل",
    navSettings: "پورٹل سیٹنگز",
    navAdminPanel: "ایڈمن پینل",
    navAccount: "اکاؤنٹ",

    heroWelcomeBadge: "باضابطہ فارم جنریٹر • فارسٹ رائٹس ایکٹ، 2006",
    heroTitle: "حقوق جنگلات سرکاری کلیم و ریکارڈ سسٹم",
    heroDescription: "دعویدار ریکارڈز کا انتظام کریں، باضابطہ ایف آر اے فارم پر کریں، مسودات محفوظ کریں اور سرکاری گزٹ کے مطابق معیاری پی ڈی ایف حاصل کریں۔",
    newClaim: "نیا دعویٰ",
    myClaims: "میرے دعوے",
    statTotalClaimants: "کل دعویداران",
    statActiveDrafts: "محفوظ شدہ مسودات",
    statCompletedClaims: "مکمل شدہ دعوے",
    statGeneratedPdfs: "تیار کردہ پی ڈی ایف",
    quickFillForms: "باضابطہ ایف آر اے فارم فارمیٹس",
    quickFillDesc: "سرکاری گزٹ لے آؤٹ میں پر کرنے کے لیے فارم کا انتخاب کریں",
    recentClaimantsHeading: "دعویداران ریکارڈ و ڈوزیئر رجسٹر",
    recentClaimantsDesc: "اپنے علاقے کے تمام رجسٹرڈ دعویداروں کے ریکارڈ تلاش کریں، دیکھیں اور جاری رکھیں",
    searchPlaceholder: "دعویدار کا نام، والد/شوہر کا نام، گاؤں یا موبائل نمبر سے تلاش کریں...",
    filterAll: "تمام ریکارڈز",
    filterActive: "فعال",
    filterArchived: "محفوظ شدہ",
    filterCompleted: "مکمل شدہ",
    filterDraft: "مسودہ",
    sortByDate: "تاریخ کے لحاظ سے",
    sortByName: "نام کے لحاظ سے",
    registerClaimantBtn: "+ نیا دعویدار رجسٹر کریں",
    noClaimantsFound: "آپ کی تلاش کے مطابق کوئی دعویدار ریکارڈ نہیں ملا۔",
    noClaimantsPrompt: "شروع کرنے کے لیے نیا دعویدار رجسٹر کریں یا فلٹر صاف کریں۔",
    actions: "کارروائی",
    openForm: "فارم کھولیں",
    editClaimant: "تفصیلات میں ترمیم",
    archiveClaimant: "آرکائیو کریں",
    deleteClaimant: "حذف کریں",

    selectForm: "فارم منتخب کریں",
    fillOnline: "آن لائن فارم بھریں",
    previewAndDownload: "پیش منظر اور پی ڈی ایف",
    printPdf: "فارم پرنٹ کریں",
    saveDraft: "مسودہ محفوظ کریں",
    loadDraft: "محفوظ شدہ ڈرافٹس",
    sampleDemo: "تصدیق شدہ نمونہ لوڈ کریں",
    clearForm: "فارم ری سیٹ کریں",
    editForm: "فارم میں ترمیم کریں",
    backToSelection: "فارم تبدیل کریں",
    continueToPreview: "جائزہ لیں اور پی ڈی ایف بنائیں",
    downloadOfficialPdf: "سرکاری A4 پی ڈی ایف ڈاؤن لوڈ کریں",
    printOfficialForm: "باضابطہ لے آؤٹ پرنٹ کریں",
    validationCheck: "فارم کی تکمیل کی جانچ",
    formStatusComplete: "تمام لازمی قانونی خانے مکمل ہیں۔",
    formStatusIncomplete: "سرکاری پی ڈی ایف ڈاؤن لوڈ کرنے سے پہلے برائے مہربانی درج ذیل ضروری خانے مکمل کریں۔",
    requiredFields: "لازمی قانونی خانے",
    supportingDocuments: "معاون دستاویزات گائیڈ",
    adminVerification: "قانونی ماخذ اور ورژن",
    legalDisclaimerTitle: "قانونی طریقہ کار کی وضاحت",
    legalDisclaimerBody: "یہ پورٹل شہریوں کو مقررہ سرکاری فارمیٹ میں کلیم فارم بھرنے میں مدد کرتا ہے۔ یہ خود بخود دعویٰ منظور نہیں کرتا۔ پرنٹ شدہ اور دستخط شدہ فارم کو قانون کے مطابق متعلقہ گرام سبھا / ایف آر سی میں جمع کرانا ہوگا۔",
    noSubmissionNotice: "محفوظ فارم جنریٹر: آپ کا ڈیٹا براہ راست آپ کے براؤزر میں پروسیس ہو کر سرکاری فارمیٹ میں تیار ہوتا ہے۔",
    officialWordingNote: "وزارت کی طرف سے مقرر کردہ 100٪ اصلی قانونی متن، دفعات اور فارمیٹ کو محفوظ رکھتا ہے۔",

    formATitle: "فارم الف (FORM A) — انفرادی حقوق جنگلات (IFR)",
    formASubtitle: "اراضی جنگلات کے حقوق کے لیے کلیم فارم [رول 11(1) اور ایکٹ کی دفعہ 3(1)]",
    formBTitle: "فارم ب (FORM B) — اجتماعی / کمیونٹی حقوق (CR)",
    formBSubtitle: "کمیونٹی حقوق کے لیے کلیم فارم [رول 11(1) اور دفعہ 3(1)]",
    formCTitle: "فارم ج (FORM C) — کمیونٹی فارسٹ ریسورس (CFR)",
    formCSubtitle: "کمیونٹی فارسٹ ریسورس کے حقوق کے لیے کلیم فارم [رول 11(2A) اور دفعہ 3(1)(i)]",

    claimantDetailsHeading: "1. دعویدار اور رہائش کی تفصیلات",
    nameOfClaimant: "دعویدار کا نام",
    spouseName: "شریک حیات کا نام",
    fatherMotherName: "والد / والدہ کا نام",
    address: "مستقل پتہ / ٹولہ / پاڑہ",
    village: "گاؤں",
    gramPanchayat: "گرام پنچایت",
    tehsil: "تحصیل / تعلقہ / بلاک",
    district: "ضلع",
    state: "ریاست",
    pinCode: "پن کوڈ",
    categoryHeading: "2. جنگلاتی باشندے کا زمرہ",
    stQuestion: "(الف) کیا آپ شیڈولڈ ٹرائب (ST) ہیں؟:",
    otfdQuestion: "(ب) کیا آپ دیگر روایتی جنگلاتی باشندہ (OTFD) ہیں؟:",
    yes: "ہاں",
    no: "نہیں",
    stCertificateHelp: "ایس ٹی سرٹیفکیٹ کی کاپی منسلک کریں",
    otfd75YearsHelp: "اگر ہاں، تو 13.12.2005 سے قبل 3 نسلوں (75 سال) کا ثبوت درکار ہے",
    familyMembersHeading: "3. خاندان کے دیگر افراد کی تفصیلات",
    familyMembersNote: "ساتھ رہنے والے تمام منحصر افراد کو شامل کریں۔",
    addFamilyMember: "+ فرد شامل کریں",
    remove: "ختم کریں",
    name: "نام",
    relationship: "رشتہ",
    age: "عمر (سال)",
    dependent: "منحصر",
    
    extentOfLandHeading: "4. زیر قبضہ جنگلاتی اراضی کا رقبہ",
    habitationArea: "(الف) رہائش کے لیے رقبہ (ہیکٹر / ایکڑ)",
    cultivationArea: "(ب) خود کاشتکاری / کھیتی کے لیے رقبہ",
    totalArea: "کل زیر قبضہ رقبہ (زیادہ سے زیادہ 4 ہیکٹر)",
    khasraNo: "خسرہ / سروے نمبر (اگر معلوم ہو)",
    compartmentNo: "فارسٹ کمپارٹمنٹ نمبر",
    boundariesHeading: "اراضی کی چہار دیواری (حدود)",
    north: "شمالی حد",
    south: "جنوبی حد",
    east: "مشرقی حد",
    west: "مغربی حد",
    
    natureOfClaimHeading: "5. اراضی پر دعوے کی نوعیت [دفعہ 3(1)]",
    natureOfClaimIntro: "اپنے روایتی قبضے اور استعمال کے مطابق لاگو قانونی آپشنز منتخب کریں:",
    evidenceHeading: "6. دعوے کی تائید میں ثبوت و شواہد [رول 13]",
    evidenceIntro: "دستیاب شواہد کا انتخاب کریں اور مختصر تفصیل درج کریں:",
    otherInfoHeading: "7. کوئی دیگر روایتی معلومات",
    signatureHeading: "8. دعویدار کے دستخط / انگوٹھے کا نشان",
    signatureBlankNote: "فارم پرنٹ کرنے کے بعد اصلی دستخط / انگوٹھا لگانے کے لیے خانے کو خالی رکھا گیا ہے۔",
    dateAndPlace: "تاریخ اور مقام",
    date: "تاریخ",
    place: "مقام",
    
    formBCommunityHeading: "کمیونٹی اور گرام سبھا کی شناخت",
    formBCommunityDesc: "مشترکہ روایتی حقوق کے لیے گرام سبھا یا برادری کی جانب سے دعویٰ۔",
    formBClaimTypesHeading: "کمیونٹی حقوق کے قانونی زمرے [دفعہ 3(1)]",
    formBClaimTypesNote: "روایتی طور پر حاصل تمام حقوق کو منتخب کریں:",
    
    formCCfrHeading: "کمیونٹی فارسٹ ریسورس (CFR) کی تفصیلات",
    formCCfrDesc: "حفاظت، بحالی اور انتظام کے لیے روایتی سرحد کا دعویٰ زیر دفعہ 3(1)(i)۔",
    formCManagementHeading: "روایتی انتظام اور تحفظ کے طریقے",
    frcMembersHeading: "فارسٹ رائٹس کمیٹی اور گرام سبھا کے دستخط کنندگان",
    
    docsChecklistTitle: "معاون دستاویزات کی فہرست",
    docsChecklistDesc: "گرام سبھا میں فارم جمع کراتے وقت ساتھ لگائے جانے والے کاغذات۔",
    uploadDocumentNote: "یہاں اپ لوڈ کی گئی فائلیں صرف آپ کے ریکارڈ کے لیے ہیں تاکہ سرکاری فارم بالکل صاف اور اصل رہے。",
    faqTitle: "اکثر پوچھے جانے والے سوالات اور رہنمائی",

    frcLettersTitle: "ایف آر سی آفیشل لیٹر و نوٹس فارمیٹس",
    frcLettersSubtitle: "فارسٹ رائٹس کمیٹی اور گرام سبھا کے لیے باضابطہ نوٹسز، پنچنامہ اور قرارداد کے نمونے",
    claimsRegisterTitle: "ایف آر اے کلیمز ریکارڈ رجسٹر",
    claimsRegisterSubtitle: "تمام جمع شدہ انفرادی، کمیونٹی اور سی ایف آر دعووں کا مرکزی ڈیجیٹل ریکارڈ",
    helpDeskTitle: "ایف آر اے سٹیزن و ایف آر سی ہیلپ ڈیسک",
    helpDeskSubtitle: "فارم بھرنے، فیلڈ تصدیق اور ایف آر سی طریقہ کار کے لیے براہ راست رابطہ",
    helpDeskMobile1: "7006824399",
    helpDeskMobile2: "9797504466",
    helpDeskCall: "براہ راست کال کریں",
    helpDeskWhatsApp: "واٹس ایپ سپورٹ",
    addRecordToRegister: "رجسٹر میں محفوظ کریں",
    recordSuccessToast: "دعویٰ ریکارڈ کامیابی کے ساتھ ایف آر اے رجسٹر میں درج کر لیا گیا ہے!",
    autoSaved: "خودکار محفوظ (Auto-saved)",
    saving: "محفوظ کیا جا رہا ہے...",
    autoSavedDesc: "تمام تبدیلیاں براؤزر کی لوکل میموری میں محفوظ ہیں",
    justNow: "ابھی",
    mobileDownloadPdf: "پی ڈی ایف ڈاؤن لوڈ (Mobile PDF)",
    mobilePdfModalTitle: "موبائل پی ڈی ایف جنریٹر",
    mobilePdfModalSubtitle: "موبائل فونز اور ٹیبلٹس کے لیے موافق پی ڈی ایف ڈاؤن لوڈر",
    preparingMobilePdf: "باضابطہ A4 فارمیٹ تیار کیا جا رہا ہے...",
    mobilePdfReady: "آپ کا سرکاری پی ڈی ایف تیار ہے!",
    mobileShareBtn: "موبائل شیئر / محفوظ کریں (WhatsApp / Drive)",
    mobileDirectDownloadBtn: "ڈیوائس میں محفوظ کریں",
    mobileOpenInTabBtn: "براؤزر میں کھولیں",
    previewBeforeDownload: "ڈاؤن لوڈ سے پہلے پیش منظر",
    previewBeforeDownloadDesc: "حتمی پی ڈی ایف بنانے سے پہلے باضابطہ فارم اور اندراجات کی جانچ کریں",
    confirmAndDownloadPdf: "تصدیق کریں اور پی ڈی ایف ڈاؤن لوڈ کریں",
    previewLayoutTab: "فارم کا پیش منظر",
    downloadShareTab: "ڈاؤن لوڈ و شیئر",
    layoutVerified: "سرکاری A4 فارمیٹ تصدیق شدہ",
    fitToScreen: "فٹ کریں",
    zoomIn: "بڑا کریں",
    zoomOut: "چھوٹا کریں",
    directA4Print: "براہ راست A4 پرنٹ",

    claimSavedSuccess: "دعویٰ کامیابی سے محفوظ کر لیا گیا۔",
    claimSaveFailed: "محفوظ نہیں ہو سکا۔ براہِ کرم دوبارہ کوشش کریں۔",
    claimDeletedSuccess: "دعویٰ کامیابی سے حذف کر دیا گیا۔",
    loadingData: "پورٹل ڈیٹا لوڈ ہو رہا ہے...",
    save: "محفوظ کریں",
    cancel: "منسوخ",
    confirm: "تصدیق کریں",
    close: "بند کریں"
  },
  'roman-ur': {
    siteTitle: "Forest Rights Act (FRA) Official Form Portal",
    siteSubtitle: "Citizens, Gram Sabhas aur Forest Rights Committees ke liye sarkari prescribed format mein form filling aur PDF generator",
    officialGazetteTag: "FRA Rules 2008 aur Amendment Rules 2012 ke tehat manzoor shuda (Ministry of Tribal Affairs, Govt of India)",
    language: "Zaban",
    welcome: "Khush Aamdeed",
    welcomeUser: "Khush aamdeed, {name}",
    myProfile: "Meri Profile",
    logout: "Logout",
    logoutConfirm: "Kya aap sach mein portal se logout karna chahte hain?",

    navMainPortal: "Main Portal",
    navDashboard: "Dashboard",
    navFraForms: "Sarkari FRA Forms",
    navFormA: "Form A — Individual Rights (IFR)",
    navFormB: "Form B — Community Rights (CR)",
    navFormC: "Form C — CFR Resource Area",
    navClaimsAndRecords: "Claims aur Records",
    navDrafts: "Mere Drafts aur Saved Claims",
    navClaimsRegister: "Claims Register aur Record Book",
    navDocsAndReports: "Documents aur Reports",
    navDocuments: "Mere Documents aur PDFs",
    navFrcLetters: "FRC Sarkari Notices aur Letters",
    navReports: "Statutory Reports aur Analytics",
    navInfoAndHelp: "Maloomat aur Madad",
    navFraGuide: "FRA Act aur Statutory Guide",
    navHelpDesk: "Help Desk aur Hidayat",
    navToolsAndAudit: "Tools aur Audit",
    navAiAssistant: "AI Assistant",
    navActivityLog: "Activity Log aur Audit Trail",
    navSettings: "Portal Settings",
    navAdminPanel: "Admin Panel",
    navAccount: "Account",

    heroWelcomeBadge: "Prescribed Form Generator • Forest Rights Act, 2006",
    heroTitle: "Forest Rights Official Claim aur Record System",
    heroDescription: "Apne claimant records manage karein aur save kiye gaye drafts ko dobara jari rakhein. Ek hi jagah se high-quality Gazette compliant PDF generate karein.",
    newClaim: "Naya Daawa",
    myClaims: "Mere Daaway",
    statTotalClaimants: "Kul Claimants",
    statActiveDrafts: "Saved Drafts",
    statCompletedClaims: "Mukammal Claims",
    statGeneratedPdfs: "Generated PDFs",
    quickFillForms: "Prescribed FRA Form Formats",
    quickFillDesc: "Sarkari Gazette layout mein form bharne ke liye form select karein",
    recentClaimantsHeading: "Claimant Records aur Dossier Register",
    recentClaimantsDesc: "Apne ilaqay ke tamam registered claimants ke records dhoondhein, dekhein aur drafts jari rakhein",
    searchPlaceholder: "Claimant ka naam, walid/shohar ka naam, gaon ya mobile number se search karein...",
    filterAll: "Tamam Records",
    filterActive: "Active",
    filterArchived: "Archived",
    filterCompleted: "Mukammal",
    filterDraft: "Draft",
    sortByDate: "Tareekh ke mutabiq",
    sortByName: "Naam ke mutabiq",
    registerClaimantBtn: "+ Naya Claimant Register Karein",
    noClaimantsFound: "Aapki search ke mutabiq koi claimant record nahi mila.",
    noClaimantsPrompt: "Shuru karne ke liye naya claimant register karein ya filter reset karein.",
    actions: "Actions",
    openForm: "Form Kholein",
    editClaimant: "Details Edit Karein",
    archiveClaimant: "Archive Karein",
    deleteClaimant: "Delete Karein",

    selectForm: "Form Select Karein",
    fillOnline: "Online Form Bharein",
    previewAndDownload: "Preview aur PDF",
    printPdf: "Form Print Karein",
    saveDraft: "Mussawada Mehfooz Karein",
    loadDraft: "Saved Drafts",
    sampleDemo: "Sample Data Load Karein",
    clearForm: "Form Reset Karein",
    editForm: "Form Edit Karein",
    backToSelection: "Form Change Karein",
    continueToPreview: "Check Karein aur Official PDF Banayein",
    downloadOfficialPdf: "Official A4 PDF Download Karein",
    printOfficialForm: "Official Layout Print Karein",
    validationCheck: "Form Completion Check",
    formStatusComplete: "Tamam zaroori qanooni khane mukammal hain.",
    formStatusIncomplete: "Official PDF download karne se pehle barah-e-karam neechay diye gaye zaroori khane mukammal karein.",
    requiredFields: "Zaroori Qanooni Khane",
    supportingDocuments: "Supporting Documents Guide",
    adminVerification: "Statutory Source aur Version",
    legalDisclaimerTitle: "Qanooni Tareeqay Ki Wazahat",
    legalDisclaimerBody: "Yeh portal citizens ko sarkari format mein claim form bharne mein madad karta hai. Is se claim khud-ba-khud manzoor nahi hota. Print kiya gaya aur dastakhat shuda form Gram Sabha / FRC mein submit karna lazmi hai.",
    noSubmissionNotice: "Safe Form Generator: Aapka data browser mein hi process ho kar official prescribed format mein tayar hota hai.",
    officialWordingNote: "Ministry ki taraf se tay shuda 100% asal qanooni layout aur sections ko mehfooz rakhta hai.",

    formATitle: "FORM A — Individual Forest Rights (IFR)",
    formASubtitle: "Forest Land Rights ke liye Claim Form [Rule 11(1) aur Sections 3(1)(a)-(m)]",
    formBTitle: "FORM B — Community Rights (CR)",
    formBSubtitle: "Community Rights ke liye Claim Form [Rule 11(1) aur Section 3(1)(b)-(m)]",
    formCTitle: "FORM C — Community Forest Resource (CFR)",
    formCSubtitle: "Community Forest Resource rights ke liye Claim Form [Rule 11(2A) aur Section 3(1)(i)]",

    claimantDetailsHeading: "1. Claimant(s) aur Location Ki Maloomat",
    nameOfClaimant: "Claimant(s) ka Naam",
    spouseName: "Shareek-e-Hayat ka Naam",
    fatherMotherName: "Walid / Walida ka Naam",
    address: "Mustaqil Pata / Mohalla / Tola",
    village: "Gaon",
    gramPanchayat: "Gram Panchayat",
    tehsil: "Tehsil / Block",
    district: "Zila",
    state: "Riyasat",
    pinCode: "PIN Code",
    categoryHeading: "2. Forest Dweller Category Status",
    stQuestion: "(a) Kya aap Scheduled Tribe (ST) hain?:",
    otfdQuestion: "(b) Kya aap Other Traditional Forest Dweller (OTFD) hain?:",
    yes: "Haan",
    no: "Nahi",
    stCertificateHelp: "ST Certificate ki copy sath lagayein",
    otfd75YearsHelp: "Agar Haan, toh 13.12.2005 se pehle 3 naslon (75 saal) ki rehaish ka saboot zaroori hai",
    familyMembersHeading: "3. Khandan Ke Degar Afraad Ki Details",
    familyMembersNote: "Sath rehne walay shareek-e-hayat, bachay, walidain aur dependent afrad ko shamil karein.",
    addFamilyMember: "+ Fard Shamil Karein",
    remove: "Khatam Karein",
    name: "Naam",
    relationship: "Rishta",
    age: "Umar (Saal)",
    dependent: "Inhesar",
    
    extentOfLandHeading: "4. Zer-e-Qabza Forest Land Ka Raqba",
    habitationArea: "(a) Rehaish ke liye Raqba (Hectares / Acres)",
    cultivationArea: "(b) Kashtkari / Kheti ke liye Raqba",
    totalArea: "Kul Raqba (Zyada se zyada 4 Hectares)",
    khasraNo: "Khasra / Plot / Survey No. (agar maloom ho)",
    compartmentNo: "Forest Compartment No. / Beat",
    boundariesHeading: "Zameen Ki Chauhadi (Boundaries)",
    north: "Shimali Had (North)",
    south: "Janoobi Had (South)",
    east: "Mashriqi Had (East)",
    west: "Maghribi Had (West)",
    
    natureOfClaimHeading: "5. Forest Land Par Daway Ki Noiyat [Section 3(1)]",
    natureOfClaimIntro: "Apne qanooni qabzay aur istemal ke mutabiq categories select karein:",
    evidenceHeading: "6. Daway Ki Taeed Mein Saboot [Rule 13]",
    evidenceIntro: "Dastyab documents / physical saboot select karein aur mukhtasar details likhein:",
    otherInfoHeading: "7. Koi Degar Maloomat",
    signatureHeading: "8. Claimant(s) Ke Dastakhat / Angootha",
    signatureBlankNote: "Form print karne ke baad physical sign/thumb lagane ke liye official box khali rakha gaya hai.",
    dateAndPlace: "Tareekh aur Maqam",
    date: "Tareekh",
    place: "Maqam",
    
    formBCommunityHeading: "Community aur Gram Sabha Ki Shanakht",
    formBCommunityDesc: "Mushtarka riwayati haqooq ke liye Gram Sabha ya Community ki taraf se daawa.",
    formBClaimTypesHeading: "Community Rights Ki Qanooni Categories [Section 3(1)]",
    formBClaimTypesNote: "Community ke tamam riwayati haqooq select karein:",
    
    formCCfrHeading: "Community Forest Resource (CFR) Area Details",
    formCCfrDesc: "Hifazat aur intezam ke liye riwayati sarhad ka daawa under Section 3(1)(i).",
    formCManagementHeading: "Riwayati Intezam aur Hifazat Ke Tareeqay",
    frcMembersHeading: "Forest Rights Committee (FRC) aur Gram Sabha Dastakhat",
    
    docsChecklistTitle: "Supporting Documents Checklist",
    docsChecklistDesc: "Gram Sabha / FRC mein form submit karte waqt sath lagaye jane walay documents.",
    uploadDocumentNote: "Yahan upload kiye gaye documents aapke personal record ke liye hain taake original official form bilkul clean rahe.",
    faqTitle: "Aksar Poochay Janay Walay Sawalat aur Hidayat",

    frcLettersTitle: "FRC Official Letter aur Notice Formats",
    frcLettersSubtitle: "Forest Rights Committee aur Gram Sabha ke liye notices, panchnama aur resolution ke official templates",
    claimsRegisterTitle: "FRA Claims Record Registry",
    claimsRegisterSubtitle: "Tamam submit kiye gaye IFR, CR aur CFR claims ka central digital register",
    helpDeskTitle: "FRA Citizen aur FRC Help Desk",
    helpDeskSubtitle: "Form bharne aur FRC verification support ke liye direct helpline",
    helpDeskMobile1: "7006824399",
    helpDeskMobile2: "9797504466",
    helpDeskCall: "Direct Call Karein",
    helpDeskWhatsApp: "WhatsApp Support",
    addRecordToRegister: "Register Mein Save Karein",
    recordSuccessToast: "Claim record kamyabi ke sath FRA register mein save ho gaya!",
    autoSaved: "Auto-saved",
    saving: "Save ho raha hai...",
    autoSavedDesc: "Tamam tabdeeliyan local storage mein mehfooz hain",
    justNow: "Abhi",
    mobileDownloadPdf: "Download PDF (Mobile)",
    mobilePdfModalTitle: "Mobile PDF Generator",
    mobilePdfModalSubtitle: "Mobile phones aur tablets ke liye optimized high-compatibility PDF generator",
    preparingMobilePdf: "Official A4 layout tayar ho raha hai...",
    mobilePdfReady: "Aapka official PDF tayar hai!",
    mobileShareBtn: "Mobile Share / Save Karein",
    mobileDirectDownloadBtn: "Device Mein PDF Download Karein",
    mobileOpenInTabBtn: "Browser Mein Kholein",
    previewBeforeDownload: "Download Se Pehle Preview",
    previewBeforeDownloadDesc: "Final PDF banane se pehle layout aur details check karein",
    confirmAndDownloadPdf: "Confirm Karein aur PDF Download Karein",
    previewLayoutTab: "Preview Layout",
    downloadShareTab: "Download aur Share",
    layoutVerified: "Gazette A4 Layout Verified",
    fitToScreen: "Fit Karein",
    zoomIn: "Bara Karein",
    zoomOut: "Chhota Karein",
    directA4Print: "Direct A4 Print",

    claimSavedSuccess: "Daawa kamyabi se mehfooz kar liya gaya.",
    claimSaveFailed: "Save nahi ho saka. Barah-e-karam dobara koshish karein.",
    claimDeletedSuccess: "Daawa kamyabi se delete kar diya gaya.",
    loadingData: "Portal data load ho raha hai...",
    save: "Mehfooz Karein",
    cancel: "Mansookh",
    confirm: "Tasdeeq Karein",
    close: "Band Karein"
  }
};

/**
 * Universal translation getter with automatic fallback to English
 * Ensures UI never displays `undefined` or raw key names.
 */
export function getTranslation(lang: Language, key: keyof TranslationSchema, params?: Record<string, string>): string {
  const langDict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  let text = langDict[key] || TRANSLATIONS.en[key] || String(key);
  
  if (params) {
    Object.entries(params).forEach(([paramKey, paramVal]) => {
      text = text.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), paramVal);
    });
  }
  return text;
}

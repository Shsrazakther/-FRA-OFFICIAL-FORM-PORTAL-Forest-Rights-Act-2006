export type FormType = 'FORM_A' | 'FORM_B' | 'FORM_C';

export type Language = 'en' | 'hi' | 'ur' | 'roman-ur';

export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  age: string;
  dependent: boolean;
}

export interface LandBoundary {
  north: string;
  south: string;
  east: string;
  west: string;
}

export interface LandExtent {
  habitationArea: string; // in hectares or acres
  cultivationArea: string;
  totalArea: string;
  khasraNo: string;
  compartmentNo: string;
  boundaries: LandBoundary;
}

export interface FormAData {
  id: string;
  formType: 'FORM_A';
  claimantName: string;
  spouseName: string;
  fatherOrMotherName: string;
  address: string;
  village: string;
  gramPanchayat: string;
  tehsil: string;
  district: string;
  state: string;
  pinCode: string;
  
  // Category
  isScheduledTribe: boolean | null; // Yes / No
  stCommunityName: string;
  isOtherTraditionalForestDweller: boolean | null; // Yes / No
  otfdGenerationProofYears: string;
  
  // Family
  familyMembers: FamilyMember[];
  
  // Land Extent & Location
  landExtent: LandExtent;
  
  // Nature of Claim Checkboxes (Sec 3(1) options)
  natureOfClaim: {
    habitation: boolean;
    selfCultivation: boolean;
    disputedLand: boolean;
    disputedLandDetails: string;
    pattasLeasesGrants: boolean;
    pattasLeasesDetails: string;
    rehabilitationLand: boolean;
    rehabilitationDetails: string;
    displacementWithoutCompensation: boolean;
    displacementDetails: string;
    forestVillageLand: boolean;
    forestVillageDetails: string;
    otherTraditionalRights: boolean;
    otherTraditionalRightsDetails: string;
  };
  
  // Evidence in Support
  evidence: {
    govtRecords: boolean;
    govtRecordsDetails: string;
    physicalStructures: boolean;
    physicalStructuresDetails: string;
    elderStatements: boolean;
    elderStatementsDetails: string;
    traditionalStructures: boolean;
    traditionalStructuresDetails: string;
    otherEvidence: boolean;
    otherEvidenceDetails: string;
  };
  
  otherInformation: string;
  dateOfSubmission: string;
  placeOfSubmission: string;
  signatoryName: string;
}

export interface FormBData {
  id: string;
  formType: 'FORM_B';
  communityName: string;
  village: string;
  gramPanchayat: string;
  tehsil: string;
  district: string;
  state: string;
  
  isFDSTCommunity: boolean | null;
  fdstDetails: string;
  isOTFDCommunity: boolean | null;
  otfdDetails: string;
  
  // Community Rights (Sec 3(1)(b)-(m))
  communityRights: {
    nistarRights: boolean; // 3(1)(b)
    nistarDetails: string;
    minorForestProduce: boolean; // 3(1)(c)
    mfpDetails: string;
    waterBodiesAndFishing: boolean; // 3(1)(d)
    waterBodiesDetails: string;
    grazingAndPastoral: boolean; // 3(1)(d)
    grazingDetails: string;
    nomadicAccess: boolean; // 3(1)(d)
    nomadicDetails: string;
    ptgHabitatHabitation: boolean; // 3(1)(e)
    ptgHabitatDetails: string;
    disputedCommunityLand: boolean; // 3(1)(f)
    disputedDetails: string;
    pattasLeasesConversion: boolean; // 3(1)(g)
    pattasDetails: string;
    forestVillageConversion: boolean; // 3(1)(h)
    forestVillageDetails: string;
    communityForestProtection: boolean; // 3(1)(i)
    communityForestProtectionDetails: string;
    customaryStateOrAutonomousLaws: boolean; // 3(1)(j)
    customaryLawsDetails: string;
    biodiversityTraditionalKnowledge: boolean; // 3(1)(k)
    biodiversityDetails: string;
    otherCustomaryRights: boolean; // 3(1)(l)
    otherCustomaryDetails: string;
  };
  
  extentOfAreaClaimed: string;
  boundaries: LandBoundary;
  
  evidence: {
    communityRecords: boolean;
    communityRecordsDetails: string;
    elderVillageStatements: boolean;
    elderStatementsDetails: string;
    physicalSacredSites: boolean;
    physicalSacredSitesDetails: string;
    otherEvidence: boolean;
    otherEvidenceDetails: string;
  };
  
  otherInformation: string;
  dateOfSubmission: string;
  placeOfSubmission: string;
  authorizedRepresentatives: string;
}

export interface FormCData {
  id: string;
  formType: 'FORM_C';
  village: string;
  gramPanchayat: string;
  tehsil: string;
  district: string;
  state: string;
  gramSabhaName: string;
  
  // Description of Community Forest Resource (CFR)
  cfrDescription: {
    boundaries: LandBoundary;
    compartmentNumbers: string;
    khasraSurveyNumbers: string;
    approxAreaHectares: string;
    prominentLandmarks: string;
  };
  
  // Customary Management & Conservation
  managementPractices: {
    protectionConservationDetails: string;
    traditionalRulesRulesFollowed: string;
    keySpeciesAndResourcesProtected: string;
  };
  
  // Evidence in support
  evidence: {
    gramSabhaResolution: boolean;
    gramSabhaResolutionDate: string;
    boundaryMapPrepared: boolean;
    boundaryMapDetails: string;
    nistarGrazingRecords: boolean;
    nistarRecordsDetails: string;
    traditionalCommitteeRecords: boolean;
    committeeRecordsDetails: string;
    physicalEvidenceSacredGroves: boolean;
    physicalEvidenceDetails: string;
    elderTestimonies: boolean;
    elderTestimoniesDetails: string;
    otherEvidence: boolean;
    otherEvidenceDetails: string;
  };
  
  frcMembers: {
    id: string;
    name: string;
    designation: string; // e.g. President FRC, Secretary FRC, Member, Pradhan
  }[];
  
  borderingVillages?: string[];
  
  otherInformation: string;
  dateOfSubmission: string;
  placeOfSubmission: string;
}

export interface AttachedDoc {
  id: string;
  name: string;
  docType: string;
  size: number;
  uploadedAt: string;
  notes: string;
  fileDataUrl?: string;
}

export interface SavedDraft {
  id: string;
  formType: FormType;
  title: string;
  updatedAt: string;
  data: FormAData | FormBData | FormCData;
  supportingDocs?: AttachedDoc[];
}

export interface ValidationError {
  field: string;
  message: {
    en: string;
    hi: string;
    ur: string;
  };
  sectionId?: string;
}

export type ClaimStatus = 
  | 'SUBMITTED_TO_FRC' 
  | 'FIELD_VERIFICATION_SCHEDULED' 
  | 'FIELD_VERIFIED' 
  | 'GRAM_SABHA_APPROVED' 
  | 'FORWARDED_TO_SDLC' 
  | 'DLC_APPROVED_TITLE_ISSUED' 
  | 'UNDER_INQUIRY_MODIFICATION';

export interface ClaimRecord {
  id: string; // e.g. "FRA-2026-A-0101"
  formType: FormType;
  claimantOrCommunityName: string;
  spouseOrRepName?: string;
  category: 'ST' | 'OTFD' | 'COMMUNITY' | 'CFR';
  village: string;
  gramPanchayat: string;
  tehsil: string;
  district: string;
  state: string;
  landArea: string; // e.g. "1.75 Hectares"
  khasraOrCompartment?: string;
  submissionDate: string;
  status: ClaimStatus;
  frcVerificationDate?: string;
  gramSabhaResolutionNo?: string;
  gramSabhaResolutionDate?: string;
  sdlcForwardingDate?: string;
  titlePattaNumber?: string;
  frcRemarks?: string;
  formData: FormAData | FormBData | FormCData;
  supportingDocsCount: number;
}

export interface DocumentIndexItem {
  sNo: number;
  documentName: string;
  documentNameHi?: string;
  documentNameUr?: string;
  description: string;
  descriptionHi?: string;
  descriptionUr?: string;
  pageNo: string;
  isAttached?: boolean;
}

export type FrcLetterType =
  | 'CLAIMANT_ACKNOWLEDGMENT_RECEIPT'
  | 'NOTICE_SITE_VERIFICATION'
  | 'FRC_SPOT_INSPECTION_PANCHNAMA'
  | 'NOTICE_GRAM_SABHA_MEETING'
  | 'GRAM_SABHA_RESOLUTION'
  | 'NOTICE_HEARING_MODIFICATION'
  | 'FORWARDING_LETTER_TO_SDLC'
  | 'FRA_CLAIM_DOCUMENTS_INDEX'
  | 'REQUEST_SPECIAL_GRAM_SABHA'
  | 'FRC_RECOMMENDATION_LETTER';

export interface FrcCommitteeMember {
  id: string;
  name: string;
  designation: string;
}

export interface SdlcClaimant {
  id: string;
  name: string;
  parentage: string;
  caste: string;
  address: string;
  claimType: 'IFR' | 'CFR';
}

export interface FrcLetterData {
  letterType: FrcLetterType;
  letterNo: string;
  date: string;
  gramSabhaName: string;
  village: string;
  gramPanchayat: string;
  tehsil: string;
  district: string;
  state: string;
  
  // Specific Party / Officer Info
  claimantName: string;
  claimantFatherName?: string;
  claimantCategory?: string;
  claimRefNo: string;
  claimType: string;
  landArea: string;
  compartmentKhasraNo: string;
  
  // Meeting / Field Survey Info
  verificationDate: string;
  verificationTime: string;
  venueOrSpot: string;
  forestOfficerNameOrBeat: string;
  revenuePatwariName: string;
  frcPesidentName: string;
  frcSecretaryName: string;
  
  // Resolution / Panchnama specifics
  gramSabhaResolutionNo: string;
  gramSabhaDate: string;
  totalPresentMembers: string;
  approvalRemarks: string;
  sdlcOfficerTitle: string; // e.g. "Sub-Divisional Officer / SDM, Nagri"
  customNotes?: string;

  // Documents Index Specifics
  documentsIndexItems?: DocumentIndexItem[];
  sdlcClaimantsList?: SdlcClaimant[];
  frcCommitteeMembers?: FrcCommitteeMember[];
  claimantPhone?: string;
  claimantSpouseOrFather?: string;
  claimantAddress?: string;
}


// --- DATA MODEL TYPES ---
export interface UserProfile {
  userId: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role?: string;
  status?: string;
  preferredLanguage?: Language;
  createdAt: string;
  lastLogin?: string;
}

export interface Claimant {
  claimantId: string;
  userId: string;
  name: string;
  fatherHusbandName?: string;
  village?: string;
  panchayat?: string;
  tehsil?: string;
  district?: string;
  mobile?: string;
  status: 'ACTIVE' | 'ARCHIVED' | 'COMPLETED' | 'DRAFT';
  createdAt: string;
  updatedAt: string;
}

export interface FraClaim {
  claimId: string;
  claimantId: string;
  userId: string;
  formType: FormType;
  status?: 'DRAFT' | 'COMPLETED';
  formData: string; // JSON string of the form data
  createdAt: string;
  updatedAt: string;
}

export interface UserActivity {
  activityId: string;
  userId: string;
  action: string;
  details?: string;
  timestamp: string;
}

export interface UserDocument {
  docId: string;
  userId: string;
  claimantId?: string;
  claimantName?: string;
  docType: string;
  title: string;
  status?: string;
  createdAt: string;
}

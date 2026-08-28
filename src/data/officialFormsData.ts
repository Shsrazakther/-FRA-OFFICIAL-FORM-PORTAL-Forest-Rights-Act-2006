import { FormAData, FormBData, FormCData } from '../types';

export const OFFICIAL_METADATA = {
  actName: {
    en: "The Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006 (Act No. 2 of 2007)",
    hi: "अनुसूचित जनजाति और अन्य पारंपरिक वन निवासी (वन अधिकारों की मान्यता) अधिनियम, 2006 (2007 का अधिनियम संख्या 2)",
    ur: "شیڈولڈ ٹرائبز اور دیگر روایتی جنگلاتی باشندوں (حقوق جنگلات کی تسلیم شدگی) ایکٹ، 2006"
  },
  rulesRef: {
    en: "FRA Rules, 2008 (Notified on 01.01.2008) & FRA Amendment Rules, 2012 (Notified on 06.09.2012)",
    hi: "वन अधिकार नियम, 2008 (अधिसूचना 01.01.2008) एवं वन अधिकार संशोधन नियम, 2012 (अधिसूचना 06.09.2012)",
    ur: "ایف آر اے رولز، 2008 اور ایف آر اے ترمیمی رولز، 2012"
  },
  ministry: {
    en: "Ministry of Tribal Affairs, Government of India",
    hi: "जनजातीय कार्य मंत्रालय, भारत सरकार",
    ur: "وزارت امور قبائلی، حکومت ہند"
  },
  sourcePortalUrl: "https://tribal.nic.in/FRA.aspx",
  lastVerifiedDate: "August 2026",
  versionCode: "MoTA/FRA-Statutory-v2.4"
};

export const DEFAULT_FORMA_DATA: FormAData = {
  id: 'forma-default',
  formType: 'FORM_A',
  claimantName: '',
  spouseName: '',
  fatherOrMotherName: '',
  address: '',
  village: '',
  gramPanchayat: '',
  tehsil: '',
  district: '',
  state: '',
  pinCode: '',
  isScheduledTribe: null,
  stCommunityName: '',
  isOtherTraditionalForestDweller: null,
  otfdGenerationProofYears: '',
  familyMembers: [
    { id: 'fam-1', name: '', relationship: '', age: '', dependent: true }
  ],
  landExtent: {
    habitationArea: '',
    cultivationArea: '',
    totalArea: '',
    khasraNo: '',
    compartmentNo: '',
    boundaries: {
      north: '',
      south: '',
      east: '',
      west: ''
    }
  },
  natureOfClaim: {
    habitation: true,
    selfCultivation: true,
    disputedLand: false,
    disputedLandDetails: '',
    pattasLeasesGrants: false,
    pattasLeasesDetails: '',
    rehabilitationLand: false,
    rehabilitationDetails: '',
    displacementWithoutCompensation: false,
    displacementDetails: '',
    forestVillageLand: false,
    forestVillageDetails: '',
    otherTraditionalRights: false,
    otherTraditionalRightsDetails: ''
  },
  evidence: {
    govtRecords: false,
    govtRecordsDetails: '',
    physicalStructures: false,
    physicalStructuresDetails: '',
    elderStatements: false,
    elderStatementsDetails: '',
    traditionalStructures: false,
    traditionalStructuresDetails: '',
    otherEvidence: false,
    otherEvidenceDetails: ''
  },
  otherInformation: '',
  dateOfSubmission: new Date().toISOString().split('T')[0],
  placeOfSubmission: '',
  signatoryName: ''
};

export const DEFAULT_FORMB_DATA: FormBData = {
  id: 'formb-default',
  formType: 'FORM_B',
  communityName: '',
  village: '',
  gramPanchayat: '',
  tehsil: '',
  district: '',
  state: '',
  isFDSTCommunity: null,
  fdstDetails: '',
  isOTFDCommunity: null,
  otfdDetails: '',
  communityRights: {
    nistarRights: true,
    nistarDetails: '',
    minorForestProduce: true,
    mfpDetails: '',
    waterBodiesAndFishing: false,
    waterBodiesDetails: '',
    grazingAndPastoral: true,
    grazingDetails: '',
    nomadicAccess: false,
    nomadicDetails: '',
    ptgHabitatHabitation: false,
    ptgHabitatDetails: '',
    disputedCommunityLand: false,
    disputedDetails: '',
    pattasLeasesConversion: false,
    pattasDetails: '',
    forestVillageConversion: false,
    forestVillageDetails: '',
    communityForestProtection: true,
    communityForestProtectionDetails: '',
    customaryStateOrAutonomousLaws: false,
    customaryLawsDetails: '',
    biodiversityTraditionalKnowledge: false,
    biodiversityDetails: '',
    otherCustomaryRights: false,
    otherCustomaryDetails: ''
  },
  extentOfAreaClaimed: '',
  boundaries: {
    north: '',
    south: '',
    east: '',
    west: ''
  },
  evidence: {
    communityRecords: false,
    communityRecordsDetails: '',
    elderVillageStatements: false,
    elderStatementsDetails: '',
    physicalSacredSites: false,
    physicalSacredSitesDetails: '',
    otherEvidence: false,
    otherEvidenceDetails: ''
  },
  otherInformation: '',
  dateOfSubmission: new Date().toISOString().split('T')[0],
  placeOfSubmission: '',
  authorizedRepresentatives: ''
};

export const DEFAULT_FORMC_DATA: FormCData = {
  id: 'formc-default',
  formType: 'FORM_C',
  village: '',
  gramPanchayat: '',
  tehsil: '',
  district: '',
  state: '',
  gramSabhaName: '',
  cfrDescription: {
    boundaries: {
      north: '',
      south: '',
      east: '',
      west: ''
    },
    compartmentNumbers: '',
    khasraSurveyNumbers: '',
    approxAreaHectares: '',
    prominentLandmarks: ''
  },
  managementPractices: {
    protectionConservationDetails: '',
    traditionalRulesRulesFollowed: '',
    keySpeciesAndResourcesProtected: ''
  },
  evidence: {
    gramSabhaResolution: true,
    gramSabhaResolutionDate: '',
    boundaryMapPrepared: true,
    boundaryMapDetails: '',
    nistarGrazingRecords: false,
    nistarRecordsDetails: '',
    traditionalCommitteeRecords: true,
    committeeRecordsDetails: '',
    physicalEvidenceSacredGroves: false,
    physicalEvidenceDetails: '',
    elderTestimonies: true,
    elderTestimoniesDetails: '',
    otherEvidence: false,
    otherEvidenceDetails: ''
  },
  frcMembers: [
    { id: 'frc-1', name: '', designation: 'President, Forest Rights Committee (FRC)' },
    { id: 'frc-2', name: '', designation: 'Secretary, Forest Rights Committee (FRC)' },
    { id: 'frc-3', name: '', designation: 'Member (Woman Representative), FRC' },
    { id: 'frc-4', name: '', designation: 'Sarpanch / Pradhan, Gram Sabha' }
  ],
  otherInformation: '',
  dateOfSubmission: new Date().toISOString().split('T')[0],
  placeOfSubmission: ''
};

export const SAMPLE_FORMA_DATA: FormAData = {
  id: 'sample-forma-1',
  formType: 'FORM_A',
  claimantName: 'Somaru Ram Gond',
  spouseName: 'Phoolo Bai Gond',
  fatherOrMotherName: 'Late Sukhdev Gond',
  address: 'House No. 42, Purana Para, Jamun Tola',
  village: 'Dhamtari Forest Village',
  gramPanchayat: 'Birgudi',
  tehsil: 'Nagri',
  district: 'Dhamtari',
  state: 'Chhattisgarh',
  pinCode: '493778',
  isScheduledTribe: true,
  stCommunityName: 'Gond (ST Certificate No: CG/DHM/2018/8892)',
  isOtherTraditionalForestDweller: false,
  otfdGenerationProofYears: '',
  familyMembers: [
    { id: 'fam-1', name: 'Somaru Ram Gond', relationship: 'Self (Claimant)', age: '48', dependent: false },
    { id: 'fam-2', name: 'Phoolo Bai Gond', relationship: 'Spouse (Joint Claimant)', age: '44', dependent: false },
    { id: 'fam-3', name: 'Ramesh Gond', relationship: 'Son', age: '21', dependent: true },
    { id: 'fam-4', name: 'Sunita Gond', relationship: 'Daughter', age: '17', dependent: true },
    { id: 'fam-5', name: 'Budhiyarin Bai', relationship: 'Mother', age: '74', dependent: true }
  ],
  landExtent: {
    habitationArea: '0.15 Hectares (House with earthen courtyard & cattle shed)',
    cultivationArea: '1.85 Hectares (Paddy and millets traditional plot)',
    totalArea: '2.00 Hectares',
    khasraNo: 'Plot No. 14/2 (Forest Compt. 248)',
    compartmentNo: 'Compt. RF-248, Nagri Range',
    boundaries: {
      north: 'Rocky hillock and boundary tree (Mahua tree marked with red lime)',
      south: 'Natural seasonal forest stream (Nalla) & common village pathway',
      east: 'Cultivation plot of Mangal Singh Gond',
      west: 'Forest Department trench and reserve forest boundary pillar No. 12'
    }
  },
  natureOfClaim: {
    habitation: true,
    selfCultivation: true,
    disputedLand: false,
    disputedLandDetails: '',
    pattasLeasesGrants: true,
    pattasLeasesDetails: 'Former Forest Department temporary lease slip No. 1989/44 dated 14-07-1989 held by father Sukhdev Gond',
    rehabilitationLand: false,
    rehabilitationDetails: '',
    displacementWithoutCompensation: false,
    displacementDetails: '',
    forestVillageLand: true,
    forestVillageDetails: 'Occupied and continuously cultivated since ancestral settlement prior to 13 December 2005.',
    otherTraditionalRights: false,
    otherTraditionalRightsDetails: ''
  },
  evidence: {
    govtRecords: true,
    govtRecordsDetails: 'Voter List 1995 entry serial No. 142; Forest Offence Receipt (POR) dated 1998; Census house listing 2001.',
    physicalStructures: true,
    physicalStructuresDetails: 'Ancestral mud house, stone bunding (medhbandi), 1 dug-out kutcha well, 6 matured Mahua and 4 Tendu trees.',
    elderStatements: true,
    elderStatementsDetails: 'Verification testimony by village elder Shri Mangal Ram and Gram Sabha Resolution No. 04/2026.',
    traditionalStructures: true,
    traditionalStructuresDetails: 'Traditional cattle pen and boundary stone markers.',
    otherEvidence: false,
    otherEvidenceDetails: ''
  },
  otherInformation: 'Continuous unhindered occupation and dependence for livelihood on said parcel since before 13th December 2005.',
  dateOfSubmission: new Date().toISOString().split('T')[0],
  placeOfSubmission: 'Dhamtari',
  signatoryName: 'Somaru Ram Gond & Phoolo Bai Gond'
};

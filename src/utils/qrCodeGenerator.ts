import QRCode from 'qrcode';
import { FormType, FormAData, FormBData, FormCData } from '../types';

export interface VerificationPayload {
  claimRef: string;
  formType: FormType;
  formName: string;
  claimantOrGramSabha: string;
  fatherOrSpouse?: string;
  category: string;
  village: string;
  gramPanchayat: string;
  tehsil: string;
  district: string;
  state: string;
  landArea: string;
  khasraOrCompartment?: string;
  submissionDate: string;
  securityHash: string;
  verificationUrl: string;
}

/**
 * Deterministic short hash generator for creating unique statutory reference IDs.
 */
function createDeterministicHash(input: string): string {
  let hash = 5381;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 33) ^ input.charCodeAt(i);
  }
  const positive = Math.abs(hash);
  const base36 = positive.toString(36).toUpperCase().padStart(5, '0');
  return base36.slice(-5);
}

/**
 * Returns a standardized, unique statutory reference number for an FRA claim.
 * e.g. "FRA/2026/A-88421" or "FRA/2026/C-40192"
 */
export function getClaimReferenceId(
  formType: FormType,
  data: FormAData | FormBData | FormCData
): string {
  const year = new Date().getFullYear();
  let seed = '';
  let typeCode = 'A';

  if (formType === 'FORM_A') {
    const d = data as FormAData;
    typeCode = 'A';
    seed = `${d.claimantName || 'Claimant'}-${d.village || 'Vil'}-${d.gramPanchayat || 'GP'}-${d.tehsil || 'Teh'}-${d.dateOfSubmission || '2026'}`;
  } else if (formType === 'FORM_B') {
    const d = data as FormBData;
    typeCode = 'B';
    seed = `${d.communityName || 'Comm'}-${d.village || 'Vil'}-${d.gramPanchayat || 'GP'}-${d.tehsil || 'Teh'}-${d.dateOfSubmission || '2026'}`;
  } else {
    const d = data as FormCData;
    typeCode = 'C';
    seed = `${d.gramSabhaName || d.village || 'GramSabha'}-${d.gramPanchayat || 'GP'}-${d.tehsil || 'Teh'}-${d.dateOfSubmission || '2026'}`;
  }

  const hash = createDeterministicHash(seed);
  return `FRA/${year}/${typeCode}-${hash}`;
}

/**
 * Formats the complete verification payload for a claim.
 */
export function getVerificationPayload(
  formType: FormType,
  data: FormAData | FormBData | FormCData,
  currentOrigin?: string
): VerificationPayload {
  const claimRef = getClaimReferenceId(formType, data);
  const origin = currentOrigin || (typeof window !== 'undefined' ? window.location.origin : 'https://fra-reference.local');
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';

  let claimantOrGramSabha = '';
  let fatherOrSpouse = '';
  let category = 'Scheduled Tribe (ST)';
  let village = data.village || '';
  let gramPanchayat = data.gramPanchayat || '';
  let tehsil = data.tehsil || '';
  let district = data.district || '';
  let state = data.state || '';
  let landArea = '';
  let khasraOrCompartment = '';
  let submissionDate = data.dateOfSubmission || new Date().toISOString().split('T')[0];
  let formName = 'Form A (Individual Forest Rights)';

  if (formType === 'FORM_A') {
    const d = data as FormAData;
    claimantOrGramSabha = d.claimantName || 'Claimant (Name Pending)';
    fatherOrSpouse = d.spouseName ? `Spouse: ${d.spouseName}` : (d.fatherOrMotherName ? `Parent: ${d.fatherOrMotherName}` : '');
    category = d.isScheduledTribe ? `ST ${d.stCommunityName ? `(${d.stCommunityName})` : ''}` : (d.isOtherTraditionalForestDweller ? 'OTFD (3 Generations / 75 Yrs)' : 'ST / OTFD');
    landArea = d.landExtent.totalArea || (d.landExtent.habitationArea || d.landExtent.cultivationArea ? `${d.landExtent.habitationArea || '0'} + ${d.landExtent.cultivationArea || '0'}` : 'As Occupied');
    khasraOrCompartment = d.landExtent.khasraNo || d.landExtent.compartmentNo || '';
    formName = 'Form A - Individual Forest Rights (Section 3(1)(a))';
  } else if (formType === 'FORM_B') {
    const d = data as FormBData;
    claimantOrGramSabha = d.communityName || 'Community Forest Rights Holders';
    category = d.isFDSTCommunity ? 'FDST Community' : (d.isOTFDCommunity ? 'OTFD Community' : 'Community Forest Dwellers');
    landArea = d.extentOfAreaClaimed || 'Customary Forest Boundary';
    formName = 'Form B - Community Forest Rights (Section 3(1)(b)-(m))';
  } else {
    const d = data as FormCData;
    claimantOrGramSabha = d.gramSabhaName || `Gram Sabha ${d.village || ''}`;
    category = 'Gram Sabha / Community Forest Resource';
    landArea = d.cfrDescription.approxAreaHectares || 'Customary CFR Boundary';
    khasraOrCompartment = d.cfrDescription.compartmentNumbers || d.cfrDescription.khasraSurveyNumbers || '';
    formName = 'Form C - Community Forest Resource Rights (Section 3(1)(i))';
  }

  // Create compact verification URL parameters
  const params = new URLSearchParams({
    verify: '1',
    ref: claimRef,
    type: formType,
    name: claimantOrGramSabha,
    vil: village,
    gp: gramPanchayat,
    teh: tehsil,
    dist: district,
    st: state,
    area: landArea,
    date: submissionDate
  });

  const verificationUrl = `${origin}${pathname}?${params.toString()}`;
  const securityHash = `REF-${createDeterministicHash(claimRef + claimantOrGramSabha + village + submissionDate)}${createDeterministicHash(village + landArea)}`;


  return {
    claimRef,
    formType,
    formName,
    claimantOrGramSabha,
    fatherOrSpouse,
    category,
    village,
    gramPanchayat,
    tehsil,
    district,
    state,
    landArea,
    khasraOrCompartment,
    submissionDate,
    securityHash,
    verificationUrl
  };
}

/**
 * Generates a high-resolution crisp black & white QR code as a data URL.
 */
export async function generateQrCodeDataUrl(
  text: string,
  options?: {
    width?: number;
    margin?: number;
    errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
  }
): Promise<string> {
  try {
    const dataUrl = await QRCode.toDataURL(text, {
      width: options?.width || 280,
      margin: options?.margin ?? 1,
      errorCorrectionLevel: options?.errorCorrectionLevel || 'M',
      color: {
        dark: '#000000',
        light: '#ffffff'
      }
    });
    return dataUrl;
  } catch (err) {
    console.error('Failed to generate QR code data URL:', err);
    // Fallback simple SVG data URI
    return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="100%" height="100%" fill="white"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="12" fill="black">QR Code</text></svg>`;
  }
}

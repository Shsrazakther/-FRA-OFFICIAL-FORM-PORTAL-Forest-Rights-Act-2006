import { ClaimRecord, FormAData, FormBData, FormCData } from '../types';
import { DEFAULT_FORMA_DATA, DEFAULT_FORMB_DATA, DEFAULT_FORMC_DATA, SAMPLE_FORMA_DATA } from './officialFormsData';

export const INITIAL_CLAIMS_REGISTRY: ClaimRecord[] = [
  {
    id: 'FRA-2026-A-0042',
    formType: 'FORM_A',
    claimantOrCommunityName: 'Ramu Ram Kamar',
    spouseOrRepName: 'Budhiyarin Bai Kamar',
    category: 'ST',
    village: 'Birgudi Forest Village',
    gramPanchayat: 'Birgudi',
    tehsil: 'Nagri',
    district: 'Dhamtari',
    state: 'Chhattisgarh',
    landArea: '1.65 Hectares (4.08 Acres)',
    khasraOrCompartment: 'Khasra 114/2 (Compt. RF-245)',
    submissionDate: '2026-08-01',
    status: 'FIELD_VERIFIED',
    frcVerificationDate: '2026-08-08',
    gramSabhaResolutionNo: 'GS/RES/2026/08',
    gramSabhaResolutionDate: '2026-08-12',
    frcRemarks: 'Joint verification completed with Forest Guard & Revenue Patwari. Cultivation prior to 2005 verified by village elders.',
    formData: SAMPLE_FORMA_DATA,
    supportingDocsCount: 4
  },
  {
    id: 'FRA-2026-A-0043',
    formType: 'FORM_A',
    claimantOrCommunityName: 'Manglu Ram Netam',
    spouseOrRepName: 'Sukri Bai Netam',
    category: 'ST',
    village: 'Sitanadi Forest Village',
    gramPanchayat: 'Sitanadi',
    tehsil: 'Nagri',
    district: 'Dhamtari',
    state: 'Chhattisgarh',
    landArea: '1.20 Hectares (2.96 Acres)',
    khasraOrCompartment: 'Compt. RF-252',
    submissionDate: '2026-08-03',
    status: 'GRAM_SABHA_APPROVED',
    frcVerificationDate: '2026-08-09',
    gramSabhaResolutionNo: 'GS/RES/2026/11',
    gramSabhaResolutionDate: '2026-08-14',
    frcRemarks: 'Approved unanimously in Gram Sabha meeting with 70% quorum.',
    formData: {
      ...DEFAULT_FORMA_DATA,
      claimantName: 'Manglu Ram Netam',
      spouseName: 'Sukri Bai Netam',
      fatherOrMotherName: 'Late Somaru Netam',
      address: 'House No 34, Sitanadi Village',
      village: 'Sitanadi Forest Village',
      gramPanchayat: 'Sitanadi',
      tehsil: 'Nagri',
      district: 'Dhamtari',
      state: 'Chhattisgarh',
      isScheduledTribe: true,
      stCommunityName: 'Gond Scheduled Tribe',
      landExtent: {
        habitationArea: '0.10 Ha',
        cultivationArea: '1.10 Ha',
        totalArea: '1.20 Ha',
        khasraNo: '98/1',
        compartmentNo: 'RF-252',
        boundaries: {
          north: 'Reserved Forest compartment 250',
          south: 'Sitanadi river stream',
          east: 'Customary pathway',
          west: 'Birgudi village border'
        }
      }
    },
    supportingDocsCount: 3
  },
  {
    id: 'FRA-2026-B-0012',
    formType: 'FORM_B',
    claimantOrCommunityName: 'Gram Sabha Birgudi Community Collective',
    spouseOrRepName: 'Pradhan & FRC Chairperson',
    category: 'COMMUNITY',
    village: 'Birgudi Forest Village',
    gramPanchayat: 'Birgudi',
    tehsil: 'Nagri',
    district: 'Dhamtari',
    state: 'Chhattisgarh',
    landArea: '450.00 Hectares',
    khasraOrCompartment: 'Compartment RF-240 to RF-248',
    submissionDate: '2026-07-20',
    status: 'FORWARDED_TO_SDLC',
    frcVerificationDate: '2026-07-28',
    gramSabhaResolutionNo: 'GS/RES/2026/02',
    gramSabhaResolutionDate: '2026-08-02',
    sdlcForwardingDate: '2026-08-06',
    frcRemarks: 'Community Rights (Nistar, Minor Forest Produce & grazing) claims forwarded to SDLC with complete boundary maps.',
    formData: {
      ...DEFAULT_FORMB_DATA,
      communityName: 'Gram Sabha Birgudi Community Collective',
      village: 'Birgudi Forest Village',
      gramPanchayat: 'Birgudi',
      tehsil: 'Nagri',
      district: 'Dhamtari',
      state: 'Chhattisgarh',
      isFDSTCommunity: true,
      extentOfAreaClaimed: '450.00 Hectares'
    },
    supportingDocsCount: 5
  },
  {
    id: 'FRA-2026-C-0008',
    formType: 'FORM_C',
    claimantOrCommunityName: 'Gram Sabha Birgudi (CFR Management Committee)',
    spouseOrRepName: 'CFR Management Committee Office Bearers',
    category: 'CFR',
    village: 'Birgudi Forest Village',
    gramPanchayat: 'Birgudi',
    tehsil: 'Nagri',
    district: 'Dhamtari',
    state: 'Chhattisgarh',
    landArea: '850.50 Hectares',
    khasraOrCompartment: 'Compt. RF-245, RF-246, RF-248',
    submissionDate: '2026-07-15',
    status: 'DLC_APPROVED_TITLE_ISSUED',
    frcVerificationDate: '2026-07-22',
    gramSabhaResolutionNo: 'GS/RES/2026/01',
    gramSabhaResolutionDate: '2026-07-25',
    sdlcForwardingDate: '2026-07-30',
    titlePattaNumber: 'CG-DHM-CFR-2026-0019',
    frcRemarks: 'Community Forest Resource (CFR) Title Certificate officially issued by District Level Committee (DLC).',
    formData: {
      ...DEFAULT_FORMC_DATA,
      village: 'Birgudi Forest Village',
      gramPanchayat: 'Birgudi',
      tehsil: 'Nagri',
      district: 'Dhamtari',
      state: 'Chhattisgarh',
      gramSabhaName: 'Gram Sabha Birgudi',
      cfrDescription: {
        approxAreaHectares: '850.50 Hectares',
        compartmentNumbers: 'Compt. RF-245, RF-246, RF-248',
        khasraSurveyNumbers: 'Forest Survey Compartment RF-245/Nagri',
        prominentLandmarks: 'Buda Dev sacred grove, Dudh river source stream',
        boundaries: {
          north: 'Nagri Range reserve forest compartment 240',
          south: 'River Dudh seasonal course',
          east: 'Village Gatapar customary forest line',
          west: 'Reserve forest trench & fireline'
        }
      }
    },
    supportingDocsCount: 6
  },
  {
    id: 'FRA-2026-A-0044',
    formType: 'FORM_A',
    claimantOrCommunityName: 'Bhanwar Singh Yadav',
    spouseOrRepName: 'Kamla Bai Yadav',
    category: 'OTFD',
    village: 'Karraghati Village',
    gramPanchayat: 'Birgudi',
    tehsil: 'Nagri',
    district: 'Dhamtari',
    state: 'Chhattisgarh',
    landArea: '1.40 Hectares (3.45 Acres)',
    khasraOrCompartment: 'Khasra 212 (RF fringe)',
    submissionDate: '2026-08-07',
    status: 'SUBMITTED_TO_FRC',
    frcRemarks: '75-year continuous residence proof documents submitted (Electoral rolls 1952, Forest offense compounding receipt 1972).',
    formData: {
      ...DEFAULT_FORMA_DATA,
      claimantName: 'Bhanwar Singh Yadav',
      spouseName: 'Kamla Bai Yadav',
      fatherOrMotherName: 'Late Chhagan Yadav',
      address: 'House No 12, Karraghati',
      village: 'Karraghati Village',
      gramPanchayat: 'Birgudi',
      tehsil: 'Nagri',
      district: 'Dhamtari',
      state: 'Chhattisgarh',
      isScheduledTribe: false,
      isOtherTraditionalForestDweller: true,
      otfdGenerationProofYears: '3 Generations (Ancestral occupation since before 1930; 1952 voter list attached)'
    },
    supportingDocsCount: 5
  }
];

export function exportClaimsToCsv(records: ClaimRecord[]): void {
  const headers = [
    'Claim Ref ID',
    'Form Type',
    'Claimant / Community Name',
    'Spouse / Representative',
    'Category',
    'Village',
    'Gram Panchayat',
    'Tehsil',
    'District',
    'Land Area',
    'Khasra / Compartment',
    'Submission Date',
    'Status',
    'FRC Remarks',
    'Title Patta No'
  ];

  const rows = records.map(r => [
    `"${r.id}"`,
    `"${r.formType}"`,
    `"${r.claimantOrCommunityName.replace(/"/g, '""')}"`,
    `"${(r.spouseOrRepName || '').replace(/"/g, '""')}"`,
    `"${r.category}"`,
    `"${r.village}"`,
    `"${r.gramPanchayat}"`,
    `"${r.tehsil}"`,
    `"${r.district}"`,
    `"${r.landArea}"`,
    `"${r.khasraOrCompartment || ''}"`,
    `"${r.submissionDate}"`,
    `"${r.status}"`,
    `"${(r.frcRemarks || '').replace(/"/g, '""')}"`,
    `"${r.titlePattaNumber || ''}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `FRA_Statutory_Claims_Registry_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

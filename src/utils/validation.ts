import { FormAData, FormBData, FormCData, FormType, Language } from '../types';

export interface FieldValidationState {
  isValid: boolean;
  message?: string;
  fieldId: string;
  label: string;
}

export interface FormValidationSummary {
  isValid: boolean;
  totalMandatory: number;
  completedMandatory: number;
  percentage: number;
  errors: Record<string, string>;
  missingFields: { id: string; label: string; message: string }[];
}

export function validateFormAFields(data: FormAData, lang: Language = 'en'): FormValidationSummary {
  const errors: Record<string, string> = {};
  const missingFields: { id: string; label: string; message: string }[] = [];

  const isHi = lang === 'hi';

  // 1. Claimant Name
  if (!data.claimantName || !data.claimantName.trim()) {
    const msg = isHi ? 'दावेदार का नाम अनिवार्य है (मद 1)' : 'Claimant name is mandatory (Item 1)';
    errors.claimantName = msg;
    missingFields.push({ id: 'input-claimant-name', label: isHi ? '1. दावेदार का नाम' : '1. Claimant Name', message: msg });
  }

  // 3. Father / Mother Name
  if (!data.fatherOrMotherName || !data.fatherOrMotherName.trim()) {
    const msg = isHi ? 'माता / पिता का नाम अनिवार्य है (मद 3)' : 'Father/Mother name is mandatory (Item 3)';
    errors.fatherOrMotherName = msg;
    missingFields.push({ id: 'input-father-name', label: isHi ? '3. माता / पिता का नाम' : '3. Father/Mother Name', message: msg });
  }

  // 4. Address
  if (!data.address || !data.address.trim()) {
    const msg = isHi ? 'स्थायी पता दर्ज करना अनिवार्य है (मद 4)' : 'Permanent address is mandatory (Item 4)';
    errors.address = msg;
    missingFields.push({ id: 'input-address', label: isHi ? '4. स्थायी पता' : '4. Permanent Address', message: msg });
  }

  // 5. Village
  if (!data.village || !data.village.trim()) {
    const msg = isHi ? 'ग्राम का नाम अनिवार्य है (मद 5)' : 'Village name is mandatory (Item 5)';
    errors.village = msg;
    missingFields.push({ id: 'input-village', label: isHi ? '5. ग्राम' : '5. Village', message: msg });
  }

  // 6. Gram Panchayat
  if (!data.gramPanchayat || !data.gramPanchayat.trim()) {
    const msg = isHi ? 'ग्राम पंचायत का नाम अनिवार्य है (मद 6)' : 'Gram Panchayat is mandatory (Item 6)';
    errors.gramPanchayat = msg;
    missingFields.push({ id: 'input-gp', label: isHi ? '6. ग्राम पंचायत' : '6. Gram Panchayat', message: msg });
  }

  // 7. Tehsil
  if (!data.tehsil || !data.tehsil.trim()) {
    const msg = isHi ? 'तहसील / तालुका अनिवार्य है (मद 7)' : 'Tehsil/Taluka is mandatory (Item 7)';
    errors.tehsil = msg;
    missingFields.push({ id: 'input-tehsil', label: isHi ? '7. तहसील' : '7. Tehsil', message: msg });
  }

  // 8. District
  if (!data.district || !data.district.trim()) {
    const msg = isHi ? 'जिला अनिवार्य है (मद 8)' : 'District is mandatory (Item 8)';
    errors.district = msg;
    missingFields.push({ id: 'input-district', label: isHi ? '8. जिला' : '8. District', message: msg });
  }

  // 9. ST / OTFD Category Selection
  if (data.isScheduledTribe === null && data.isOtherTraditionalForestDweller === null) {
    const msg = isHi ? 'श्रेणी (अनुसूचित जनजाति / OTFD) का चयन अनिवार्य है (मद 9)' : 'Category status (ST or OTFD Yes/No) is mandatory (Item 9)';
    errors.categoryStatus = msg;
    missingFields.push({ id: 'section-forma-category', label: isHi ? '9. वन निवासी श्रेणी' : '9. ST/OTFD Category', message: msg });
  }

  // 11. Land Extent (at least one of cultivation, habitation or total area)
  const hasLand = Boolean(
    (data.landExtent.cultivationArea && data.landExtent.cultivationArea.trim()) ||
    (data.landExtent.habitationArea && data.landExtent.habitationArea.trim()) ||
    (data.landExtent.totalArea && data.landExtent.totalArea.trim())
  );
  if (!hasLand) {
    const msg = isHi ? 'दावा की गई वन भूमि का क्षेत्रफल (खेती/आवास) दर्ज करना अनिवार्य है (मद 11)' : 'Extent of forest land (Cultivation/Habitation area) is mandatory (Item 11)';
    errors.landExtent = msg;
    missingFields.push({ id: 'input-cultivation-area', label: isHi ? '11. भूमि का विस्तार' : '11. Land Extent', message: msg });
  }

  const totalMandatory = 9;
  const completedMandatory = totalMandatory - missingFields.length;
  const percentage = Math.round((completedMandatory / totalMandatory) * 100);

  return {
    isValid: missingFields.length === 0,
    totalMandatory,
    completedMandatory,
    percentage,
    errors,
    missingFields
  };
}

export function validateFormBFields(data: FormBData, lang: Language = 'en'): FormValidationSummary {
  const errors: Record<string, string> = {};
  const missingFields: { id: string; label: string; message: string }[] = [];

  const isHi = lang === 'hi';

  // 1. Community / Claimant Name
  if (!data.communityName || !data.communityName.trim()) {
    const msg = isHi ? 'दावेदार समुदाय / ग्राम सभा का नाम अनिवार्य है (मद 1)' : 'Name of claimant community / Gram Sabha is mandatory (Item 1)';
    errors.communityName = msg;
    missingFields.push({ id: 'input-formb-community', label: isHi ? '1. समुदाय का नाम' : '1. Community Name', message: msg });
  }

  // 1. Category Status (FDST / OTFD)
  if (data.isFDSTCommunity === null && data.isOTFDCommunity === null) {
    const msg = isHi ? 'FDST या OTFD समुदाय श्रेणी का चयन अनिवार्य है (मद 1)' : 'FDST or OTFD community category selection is mandatory (Item 1)';
    errors.categoryStatus = msg;
    missingFields.push({ id: 'section-formb-category', label: isHi ? '1. समुदाय श्रेणी' : '1. Community Category', message: msg });
  }

  // 2. Village
  if (!data.village || !data.village.trim()) {
    const msg = isHi ? 'ग्राम का नाम अनिवार्य है (मद 2)' : 'Village name is mandatory (Item 2)';
    errors.village = msg;
    missingFields.push({ id: 'input-formb-village', label: isHi ? '2. ग्राम' : '2. Village', message: msg });
  }

  // 3. Gram Panchayat
  if (!data.gramPanchayat || !data.gramPanchayat.trim()) {
    const msg = isHi ? 'ग्राम पंचायत का नाम अनिवार्य है (मद 3)' : 'Gram Panchayat is mandatory (Item 3)';
    errors.gramPanchayat = msg;
    missingFields.push({ id: 'input-formb-gp', label: isHi ? '3. ग्राम पंचायत' : '3. Gram Panchayat', message: msg });
  }

  // 4. Tehsil
  if (!data.tehsil || !data.tehsil.trim()) {
    const msg = isHi ? 'तहसील / तालुका अनिवार्य है (मद 4)' : 'Tehsil/Taluka is mandatory (Item 4)';
    errors.tehsil = msg;
    missingFields.push({ id: 'input-formb-tehsil', label: isHi ? '4. तहसील' : '4. Tehsil', message: msg });
  }

  // 5. District
  if (!data.district || !data.district.trim()) {
    const msg = isHi ? 'जिला अनिवार्य है (मद 5)' : 'District is mandatory (Item 5)';
    errors.district = msg;
    missingFields.push({ id: 'input-formb-district', label: isHi ? '5. जिला' : '5. District', message: msg });
  }

  // 6/7. Rights Claimed or Extent
  const hasRightsOrExtent =
    data.communityRights.nistarRights ||
    data.communityRights.minorForestProduce ||
    data.communityRights.waterBodiesAndFishing ||
    data.communityRights.grazingAndPastoral ||
    data.communityRights.ptgHabitatHabitation ||
    data.communityRights.biodiversityTraditionalKnowledge ||
    data.communityRights.otherCustomaryRights ||
    (data.extentOfAreaClaimed && data.extentOfAreaClaimed.trim().length > 0);

  if (!hasRightsOrExtent) {
    const msg = isHi ? 'कम से कम एक सामुदायिक अधिकार का चयन या क्षेत्रफल दर्ज करना आवश्यक है (मद 6/7)' : 'At least one community right or claimed area extent is required (Item 6/7)';
    errors.rightsOrExtent = msg;
    missingFields.push({ id: 'section-formb-rights', label: isHi ? '6. सामुदायिक अधिकार' : '6. Community Rights', message: msg });
  }

  const totalMandatory = 7;
  const completedMandatory = totalMandatory - missingFields.length;
  const percentage = Math.round((completedMandatory / totalMandatory) * 100);

  return {
    isValid: missingFields.length === 0,
    totalMandatory,
    completedMandatory,
    percentage,
    errors,
    missingFields
  };
}

export function validateFormCFields(data: FormCData, lang: Language = 'en'): FormValidationSummary {
  const errors: Record<string, string> = {};
  const missingFields: { id: string; label: string; message: string }[] = [];

  const isHi = lang === 'hi';

  // 5. Gram Sabha / Village Community Name
  if (!data.gramSabhaName || !data.gramSabhaName.trim()) {
    const msg = isHi ? 'ग्राम सभा का नाम अनिवार्य है (मद 5)' : 'Gram Sabha / Village Community name is mandatory (Item 5)';
    errors.gramSabhaName = msg;
    missingFields.push({ id: 'input-formc-gramsabha', label: isHi ? '5. ग्राम सभा' : '5. Gram Sabha Name', message: msg });
  }

  // 1. Village
  if (!data.village || !data.village.trim()) {
    const msg = isHi ? 'ग्राम का नाम अनिवार्य है (मद 1)' : 'Village name is mandatory (Item 1)';
    errors.village = msg;
    missingFields.push({ id: 'input-formc-village', label: isHi ? '1. ग्राम' : '1. Village', message: msg });
  }

  // 2. Gram Panchayat
  if (!data.gramPanchayat || !data.gramPanchayat.trim()) {
    const msg = isHi ? 'ग्राम पंचायत अनिवार्य है (मद 2)' : 'Gram Panchayat is mandatory (Item 2)';
    errors.gramPanchayat = msg;
    missingFields.push({ id: 'input-formc-gp', label: isHi ? '2. ग्राम पंचायत' : '2. Gram Panchayat', message: msg });
  }

  // 3. Tehsil
  if (!data.tehsil || !data.tehsil.trim()) {
    const msg = isHi ? 'तहसील / तालुका अनिवार्य है (मद 3)' : 'Tehsil/Taluka is mandatory (Item 3)';
    errors.tehsil = msg;
    missingFields.push({ id: 'input-formc-tehsil', label: isHi ? '3. तहसील' : '3. Tehsil', message: msg });
  }

  // 4. District
  if (!data.district || !data.district.trim()) {
    const msg = isHi ? 'जिला अनिवार्य है (मद 4)' : 'District is mandatory (Item 4)';
    errors.district = msg;
    missingFields.push({ id: 'input-formc-district', label: isHi ? '4. जिला' : '4. District', message: msg });
  }

  // 6. CFR Area Claimed or Compartment
  const hasCfrArea = Boolean(
    (data.cfrDescription.approxAreaHectares && data.cfrDescription.approxAreaHectares.trim()) ||
    (data.cfrDescription.compartmentNumbers && data.cfrDescription.compartmentNumbers.trim())
  );
  if (!hasCfrArea) {
    const msg = isHi ? 'CFR का अनुमानित क्षेत्रफल या कंपार्टमेंट संख्या अनिवार्य है (मद 6)' : 'CFR approximate area or compartment numbers are mandatory (Item 6)';
    errors.cfrArea = msg;
    missingFields.push({ id: 'input-formc-cfrarea', label: isHi ? '6. CFR क्षेत्रफल' : '6. CFR Area', message: msg });
  }

  const totalMandatory = 6;
  const completedMandatory = totalMandatory - missingFields.length;
  const percentage = Math.round((completedMandatory / totalMandatory) * 100);

  return {
    isValid: missingFields.length === 0,
    totalMandatory,
    completedMandatory,
    percentage,
    errors,
    missingFields
  };
}

export function scrollToField(fieldId: string) {
  const el = document.getElementById(fieldId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.focus();
    el.classList.add('ring-4', 'ring-rose-400', 'transition-all');
    setTimeout(() => {
      el.classList.remove('ring-4', 'ring-rose-400');
    }, 2000);
  }
}

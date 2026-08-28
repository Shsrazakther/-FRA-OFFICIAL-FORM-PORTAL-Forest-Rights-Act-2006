import { Language, FrcLetterType, FrcLetterData } from '../types';

export interface FrcCommonLabels {
  officeTitle: string;
  officeSub: string;
  actTitle: string;
  villageLabel: string;
  gpLabel: string;
  tehsilLabel: string;
  districtLabel: string;
  stateLabel: string;
  refNoLabel: string;
  dateLabel: string;
  toLabel: string;
  subjectLabel: string;
  secretaryTitle: string;
  chairpersonTitle: string;
  sealText: string;
  footerNote: string;
}

export const FRC_COMMON_TRANSLATIONS: Record<Language, FrcCommonLabels> = {
  en: {
    officeTitle: 'OFFICE OF THE FOREST RIGHTS COMMITTEE (FRC) & GRAM SABHA',
    officeSub: 'Village Level Statutory Committee under FRA, 2006',
    actTitle: 'Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006',
    villageLabel: 'Village',
    gpLabel: 'Gram Panchayat',
    tehsilLabel: 'Tehsil / Block',
    districtLabel: 'District',
    stateLabel: 'State',
    refNoLabel: 'Dispatch / Ref No.',
    dateLabel: 'Date',
    toLabel: 'To,',
    subjectLabel: 'Subject',
    secretaryTitle: 'Secretary, Forest Rights Committee (FRC)',
    chairpersonTitle: 'Chairperson, FRC / Gram Pradhan',
    sealText: '[ FRC OFFICIAL SEAL ]',
    footerNote: 'Official Prescribed Format under Forest Rights Rules, 2008 & 2012 Amendments.'
  },
  hi: {
    officeTitle: 'कार्यालय वन अधिकार समिति (FRC) एवं ग्राम सभा',
    officeSub: 'वन अधिकार अधिनियम, 2006 के तहत ग्राम स्तरीय सांविधिक समिति',
    actTitle: 'अनुसूचित जनजाति एवं अन्य पारंपरिक वन निवासी (वन अधिकारों की मान्यता) अधिनियम, 2006',
    villageLabel: 'ग्राम',
    gpLabel: 'ग्राम पंचायत',
    tehsilLabel: 'तहसील',
    districtLabel: 'जिला',
    stateLabel: 'राज्य',
    refNoLabel: 'पत्र क्रमांक / संदर्भ सं.',
    dateLabel: 'दिनांक',
    toLabel: 'सेवा में / प्रति,',
    subjectLabel: 'विषय',
    secretaryTitle: 'सचिव, वन अधिकार समिति (FRC)',
    chairpersonTitle: 'अध्यक्ष, वन अधिकार समिति / सरपंच',
    sealText: '[ FRC आधिकारिक मुहर ]',
    footerNote: 'वन अधिकार नियम, 2008 एवं 2012 संशोधन के अंतर्गत विहित सांविधिक प्रारूप।'
  },
  ur: {
    officeTitle: 'دفتر فارسٹ رائٹس کمیٹی (FRC) و گرام سبھا',
    officeSub: 'فارسٹ رائٹس ایکٹ 2006 کے تحت گاؤں کی سطح پر قانونی کمیٹی',
    actTitle: 'درج فہرست قبائل اور دیگر روایتی جنگلاتی باشندے (تسلیم شدہ جنگلاتی حقوق) ایکٹ، 2006',
    villageLabel: 'گاؤں',
    gpLabel: 'گرام پنچایت',
    tehsilLabel: 'تحصیل',
    districtLabel: 'ضلع',
    stateLabel: 'ریاست',
    refNoLabel: 'مراسلہ نمبر / حوالہ',
    dateLabel: 'تاریخ',
    toLabel: 'بنام / بخدمت جناب،',
    subjectLabel: 'عنوان',
    secretaryTitle: 'سیکرٹری، فارسٹ رائٹس کمیٹی (FRC)',
    chairpersonTitle: 'صدر، فارسٹ رائٹس کمیٹی / سرپنچ',
    sealText: '[ FRC سرکاری مہر ]',
    footerNote: 'فارسٹ رائٹس رولز 2008 اور 2012 ترمیم کے تحت مقررہ قانونی فارمیٹ۔'
  },
  'roman-ur': {
    officeTitle: 'Office of the Forest Rights Committee (FRC) & Gram Sabha',
    officeSub: 'Forest Rights Act 2006 ke tahat gaon satah par kanooni committee',
    actTitle: 'Scheduled Tribes aur Deegar Rawayati Forest Dwellers (Janglat Haqooq ki Manzoori) Act, 2006',
    villageLabel: 'Gaon',
    gpLabel: 'Gram Panchayat',
    tehsilLabel: 'Tehsil',
    districtLabel: 'Zila',
    stateLabel: 'Riyasat',
    refNoLabel: 'Murassla / Reference No.',
    dateLabel: 'Tareekh',
    toLabel: 'Banam / Ba-Khidmat Janab,',
    subjectLabel: 'Unwan (Subject)',
    secretaryTitle: 'Secretary, Forest Rights Committee (FRC)',
    chairpersonTitle: 'Sadar, Forest Rights Committee / Sarpanch',
    sealText: '[ FRC Sarkari Mohar ]',
    footerNote: 'Forest Rights Rules 2008 aur 2012 tarmeem ke tahat kanooni format.'
  }
};

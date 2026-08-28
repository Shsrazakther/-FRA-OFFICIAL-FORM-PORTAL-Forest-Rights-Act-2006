import { FrcLetterType, FrcLetterData, DocumentIndexItem } from '../types';

export interface FrcLetterMeta {
  type: FrcLetterType;
  titleEn: string;
  titleHi: string;
  titleUr: string;
  ruleRefEn: string;
  ruleRefHi: string;
  ruleRefUr?: string;
  description: string;
}

export const OFFICIAL_DOCUMENTS_INDEX_ITEMS: DocumentIndexItem[] = [
  {
    sNo: 1,
    documentName: 'FRA Claim Form (Annexure-A)',
    documentNameHi: 'वन अधिकार दावा प्रपत्र (अनुलग्नक-A)',
    documentNameUr: 'فارسٹ رائٹس دعویٰ فارم (ضمیمہ-اے)',
    description: 'Prescribed Form-A for Individual Forest Rights (IFR), duly filled and signed by the claimant.',
    descriptionHi: 'व्यक्तिगत वन अधिकार (IFR) हेतु निर्धारित फॉर्म-ए, दावेदार द्वारा विधिवत भरा व हस्ताक्षरित।',
    descriptionUr: 'انفرادی جنگلاتی حقوق (IFR) کے لیے مقررہ فارم-اے، دعویدار کی طرف سے پُر اور دستخط شدہ۔',
    pageNo: '1-4',
    isAttached: true
  },
  {
    sNo: 2,
    documentName: 'Identity Proof (Aadhaar Card / Ration Card / Voter ID)',
    documentNameHi: 'पहचान पत्र (आधार कार्ड / राशन कार्ड / वोटर आईडी)',
    documentNameUr: 'شناختی ثبوت (آدھار کارڈ / راشن کارڈ / ووٹر آئی ڈی)',
    description: 'Proof of identity and family details of the claimant.',
    descriptionHi: 'दावेदार के पहचान और परिवार विवरण का प्रमाण।',
    descriptionUr: 'دعویدار کی شناخت اور خاندانی تفصیلات کا ثبوت۔',
    pageNo: '5',
    isAttached: true
  },
  {
    sNo: 3,
    documentName: 'Address / Residence Proof (Domicile Certificate)',
    documentNameHi: 'पता / निवास प्रमाण पत्र (मूल निवास प्रमाण पत्र)',
    documentNameUr: 'پتہ / رہائشی ثبوت (ڈومیسائل سرٹیفکیٹ)',
    description: 'Document certifying permanent residence of the claimant.',
    descriptionHi: 'दावेदार के स्थायी निवास को प्रमाणित करने वाला दस्तावेज़।',
    descriptionUr: 'دعویدار کی مستقل رہائش کی تصدیق کرنے والی دستاویز۔',
    pageNo: '6',
    isAttached: true
  },
  {
    sNo: 4,
    documentName: 'Category Certificate (ST / OTFD)',
    documentNameHi: 'वर्ग प्रमाण पत्र (ST / OTFD)',
    documentNameUr: 'زمرہ سرٹیفکیٹ (ST / OTFD)',
    description: 'Certificate establishing eligibility as Scheduled Tribe or Other Traditional Forest Dweller.',
    descriptionHi: 'अनुसूचित जनजाति या अन्य पारंपरिक वन निवासी के रूप में पात्रता स्थापित करने वाला प्रमाण पत्र।',
    descriptionUr: 'درج فہرست قبیلہ یا دیگر روایتی جنگلاتی باشندے کے طور پر اہلیت ثابت کرنے والا سرٹیفکیٹ۔',
    pageNo: '7',
    isAttached: true
  },
  {
    sNo: 5,
    documentName: 'Income Certificate',
    documentNameHi: 'आय प्रमाण पत्र',
    documentNameUr: 'آمدنی کا سرٹیفکیٹ',
    description: 'Certificate indicating income status of the claimant.',
    descriptionHi: 'दावेदार की आय स्थिति को दर्शाने वाला प्रमाण पत्र।',
    descriptionUr: 'دعویدار کی آمدنی کی حیثیت کو ظاہر کرنے والا سرٹیفکیٹ۔',
    pageNo: '8',
    isAttached: true
  },
  {
    sNo: 6,
    documentName: 'Gram Sabha Resolution',
    documentNameHi: 'ग्राम सभा प्रस्ताव',
    documentNameUr: 'گرام سبھا کی قرارداد',
    description: 'Resolution passed by the Gram Sabha approving the FRA claim, including list of beneficiaries, quorum certification, and signatures.',
    descriptionHi: 'ग्राम सभा द्वारा FRA दावे को मंजूरी देने वाला प्रस्ताव, जिसमें लाभार्थियों की सूची, कोरम प्रमाणीकरण और हस्ताक्षर शामिल हैं।',
    descriptionUr: 'گرام سبھا کی طرف سے FRA دعوے کی منظوری کی قرارداد، بشمول مستفیدین کی فہرست، کورم کی تصدیق، اور دستخط۔',
    pageNo: '9-10',
    isAttached: true
  },
  {
    sNo: 7,
    documentName: 'Forest Rights Committee (FRC) Field Verification Report',
    documentNameHi: 'वन अधिकार समिति (FRC) स्थलीय सत्यापन रिपोर्ट',
    documentNameUr: 'فارسٹ رائٹس کمیٹی (FRC) فیلڈ تصدیقی رپورٹ',
    description: 'Field verification report prepared by the Forest Rights Committee, duly signed on each page.',
    descriptionHi: 'वन अधिकार समिति द्वारा तैयार की गई स्थलीय सत्यापन रिपोर्ट, प्रत्येक पृष्ठ पर विधिवत हस्ताक्षरित।',
    descriptionUr: 'فارسٹ رائٹس کمیٹی کے ذریعہ تیار کردہ فیلڈ تصدیقی رپورٹ، جس کے ہر صفحے پر باقاعدہ دستخط ہوں۔',
    pageNo: '11-12',
    isAttached: true
  },
  {
    sNo: 8,
    documentName: 'Recommendations of Forest Rights Committee (Annexure-B)',
    documentNameHi: 'वन अधिकार समिति की अनुशंसाएं (अनुलग्नक-B)',
    documentNameUr: 'فارسٹ رائٹس کمیٹی کی سفارشات (ضمیمہ-بی)',
    description: 'Written recommendation of the FRC forwarding the verified claim.',
    descriptionHi: 'सत्यापित दावे को अग्रेषित करने हेतु FRC की लिखित अनुशंसा।',
    descriptionUr: 'تصدیق شدہ دعوے کو آگے بھیجنے کے لیے FRC کی تحریری سفارش۔',
    pageNo: '13',
    isAttached: true
  },
  {
    sNo: 9,
    documentName: 'Forest Department Report',
    documentNameHi: 'वन विभाग रिपोर्ट',
    documentNameUr: 'محکمہ جنگلات کی رپورٹ',
    description: 'Report specifying the quantum of forest land claimed and the period of possession (in years).',
    descriptionHi: 'दावा की गई वन भूमि की मात्रा और कब्जे की अवधि (वर्षों में) निर्दिष्ट करने वाली रिपोर्ट।',
    descriptionUr: 'دعویٰ کی گئی جنگلاتی زمین کی مقدار اور قبضے کی مدت (سالوں میں) کی وضاحت کرنے والی رپورٹ۔',
    pageNo: '14',
    isAttached: true
  },
  {
    sNo: 10,
    documentName: 'Tehsildar Report',
    documentNameHi: 'तहसीलदार रिपोर्ट',
    documentNameUr: 'تحصیلدار کی رپورٹ',
    description: 'Certificate issued by the Tehsildar stating that the claimant does not own any proprietary land and that forest land is the sole source of livelihood.',
    descriptionHi: 'तहसीलदार द्वारा जारी प्रमाण पत्र जिसमें कहा गया हो कि दावेदार के पास कोई मालिकाना भूमि नहीं है और वन भूमि ही आजीविका का एकमात्र स्रोत है।',
    descriptionUr: 'تحصیلدار کی طرف سے جاری کردہ سرٹیفکیٹ جس میں کہا گیا ہو کہ دعویدار کے پاس کوئی ملکیتی زمین نہیں ہے اور جنگلاتی زمین ہی روزگار کا واحد ذریعہ ہے۔',
    pageNo: '15',
    isAttached: true
  },
  {
    sNo: 11,
    documentName: 'Patwari Report',
    documentNameHi: 'पटवारी रिपोर्ट',
    documentNameUr: 'پٹواری کی رپورٹ',
    description: 'Revenue report detailing the extent of land and duration of possession as per records.',
    descriptionHi: 'राजस्व अभिलेखों के अनुसार भूमि के विस्तार और कब्जे की अवधि का विवरण देने वाली राजस्व रिपोर्ट।',
    descriptionUr: 'ریکارڈ کے مطابق زمین کی حد اور قبضے کی مدت کی تفصیل دینے والی ریونیو رپورٹ۔',
    pageNo: '16',
    isAttached: true
  },
  {
    sNo: 12,
    documentName: 'Tatima (Site Map)',
    documentNameHi: 'ततीमा (साइट मैप/नक्शा)',
    documentNameUr: 'تتیما (سائٹ کا نقشہ)',
    description: 'Site map prepared by Revenue Authorities showing the exact location and boundaries of the claimed land.',
    descriptionHi: 'राजस्व अधिकारियों द्वारा तैयार किया गया साइट मैप जो दावा की गई भूमि का सटीक स्थान और सीमाएं दर्शाता है।',
    descriptionUr: 'ریونیو حکام کا تیار کردہ سائٹ کا نقشہ جو دعویٰ کی گئی زمین کا صحیح مقام اور حدود دکھاتا ہے۔',
    pageNo: '17',
    isAttached: true
  },
  {
    sNo: 13,
    documentName: 'Jamabandi Nakal',
    documentNameHi: 'जमाबंदी नकल',
    documentNameUr: 'جمابندی کی نقل',
    description: 'Extract of Jamabandi (revenue record) related to the claimed land.',
    descriptionHi: 'दावा की गई भूमि से संबंधित जमाबंदी (राजस्व रिकॉर्ड) की प्रति।',
    descriptionUr: 'دعویٰ کی گئی زمین سے متعلق جمابندی (ریونیو ریکارڈ) کی نقل۔',
    pageNo: '18',
    isAttached: true
  },
  {
    sNo: 14,
    documentName: 'Girdawari Nakal (Old and Latest)',
    documentNameHi: 'गिरदावरी नकल (पुरानी और नवीनतम)',
    documentNameUr: 'گرداوری کی نقل (پرانی اور تازہ ترین)',
    description: 'Cultivation records showing agricultural use and possession over time.',
    descriptionHi: 'समय के साथ कृषि उपयोग और कब्जे को दर्शाने वाले कृषि रिकॉर्ड।',
    descriptionUr: 'وقت کے ساتھ زرعی استعمال اور قبضے کو دکھانے والے زرعی ریکارڈ۔',
    pageNo: '19-20',
    isAttached: true
  },
  {
    sNo: 15,
    documentName: 'Chula Chowkidara Nakal',
    documentNameHi: 'चूल्हा चौकीदारा नकल',
    documentNameUr: 'چولہا چوکیدار کی نقل',
    description: 'Traditional village record indicating habitation/residence in the area.',
    descriptionHi: 'क्षेत्र में निवास/बसावट को दर्शाने वाला पारंपरिक ग्राम रिकॉर्ड।',
    descriptionUr: 'علاقے میں رہائش/آبادی کو ظاہر کرنے والا روایتی گاؤں کا ریکارڈ۔',
    pageNo: '21',
    isAttached: true
  },
  {
    sNo: 16,
    documentName: 'Affidavit (Notarized)',
    documentNameHi: 'शपथ पत्र (नोटरीकृत)',
    documentNameUr: 'حلف نامہ (نوٹری شدہ)',
    description: 'Sworn affidavit by the claimant affirming the facts stated in the FRA claim.',
    descriptionHi: 'दावेदार द्वारा FRA दावे में बताए गए तथ्यों की पुष्टि करने वाला शपथ पत्र।',
    descriptionUr: 'دعویدار کی طرف سے FRA دعوے میں بیان کردہ حقائق کی تصدیق کرنے والا حلف نامہ۔',
    pageNo: '22',
    isAttached: true
  },
  {
    sNo: 17,
    documentName: 'Voter List',
    documentNameHi: 'मतदाता सूची',
    documentNameUr: 'ووٹر لسٹ',
    description: 'Extract of electoral roll showing the name of the claimant and/or family members.',
    descriptionHi: 'दावेदार और/या परिवार के सदस्यों का नाम दर्शाने वाली मतदाता सूची की प्रति।',
    descriptionUr: 'دعویدار اور/یا خاندان کے ارکان کا نام دکھانے والی ووٹر لسٹ کی نقل۔',
    pageNo: '23',
    isAttached: true
  },
  {
    sNo: 18,
    documentName: 'Any Other Supporting Documents',
    documentNameHi: 'अन्य सहायक दस्तावेज',
    documentNameUr: 'کوئی دیگر معاون دستاویزات',
    description: 'Additional documents supporting residence, occupation, possession, or livelihood, bills, certificates, etc.',
    descriptionHi: 'निवास, व्यवसाय, कब्जे, या आजीविका का समर्थन करने वाले अतिरिक्त दस्तावेज, बिल, प्रमाण पत्र आदि।',
    descriptionUr: 'رہائش، پیشے، قبضے، یا روزگار کی حمایت کرنے والی اضافی دستاویزات، بل، سرٹیفکیٹ وغیرہ۔',
    pageNo: '24',
    isAttached: true
  }
];

export const FRC_LETTERS_LIST: FrcLetterMeta[] = [
  {
    type: 'FRA_CLAIM_DOCUMENTS_INDEX',
    titleEn: '1. FRA Claim – Documents Index (As per Official Checklist)',
    titleHi: '1. वन अधिकार दावा - दस्तावेज अनुक्रमणिका / इंडेक्स सूची',
    titleUr: '1. فارسٹ رائٹس دعویٰ - دستاویزات انڈیکس فہرست',
    ruleRefEn: 'Official Statutory Checklist & Case Dossier Index',
    ruleRefHi: 'सांविधिक दावा पत्रावली एवं दस्तावेज इंडेक्स प्रारूप',
    ruleRefUr: 'قانونی دعویٰ ریکارڈ اور دستاویزات انڈیکس کی شکل',
    description: 'Prescribed 18-point official checklist & case dossier index with page numbers, document details, and claimant signature.'
  },
  {
    type: 'CLAIMANT_ACKNOWLEDGMENT_RECEIPT',
    titleEn: '2. Claimant Official Acknowledgment & Receipt Slip (Pawati)',
    titleHi: '2. दावा पावती रसीद पत्र (नियम 11(3))',
    titleUr: '2. دعویٰ وصولیابی رسید سلپ (پاوتی)',
    ruleRefEn: 'Under Rule 11(3) of FRA Rules 2008',
    ruleRefHi: 'वन अधिकार नियम, 2008 के नियम 11(3) के अंतर्गत',
    ruleRefUr: 'فارسٹ رائٹس رولز 2008 کے قاعدہ 11(3) کے تحت',
    description: 'Mandatory statutory acknowledgment receipt issued by FRC upon receiving Form A, B, or C with attached evidence.'
  },
  {
    type: 'NOTICE_SITE_VERIFICATION',
    titleEn: '3. Notice of Joint Field / Spot Verification',
    titleHi: '3. संयुक्त स्थलीय / मौका सत्यापन सूचना पत्र',
    titleUr: '3. مشترکہ فیلڈ معائنہ نوٹس',
    ruleRefEn: 'Under Rule 12(1)(a) of FRA Rules 2008',
    ruleRefHi: 'वन अधिकार नियम, 2008 के नियम 12(1)(क) के अंतर्गत',
    ruleRefUr: 'فارسٹ رائٹس رولز 2008 کے قاعدہ 12(1)(الف) کے تحت',
    description: 'Intimation notice to Claimant, Forest Department Beat Officer, and Revenue Patwari specifying date & spot for boundary verification.'
  },
  {
    type: 'FRC_SPOT_INSPECTION_PANCHNAMA',
    titleEn: '4. FRC Field Inspection Panchnama & Spot Verification Report',
    titleHi: '4. संयुक्त मौका मुआयना पंचनामा व सत्यापन प्रतिवेदन',
    titleUr: '4. موقع معائنہ پنچنامہ و تصدیقی رپورٹ',
    ruleRefEn: 'Under Rule 12(1)(b) of FRA Rules 2008 / 2012',
    ruleRefHi: 'वन अधिकार नियम, 2008/2012 के नियम 12(1)(ख) के अंतर्गत',
    ruleRefUr: 'فارسٹ رائٹس رولز 2008/2012 کے قاعدہ 12(1)(ب) کے تحت',
    description: 'Joint spot verification Panchnama recording exact boundaries, trees, cultivation history, GPS coordinates, and signed by all parties.'
  },
  {
    type: 'NOTICE_GRAM_SABHA_MEETING',
    titleEn: '5. Notice of Special Gram Sabha Meeting for FRA Claims',
    titleHi: '5. वन अधिकार दावों के विचारार्थ ग्राम सभा बैठक सूचना',
    titleUr: '5. گرام سبھا خصوصی اجلاس نوٹس',
    ruleRefEn: 'Under Rule 11(4) & Rule 12 of FRA Rules',
    ruleRefHi: 'वन अधिकार नियम के नियम 11(4) व 12 के अंतर्गत',
    ruleRefUr: 'فارسٹ رائٹس رولز کے قاعدہ 11(4) اور 12 کے تحت',
    description: 'Public statutory notice informing village residents & claimants of Gram Sabha date, venue, and agenda for claim approvals.'
  },
  {
    type: 'GRAM_SABHA_RESOLUTION',
    titleEn: '6. Statutory Gram Sabha Resolution for Claim Approval',
    titleHi: '6. ग्राम सभा दावा अनुमोदन / पारित प्रस्ताव पत्र',
    titleUr: '6. گرام سبھا دعویٰ منظوری قرار داد',
    ruleRefEn: 'Under Rule 12(3) & Section 6(1) of FRA Act',
    ruleRefHi: 'अधिनियम की धारा 6(1) व नियम 12(3) के अंतर्गत',
    ruleRefUr: 'ایکٹ کی دفعہ 6(1) اور قاعدہ 12(3) کے تحت',
    description: 'Formal Gram Sabha resolution approving or modifying individual/community claims with verified land area and forwarding to SDLC.'
  },
  {
    type: 'NOTICE_HEARING_MODIFICATION',
    titleEn: '7. Notice of Opportunity of Hearing / Discrepancy Clarification',
    titleHi: '7. दावेदार को सुनवाई का अवसर / संशोधन सूचना पत्र',
    titleUr: '7. سماعت کا موقع / وضاحت نوٹس',
    ruleRefEn: 'Under Rule 12(4) of FRA Rules 2008',
    ruleRefHi: 'वन अधिकार नियम, 2008 के नियम 12(4) के अंतर्गत',
    ruleRefUr: 'فارسٹ رائٹس رولز 2008 کے قاعدہ 12(4) کے تحت',
    description: 'Statutory notice issued if any discrepancy or boundary modification arises, granting 15 days to present explanations.'
  },
  {
    type: 'FORWARDING_LETTER_TO_SDLC',
    titleEn: '8. Official Forwarding Letter of Claims Portfolio to SDLC',
    titleHi: '8. अनुविभागीय स्तरीय समिति (SDLC) को दावा प्रेषण पत्र',
    titleUr: '8. سب ڈویژنل لیول کمیٹی کو ترسیل خط',
    ruleRefEn: 'Under Section 6(2) of FRA Act, 2006',
    ruleRefHi: 'अधिनियम की धारा 6(2) के अंतर्गत',
    ruleRefUr: 'ایکٹ کی دفعہ 6(2) کے تحت',
    description: 'Official dispatch letter transmitting all verified claims, Panchnama, and Gram Sabha resolutions to Sub-Divisional Officer (SDM).'
  },
  {
    type: 'REQUEST_SPECIAL_GRAM_SABHA',
    titleEn: '9. Request to BDO for Special Gram Sabha',
    titleHi: '9. विशेष ग्राम सभा बैठक हेतु खण्ड विकास अधिकारी को अनुरोध',
    titleUr: '9. خصوصی گرام سبھا میٹنگ کے لئے بی ڈی او کو درخواست',
    ruleRefEn: 'Statutory Requirement under FRA Rules',
    ruleRefHi: 'वन अधिकार नियम के अंतर्गत',
    ruleRefUr: 'فارسٹ رائٹس رولز کے تحت قانونی تقاضا',
    description: 'Formal request from the FRC Chairperson to the Block Development Officer to convene a Special Gram Sabha meeting.'
  }
  ,
  {
    type: 'FRC_RECOMMENDATION_LETTER',
    titleEn: '10. FRC Recommendation to Gram Sabha',
    titleHi: '10. वन अधिकार समिति अनुशंसा (ग्राम सभा को)',
    titleUr: '10. فارسٹ رائٹس کمیٹی کی سفارش (گرام سبھا کو)',
    ruleRefEn: 'Rule 11(2)',
    ruleRefHi: 'नियम 11(2)',
    ruleRefUr: 'قاعدہ 11(2)',
    description: 'Recommendation of the FRC for the claim to be considered by the Gram Sabha.'
  }
];

export const DEFAULT_FRC_LETTER_DATA: FrcLetterData = {
  letterType: 'FRA_CLAIM_DOCUMENTS_INDEX',
  letterNo: 'FRC/2026/DOC-042',
  date: new Date().toISOString().split('T')[0],
  gramSabhaName: 'Gram Sabha Birgudi',
  village: 'Birgudi',
  gramPanchayat: 'Birgudi',
  tehsil: 'Nagri',
  district: 'Dhamtari',
  state: 'Chhattisgarh',
  
  claimantName: 'Ramu Ram Kamar',
  claimantFatherName: 'Late Sukhram Kamar',
  claimantCategory: 'Scheduled Tribe (Kamar PTG)',
  claimRefNo: 'FRA-2026-A-0042',
  claimType: 'Form A - Individual Forest Right (IFR)',
  landArea: '1.50 Hectares',
  compartmentKhasraNo: 'Khasra No. 102/4',
  
  verificationDate: '2026-08-15',
  verificationTime: '10:00 AM',
  venueOrSpot: 'Claimed Forest Land near Birgudi',
  forestOfficerNameOrBeat: 'Shri D.K. Sharma (Beat Guard)',
  revenuePatwariName: 'Shri R.K. Patel (Patwari Halka 12)',
  
  frcPesidentName: 'Mohd Akhter',
  frcSecretaryName: 'Suresh Kumar',
  
  gramSabhaResolutionNo: 'GS/2026/08',
  gramSabhaDate: '2026-08-20',
  totalPresentMembers: '125',
  approvalRemarks: 'Claim verified and approved for 1.50 Hectares.',
  
  sdlcOfficerTitle: 'Sub-Divisional Officer (Revenue)',
  customNotes: ''
};

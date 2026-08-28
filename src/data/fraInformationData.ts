// Official Forest Rights Act, 2006 (FRA) Statutory Information & MoTA Resource Compendium

export type FraLanguage = 'en' | 'hi' | 'ur' | 'roman_ur';

export { FRA_LEGAL_GLOSSARY } from './fraGlossaryData';
export type { FraGlossaryItem } from './fraGlossaryData';
export { FRA_SECTION_3_1_FAQS } from './fraSection3FaqsData';

export interface FraSectionItem {
  id: string;
  sectionNumber: string;
  title: Record<FraLanguage, string>;
  category: 'individual' | 'community' | 'cfr' | 'development' | 'governance' | 'penalties';
  officialLawText: Record<FraLanguage, string>;
  simplifiedExplanation: Record<FraLanguage, string>;
  keyPoints: Record<FraLanguage, string[]>;
  applicableForm: 'FORM_A' | 'FORM_B' | 'FORM_C' | 'NONE';
  keywords: string[];
}

export interface FraTimelineStep {
  stepNumber: number;
  authority: Record<FraLanguage, string>;
  roleTitle: Record<FraLanguage, string>;
  composition: Record<FraLanguage, string>;
  duration: Record<FraLanguage, string>;
  duties: Record<FraLanguage, string[]>;
  statutoryRule: string;
  badgeColor: string;
}

export interface FraFaqItem {
  id: string;
  question: Record<FraLanguage, string>;
  answer: Record<FraLanguage, string>;
  category: 'basics' | 'authorities' | 'evidence' | 'rejection' | 'rights';
  keywords: string[];
}

export interface FraOfficialDocItem {
  id: string;
  title: string;
  titleHi: string;
  category: 'act_rules' | 'guidelines' | 'training' | 'progress_reports' | 'judgments';
  gazetteRef: string;
  issuedBy: string;
  description: string;
  officialUrl: string;
  fileType: string;
}

export interface FraLearningCard {
  id: string;
  iconName: string;
  title: Record<FraLanguage, string>;
  subtitle: Record<FraLanguage, string>;
  readTime: string;
  summary: Record<FraLanguage, string>;
  bulletPoints: Record<FraLanguage, string[]>;
  actionLabel: Record<FraLanguage, string>;
  targetSectionId?: string;
}

export const FRA_ABOUT_DATA: Record<FraLanguage, {
  title: string;
  subtitle: string;
  whatIsFra: string;
  purpose: string;
  historicalInjustice: string;
  whoCanClaim: {
    fdst: { title: string; desc: string; criteria: string[] };
    otfd: { title: string; desc: string; criteria: string[] };
    cutoffDate: string;
    landLimit: string;
  };
}> = {
  en: {
    title: 'About the Forest Rights Act, 2006',
    subtitle: 'The Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006',
    whatIsFra: 'The Forest Rights Act, 2006 (FRA) is a landmark legislation enacted by the Parliament of India on 29th December 2006 (notified on 31st December 2007) to recognize and vest statutory forest rights and occupation in forest land in forest-dwelling Scheduled Tribes and Other Traditional Forest Dwellers.',
    purpose: 'To secure tenure, livelihood rights, traditional knowledge, and community management powers over forests, while balancing democratic conservation with tribal self-governance under the authority of the Gram Sabha.',
    historicalInjustice: 'The Preamble of the Act explicitly acknowledges that forest rights on ancestral lands and habitats were not adequately recognized during the colonial regime as well as in independent India, resulting in historical injustice to forest-dwelling communities who are integral to the very survival and sustainability of the forest ecosystem.',
    whoCanClaim: {
      fdst: {
        title: 'Forest Dwelling Scheduled Tribes (FDST)',
        desc: 'Members or communities of Scheduled Tribes who primarily reside in and depend on forests or forest lands for bona fide livelihood needs.',
        criteria: [
          'Must belong to a recognized Scheduled Tribe in that State/area',
          'Must have been in occupation of forest land prior to 13th December 2005',
          'Must depend on forest land for bona fide livelihood needs'
        ]
      },
      otfd: {
        title: 'Other Traditional Forest Dwellers (OTFD)',
        desc: 'Any member or community who has resided in and depended on forest land for at least three generations.',
        criteria: [
          'Must have resided in forest land for at least 3 generations (75 years prior to 13 Dec 2005, i.e. since 1930)',
          'Must have been in occupation of forest land prior to 13th December 2005',
          'Must depend on forest land for bona fide livelihood needs'
        ]
      },
      cutoffDate: '13th December 2005 (Mandatory cut-off date for land occupation)',
      landLimit: 'Maximum up to 4 Hectares (9.88 Acres) per claimant family actually under occupation'
    }
  },
  hi: {
    title: 'वन अधिकार अधिनियम, 2006 (FRA) का परिचय',
    subtitle: 'अनुसूचित जनजाति और अन्य पारंपरिक वन निवासी (वन अधिकारों की मान्यता) अधिनियम, 2006',
    whatIsFra: 'वन अधिकार अधिनियम, 2006 भारत की संसद द्वारा पारित एक ऐतिहासिक कानून है जो वन में निवास करने वाली अनुसूचित जनजातियों (ST) और अन्य पारंपरिक वन निवासियों (OTFD) के वन भूमि और संसाधनों पर पारंपरिक अधिकारों को कानूनी मान्यता और पट्टा प्रदान करता है।',
    purpose: 'वन आश्रित समुदायों को भूमि का स्थायी कानूनी मालिकाना हक देना, आजीविका के साधनों (गौण वनोपज, चराई) की सुरक्षा करना तथा ग्राम सभा के माध्यम से वनों के संरक्षण व प्रबंधन का अधिकार सौंपना।',
    historicalInjustice: 'अधिनियम की प्रस्तावना में स्पष्ट रूप से स्वीकार किया गया है कि ब्रिटिश औपनिवेशिक काल तथा स्वतंत्र भारत में भी वन कानूनों के निर्माण के समय वनों में पीढ़ियों से रहने वाले आदिवासियों के अधिकारों को दर्ज नहीं किया गया, जिससे उनके साथ ऐतिहासिक अन्याय हुआ। यह कानून उसी ऐतिहासिक अन्याय को समाप्त करता है।',
    whoCanClaim: {
      fdst: {
        title: 'वन निवासी अनुसूचित जनजाति (FDST)',
        desc: 'अनुसूचित जनजाति के वे सदस्य जो प्राथमिक रूप से वनों में निवास करते हैं और अपनी आजीविका के लिए वन भूमि पर निर्भर हैं।',
        criteria: [
          'संबंधित राज्य/क्षेत्र की अधिसूचित अनुसूचित जनजाति का सदस्य होना आवश्यक है',
          '13 दिसंबर 2005 से पूर्व वन भूमि पर कब्जा / निवास होना चाहिए',
          'वास्तविक आजीविका के लिए वन भूमि पर निर्भरता होनी चाहिए'
        ]
      },
      otfd: {
        title: 'अन्य पारंपरिक वन निवासी (OTFD)',
        desc: 'गैर-एसटी समुदाय या व्यक्ति जो कम से कम तीन पीढ़ियों से वन भूमि पर रह रहे हैं।',
        criteria: [
          'कम से कम 3 पीढ़ियों (75 वर्ष, 13 दिसंबर 2005 से पहले यानी वर्ष 1930 से) से वन क्षेत्र में निवास',
          '13 दिसंबर 2005 से पहले से संबंधित वन भूमि पर वास्तविक कब्जा',
          'आजीविका हेतु वन भूमि व वनोपज पर निर्भरता'
        ]
      },
      cutoffDate: '13 दिसंबर 2005 (भूमि कब्जे के लिए अनिवार्य कट-ऑफ तारीख)',
      landLimit: 'अधिकतम 4 हेक्टेयर (लगभग 9.88 एकड़) वास्तविक कब्जा भूमि'
    }
  },
  ur: {
    title: 'جنگلات کے حقوق کا قانون 2006 (FRA)',
    subtitle: 'شیڈولڈ ٹرائبز اور دیگر روایتی جنگلاتی باشندوں کے حقوق کی تسلیم کا قانون',
    whatIsFra: 'فارسٹ رائٹس ایکٹ 2006 بھارتی پارلیمنٹ کا ایک تاریخی قانون ہے جس کا مقصد جنگلات میں رہنے والے قبائلیوں (ST) اور دیگر روایتی باشندوں (OTFD) کے اراضی اور جنگلاتی وسائل پر قانونی حقوق تسلیم کرنا ہے۔',
    purpose: 'جنگل پر منحصر خاندانوں کو روزی روٹی، پٹے کی ضمانت، چرائی اور گرام سبھا کے ذریعے جنگلات کے انتظام کے مکمل اختیارات فراہم کرنا۔',
    historicalInjustice: 'قانون کے دیباچے میں تسلیم کیا گیا ہے کہ برطانوی دور اور بعد میں بھی جنگلاتی حقوق کو ریکارڈ نہ کر کے ان برادریوں کے ساتھ تاریخی ناانصافی کی گئی تھی۔ یہ قانون اس ناانصافی کا ازالہ کرتا ہے۔',
    whoCanClaim: {
      fdst: {
        title: 'جنگلاتی شیڈولڈ ٹرائبز (FDST)',
        desc: 'شیڈولڈ ٹرائب کے ارکان جو بنیادی طور پر جنگل میں رہتے ہیں اور روزی روٹی کے لیے اس پر منحصر ہیں۔',
        criteria: [
          'متعلقہ ریاست کے تسلیم شدہ ایس ٹی کا رکن ہونا لازمی ہے',
          '13 دسمبر 2005 سے پہلے جنگلاتی اراضی پر قبضہ ہونا ضروری ہے',
          'روزی روٹی کے لیے جنگلاتی زمین پر انحصار ہو'
        ]
      },
      otfd: {
        title: 'دیگر روایتی جنگلاتی باشندے (OTFD)',
        desc: 'ایسے غیر قبائلی باشندے جو کم از کم تین نسلوں (75 سال) سے جنگل میں رہ رہے ہیں۔',
        criteria: [
          'کم از کم 3 نسلیں (75 سال، یعنی 1930 سے) جنگل میں رہائش کا ثبوت',
          '13 دسمبر 2005 سے پہلے جنگلاتی زمین پر قبضہ',
          'روزی روٹی کے لیے جنگلات پر انحصار'
        ]
      },
      cutoffDate: '13 دسمبر 2005 (لازمی کٹ آف تاریخ)',
      landLimit: 'زیادہ سے زیادہ 4 ہیکٹر فی دعوے دار خاندان'
    }
  },
  roman_ur: {
    title: 'Forest Rights Act, 2006 (FRA) Ki Jankari',
    subtitle: 'Scheduled Tribes aur Deegar Riwayati Jungle Baashindon Ke Huqooq Ka Qanoon',
    whatIsFra: 'Forest Rights Act 2006 (FRA) Hindustan ki Parliament ka ek tareekhi qanoon hai jo jungle mein rehne wale Scheduled Tribes (ST) aur deegar riwayati jungle baashindon (OTFD) ke zameen aur jungle ke wasail par qanooni huqooq ko tasleem karta hai.',
    purpose: 'Jungle mein aabad logon ko zameen ka pakka patta dena, rozi roti ke wasail (MFP, charai) ko mehfooz karna aur Gram Sabha ke zariye jungle ke intizam ka haq dena.',
    historicalInjustice: 'Qanoon ke shuruati bayan mein saaf likha hai ke Angrezi daur aur aazadi ke baad bhi qanoon banate waqt jungle ke qadeem baashindon ke huqooq ko darj nahi kiya gaya tha, jisse unke sath tareekhi na-insafi hui. Ye qanoon us ghalti ko theek karta hai.',
    whoCanClaim: {
      fdst: {
        title: 'Forest Dwelling Scheduled Tribes (FDST)',
        desc: 'ST biradri ke log jo jungle mein rehte hain aur rozi roti ke liye jungle ki zameen par munhasir hain.',
        criteria: [
          'State ke recognized Scheduled Tribe ka rukan hona zaroori hai',
          '13 December 2005 se pehle se zameen par qabza hona chahiye',
          'Rozi roti ke liye jungle par inhesar hona chahiye'
        ]
      },
      otfd: {
        title: 'Other Traditional Forest Dwellers (OTFD)',
        desc: 'Deegar biradriyan jo kam az kam 3 naslon (75 saal) se jungle mein reh rahi hain.',
        criteria: [
          'Kam az kam 3 naslein (75 saal, yani 1930 se) jungle mein rehne ka saboot',
          '13 December 2005 se pehle se zameen par qabza',
          'Guzar basar ke liye jungle par inhesar'
        ]
      },
      cutoffDate: '13 December 2005 (Zameen qabze ki aakhri tareekh)',
      landLimit: 'Zyada se zyada 4 Hectare (qareeban 9.88 Acre) fe khandan'
    }
  }
};

export const FRA_SECTIONS_DATA: FraSectionItem[] = [
  {
    id: 'sec-3-overview',
    sectionNumber: 'Section 3',
    title: {
      en: 'Section 3: Forest Rights of Forest Dwelling Communities',
      hi: 'धारा 3: वन निवासी समुदायों के वन अधिकार',
      ur: 'دفعہ 3: جنگلاتی برادریوں کے جنگلاتی حقوق',
      roman_ur: 'Section 3: Jungle Me Rehne Walon Ke Huqooq'
    },
    category: 'individual',
    officialLawText: {
      en: 'Section 3 of the Act enumerates all statutory forest rights recognized and vested in forest dwelling Scheduled Tribes and other traditional forest dwellers.',
      hi: 'अधिनियम की धारा 3 में उन सभी वैधानिक वन अधिकारों की सूची दी गई है जो अनुसूचित जनजातियों और अन्य पारंपरिक वन निवासियों में निहित किए गए हैं।',
      ur: 'ایکٹ کی دفعہ 3 ان تمام جنگلاتی حقوق کو بیان کرتی ہے جو قبائلیوں اور دیگر باشندوں کے لیے تسلیم کیے گئے ہیں۔',
      roman_ur: 'Section 3 mein un tamam qanooni huqooq ki fehrist hai jo ST aur OTFD biradriyon ko diye gaye hain.'
    },
    simplifiedExplanation: {
      en: 'This is the core section of the FRA. It grants both Individual Rights (land for house & farming) and Community Rights (forest produce, grazing, water bodies, conservation powers).',
      hi: 'यह कानून की मुख्य धारा है। यह व्यक्तिगत अधिकार (मकान व खेती की जमीन) तथा सामुदायिक अधिकार (वनोपज, चराई, जल स्रोत, वनों का संरक्षण) दोनों प्रदान करती है।',
      ur: 'یہ بنیادی دفعہ ہے جو ذاتی حقوق (گھر اور کھیتی کی زمین) اور اجتماعی حقوق (پیداوار، چرائی اور حفاظت) دیتی ہے۔',
      roman_ur: 'Ye qanoon ka markazi section hai jo zaati huqooq (makan aur kheti) aur samudaik huqooq (charai, jungle پیداوار) deta hai.'
    },
    keyPoints: {
      en: ['Covers both Individual (Form A) and Community (Form B & C) claims', 'Rights are inheritable but non-transferable', 'Protects against eviction without due process'],
      hi: ['व्यक्तिगत (प्रारूप क) और सामुदायिक (प्रारूप ख व ग) दोनों अधिकारों को शामिल करता है', 'अधिकार वंशानुगत हैं लेकिन बेचे या हस्तांतरित नहीं किए जा सकते', 'बिना कानूनी प्रक्रिया के बेदखली से सुरक्षा प्रदान करता है'],
      ur: ['انفرادی اور اجتماعی دونوں حقوق شامل ہیں', 'حقوق وراثتی ہیں لیکن بیچے نہیں جا سکتے', 'بغیر قانونی عمل کے بے دخلی سے تحفظ'],
      roman_ur: ['Individual aur Community dono dawe shamil hain', 'Haq virasat me milta hai par becha nahi ja sakta', 'Baghair qanooni karwayi be-dakhl nahi kiya ja sakta']
    },
    applicableForm: 'NONE',
    keywords: ['Section 3', 'धारा 3', 'Forest Rights', 'Vesting of rights']
  },
  {
    id: 'sec-3-1-a',
    sectionNumber: 'Section 3(1)(a)',
    title: {
      en: 'Section 3(1)(a): Habitation & Self-Cultivation (Individual Forest Rights)',
      hi: 'धारा 3(1)(क): आवास एवं स्वयं खेती का अधिकार (व्यक्तिगत वन अधिकार)',
      ur: 'دفعہ 3(1)(a): رہائش اور خود کاشت کا حق (انفرادی جنگلاتی حق)',
      roman_ur: 'Section 3(1)(a): Awas Aur Kheti Ka Haq (IFR)'
    },
    category: 'individual',
    officialLawText: {
      en: 'Right to hold and live in the forest land under the individual or common occupation for habitation or for self-cultivation for livelihood by a member or members of a forest dwelling Scheduled Tribe or other traditional forest dwellers.',
      hi: 'अनुसूचित जनजाति या अन्य पारंपरिक वन निवासी के किसी सदस्य या सदस्यों द्वारा आजीविका के लिए आवास या स्वयं खेती हेतु व्यक्तिगत या सामान्य कब्जे के अधीन वन भूमि को धारण करने और उसमें रहने का अधिकार।',
      ur: 'اپنی روزی روٹی کے لیے رہائش یا خود کاشت کی غرض سے انفرادی یا مشترکہ قبضے کے تحت جنگلاتی زمین پر رہنے کا حق۔',
      roman_ur: 'Apni rozi roti ke liye rehne (makan) ya khud kheti karne ke liye jungle ki zameen par qanooni patta pane ka haq.'
    },
    simplifiedExplanation: {
      en: 'If you or your family have built a home or do farming on forest land occupied before 13 Dec 2005, you get a permanent legal land title (Patta) jointly in the name of husband and wife (up to 4 hectares).',
      hi: 'यदि आप या आपका परिवार 13 दिसंबर 2005 से पूर्व वन भूमि पर मकान बनाकर रह रहा है या खेती कर रहा है, तो आपको पति-पत्नी के संयुक्त नाम से अधिकतम 4 हेक्टेयर तक का स्थायी कानूनी पट्टा प्राप्त होता है।',
      ur: 'اگر آپ 13 دسمبر 2005 سے پہلے جنگلاتی زمین پر گھر بنا کر رہ رہے ہیں یا کھیتی کر رہے ہیں، تو میاں بیوی کے مشترکہ نام پر 4 ہیکٹر تک کا پٹہ ملتا ہے۔',
      roman_ur: 'Agar aap 13 Dec 2005 se pehle se jungle zameen par ghar bana kar reh rahe hain ya kheti karte hain, to husband aur wife ke mushtarka naam par 4 hectare tak ka patta milta hai.'
    },
    keyPoints: {
      en: ['Claimed using Form A', 'Joint title for both spouses', 'No eviction allowed under Sec 4(5) until verification is complete'],
      hi: ['प्रारूप क (Form A) द्वारा दावा किया जाता है', 'पति और पत्नी दोनों के नाम पर संयुक्त पट्टा जारी होता है', 'जांच पूरी होने तक धारा 4(5) के तहत बेदखल नहीं किया जा सकता'],
      ur: ['فارم اے کے ذریعے دعویٰ کیا جاتا ہے', 'میاں اور بیوی دونوں کے نام پر مشترکہ پٹہ', 'جانچ مکمل ہونے تک دفعہ 4(5) کے تحت بے دخلی پر مکمل پابندی'],
      roman_ur: ['Form A ke zariye claim hota hai', 'Mian-Biwi ke joint naam par title deed milti hai', 'Verification hone tak eviction par Section 4(5) ke tehat rok']
    },
    applicableForm: 'FORM_A',
    keywords: ['Section 3(1)(a)', '3(1)(a)', '3.1.a', 'IFR', 'Individual Forest Rights', 'Self Cultivation', 'Habitation', 'Form A', 'Patta', 'Title deed']
  },
  {
    id: 'sec-3-1-b',
    sectionNumber: 'Section 3(1)(b)',
    title: {
      en: 'Section 3(1)(b): Community Rights (Nistar & Customary Entitlements)',
      hi: 'धारा 3(1)(ख): सामुदायिक अधिकार (निस्तार एवं पारंपरिक हक)',
      ur: 'دفعہ 3(1)(b): اجتماعی حقوق (نستار اور روایتی حقوق)',
      roman_ur: 'Section 3(1)(b): Samudaik Nistar Huqooq'
    },
    category: 'community',
    officialLawText: {
      en: 'Community rights such as nistar, by whatever name called, including those used in erstwhile princely states, Zamindari or such intermediary regimes.',
      hi: 'सामुदायिक अधिकार जैसे निस्तार, चाहे किसी भी नाम से जाने जाते हों, जिनमें पूर्ववर्ती रियासतों, ज़मींदारी या ऐसी मध्यवर्ती व्यवस्थाओं में प्रयुक्त अधिकार शामिल हैं।',
      ur: 'اجتماعی حقوق جیسے نستار، خواہ کسی بھی نام سے پکارے جائیں، بشمول سابقہ ریاستوں یا زمینداری نظام میں تسلیم شدہ حقوق۔',
      roman_ur: 'Samudaik huqooq jaise nistar, chahe kisi bhi naam se pukare jate hon, riyasati daur ya zamindari nizam ke qadeem haqooq.'
    },
    simplifiedExplanation: {
      en: 'Guarantees traditional community rights such as taking timber for house repair, firewood, thatch, bamboo, and customary village resources from forest land.',
      hi: 'गाँव के पारंपरिक सामुदायिक अधिकारों जैसे मकान मरम्मत के लिए लकड़ी, जलाऊ लकड़ी, घास-फूस, बांस और गाँव के साझा संसाधनों पर कानूनी अधिकार देता है।',
      ur: 'گاؤں کے روایتی حقوق جیسے گھر کی مرمت کی لکڑی، جلانے کی لکڑی، گھاس اور گاؤں کے وسائل کے استعمال کا حق۔',
      roman_ur: 'Gaon ke riwayati nistar huqooq jaise ghar ki marammat ki lakdi, jalawan lakdi aur ghaas par haq.'
    },
    keyPoints: {
      en: ['Claimed using Form B', 'Belongs to the whole Gram Sabha / Village Community', 'No fee or penalty can be levied by Forest Department'],
      hi: ['प्रारूप ख (Form B) द्वारा दावा किया जाता है', 'समस्त ग्राम सभा / ग्राम समुदाय का सामूहिक अधिकार है', 'वन विभाग द्वारा कोई जुर्माना या शुल्क नहीं लिया जा सकता'],
      ur: ['فارم بی کے ذریعے دعویٰ', 'پوری گرام سبھا کا اجتماعی حق', 'محکمہ جنگلات کی طرف سے جرمانے کی ممانعت'],
      roman_ur: ['Form B ke tehat claim hota hai', 'Poore gaon / Gram Sabha ka haq hota hai', 'Forest Department koi jurmana ya tax nahi laga sakta']
    },
    applicableForm: 'FORM_B',
    keywords: ['Section 3(1)(b)', '3(1)(b)', 'Nistar', 'Community Rights', 'CR', 'Form B', 'Customary Rights']
  },
  {
    id: 'sec-3-1-c',
    sectionNumber: 'Section 3(1)(c)',
    title: {
      en: 'Section 3(1)(c): Minor Forest Produce (MFP) Ownership & Trade',
      hi: 'धारा 3(1)(ग): लघु वनोपज (MFP) का मालिकाना हक, संग्रहण एवं विक्रय',
      ur: 'دفعہ 3(1)(c): معمولی جنگلاتی پیداوار (MFP) کی ملکیت اور تجارت',
      roman_ur: 'Section 3(1)(c): Minor Forest Produce (MFP) Ka Haq'
    },
    category: 'community',
    officialLawText: {
      en: 'Right of ownership, access to collect, use, and dispose of minor forest produce which has been traditionally collected within or outside village boundaries.',
      hi: 'लघु वनोपज के स्वामित्व, उसे एकत्र करने, उपयोग करने और विक्रय/निपटान करने का अधिकार जो पारंपरिक रूप से गाँव की सीमाओं के भीतर या बाहर एकत्र किया जाता रहा है।',
      ur: 'معمولی جنگلاتی پیداوار پر ملکیت، جمع کرنے، استعمال کرنے اور فروخت کرنے کا مکمل حق۔',
      roman_ur: 'Minor Forest Produce (MFP) ka malikana haq, jungle se ikattha karne, istemal karne aur bechne ka aazad haq.'
    },
    simplifiedExplanation: {
      en: 'Complete ownership of all non-timber forest produce (Bamboo, Tendu Patta, Mahua, Honey, Lac, Medicinal Herbs, Roots, Gums, Wild Edibles). No transit permits or royalty fees needed; communities can freely sell them.',
      hi: 'सभी गैर-इमारती वनोपजों (बांस, तेंदू पत्ता, महुआ, शहद, लाख, जड़ी-बूटियाँ, गोंद, कंद-मूल) पर आदिवासियों का 100% मालिकाना हक। इसके परिवहन के लिए किसी वन विभाग के ट्रांजिट पास (TP) की आवश्यकता नहीं है।',
      ur: 'بانس، تیندُو پتا، شہد، گوند، مہوا اور جڑی بوٹیوں پر 100 فیصد ملکیت۔ کسی ٹرانزٹ پاس یا پرمٹ کی ضرورت نہیں۔',
      roman_ur: 'Bans, Tendu patta, Mahua, Shehad, Lakh aur Jaribootiyan par poora malikana haq. Kisi Transit Pass (TP) ki zaroorat nahi.'
    },
    keyPoints: {
      en: ['Defined under Sec 2(i) including Bamboo & Cane', 'Free transit without Forest Dept monopoly or permits', 'Applicable to both individuals and Gram Sabha'],
      hi: ['धारा 2(i) के तहत बांस और बेंत भी लघु वनोपज हैं', 'वन विभाग के एकाधिकार से मुक्त, सीधा व्यापार अधिकार', 'व्यक्तिगत और ग्राम सभा दोनों स्तर पर लागू'],
      ur: ['بانس اور بید بھی معمولی پیداوار میں شامل ہیں', 'محکمہ جنگلات کی اجارہ داری ختم', 'افراد اور گرام سبھا دونوں کے لیے لاگو'],
      roman_ur: ['Sec 2(i) ke mutabiq Bans bhi MFP mein shamil hai', 'Transit Pass ki qaid khatam', 'Form B ke zariye samudaik taur par darj hota hai']
    },
    applicableForm: 'FORM_B',
    keywords: ['Section 3(1)(c)', '3(1)(c)', 'MFP', 'Minor Forest Produce', 'Tendu Patta', 'Bamboo', 'Mahua', 'Honey', 'Medicinal herbs', 'NTFP']
  },
  {
    id: 'sec-3-1-d',
    sectionNumber: 'Section 3(1)(d)',
    title: {
      en: 'Section 3(1)(d): Grazing & Pastoralist Access Rights',
      hi: 'धारा 3(1)(घ): चराई एवं घुमंतू/पशुपालक समुदायों के पारंपरिक अधिकार',
      ur: 'دفعہ 3(1)(d): چرائی اور خانہ بدوش چرواہوں کے حقوق',
      roman_ur: 'Section 3(1)(d): Charai Aur Gujjar-Bakarwal Huqooq'
    },
    category: 'community',
    officialLawText: {
      en: 'Other community rights of uses or entitlements such as fish and other products of water bodies, grazing (both settled and transhumant) and traditional seasonal resource access of nomadic or pastoralist communities.',
      hi: 'उपयोग या हकों के अन्य सामुदायिक अधिकार जैसे जल निकायों की मछली और अन्य उत्पाद, चराई (स्थायी और मौसमी दोनों) और घुमंतू या पशुपालक समुदायों की पारंपरिक मौसमी संसाधन पहुंच।',
      ur: 'پانی کے ذخائر کی مچھلیاں، چراگاہوں کا استعمال اور خانہ بدوش یا مویشی پالنے والے چرواہوں کے موسمی راستے اور حقوق۔',
      roman_ur: 'Pani ke talab, machli pakadne, janwaron ki charai aur mousami ghoomne wale Gujjar, Bakarwal, Gaddi biradriyon ke charagahon par haq.'
    },
    simplifiedExplanation: {
      en: 'Protects grazing rights (both local village grazing and seasonal migration routes/dhoks/bahaks of nomadic pastoralists like Gujjar, Bakarwal, Gaddi, Maldhari, Raika) and fishing rights in water bodies.',
      hi: 'स्थानीय गाँव के मवेशियों की चराई तथा मौसमी प्रवास करने वाले घुमंतू पशुपालक समुदायों (जैसे गुज्जर, बकरवाल, गद्दी, रैका, मालधारी आदि) के चरागाहों, ढाक/मर्गों और रास्तों पर पूर्ण अधिकार।',
      ur: 'مقامی مویشیوں کی چرائی اور گوجر، بکروال، گدی برادریوں کے موسمی راستوں اور چراگاہوں پر مکمل تحفظ۔',
      roman_ur: 'Maweshi charane ka haq aur mousami hijrat karne wale charwaha biradriyon ke margon aur charagahon par pakka haq.'
    },
    keyPoints: {
      en: ['Covers settled and transhumant pastoralists', 'Protects traditional migratory routes and highland pastures (dhoks/margs)', 'Includes fishing and water body usage'],
      hi: ['स्थायी एवं मौसमी दोनों पशुपालकों के लिए', 'पारंपरिक प्रवास मार्गों और ऊंचे चरागाहों (ढोक/मर्ग) का संरक्षण', 'मछली पालन एवं जल स्रोतों का उपयोग शामिल'],
      ur: ['مستقل اور موسمی دونوں چرواہوں کے لیے', 'روایتی چراگاہوں اور راستوں کا تحفظ', 'مچھلی پکڑنے اور پانی کے استعمال کی آزادی'],
      roman_ur: ['Settled aur migratory dono pastoralists ke liye', 'Traditional routes aur pastures ka qanooni tahaffuz', 'Form B ke zariye claim kiya jata hai']
    },
    applicableForm: 'FORM_B',
    keywords: ['Section 3(1)(d)', '3(1)(d)', 'Grazing', 'Pastoralist', 'Gujjar', 'Bakarwal', 'Transhumant', 'Fishing', 'Water bodies', 'Charai']
  },
  {
    id: 'sec-3-1-e',
    sectionNumber: 'Section 3(1)(e)',
    title: {
      en: 'Section 3(1)(e): Community Tenures of Habitat (PVTGs)',
      hi: 'धारा 3(1)(ङ): विशेष रूप से कमज़ोर जनजातीय समूहों (PVTG) के पर्यावास अधिकार',
      ur: 'دفعہ 3(1)(e): خصوصی کمزور قبائل (PVTGs) کے مسکن کے حقوق',
      roman_ur: 'Section 3(1)(e): Habitat Rights (PVTGs)'
    },
    category: 'community',
    officialLawText: {
      en: 'Rights including community tenures of habitat and habitations for primitive tribal groups and pre-agricultural communities.',
      hi: 'आदिम जनजातीय समूहों और कृषि-पूर्व समुदायों के लिए पर्यावास और निवास के सामुदायिक पट्टे सहित अधिकार।',
      ur: 'قدیم قبائلی گروہوں اور زرعی دور سے پہلے کی برادریوں کے روایتی مسکن کے اجتماعی حقوق۔',
      roman_ur: 'Primitive Tribal Groups (PVTGs) ke poore riwayati ilaqe (Habitat) par samudaik patte ka haq.'
    },
    simplifiedExplanation: {
      en: 'Special collective territorial rights over entire customary habitats for Particularly Vulnerable Tribal Groups (PVTGs) like Baiga, Chenchu, Birhor, Maria Gond, Dongria Kondh, etc.',
      hi: 'विशेष रूप से कमज़ोर जनजातीय समूहों (PVTGs) को उनके पूरे पारंपरिक पर्यावास (जंगल और प्राकृतिक परिवेश) पर सामूहिक अधिकार प्रदान करता है।',
      ur: 'انتہائی پسماندہ قبائل کو ان کے پورے روایتی مسکن پر اجتماعی حقوق دیتا ہے۔',
      roman_ur: 'Khas kamzor tribal groups (PVTGs) ko unke poore ilaqe par samudaik rights deta hai.'
    },
    keyPoints: {
      en: ['Applies to 75 notified PVTGs across India', 'Protects socio-cultural and geographical landscapes', 'Gram Sabha of habitat level passes resolution'],
      hi: ['भारत के 75 अधिसूचित PVTG समूहों पर लागू', 'सामाजिक-सांस्कृतिक और भौगोलिक परिवेश का संरक्षण', 'पर्यावास स्तर की ग्राम सभा द्वारा पारित'],
      ur: ['75 نوٹیفائیڈ قبائلی گروہوں کے لیے', 'ثقافتی اور جغرافیائی تحفظ', 'گرام سبھا کی قرارداد لازمی'],
      roman_ur: ['Notified PVTGs ke liye khas provision', 'Cultural aur geographical landscape ka tahaffuz', 'Form B claim']
    },
    applicableForm: 'FORM_B',
    keywords: ['Section 3(1)(e)', '3(1)(e)', 'Habitat Rights', 'PVTG', 'Primitive Tribal Groups', 'Baiga', 'Chenchu']
  },
  {
    id: 'sec-3-1-f',
    sectionNumber: 'Section 3(1)(f)',
    title: {
      en: 'Section 3(1)(f): Rights over Disputed Lands & Certified Claims',
      hi: 'धारा 3(1)(च): विवादित भूमि एवं प्रमाणित दावों पर अधिकार',
      ur: 'دفعہ 3(1)(f): متنازعہ اراضی اور تصدیق شدہ دعووں پر حقوق',
      roman_ur: 'Section 3(1)(f): Disputed Lands Par Haq'
    },
    category: 'individual',
    officialLawText: {
      en: 'Rights in or over disputed lands under any nomenclature in any State where claims are certified.',
      hi: 'किसी भी राज्य में किसी भी नाम के अधीन विवादित भूमियों में या उन पर अधिकार, जहां दावों को प्रमाणित किया गया है।',
      ur: 'کسی بھی ریاست میں متنازعہ اراضی پر حقوق جہاں دعوے تصدیق شدہ ہوں۔',
      roman_ur: 'Kisi bhi state mein mutanaza (disputed) zameen par haq jahan claim tasdeeq shuda ho.'
    },
    simplifiedExplanation: {
      en: 'Resolves long-pending land disputes between the Forest Department and Revenue Department or tribal occupants where land claims were previously certified.',
      hi: 'वन विभाग और राजस्व विभाग के बीच लंबित भूमि विवादों को समाप्त कर दावेदारों को स्थायी अधिकार प्रदान करता है।',
      ur: 'محکمہ جنگلات اور مال کے درمیان متنازعہ اراضی کے تنازعات کو حل کر کے حق داروں کو مالکانہ حق دیتا ہے۔',
      roman_ur: 'Forest Department aur Revenue Department ke darmiyan phansi hui zameenon ke jhagde khatam karke patta deta hai.'
    },
    keyPoints: {
      en: ['Settles Revenue vs Forest Department boundary conflicts', 'Protects pre-certified claims', 'Applicable under Form A and Form B'],
      hi: ['राजस्व बनाम वन विभाग सीमा विवादों का निपटारा', 'पूर्व-प्रमाणित दावों की रक्षा', 'प्रारूप क और प्रारूप ख के तहत लागू'],
      ur: ['محکمہ مال اور جنگلات کے سرحدی تنازعات کا خاتمہ', 'پہلے سے تصدیق شدہ دعووں کا تحفظ', 'فارم اے اور بی میں لاگو'],
      roman_ur: ['Boundary disputes ka permanent solution', 'Form A / Form B claim']
    },
    applicableForm: 'FORM_A',
    keywords: ['Section 3(1)(f)', '3(1)(f)', 'Disputed lands', 'Revenue vs Forest', 'Orange areas', 'Zudpi jungle']
  },
  {
    id: 'sec-3-1-g',
    sectionNumber: 'Section 3(1)(g)',
    title: {
      en: 'Section 3(1)(g): Conversion of Pattas, Leases & Grants into Permanent Titles',
      hi: 'धारा 3(1)(छ): पट्टों, पट्टों की लीज या अनुदानों का स्थायी मालिकाना हक में रूपांतरण',
      ur: 'دفعہ 3(1)(g): عارضی پٹوں اور لیز کا مستقل مالکانہ حقوق میں تبادلہ',
      roman_ur: 'Section 3(1)(g): Leases Aur Pattas Ka Pakka Title'
    },
    category: 'individual',
    officialLawText: {
      en: 'Rights for conversion of Pattas or leases or grants issued by any local authority or any State Government on forest lands to titles.',
      hi: 'किसी स्थानीय प्राधिकारी या किसी राज्य सरकार द्वारा वन भूमियों पर जारी किए गए पट्टों या लीज या अनुदानों को स्थायी हकों (टाइटल) में परिवर्तित करने के अधिकार।',
      ur: 'کسی بھی لوکل اتھارٹی یا ریاستی حکومت کے جاری کردہ عارضی پٹوں یا لیز کو مستقل ٹائٹل میں تبدیل کرنے کا حق۔',
      roman_ur: 'Kisi bhi Sarkar ya Panchayat ke diye gaye temporary patte ya lease ko FRA ke tehat pakke title deed mein badalne ka haq.'
    },
    simplifiedExplanation: {
      en: 'Any temporary lease, tree patta, Bhoodan grant, or government circular patta previously issued on forest land is converted into a full, permanent title under FRA.',
      hi: 'पूर्व में सरकार या किसी प्राधिकारी द्वारा दिए गए किसी भी अस्थायी पट्टे, वृक्ष पट्टे, भूदान पट्टे या लीज को पूर्ण स्थायी टाइटल में बदल दिया जाता है।',
      ur: 'پہلے سے دیے گئے کسی بھی عارضی پٹے یا لیز کو مستقل قانونی ملکیت میں بدلا جاتا ہے۔',
      roman_ur: 'Pehle ke temporary lease ya Tree Patta ko FRA ke tehat permanent Title Deed mein convert kiya jata hai.'
    },
    keyPoints: {
      en: ['Converts precarious leases into secure statutory titles', 'Protects against arbitrary cancellation', 'Claimed in Form A'],
      hi: ['अस्थायी लीज को सुरक्षित वैधानिक टाइटल में बदलता है', 'मनमाने ढंग से रद्द किए जाने से सुरक्षा', 'प्रारूप क में दावा किया जाता है'],
      ur: ['عارضی پٹوں کو پکے حقوق میں تبدیل کرتا ہے', 'من مانی منسوخی سے تحفظ', 'فارم اے میں دعویٰ'],
      roman_ur: ['Temporary lease ko permanent ownership banata hai', 'Form A claim']
    },
    applicableForm: 'FORM_A',
    keywords: ['Section 3(1)(g)', '3(1)(g)', 'Pattas', 'Leases', 'Grants', 'Conversion to title', 'Bhoodan', 'Tree patta']
  },
  {
    id: 'sec-3-1-h',
    sectionNumber: 'Section 3(1)(h)',
    title: {
      en: 'Section 3(1)(h): Conversion of Forest Villages into Revenue Villages',
      hi: 'धारा 3(1)(ज): वन ग्रामों का राजस्व ग्रामों में रूपांतरण',
      ur: 'دفعہ 3(1)(h): جنگلاتی گاؤں کو ریونیو گاؤں میں تبدیل کرنا',
      roman_ur: 'Section 3(1)(h): Forest Villages Ka Revenue Village Banna'
    },
    category: 'community',
    officialLawText: {
      en: 'Rights of settlement and conversion of all forest villages, old habitation, un-surveyed villages and other villages in forest, whether recorded, notified or not into revenue villages.',
      hi: 'सभी वन ग्रामों, पुरानी बस्तियों, असर्वेक्षित ग्रामों और वनों में अन्य ग्रामों, चाहे वे दर्ज, अधिसूचित हों या नहीं, का राजस्व ग्रामों में बंदोबस्त और रूपांतरण का अधिकार।',
      ur: 'تمام جنگلاتی گاؤں، پرانی بستیوں اور غیر سروے شدہ گاؤں کو ریونیو (مالیاتی) گاؤں میں تبدیل کرنے کا حق۔',
      roman_ur: 'Tamam Forest Villages, purani bastiyon aur un-surveyed gaaon ko baqaida Revenue Village mein tabdeel karne ka haq.'
    },
    simplifiedExplanation: {
      en: 'All forest villages, Taungya settlements, and un-surveyed settlements get converted into regular Revenue Villages so residents get full panchayat rights, roads, electricity, water, schools, and government welfare schemes.',
      hi: 'सभी वन ग्रामों और असर्वेक्षित बस्तियों को पूर्ण राजस्व ग्राम का दर्जा मिलता है, जिससे वहां के निवासियों को पंचायत अधिकार, सड़कें, बिजली, पानी, स्कूल और सरकारी योजनाओं का सीधा लाभ मिलता है।',
      ur: 'جنگلاتی بستیوں کو ریونیو گاؤں کا درجہ ملتا ہے تاکہ وہاں سڑک، بجلی، پانی، اسکول اور پنچایت کی سہولیات مل سکیں۔',
      roman_ur: 'Forest villages ko Revenue village ka darja milta hai jisse sarkari school, sadak, bijli aur pani ki schemes milti hain.'
    },
    keyPoints: {
      en: ['Brings forest villages under regular Panchayati Raj & Revenue administration', 'Mandatory conversion across all States', 'Claimed through Gram Sabha resolution'],
      hi: ['वन ग्रामों को नियमित पंचायती राज व राजस्व प्रशासन के अधीन लाता है', 'सभी राज्यों में अनिवार्य रूपांतरण', 'ग्राम सभा प्रस्ताव द्वारा लागू'],
      ur: ['پنچایتی راج کے تحت تمام سہولیات', 'تمام ریاستوں کے لیے لازمی', 'گرام سبھا کی قرارداد کے ذریعے'],
      roman_ur: ['Panchayat aur Revenue record mein darj', 'Gram Sabha resolution ke tehat']
    },
    applicableForm: 'FORM_B',
    keywords: ['Section 3(1)(h)', '3(1)(h)', 'Forest villages', 'Revenue villages', 'Conversion', 'Taungya', 'Unsurveyed villages']
  },
  {
    id: 'sec-3-1-i',
    sectionNumber: 'Section 3(1)(i)',
    title: {
      en: 'Section 3(1)(i): Community Forest Resource (CFR) Protection & Governance Rights',
      hi: 'धारा 3(1)(झ): सामुदायिक वन संसाधन (CFR) संरक्षण, पुनर्जनन एवं प्रबंधन का अधिकार',
      ur: 'دفعہ 3(1)(i): کمیونٹی فارسٹ ریسورس (CFR) کی حفاظت اور انتظام',
      roman_ur: 'Section 3(1)(i): CFR - Jungle Ke Intizam Ka Haq'
    },
    category: 'cfr',
    officialLawText: {
      en: 'Right to protect, regenerate or conserve or manage any community forest resource which they have been traditionally protecting and conserving for sustainable use.',
      hi: 'किसी भी सामुदायिक वन संसाधन की रक्षा, पुनर्जनन या संरक्षण या प्रबंधन का अधिकार, जिसे वे सतत उपयोग के लिए पारंपरिक रूप से संरक्षित और सुरक्षित करते रहे हैं।',
      ur: 'کسی بھی کمیونٹی فارسٹ ریسورس کی حفاظت، بحالی یا انتظام کرنے کا حق جسے وہ روایتی طور پر محفوظ کرتے رہے ہیں۔',
      roman_ur: 'Jungle ke us hisse (CFR) ki hifazat, uski dekh rekh aur intizam karne ka haq jise gaon wale pehle se bachate aaye hain.'
    },
    simplifiedExplanation: {
      en: 'Empowers the Gram Sabha to independently govern, manage, protect, and harvest its traditional community forest (CFR area). The Gram Sabha forms its own CFR Management Committee under Rule 4(1)(e) to make conservation plans.',
      hi: 'ग्राम सभा को अपने पारंपरिक सामुदायिक वन क्षेत्र (CFR) का स्वतंत्र रूप से प्रबंधन, संरक्षण और सतत उपयोग करने की सर्वोच्च शक्ति प्रदान करता है। नियम 4(1)(e) के तहत ग्राम सभा अपनी वन प्रबंधन समिति बनाती है।',
      ur: 'گرام سبھا کو اپنے روایتی جنگلاتی رقبے کی آزادانہ دیکھ بھال اور انتظام کی مکمل خودمختاری دیتا ہے۔',
      roman_ur: 'Gram Sabha ko poora authority deta hai ke wo apne jungle ka conservation plan banaye aur Rule 4(1)(e) ke tehat committee banaye.'
    },
    keyPoints: {
      en: ['Claimed strictly using Form C', 'Creates genuine democratic community forest governance', 'Overrides contradictory Joint Forest Management (JFM) rules'],
      hi: ['अनिवार्य रूप से प्रारूप ग (Form C) द्वारा दावा किया जाता है', 'लोकतांत्रिक सामुदायिक वन शासन की स्थापना करता है', 'संयुक्त वन प्रबंधन (JFM) के प्रतिबंधों को समाप्त करता है'],
      ur: ['فارم سی کے تحت دعویٰ', 'گرام سبھا کی مکمل نگرانی', 'جے ایف ایم کے متضاد قواعد پر فوقیت'],
      roman_ur: ['Form C ke zariye claim hota hai', 'Gram Sabha ko supreme power milti hai', 'CFR boundary map zaroori hota hai']
    },
    applicableForm: 'FORM_C',
    keywords: ['Section 3(1)(i)', '3(1)(i)', 'CFR', 'Community Forest Resource', 'Form C', 'Forest Governance', 'Rule 4(1)(e)']
  },
  {
    id: 'sec-3-1-j',
    sectionNumber: 'Section 3(1)(j)',
    title: {
      en: 'Section 3(1)(j): Rights of In Situ Rehabilitation for Displaced Persons',
      hi: 'धारा 3(1)(ञ): विस्थापित व्यक्तियों के पुनर्वास एवं वैकल्पिक भूमि का अधिकार',
      ur: 'دفعہ 3(1)(j): بے دخل یا متاثرہ افراد کی بحالی کا حق',
      roman_ur: 'Section 3(1)(j): Rehabilitation & Displaced Persons Rights'
    },
    category: 'individual',
    officialLawText: {
      en: 'Rights which are recognised under any State law or laws of any Autonomous District Council or Accepted by any court of law as rights of forest dwelling Scheduled Tribes or other traditional forest dwellers.',
      hi: 'वे अधिकार जो किसी राज्य कानून या किसी स्वायत्त जिला परिषद के कानूनों के तहत मान्यता प्राप्त हैं या किसी न्यायालय द्वारा वन निवासी अनुसूचित जनजातियों या अन्य पारंपरिक वन निवासियों के अधिकारों के रूप में स्वीकार किए गए हैं।',
      ur: 'وہ حقوق جو کسی ریاستی قانون، خود مختار ضلع کونسل یا عدالت کی طرف سے تسلیم شدہ ہوں۔',
      roman_ur: 'Wo huqooq jo kisi State law, Autonomous Council ya Court ne tasleem kiye hon, ya be-dakhl logon ki re-settlement.'
    },
    simplifiedExplanation: {
      en: 'Protects rights recognized by Autonomous District Councils, customary state laws, or court verdicts, as well as rehabilitation entitlements for illegally evicted forest dwellers.',
      hi: 'स्वायत्त जिला परिषदों, राज्य कानूनों या न्यायालयों द्वारा मान्यता प्राप्त अधिकारों तथा अवैध रूप से विस्थापित किए गए वन निवासियों के पुनर्वास की गारंटी देता है।',
      ur: 'عدالتی فیصلوں اور خود مختار کونسلوں کے تسلیم شدہ حقوق اور بحالی کا تحفظ۔',
      roman_ur: 'Court orders aur Autonomous Councils ke recognized huqooq ka tahaffuz.'
    },
    keyPoints: {
      en: ['Relevant for Sixth Schedule & Autonomous regions', 'Protects against illegal historical displacements', 'Claimed in Form A or B'],
      hi: ['छठी अनुसूची और स्वायत्त क्षेत्रों के लिए महत्वपूर्ण', 'अवैध ऐतिहासिक विस्थापन से सुरक्षा', 'प्रारूप क या ख में दावा'],
      ur: ['چھٹے شیڈول کے علاقوں کے لیے اہم', 'غیر قانونی بے دخلی کے خلاف تحفظ'],
      roman_ur: ['Sixth schedule areas aur rehabilitation claims']
    },
    applicableForm: 'FORM_A',
    keywords: ['Section 3(1)(j)', '3(1)(j)', 'Rehabilitation', 'Displaced', 'Sixth Schedule', 'Autonomous District Council']
  },
  {
    id: 'sec-3-1-k',
    sectionNumber: 'Section 3(1)(k)',
    title: {
      en: 'Section 3(1)(k): Access to Biodiversity & Traditional Knowledge (TK)',
      hi: 'धारा 3(1)(ट): जैव विविधता तक पहुंच एवं पारंपरिक ज्ञान (TK) का बौद्धिक अधिकार',
      ur: 'دفعہ 3(1)(k): حیاتیاتی تنوع اور روایتی علم (TK) تک رسائی',
      roman_ur: 'Section 3(1)(k): Biodiversity & Traditional Knowledge'
    },
    category: 'community',
    officialLawText: {
      en: 'Right of access to biodiversity and community right to intellectual property and traditional knowledge related to biodiversity and cultural diversity.',
      hi: 'जैव विविधता तक पहुंच का अधिकार और जैव विविधता तथा सांस्कृतिक विविधता से संबंधित बौद्धिक संपदा और पारंपरिक ज्ञान का सामुदायिक अधिकार।',
      ur: 'حیاتیاتی تنوع تک رسائی کا حق اور اس سے متعلق روایتی علم اور ثقافتی ورثے پر برادری کی فکری ملکیت کا حق۔',
      roman_ur: 'Jungle ki jari bootiyon, roohani aur riwayati ilm (Traditional Knowledge) par biradri ka intellectual property haq.'
    },
    simplifiedExplanation: {
      en: 'Communities have collective intellectual property rights over their traditional medicinal knowledge, seeds, plant varieties, and biodiversity. Commercial entities cannot exploit tribal knowledge without Gram Sabha consent and benefit sharing.',
      hi: 'समुदायों को अपने पारंपरिक औषधीय ज्ञान, बीज, पौधों की किस्मों और सांस्कृतिक विविधता पर सामूहिक बौद्धिक संपदा अधिकार प्राप्त है। बिना ग्राम सभा सहमति कोई बाहरी कंपनी इसका व्यावसायिक दोहन नहीं कर सकती।',
      ur: 'روایتی ادویاتی علم اور پودوں کی اقسام پر برادری کی اجتماعی ملکیت۔',
      roman_ur: 'Traditional medicinal knowledge par community ka haq. Gram Sabha ki ijazat ke baghair commercial use mana hai.'
    },
    keyPoints: {
      en: ['Community Intellectual Property Rights (IPR)', 'Prevents biopiracy of tribal medicinal knowledge', 'Integrated with Biological Diversity Act'],
      hi: ['सामुदायिक बौद्धिक संपदा अधिकार (IPR)', 'आदिवासी औषधीय ज्ञान की बायो-पायरेसी पर रोक', 'जैव विविधता अधिनियम के साथ समन्वित'],
      ur: ['برادری کے دانشورانہ حقوق کا تحفظ', 'روایتی حکمت اور ادویات کی چوری پر روک'],
      roman_ur: ['Community IPR rights over traditional knowledge']
    },
    applicableForm: 'FORM_B',
    keywords: ['Section 3(1)(k)', '3(1)(k)', 'Biodiversity', 'Traditional Knowledge', 'Intellectual Property', 'Medicinal knowledge']
  },
  {
    id: 'sec-3-1-l',
    sectionNumber: 'Section 3(1)(l)',
    title: {
      en: 'Section 3(1)(l): Government-Conferred Pre-existing Land Titles',
      hi: 'धारा 3(1)(ठ): सरकार द्वारा पूर्व में प्रदत्त भूमि अधिकार',
      ur: 'دفعہ 3(1)(l): حکومت کی طرف سے پہلے دیے گئے حقوق',
      roman_ur: 'Section 3(1)(l): Pre-existing Government Titles'
    },
    category: 'individual',
    officialLawText: {
      en: 'Any other traditional right customarily enjoyed by the forest dwelling Scheduled Tribes or other traditional forest dwellers, but excluding the traditional right of hunting or trapping or extracting a part of the body of any species of wild animal.',
      hi: 'वन निवासी अनुसूचित जनजातियों या अन्य पारंपरिक वन निवासियों द्वारा पारंपरिक रूप से उपभोग किया जाने वाला कोई अन्य पारंपरिक अधिकार, लेकिन इसमें जंगली जानवरों के शिकार या फंसाने का पारंपरिक अधिकार शामिल नहीं है।',
      ur: 'کوئی بھی دوسرا روایتی حق جو قبائلی یا دیگر باشندے استعمال کرتے رہے ہیں (سوائے شکار کے)۔',
      roman_ur: 'Koi bhi deegar riwayati haq jo pehle se chala aa raha ho (shikar ke ilawa).'
    },
    simplifiedExplanation: {
      en: 'Covers all other customary practices and cultural rights traditionally enjoyed, while explicitly prohibiting any hunting or wildlife trapping.',
      hi: 'उन सभी अन्य पारंपरिक रीति-रिवाजों और सांस्कृतिक अधिकारों की रक्षा करता है जो सदियों से चले आ रहे हैं (शिकार को छोड़कर)।',
      ur: 'تمام روایتی اور ثقافتی حقوق کا تحفظ (شکار پر پابندی کے ساتھ)۔',
      roman_ur: 'Tamam deegar riwayati huqooq ka tahaffuz (shikar karna mana hai).'
    },
    keyPoints: {
      en: ['Broad safety net for unlisted customary rights', 'Strict prohibition on hunting/wildlife harm', 'Claimed in Form A or B'],
      hi: ['अलिखित पारंपरिक अधिकारों के लिए व्यापक सुरक्षा', 'शिकार और वन्यजीवों को नुकसान पहुंचाने पर सख्त प्रतिबंध', 'प्रारूप क या ख में दावा'],
      ur: ['روایتی حقوق کے لیے تحفظ', 'شکار پر مکمل ممانعت'],
      roman_ur: ['Customary rights protection, hunting strictly excluded']
    },
    applicableForm: 'FORM_B',
    keywords: ['Section 3(1)(l)', '3(1)(l)', 'Section 3(1)(m)', 'Customary rights', 'Hunting prohibited']
  },
  {
    id: 'sec-3-2',
    sectionNumber: 'Section 3(2)',
    title: {
      en: 'Section 3(2): Public Developmental & Infrastructure Facilities (Up to 1 Ha)',
      hi: 'धारा 3(2): जन-उपयोगी विकास एवं बुनियादी ढांचा सुविधाएं (1 हेक्टेयर तक)',
      ur: 'دفعہ 3(2): عوامی سہولیات اور ترقیاتی کام (1 ہیکٹر تک)',
      roman_ur: 'Section 3(2): Gaon Ki 13 Public Facilities (1 Hectare Tak)'
    },
    category: 'development',
    officialLawText: {
      en: 'Diversion of forest land for 13 specified public utility facilities managed by the Government, requiring felling of not more than seventy-five trees per hectare, upon recommendation of the Gram Sabha.',
      hi: 'ग्राम सभा की सिफारिश पर सरकार द्वारा प्रबंधित 13 निर्दिष्ट जन-उपयोगी सुविधाओं के लिए वन भूमि का डायवर्जन, जिसमें प्रति हेक्टेयर पचहत्तर (75) से अधिक पेड़ों की कटाई न हो।',
      ur: 'گرام سبھا کی سفارش پر 13 مخصوص سرکاری عوامی سہولیات کے لیے 1 ہیکٹر تک جنگلاتی زمین کا استعمال، بشرطیکہ فی ہیکٹر 75 سے زیادہ درخت نہ کٹیں۔',
      roman_ur: 'Gram Sabha ki sifarish par gaon ki 13 zaroori sarkari sahuliyat ke liye 1 hectare tak jungle zameen ka use (fe hectare 75 se zyada darakht na katein).'
    },
    simplifiedExplanation: {
      en: 'Gram Sabha can directly recommend forest land diversion (up to 1 hectare per project, max 75 trees) without needing lengthy Central Forest Clearance (FCA) for 13 essential village amenities: Schools, Dispensaries, Fair Price Shops, Electricity/Telecom, Drinking water pipelines, Rainwater harvesting, Minor irrigation canals, Non-conventional energy, Skill centres, Roads, Anganwadis, Community centres, and Burial grounds.',
      hi: 'ग्राम सभा गाँव की 13 आवश्यक जन सुविधाओं के लिए बिना केंद्र सरकार की जटिल वन स्वीकृति (FCA) के सीधे 1 हेक्टेयर तक वन भूमि आवंटित करने की सिफारिश कर सकती है (अधिकतम 75 पेड़): स्कूल, डिस्पेंसरी/अस्पताल, राशन दुकान, बिजली/टेलीकॉम लाइन, पेयजल पाइपलाइन, जल संचयन, छोटी सिंचाई नहर, सौर ऊर्जा, कौशल केंद्र, सड़कें, आंगनवाड़ी, सामुदायिक केंद्र और श्मशान/कब्रिस्तान।',
      ur: 'گرام سبھا گاؤں کے 13 ضروری کاموں کے لیے 1 ہیکٹر تک زمین کے استعمال کی منظوری دے سکتی ہے: اسکول، ڈسپنسری، راشن دکان، بجلی، پینے کا پانی، سڑکیں، آنگن واڑی وغیرہ۔',
      roman_ur: 'Gaon ke 13 zaroori kaam jaise School, Hospital, Sadak, Bijli, Peene ka pani, Anganwadi ke liye Gram Sabha 1 hectare tak zameen recommend kar sakti hai.'
    },
    keyPoints: {
      en: ['Covers 13 specified public utilities', 'Forest land up to 1 Hectare per project', 'Tree felling restricted to 75 trees/ha', 'Mandatory prior consent of Gram Sabha'],
      hi: ['13 विशिष्ट जन-सुविधाएं शामिल हैं', 'प्रति परियोजना 1 हेक्टेयर तक वन भूमि', 'पेड़ कटाई अधिकतम 75 पेड़/हेक्टेयर तक सीमित', 'ग्राम सभा की पूर्व सहमति अनिवार्य'],
      ur: ['13 عوامی سہولیات شامل ہیں', '1 ہیکٹر فی پروجیکٹ کی حد', 'زیادہ سے زیادہ 75 درخت کٹ سکتے ہیں', 'گرام سبھا کی پیشگی منظوری لازمی'],
      roman_ur: ['13 specified public facilities', 'Max 1 hectare per facility', 'Max 75 trees per hectare', 'Gram Sabha recommendation mandatory']
    },
    applicableForm: 'NONE',
    keywords: ['Section 3(2)', '3(2)', 'Public utilities', '13 facilities', 'Schools', 'Roads', 'Anganwadi', 'Dispensary', 'Drinking water', '1 Hectare']
  }
];

export const FRA_TIMELINE_STEPS: FraTimelineStep[] = [
  {
    stepNumber: 1,
    authority: {
      en: 'Claimant / Community',
      hi: 'दावेदार / ग्राम समुदाय',
      ur: 'دعوے دار / برادری',
      roman_ur: 'Claimant / Gaon Wale'
    },
    roleTitle: {
      en: 'Step 1: Preparation & Submission of Claim',
      hi: 'चरण 1: दावा प्रपत्र भरना एवं साक्ष्य संलग्न करना',
      ur: 'مرحلہ 1: دعویٰ فارم بھرنا اور شواہد جمع کرنا',
      roman_ur: 'Step 1: Claim Form Bharna & Submission'
    },
    composition: {
      en: 'Individual Forest Dweller (ST/OTFD), Hamlet Community, or Gram Sabha',
      hi: 'व्यक्तिगत वन निवासी (ST/OTFD), मजरा/टोला समुदाय या ग्राम सभा',
      ur: 'انفرادی جنگلاتی باشندہ (ایس ٹی / او ٹی ایف ڈی) یا گرام سبھا',
      roman_ur: 'Individual ST/OTFD claimant ya Gram Sabha'
    },
    duration: {
      en: 'Within 3 months of Gram Sabha notice (extendable)',
      hi: 'ग्राम सभा की सूचना के 3 माह के भीतर (बढ़ाया जा सकता है)',
      ur: 'گرام سبھا نوٹس کے 3 ماہ کے اندر',
      roman_ur: 'Gram Sabha notice ke 3 mahine ke andar'
    },
    duties: {
      en: [
        'Select appropriate format: Form A (Individual), Form B (Community), Form C (CFR)',
        'Attach at least two pieces of permissible evidence under Rule 13 (Govt records, physical structures, elder statements, voter ID, fines)',
        'Submit the completed bundle to the Forest Rights Committee (FRC) of the village',
        'Receive stamped acknowledgement receipt from FRC Secretary'
      ],
      hi: [
        'सही प्रारूप चुनें: प्रारूप क (व्यक्तिगत), प्रारूप ख (सामुदायिक), प्रारूप ग (CFR)',
        'नियम 13 के तहत कम से कम दो साक्ष्य संलग्न करें (सरकारी अभिलेख, भौतिक साक्ष्य, बुजुर्गों के बयान, वोटर आईडी, जुर्माना रसीद)',
        'ग्राम वन अधिकार समिति (FRC) को भरा हुआ दावा प्रस्तुत करें',
        'FRC सचिव से मुहर लगी पावती रसीद प्राप्त करें'
      ],
      ur: [
        'صحیح فارم کا انتخاب: فارم اے، فارم بی یا فارم سی',
        'رول 13 کے تحت کم از کم 2 دستاویزی یا روایتی شواہد منسلک کریں',
        'فارسٹ رائٹس کمیٹی (FRC) کو دعویٰ جمع کروائیں',
        'مہر لگی ہوئی رسید حاصل کریں'
      ],
      roman_ur: [
        'Sahi form chunein: Form A (IFR), Form B (CR), Form C (CFR)',
        'Rule 13 ke tehat kam az kam 2 saboot attach karein',
        'Gaon ki FRC committee ko submit karein aur stamped receipt lein'
      ]
    },
    statutoryRule: 'Rule 11(1) & Rule 13',
    badgeColor: 'bg-emerald-600'
  },
  {
    stepNumber: 2,
    authority: {
      en: 'Forest Rights Committee (FRC)',
      hi: 'वन अधिकार समिति (FRC)',
      ur: 'فارسٹ رائٹس کمیٹی (FRC)',
      roman_ur: 'Forest Rights Committee (FRC)'
    },
    roleTitle: {
      en: 'Step 2: Spot Verification & Evidence Inquest',
      hi: 'चरण 2: स्थल भौतिक सत्यापन, सीमांकन एवं पंचनामा',
      ur: 'مرحلہ 2: موقع پر تصدیق اور پنچنامہ',
      roman_ur: 'Step 2: Mauqa Verification & Report'
    },
    composition: {
      en: '10 to 15 members elected by Gram Sabha (At least 2/3 Scheduled Tribes, At least 1/3 Women)',
      hi: 'ग्राम सभा द्वारा निर्वाचित 10 से 15 सदस्य (कम से कम 2/3 अनुसूचित जनजाति, कम से कम 1/3 महिलाएं)',
      ur: 'گرام سبھا کے منتخب کردہ 10 سے 15 ارکان (کم از کم 2/3 ایس ٹی اور 1/3 خواتین)',
      roman_ur: 'Gram Sabha ke chune hue 10-15 members (min 2/3 ST aur 1/3 khawateen)'
    },
    duration: {
      en: 'Field visit with min. 3 days prior written notice to claimant, Forest & Revenue Depts',
      hi: 'दावेदार, वन विभाग एवं राजस्व विभाग को कम से कम 3 दिन पूर्व लिखित सूचना देकर स्थल निरीक्षण',
      ur: 'دعوے دار اور محکموں کو 3 دن پہلے تحریری نوٹس دے کر موقع کا دورہ',
      roman_ur: 'Claimant, Forest aur Revenue ko 3 din pehle notice de kar spot inspection'
    },
    duties: {
      en: [
        'Enter claims in Claims Register and issue receipt to claimant',
        'Issue advance written notice to claimant, Forest Beat Guard, and Revenue Patwari',
        'Conduct physical field inspection, measure boundaries, draw sketch map, record physical structures and elder witness statements',
        'Prepare Joint Verification Report (Panchnama) and submit draft findings to Gram Sabha'
      ],
      hi: [
        'दावों को दावा पंजी में दर्ज करना और रसीद देना',
        'दावेदार, वन बीट गार्ड और राजस्व पटवारी को 3 दिन पूर्व लिखित नोटिस जारी करना',
        'मौके पर भौतिक सत्यापन करना, सीमाएं नापना, नजरी नक्शा बनाना और पंचनामा तैयार करना',
        'संयुक्त सत्यापन रिपोर्ट तैयार कर ग्राम सभा के समक्ष प्रस्तुत करना'
      ],
      ur: [
        'دعوے کو رجسٹر میں درج کرنا اور رسید دینا',
        'دعوے دار، فارسٹ گارڈ اور پٹواری کو نوٹس بھیجنا',
        'موقع پر جا کر زمین کی پیمائش، نقشہ اور پنچنامہ بنانا',
        'رپورٹ تیار کر کے گرام سبھا میں پیش کرنا'
      ],
      roman_ur: [
        'Register mein entry karke receipt dena',
        'Forest aur Revenue staff ke sath physical spot verification karna',
        'Nazri naksha, boundary naapna aur Panchnama bana kar Gram Sabha ko dena'
      ]
    },
    statutoryRule: 'Rule 3 & Rule 12(1)',
    badgeColor: 'bg-teal-600'
  },
  {
    stepNumber: 3,
    authority: {
      en: 'Gram Sabha',
      hi: 'ग्राम सभा (Gram Sabha)',
      ur: 'گرام سبھا (Gram Sabha)',
      roman_ur: 'Gram Sabha (Supreme Body)'
    },
    roleTitle: {
      en: 'Step 3: Statutory Resolution & Democratic Approval',
      hi: 'चरण 3: ग्राम सभा की खुली बैठक एवं वैधानिक प्रस्ताव',
      ur: 'مرحلہ 3: گرام سبھا کا اجلاس اور باضابطہ قرارداد',
      roman_ur: 'Step 3: Gram Sabha Ka Khula Ijlas & Resolution'
    },
    composition: {
      en: 'All adult residents of the village/hamlet (Mandatory Quorum: Min 50% attendance, Min 33% Women)',
      hi: 'गाँव/मजरे के सभी वयस्क निवासी (अनिवार्य कोरम: कम से कम 50% उपस्थिति, जिसमें कम से कम 33% महिलाएं)',
      ur: 'گاؤں کے تمام بالغ افراد (کورم: کم از کم 50 فیصد حاضری، جس میں 33 فیصد خواتین لازمی)',
      roman_ur: 'Gaon ke tamam adult residents (Quorum: min 50% haziri, 33% auratein)'
    },
    duration: {
      en: 'Convened on statutory notice; resolution passed and forwarded to SDLC',
      hi: 'वैधानिक सूचना पर आयोजित; प्रस्ताव पारित कर अनुविभागीय समिति (SDLC) को प्रेषित',
      ur: 'اجلاس میں قرارداد پاس کر کے ایس ڈی ایل سی کو بھیجی جاتی ہے',
      roman_ur: 'Resolution pass karke Sub-Divisional Committee (SDLC) ko bhejna'
    },
    duties: {
      en: [
        'Read out FRC findings in the presence of all villagers and claimants',
        'Consider objections if any, modify or approve the claim area',
        'Pass formal Statutory Resolution certifying the claim list',
        'Forward the resolution, evidence bundle, and claim forms to the Sub-Divisional Level Committee (SDLC)'
      ],
      hi: [
        'सभी ग्रामीणों और दावेदारों की उपस्थिति में FRC की जांच रिपोर्ट पढ़ना',
        'आपत्तियों की सुनवाई करना, दावे को अनुमोदित या संशोधित करना',
        'दावा सूची को प्रमाणित करने वाला औपचारिक वैधानिक प्रस्ताव पारित करना',
        'प्रस्ताव और साक्ष्य फाइलों को अनुविभागीय स्तर की समिति (SDLC) को अग्रेषित करना'
      ],
      ur: [
        'تمام گاؤں والوں کے سامنے ایف آر سی کی رپورٹ پڑھنا',
        'اعتراضات سننا اور دعوے کی منظوری دینا',
        'باضابطہ قرارداد پاس کر کے ایس ڈی ایل سی کو بھیجنا'
      ],
      roman_ur: [
        'Khuli baithak mein FRC report padhna aur manzoori dena',
        'Gram Sabha resolution pass karke SDLC ko forward karna'
      ]
    },
    statutoryRule: 'Section 6(1) & Rule 12(2)',
    badgeColor: 'bg-blue-600'
  },
  {
    stepNumber: 4,
    authority: {
      en: 'Sub-Divisional Level Committee (SDLC)',
      hi: 'अनुविभागीय स्तरीय समिति (SDLC)',
      ur: 'سب ڈویژنل لیول کمیٹی (SDLC)',
      roman_ur: 'Sub-Divisional Level Committee (SDLC)'
    },
    roleTitle: {
      en: 'Step 4: Scrutiny, Record Consolidation & Hearing Appeals',
      hi: 'चरण 4: जांच, अधिकार अभिलेख संकलन एवं अपीलों की सुनवाई',
      ur: 'مرحلہ 4: جانچ پڑتال اور مسودہ تیار کرنا',
      roman_ur: 'Step 4: SDLC Scrutiny & Appeal Hearing'
    },
    composition: {
      en: 'Sub-Divisional Officer (SDM/Chairperson), Sub-Divisional Forest Officer (SDFO), 3 Elected Panchayat members (min 2 ST, 1 Woman), Block Officer',
      hi: 'अनुविभागीय अधिकारी (SDM/अध्यक्ष), उप प्रभागीय वन अधिकारी (SDFO), 3 निर्वाचित पंचायत सदस्य (कम से कम 2 ST, 1 महिला), ब्लॉक अधिकारी',
      ur: 'ایس ڈی ایم (صدر)، ایس ڈی ایف او، 3 منتخب پنچایت ارکان (2 ایس ٹی، 1 خاتون)',
      roman_ur: 'SDM (Chairperson), Forest Officer (SDFO), 3 elected Panchayat members'
    },
    duration: {
      en: 'Examines resolutions; 60 days window for aggrieved persons to file appeal against Gram Sabha decision',
      hi: 'प्रस्तावों की जांच; ग्राम सभा के निर्णय के विरुद्ध अपील के लिए 60 दिन की समय सीमा',
      ur: 'گرام سبھا کے فیصلے کے خلاف اپیل کے لیے 60 دن کا وقت',
      roman_ur: 'Gram Sabha ke khilaf appeal ke liye 60 days ka waqt'
    },
    duties: {
      en: [
        'Examine Gram Sabha resolutions and ensure procedural compliance',
        'Hear appeals filed by aggrieved claimants within 60 days of Gram Sabha resolution',
        'Consolidate claims from all Gram Sabhas in the Sub-Division and prepare draft Record of Rights',
        'Forward consolidated draft records with recommendations to the District Level Committee (DLC)'
      ],
      hi: [
        'ग्राम सभा के प्रस्तावों की जांच करना और कानूनी प्रक्रिया सुनिश्चित करना',
        'ग्राम सभा के निर्णय से असंतुष्ट व्यक्तियों की 60 दिनों के भीतर दायर अपीलों की सुनवाई करना',
        'उपखंड की सभी ग्राम सभाओं के दावों को संकलित कर अधिकार अभिलेख (Draft RoR) तैयार करना',
        'अनुशंसा सहित संकलित अभिलेख जिला स्तरीय समिति (DLC) को भेजना'
      ],
      ur: [
        'گرام سبھا کی قراردادوں کی جانچ',
        '60 دن کے اندر موصول ہونے والی اپیلوں کی سماعت',
        'تمام دعووں کو جمع کر کے مسودہ تیار کرنا اور ڈی ایل سی کو بھیجنا'
      ],
      roman_ur: [
        'Gram Sabha resolutions ki jaanch karna',
        '60 days ke andar aayi hui appeals ki hearing karna',
        'Consolidated Draft Record bana kar District Level Committee (DLC) ko bhejna'
      ]
    },
    statutoryRule: 'Section 6(2), (3), (4) & Rule 5',
    badgeColor: 'bg-indigo-600'
  },
  {
    stepNumber: 5,
    authority: {
      en: 'District Level Committee (DLC)',
      hi: 'जिला स्तरीय समिति (DLC)',
      ur: 'ڈسٹرکٹ لیول کمیٹی (DLC)',
      roman_ur: 'District Level Committee (DLC)'
    },
    roleTitle: {
      en: 'Step 5: Final Statutory Approval & Title Grant',
      hi: 'चरण 5: अंतिम वैधानिक अनुमोदन एवं पट्टा स्वीकृति',
      ur: 'مرحلہ 5: حتمی منظوری اور پٹے کی تیاری',
      roman_ur: 'Step 5: Final Approval & Order'
    },
    composition: {
      en: 'District Magistrate / Collector (DM/Chairperson), Divisional Forest Officer (DFO), District Tribal Welfare Officer, 3 Elected Zilla Panchayat members (min 2 ST, 1 Woman)',
      hi: 'जिलाधिकारी / कलेक्टर (DM/अध्यक्ष), प्रभागीय वन अधिकारी (DFO), जिला आदिवासी कल्याण अधिकारी, 3 निर्वाचित जिला पंचायत सदस्य (कम से कम 2 ST, 1 महिला)',
      ur: 'ڈسٹرکٹ مجسٹریٹ / کلکٹر (صدر)، ڈی ایف او، ضلعی قبائلی افسر، 3 منتخب ضلع پنچایت ارکان',
      roman_ur: 'District Magistrate / DC (Chairperson), DFO, Tribal Welfare Officer, 3 Zila Panchayat members'
    },
    duration: {
      en: 'Final approving authority; 60 days window for appeals against SDLC decisions',
      hi: 'अंतिम अनुमोदन प्राधिकारी; SDLC के निर्णय के विरुद्ध अपील के लिए 60 दिन की समय सीमा',
      ur: 'حتمی فیصلہ کن اتھارٹی؛ ایس ڈی ایل سی فیصلے کے خلاف اپیل کے لیے 60 دن کا وقت',
      roman_ur: 'Final approval authority; SDLC order ke khilaf 60 days appeal window'
    },
    duties: {
      en: [
        'Examine and give final statutory approval to the Record of Rights',
        'Hear second appeals filed against SDLC orders within 60 days',
        'Ensure no claim is rejected without giving written reasons and an opportunity of hearing',
        'Direct preparation and signing of formal Title Deeds (Pattas)'
      ],
      hi: [
        'अधिकार अभिलेखों की जांच कर अंतिम वैधानिक अनुमोदन प्रदान करना',
        'SDLC के आदेशों के विरुद्ध 60 दिनों में दायर द्वितीय अपीलों की सुनवाई करना',
        'यह सुनिश्चित करना कि बिना लिखित कारण और सुनवाई के अवसर के कोई दावा निरस्त न हो',
        'औपचारिक टाइटल डीड (पट्टा) तैयार करने और हस्ताक्षर करने का निर्देश देना'
      ],
      ur: [
        'حقوق کے ریکارڈ کی جانچ اور حتمی منظوری',
        'ایس ڈی ایل سی کے خلاف اپیلوں کی سماعت',
        'کسی بھی دعوے کو تحریری وجوہات کے بغیر مسترد نہ ہونے دینا',
        'باضابطہ ٹائٹل ڈیڈ (پٹہ) جاری کرنے کا حکم دینا'
      ],
      roman_ur: [
        'Record of Rights ko final approval dena',
        'Baghair written reason kisi claim ko reject na hone dena',
        'Joint Title Deed (Patta) issue karne ka order pass karna'
      ]
    },
    statutoryRule: 'Section 6(5), (6), (7) & Rule 7',
    badgeColor: 'bg-purple-600'
  },
  {
    stepNumber: 6,
    authority: {
      en: 'Recognition of Rights & Title Deed (Patta)',
      hi: 'अधिकारों की मान्यता एवं संयुक्त पट्टा पत्र (Title Deed)',
      ur: 'حقوق کی تسلیم اور پٹہ تقسیم (Title Deed)',
      roman_ur: 'Title Deed (Patta) & RoR Entry'
    },
    roleTitle: {
      en: 'Step 6: Title Deed Distribution & Record of Rights (RoR) Entry',
      hi: 'चरण 6: संयुक्त पट्टा वितरण एवं राजस्व/वन रिकॉर्ड में अंकन',
      ur: 'مرحلہ 6: پٹہ تقسیم اور سرکاری ریکارڈ میں اندراج',
      roman_ur: 'Step 6: Patta Distribution & Revenue Record Entry'
    },
    composition: {
      en: 'Jointly issued in the name of both spouses (or single head) by State District Administration',
      hi: 'राज्य जिला प्रशासन द्वारा पति-पत्नी के संयुक्त नाम पर जारी (या एकल मुखिया)',
      ur: 'ضلعی انتظامیہ کی جانب سے میاں بیوی کے مشترکہ نام پر جاری',
      roman_ur: 'Mian-Biwi ke joint naam par District Administration ki taraf se issue'
    },
    duration: {
      en: 'Permanent, inheritable, non-alienable, and non-transferable title',
      hi: 'स्थायी, वंशानुगत, अहस्तांतरणीय और अविभाज्य कानूनी अधिकार',
      ur: 'مستقل، وراثتی اور ناقابل منتقلی قانونی پٹہ',
      roman_ur: 'Permanent, virasati aur non-transferable legal title'
    },
    duties: {
      en: [
        'Issue sealed statutory Title Deed (Annexure IV / V / VI) to the claimant family',
        'Enter rights in Revenue Jamabandi, Khasra, and Forest Department maps',
        'Delineate coordinates on geo-referenced cadastral maps',
        'Provide benefits of government schemes (PM-Kisan, Irrigation, Houses, Agriculture)'
      ],
      hi: [
        'दावेदार परिवार को मुहरबंद वैधानिक पट्टा पत्र (अनुलग्नक IV / V / VI) जारी करना',
        'राजस्व जमाबंदी, खसरा और वन विभाग के नक्शों में अधिकार दर्ज करना',
        'भू-संदर्भित (GIS) नक्शे पर सीमांकन अंकित करना',
        'सरकारी योजनाओं (पीएम-किसान, आवास, सिंचाई, कृषि सहायता) का सीधा लाभ जोड़ना'
      ],
      ur: [
        'مہر شدہ باضابطہ پٹہ خاندان کے حوالے کرنا',
        'محکمہ مال اور جنگلات کے ریکارڈ میں نام درج کرنا',
        'سرکاری فلاحی اسکیموں کا فائدہ پہنچانا'
      ],
      roman_ur: [
        'Claimant ko sealed Title Deed (Patta) provide karna',
        'Revenue aur Forest record mein entry darj karna',
        'Sarkari schemes (PM Kisan, Awas, etc.) se connect karna'
      ]
    },
    statutoryRule: 'Section 4(4) & Rule 8',
    badgeColor: 'bg-emerald-700'
  }
];

export const FRA_FAQS_DATA: FraFaqItem[] = [
  {
    id: 'faq-1',
    category: 'basics',
    question: {
      en: 'Who can claim rights under the Forest Rights Act (FRA)?',
      hi: 'वन अधिकार अधिनियम (FRA) के तहत कौन अधिकार का दावा कर सकता है?',
      ur: 'فارسٹ رائٹس ایکٹ کے تحت کون دعویٰ کر سکتا ہے؟',
      roman_ur: 'FRA ke tehat kaun claim kar sakta hai?'
    },
    answer: {
      en: 'Two categories of forest dwellers can claim rights:\n1. Forest Dwelling Scheduled Tribes (FDST): Members of notified Scheduled Tribes who primarily reside in and depend on forests for bona fide livelihood and occupied forest land before 13th December 2005.\n2. Other Traditional Forest Dwellers (OTFD): Any person or community who has resided in and depended on forest land for at least 3 generations (75 years prior to 13 Dec 2005, i.e. since 1930) and occupied land before 13 Dec 2005.',
      hi: 'दो श्रेणियां दावा कर सकती हैं:\n1. वन निवासी अनुसूचित जनजाति (FDST): वे ST सदस्य जो प्राथमिक रूप से वनों में रहते हैं, आजीविका के लिए वनों पर निर्भर हैं और 13 दिसंबर 2005 से पहले वन भूमि पर काबिज थे।\n2. अन्य पारंपरिक वन निवासी (OTFD): कोई भी व्यक्ति या समुदाय जो कम से कम 3 पीढ़ियों (75 वर्ष यानी वर्ष 1930 से) से वन भूमि में रह रहा है और 13 दिसंबर 2005 से पहले काबिज था।',
      ur: 'دو قسم کے لوگ دعویٰ کر سکتے ہیں:\n1۔ جنگلاتی شیڈولڈ ٹرائبز (FDST) جو 13 دسمبر 2005 سے پہلے جنگل میں رہ رہے تھے۔\n2۔ دیگر روایتی باشندے (OTFD) جو کم از کم 3 نسلوں (75 سال یعنی 1930 سے) سے جنگل میں رہ رہے ہیں۔',
      roman_ur: 'Do categories claim kar sakti hain:\n1. Forest Dwelling Scheduled Tribes (ST) jo 13 Dec 2005 se pehle se jungle mein rehte hon.\n2. Other Traditional Forest Dwellers (OTFD) jo kam az kam 3 naslon (75 saal yaani 1930 se) jungle mein reh rahe hon.'
    },
    keywords: ['Who can claim', 'Eligibility', 'ST', 'OTFD', '75 years', 'Three generations', 'Cutoff date']
  },
  {
    id: 'faq-2',
    category: 'authorities',
    question: {
      en: 'What is a Forest Rights Committee (FRC) and what is its role?',
      hi: 'वन अधिकार समिति (FRC) क्या है और इसकी क्या भूमिका है?',
      ur: 'فارسٹ رائٹس کمیٹی (FRC) کیا ہے اور اس کا کیا کام ہے؟',
      roman_ur: 'Forest Rights Committee (FRC) kya hai aur iska kya kaam hai?'
    },
    answer: {
      en: 'The Forest Rights Committee (FRC) is a statutory committee elected by the Gram Sabha comprising 10 to 15 members (minimum 2/3 Scheduled Tribes and minimum 1/3 Women). Its duties include receiving claim forms, issuing acknowledgement receipts, giving 3 days advance notice to Forest & Revenue officials, conducting on-site physical verification, preparing sketch maps & panchnama, and presenting verification findings to the Gram Sabha.',
      hi: 'वन अधिकार समिति (FRC) ग्राम सभा द्वारा चुनी गई एक वैधानिक समिति है जिसमें 10 से 15 सदस्य होते हैं (कम से कम 2/3 अनुसूचित जनजाति और कम से कम 1/3 महिलाएं)। इसका मुख्य कार्य दावे प्राप्त करना, पावती रसीद देना, वन व राजस्व कर्मियों को 3 दिन पूर्व नोटिस देकर मौके पर भौतिक सत्यापन करना, नजरी नक्शा व पंचनामा बनाना तथा ग्राम सभा को जांच रिपोर्ट सौंपना है।',
      ur: 'ایف آر سی گرام سبھا کی منتخب کردہ 10 سے 15 ارکان کی کمیٹی ہے جس میں 2/3 ایس ٹی اور 1/3 خواتین ہوتی ہیں۔ اس کا کام دعوے وصول کرنا، موقع پر جا کر زمین کی پیمائش کرنا اور گرام سبھا کو رپورٹ پیش کرنا ہے۔',
      roman_ur: 'FRC gaon ki Gram Sabha ki chuni hui committee hoti hai jisme 10-15 members (2/3 ST aur 1/3 auratein) hote hain. Ye claims receive karti hai, spot verification karti hai aur report banati hai.'
    },
    keywords: ['FRC', 'Forest Rights Committee', 'Composition', 'Quorum', 'Panchnama', 'Receipt']
  },
  {
    id: 'faq-3',
    category: 'authorities',
    question: {
      en: 'What is the role and power of the Gram Sabha under FRA?',
      hi: 'FRA के तहत ग्राम सभा की क्या भूमिका और शक्तियां हैं?',
      ur: 'گرام سبھا کا کیا کردار اور اختیارات ہیں؟',
      roman_ur: 'FRA ke tehat Gram Sabha ka kya role aur authority hai?'
    },
    answer: {
      en: 'The Gram Sabha is the supreme democratic and primary initiating authority under Section 6(1) of the FRA. It has the exclusive authority to initiate the process for determining the nature and extent of forest rights. It receives FRC reports, hears objections, and passes statutory resolutions with a mandatory quorum of at least 50% members (of which 1/3 must be women). No government authority can reject or alter a claim without referring it back to the Gram Sabha.',
      hi: 'ग्राम सभा FRA की धारा 6(1) के तहत सर्वोच्च प्राथमिक व लोकतांत्रिक प्राधिकारी है। वन अधिकारों के निर्धारण की प्रक्रिया शुरू करने का विशेष अधिकार ग्राम सभा के पास है। यह FRC रिपोर्ट पर विचार करती है, खुली बैठक में आपत्तियों की सुनवाई करती है तथा कम से कम 50% कोरम (जिसमें 33% महिलाएं हों) के साथ वैधानिक प्रस्ताव पारित करती है। कोई भी सरकारी अधिकारी ग्राम सभा को वापस भेजे बिना दावे को मनमाने ढंग से निरस्त नहीं कर सकता।',
      ur: 'گرام سبھا ایکٹ کی دفعہ 6(1) کے تحت بنیادی اور خود مختار ادارہ ہے۔ وہ دعووں کی جانچ کرتی ہے اور قرارداد پاس کرتی ہے۔ کم از کم 50 فیصد حاضری لازمی ہے۔',
      roman_ur: 'Gram Sabha FRA ke tehat supreme authority hai jo Section 6(1) ke mutabiq resolution pass karti hai. 50% quorum aur 33% women representation mandatory hai.'
    },
    keywords: ['Gram Sabha', 'Quorum', 'Section 6(1)', 'Powers of Gram Sabha', 'Supreme authority']
  },
  {
    id: 'faq-4',
    category: 'authorities',
    question: {
      en: 'What are the Sub-Divisional Level Committee (SDLC) and District Level Committee (DLC)?',
      hi: 'अनुविभागीय स्तरीय समिति (SDLC) और जिला स्तरीय समिति (DLC) क्या हैं?',
      ur: 'ایس ڈی ایل سی (SDLC) اور ڈی ایل سی (DLC) کیا ہیں؟',
      roman_ur: 'SDLC aur DLC kya hote hain?'
    },
    answer: {
      en: '• SDLC (Sub-Divisional Level): Chaired by SDM, with SDFO, 3 elected Panchayat members (2 ST, 1 woman), and Block Officer. It examines Gram Sabha resolutions, hears appeals filed within 60 days, and prepares consolidated draft records.\n• DLC (District Level): Chaired by District Collector/DM, with DFO, District Tribal Officer, and 3 Zilla Panchayat members (2 ST, 1 woman). It is the final statutory approving authority for claims and hears appeals against SDLC decisions within 60 days.',
      hi: '• SDLC (अनुविभाग स्तर): एसडीएम की अध्यक्षता में, जिसमें एसडीएफओ, 3 निर्वाचित पंचायत सदस्य (2 ST, 1 महिला) होते हैं। यह ग्राम सभा प्रस्तावों की जांच करती है और 60 दिनों में दायर अपीलों की सुनवाई करती है।\n• DLC (जिला स्तर): जिला कलेक्टर (DM) की अध्यक्षता में, जिसमें डीएफओ, जिला आदिवासी अधिकारी और 3 जिला पंचायत सदस्य होते हैं। यह दावों को अंतिम कानूनी स्वीकृति देती है और SDLC के खिलाफ अपीलों की सुनवाई करती है।',
      ur: '• SDLC: ایس ڈی ایم کی سربراہی میں کمیٹی جو گرام سبھا کے فیصلوں کی جانچ اور 60 دن میں اپیل سنتی ہے۔\n• DLC: ضلع کلکٹر کی سربراہی میں حتمی منظوری دینے والا ادارہ ہے۔',
      roman_ur: '• SDLC: SDM ki presided committee jo Gram Sabha resolution check karti hai.\n• DLC: District Collector (DM) ki chaired final approving authority jo patta approve karti hai.'
    },
    keywords: ['SDLC', 'DLC', 'Sub-Divisional Committee', 'District Level Committee', 'Collector', 'SDM']
  },
  {
    id: 'faq-5',
    category: 'rights',
    question: {
      en: 'What is Community Forest Resource (CFR) right under Section 3(1)(i)?',
      hi: 'धारा 3(1)(झ) के तहत सामुदायिक वन संसाधन (CFR) अधिकार क्या है?',
      ur: 'دفعہ 3(1)(i) کے تحت کمیونٹی فارسٹ ریسورس (CFR) کیا ہے؟',
      roman_ur: 'Section 3(1)(i) ke tehat CFR rights kya hain?'
    },
    answer: {
      en: 'CFR right (claimed under Form C) vests full democratic authority in the Gram Sabha to protect, regenerate, conserve, and sustainably manage its customary traditional forest area. The Gram Sabha forms its own Community Forest Resource Management Committee under Rule 4(1)(e) to prepare conservation and harvest plans, superseding top-down Joint Forest Management (JFM) schemes.',
      hi: 'CFR अधिकार (प्रारूप ग / Form C) ग्राम सभा को अपने पारंपरिक वन क्षेत्र की रक्षा, संवर्धन, संरक्षण और प्रबंधन की संपूर्ण शक्ति देता है। ग्राम सभा नियम 4(1)(e) के तहत अपनी स्वतंत्र वन प्रबंधन समिति बनाती है और संरक्षण योजना तैयार करती है, जो वन विभाग की पुरानी जेएफएम व्यवस्था से ऊपर होती है।',
      ur: 'سی ایف آر گرام سبھا کو اپنے روایتی جنگل کی حفاظت اور خود مختار انتظام کا حق دیتا ہے۔ فارم سی کے ذریعے دعویٰ کیا جاتا ہے۔',
      roman_ur: 'CFR right Form C ke tehat claim hota hai. Isse Gram Sabha ko poora authority milta hai ke wo apne jungle ka intizam aur hifazat khud kare.'
    },
    keywords: ['CFR', 'Community Forest Resource', 'Form C', 'Section 3(1)(i)', 'Rule 4(1)(e)', 'Forest Governance']
  },
  {
    id: 'faq-6',
    category: 'rejection',
    question: {
      en: 'What happens if a forest rights claim is rejected? Can you appeal?',
      hi: 'यदि वन अधिकार दावा खारिज हो जाए तो क्या करें? क्या अपील की जा सकती है?',
      ur: 'اگر دعویٰ مسترد ہو جائے تو کیا کریں؟ کیا اپیل ہو سکتی ہے؟',
      roman_ur: 'Agar claim reject ho jaye to kya karein? Appeal kaise hoti hai?'
    },
    answer: {
      en: 'Yes! The Act provides strong statutory appeal mechanisms and protections:\n1. 60-Day Appeal to SDLC: If Gram Sabha rejects or modifies a claim, the claimant can appeal to the SDLC within 60 days.\n2. 60-Day Appeal to DLC: If SDLC rejects, an appeal lies to the DLC within 60 days.\n3. Mandatory Written Reasons: No authority can reject without recording detailed written reasons and providing an opportunity for hearing.\n4. Section 4(5) Eviction Bar: Under Section 4(5), no forest dweller can be evicted or removed from forest land until the entire recognition and verification process is formally completed.',
      hi: 'हाँ! कानून में अपील और कानूनी सुरक्षा के स्पष्ट प्रावधान हैं:\n1. SDLC में 60 दिन में अपील: ग्राम सभा के निर्णय से असंतुष्ट होने पर 60 दिनों में SDLC में अपील करें।\n2. DLC में 60 दिन में द्वितीय अपील: SDLC के निर्णय के विरुद्ध 60 दिनों में जिला समिति (DLC) में अपील करें।\n3. लिखित कारण अनिवार्य: बिना लिखित कारण दिए और सुनवाई का मौका दिए कोई दावा खारिज नहीं किया जा सकता।\n4. धारा 4(5) के तहत बेदखली पर रोक: जब तक सत्यापन और अपील प्रक्रिया पूरी नहीं हो जाती, किसी भी वन निवासी को जमीन से बेदखल नहीं किया जा सकता।',
      ur: 'جی ہاں! قانون میں اپیل کا مکمل حق ہے:\n1۔ گرام سبھا کے خلاف 60 دن میں ایس ڈی ایل سی میں اپیل۔\n2۔ ایس ڈی ایل سی کے خلاف 60 دن میں ڈی ایل سی میں اپیل۔\n3۔ دفعہ 4(5) کے تحت جانچ مکمل ہونے تک بے دخلی پر مکمل پابندی ہے۔',
      roman_ur: 'Ji haan! 60 days mein SDLC aur DLC mein appeal kar sakte hain. Section 4(5) ke tehat jab tak process complete na ho, zameen se be-dakhl nahi kiya ja sakta.'
    },
    keywords: ['Rejection', 'Appeal', '60 days', 'Section 4(5)', 'Eviction protection', 'Review of claims']
  },
  {
    id: 'faq-7',
    category: 'evidence',
    question: {
      en: 'What types of evidence can be submitted to prove a claim under Rule 13?',
      hi: 'नियम 13 के तहत दावा सिद्ध करने के लिए किस प्रकार के साक्ष्य प्रस्तुत किए जा सकते हैं?',
      ur: 'رول 13 کے تحت کون سے شواہد جمع کرائے جا سکتے ہیں؟',
      roman_ur: 'Rule 13 ke tehat kon se saboot submit kiye ja sakte hain?'
    },
    answer: {
      en: 'Under Rule 13 of FRA Rules, an applicant must submit at least TWO pieces of evidence from the following permissible categories:\n• Government Records: Voter list, Ration card, Census, Jamabandi, Khasra, Forest offence fine slips (POR/Challan), Encroachment survey lists.\n• Physical Structures: Houses, huts, cattle sheds, agricultural bunds, leveling, wells, burial grounds, sacred groves (Devsthan).\n• Elder Testimonies: Statements of village elders, genealogies, traditional village heads.\n• Court Orders: Past quasi-judicial orders, tenancy records, administrative enquiry reports.',
      hi: 'FRA के नियम 13 के अनुसार, आवेदक को निम्नलिखित में से कम से कम दो साक्ष्य प्रस्तुत करने होंगे:\n• सरकारी अभिलेख: वोटर लिस्ट, राशन कार्ड, जनगणना, जमाबंदी, खसरा, वन अपराध जुर्माना रसीदें (POR/चालान), अतिक्रमण सर्वे सूची।\n• भौतिक साक्ष्य: मकान, झोपड़ी, मवेशी बाड़ा, कृषि मेड़बंदी, कुएं, कब्रिस्तान/श्मशान, देवस्थान/पवित्र उपवन।\n• बुजुर्गों के बयान: गाँव के वरिष्ठ बुजुर्गों की गवाही, वंशावली, पारंपरिक मुखिया के बयान।\n• अदालती आदेश: पूर्व के न्यायिक आदेश, पट्टा अभिलेख या प्रशासनिक जांच रिपोर्ट।',
      ur: 'رول 13 کے تحت کم از کم دو ثبوت درکار ہیں: ووٹر لسٹ، راشن کارڈ، پرانے جرمانے کی پرچیاں، مکان یا باڑ کا وجود، بزرگوں کی گواہی اور پرانے ریونیو ریکارڈ۔',
      roman_ur: 'Rule 13 ke tehat kam az kam 2 saboot zaroori hain: Voter ID, Ration card, Forest fine receipt (POR), purane makan/khet ki boundary, aur buzurgo ke bayan.'
    },
    keywords: ['Evidence', 'Rule 13', 'Proof', 'POR', 'Challan', 'Fine slip', 'Voter list', 'Elders statement', 'Physical structures']
  },
  {
    id: 'faq-8',
    category: 'rights',
    question: {
      en: 'Can forest rights land (Patta) be sold, transferred, or mortgaged?',
      hi: 'क्या वन अधिकार पट्टे की भूमि को बेचा, हस्तांतरित या गिरवी रखा जा सकता है?',
      ur: 'کیا جنگلاتی پٹے کی زمین بیچی یا منتقل کی جا سکتی ہے؟',
      roman_ur: 'Kya FRA patte ki zameen bechi ya transfer ki ja sakti hai?'
    },
    answer: {
      en: 'No. Under Section 4(4) of the Forest Rights Act, the forest rights recognized under this Act are INHERITABLE but STRICTLY NON-ALIENABLE AND NON-TRANSFERABLE. The land cannot be sold, gifted, leased, or mortgaged to any private party. It passes down to legal heirs upon the demise of the title holder.',
      hi: 'नहीं। वन अधिकार अधिनियम की धारा 4(4) के अनुसार, मान्यता प्राप्त वन अधिकार वंशानुगत (Inheritable) हैं लेकिन पूरी तरह से अहस्तांतरणीय (Non-transferable) और अविभाज्य हैं। इस भूमि को किसी भी निजी व्यक्ति को बेचा, दान या गिरवी नहीं रखा जा सकता। पट्टाधारक के निधन के बाद यह अधिकार उनके कानूनी वारिसों को हस्तांतरित होता है।',
      ur: 'نہیں۔ ایکٹ کی دفعہ 4(4) کے تحت یہ زمین صرف وراثت میں منتقل ہو سکتی ہے، اسے کسی کو بیچا، لیز یا رہن نہیں رکھا جا سکتا۔',
      roman_ur: 'Nahi. Section 4(4) ke tehat zameen sirf virasat mein ja sakti hai. Isko bechna ya kisi ko transfer karna qanoonan mana hai.'
    },
    keywords: ['Sell land', 'Transfer', 'Inheritable', 'Section 4(4)', 'Non-alienable', 'Mortgage']
  }
];

export const FRA_OFFICIAL_DOCS_DATA: FraOfficialDocItem[] = [
  {
    id: 'doc-1',
    title: 'The Forest Rights Act, 2006 (Act No. 2 of 2007)',
    titleHi: 'अनुसूचित जनजाति और अन्य पारंपरिक वन निवासी (वन अधिकारों की मान्यता) अधिनियम, 2006',
    category: 'act_rules',
    gazetteRef: 'Gazette of India, Extraordinary, Part II, Section 1, No. 2 of 2007 (29.12.2006)',
    issuedBy: 'Ministry of Law and Justice / Ministry of Tribal Affairs (MoTA)',
    description: 'The parent statutory Act enacted by Parliament recognizing forest rights and occupation in forest land across India.',
    officialUrl: 'https://tribal.nic.in/FRA/data/FRAAct2006.pdf',
    fileType: 'PDF (Official Gazette)'
  },
  {
    id: 'doc-2',
    title: 'Forest Rights Rules, 2008',
    titleHi: 'वन अधिकार नियम, 2008 (प्रक्रियात्मक नियमावली)',
    category: 'act_rules',
    gazetteRef: 'G.S.R. 18(E) dated 01.01.2008',
    issuedBy: 'Ministry of Tribal Affairs (MoTA), Government of India',
    description: 'Statutory procedural rules establishing Gram Sabha, FRC, SDLC, DLC functions, quorum requirements, and claim formats.',
    officialUrl: 'https://tribal.nic.in/FRA/data/FRARules2008.pdf',
    fileType: 'PDF (Rules Gazette)'
  },
  {
    id: 'doc-3',
    title: 'Forest Rights Amendment Rules, 2012',
    titleHi: 'वन अधिकार (संशोधन) नियम, 2012',
    category: 'act_rules',
    gazetteRef: 'G.S.R. 669(E) dated 06.09.2012',
    issuedBy: 'Ministry of Tribal Affairs (MoTA), Government of India',
    description: 'Landmark amendments introducing Form C for Community Forest Resource (CFR), liberalizing MFP transport, and strengthening Gram Sabha.',
    officialUrl: 'https://tribal.nic.in/FRA/data/FRARules2012.pdf',
    fileType: 'PDF (Amendment Gazette)'
  },
  {
    id: 'doc-4',
    title: 'Comprehensive Guidelines on Implementation of FRA',
    titleHi: 'वन अधिकार अधिनियम के क्रियान्वयन पर विस्तृत दिशानिर्देश',
    category: 'guidelines',
    gazetteRef: 'No. 23011/32/2010-FRA dated 12.07.2012',
    issuedBy: 'Ministry of Tribal Affairs (MoTA), Government of India',
    description: 'Binding central government directions on evidence appreciation, joint title deeds, rejection procedures, and protection against evictions.',
    officialUrl: 'https://tribal.nic.in/FRA/data/MoTAGuidelines.pdf',
    fileType: 'PDF (MoTA Guidelines)'
  },
  {
    id: 'doc-5',
    title: 'Compendium of Frequently Asked Questions (FAQ) on FRA',
    titleHi: 'वन अधिकार अधिनियम पर आधिकारिक प्रश्नोत्तरी संग्रह',
    category: 'training',
    gazetteRef: 'MoTA Official Publication (Jointly with UNDP)',
    issuedBy: 'Ministry of Tribal Affairs, Government of India',
    description: 'Authoritative answers by the nodal Ministry on complex legal interpretations, OTFD proofs, and dispute resolution.',
    officialUrl: 'https://tribal.nic.in/FRA/data/FAQ_FRA.pdf',
    fileType: 'PDF (MoTA FAQ Handbook)'
  },
  {
    id: 'doc-6',
    title: 'National Training Manual on Forest Rights Act',
    titleHi: 'वन अधिकार अधिनियम पर राष्ट्रीय प्रशिक्षण संदर्शिका',
    category: 'training',
    gazetteRef: 'National Resource Centre for Tribal Development',
    issuedBy: 'Ministry of Tribal Affairs & UNDP India',
    description: 'Step-by-step master training manual for FRC members, Panchayat representatives, Gram Sabha functionaries, and revenue officers.',
    officialUrl: 'https://tribal.nic.in/FRA/data/TrainingManual.pdf',
    fileType: 'PDF (Training Module)'
  },
  {
    id: 'doc-7',
    title: 'Directions on Review of Wrongly Rejected Claims',
    titleHi: 'अनुचित रूप से खारिज दावों की समीक्षा हेतु केंद्र सरकार के निर्देश',
    category: 'guidelines',
    gazetteRef: 'MoTA Circular No. 23011/15/2019-FRA',
    issuedBy: 'Ministry of Tribal Affairs (MoTA), Government of India',
    description: 'Binding directions to all State Governments to review all rejected claims and ensure no eviction takes place contrary to Section 4(5).',
    officialUrl: 'https://tribal.nic.in/FRA/data/ReviewDirections.pdf',
    fileType: 'PDF (Official Circular)'
  },
  {
    id: 'doc-8',
    title: 'Supreme Court Landmark Judgment on Gram Sabha Supremacy (Niyamgiri)',
    titleHi: 'माननीय सर्वोच्च न्यायालय का ऐतिहासिक फैसला (ग्राम सभा की सर्वोच्चता)',
    category: 'judgments',
    gazetteRef: 'Writ Petition (Civil) No. 180 of 2011 (Orissa Mining Corp vs MoEF)',
    issuedBy: 'Supreme Court of India (18th April 2013)',
    description: 'Reaffirmed that Gram Sabha is the final statutory authority for protecting cultural, religious, and forest rights under FRA.',
    officialUrl: 'https://main.sci.gov.in/jonew/judis/40280.pdf',
    fileType: 'PDF (Supreme Court Judgment)'
  }
];

export const FRA_LEARNING_CARDS: FraLearningCard[] = [
  {
    id: 'learn-5min',
    iconName: 'Zap',
    readTime: '5 min read',
    title: {
      en: 'Learn FRA in 5 Minutes',
      hi: '5 मिनट में जानें FRA',
      ur: '5 منٹ میں FRA سمجھیں',
      roman_ur: '5 Minute Mein FRA Samjhein'
    },
    subtitle: {
      en: 'The essential core of the Forest Rights Act, 2006 explained in plain language.',
      hi: 'वन अधिकार कानून के मूल सिद्धांतों का सरल भाषा में त्वरित सार।',
      ur: 'فارسٹ رائٹس ایکٹ کی بنیادی باتوں کا آسان خلاصہ۔',
      roman_ur: 'FRA qanoon ke buniyadi usoolon ka aasan khulasa.'
    },
    summary: {
      en: 'FRA is a historic law that corrects colonial injustices by granting legal ownership of forest land (occupied before 13 Dec 2005) and community forest rights to tribal and traditional forest communities.',
      hi: 'FRA एक ऐतिहासिक कानून है जो 13 दिसंबर 2005 से पहले काबिज वन भूमि और संसाधनों पर आदिवासियों व पारंपरिक वन निवासियों को स्थायी मालिकाना हक देता है।',
      ur: 'یہ قانون قبائلیوں کو 13 دسمبر 2005 سے پہلے قابض جنگلاتی زمین پر مالکانہ حق دیتا ہے۔',
      roman_ur: 'FRA ek tareekhi qanoon hai jo 13 Dec 2005 se pehle qabza shuda zameen par pakka patta deta hai.'
    },
    bulletPoints: {
      en: [
        'Form A for Family Land (up to 4 Hectares joint title for husband & wife)',
        'Form B for Community Rights (Nistar, Grazing, Minor Forest Produce, Water bodies)',
        'Form C for Community Forest Resource (CFR) Governance & Conservation',
        'Gram Sabha is the supreme starting authority; FRC verifies on the ground',
        'Section 4(5) strictly protects all claimants from eviction during verification'
      ],
      hi: [
        'परिवार की जमीन के लिए प्रारूप क (Form A) - पति-पत्नी के संयुक्त नाम पर 4 हेक्टेयर तक पट्टा',
        'सामुदायिक अधिकारों के लिए प्रारूप ख (Form B) - निस्तार, चराई, गौण वनोपज, जल स्रोत',
        'CFR वन प्रबंधन के लिए प्रारूप ग (Form C) - पूरे जंगल के संरक्षण का अधिकार',
        'ग्राम सभा सर्वोच्च प्राधिकारी है; FRC मौके पर जाकर पंचनामा बनाती है',
        'धारा 4(5) के तहत जांच पूरी होने तक किसी भी दावेदार को बेदखल नहीं किया जा सकता'
      ],
      ur: [
        'گھر اور کھیت کے لیے فارم اے (زیادہ سے زیادہ 4 ہیکٹر)',
        'اجتماعی حقوق اور چرائی کے لیے فارم بی',
        'پورے جنگل کے انتظام (CFR) کے لیے فارم سی',
        'گرام سبھا سب سے بڑا فیصلہ کن ادارہ ہے',
        'دفعہ 4(5) کے تحت بے دخلی پر مکمل پابندی ہے'
      ],
      roman_ur: [
        'Zameen ke liye Form A (max 4 Hectare joint patta)',
        'Samudaik huqooq ke liye Form B (Charai, Nistar, MFP)',
        'Jungle ke intizam ke liye Form C (CFR)',
        'Gram Sabha supreme authority hai; FRC spot verify karti hai',
        'Section 4(5) ke tehat jab tak process chal raha hai, eviction mana hai'
      ]
    },
    actionLabel: {
      en: 'Read Full Law Details',
      hi: 'विस्तृत विवरण देखें',
      ur: 'تفصیلات دیکھیں',
      roman_ur: 'Poori Jankari Dekhein'
    }
  },
  {
    id: 'learn-rights',
    iconName: 'Shield',
    readTime: '4 min read',
    title: {
      en: 'Understand Your Rights',
      hi: 'अपने अधिकारों को समझें',
      ur: 'اپنے حقوق کو سمجھیں',
      roman_ur: 'Apne Huqooq Ko Samjhein'
    },
    subtitle: {
      en: 'Distinguish clearly between Individual (IFR), Community (CR), and CFR rights.',
      hi: 'व्यक्तिगत (IFR), सामुदायिक (CR) और CFR अधिकारों के बीच स्पष्ट अंतर समझें।',
      ur: 'انفرادی، اجتماعی اور سی ایف آر حقوق کا فرق سمجھیں۔',
      roman_ur: 'Individual, Community aur CFR huqooq ka farq samjhein.'
    },
    summary: {
      en: 'FRA grants a comprehensive basket of rights: individual land titles, non-timber forest produce ownership, grazing corridors, and community governance over entire forests.',
      hi: 'FRA अधिकारों का एक संपूर्ण सुरक्षा कवच प्रदान करता है: व्यक्तिगत भूमि पट्टा, लघु वनोपज का 100% स्वामित्व, चरागाह मार्ग और पूरे जंगल का सामुदायिक प्रबंधन।',
      ur: 'یہ قانون ذاتی زمین کا پٹہ، معمولی پیداوار کی ملکیت اور چراگاہوں کے حقوق دیتا ہے۔',
      roman_ur: 'FRA zameen ka patta, MFP ki ownership aur charai ke huqooq provide karta hai.'
    },
    bulletPoints: {
      en: [
        'Individual Forest Rights (IFR): Habitation house and farming land actually occupied',
        'Community Rights (CR): Right to collect and sell bamboo, tendu patta, mahua, lac, herbs',
        'Pastoralist & Grazing: Rights for Gujjar, Bakarwal, Gaddi, Maldhari transhumance',
        'Public Utilities Sec 3(2): Schools, roads, drinking water, clinics up to 1 Hectare',
        'Rights are permanent, inheritable, non-transferable, and non-saleable'
      ],
      hi: [
        'व्यक्तिगत वन अधिकार (IFR): रहने का मकान और खेती की वास्तविक कब्जा भूमि',
        'सामुदायिक अधिकार (CR): बांस, तेंदू पत्ता, महुआ, लाख, जड़ी-बूटी एकत्र करने व बेचने का अधिकार',
        'पशुपालक व चराई अधिकार: गुज्जर, बकरवाल, गद्दी, मालधारी आदि के मौसमी चरागाह',
        'जन-सुविधाएं धारा 3(2): 1 हेक्टेयर तक स्कूल, सड़क, पेयजल, अस्पताल का आवंटन',
        'अधिकार स्थायी, वंशानुगत हैं लेकिन बेचे या हस्तांतरित नहीं किए जा सकते'
      ],
      ur: [
        'ذاتی حق: گھر اور کھیت کا مالکانہ پٹہ',
        'اجتماعی حق: بانس، تیندُو پتا اور جڑی بوٹیوں کی فروخت',
        'چرائی کے حقوق: گوجر، بکروال اور دیگر چرواہوں کے موسمی راستے',
        'عوامی سہولیات: 1 ہیکٹر تک اسکول، سڑک اور پینے کے پانی کی منظوری',
        'حقوق وراثتی ہیں مگر بیچے نہیں جا سکتے'
      ],
      roman_ur: [
        'IFR: Ghar aur kheti ka pakka patta',
        'CR: Bans, Tendu patta, jaribootiyan bechne ka aazad haq',
        'Grazing: Gujjar, Bakarwal, Gaddi biradriyon ke charagah',
        'Section 3(2): Gaon ke 13 public facilities 1 hectare tak',
        'Haq virasat me milta hai par becha nahi ja sakta'
      ]
    },
    actionLabel: {
      en: 'Explore Section-by-Section',
      hi: 'धारा-वार गाइड देखें',
      ur: 'دفعہ وار گائیڈ دیکھیں',
      roman_ur: 'Section Wise Guide Dekhein'
    }
  },
  {
    id: 'learn-file-claim',
    iconName: 'FileText',
    readTime: '6 min read',
    title: {
      en: 'How to File an FRA Claim',
      hi: 'दावा कैसे दाखिल करें (स्टेप-बाय-स्टेप)',
      ur: 'دعویٰ کیسے داخل کریں؟',
      roman_ur: 'FRA Claim Kaise File Karein?'
    },
    subtitle: {
      en: 'A practical, field-tested guide for applicants to submit complete claim bundles.',
      hi: 'आवेदकों के लिए संपूर्ण दावा फाइल तैयार करने और जमा करने की व्यावहारिक गाइड।',
      ur: 'دعوے داروں کے لیے مکمل فارم اور شواہد جمع کرانے کی رہنمائی۔',
      roman_ur: 'Claim file tayyar karne aur submit karne ki step-by-step guide.'
    },
    summary: {
      en: 'Filing a claim requires filling the prescribed official statutory Form (A, B, or C), attaching at least 2 proofs under Rule 13, and obtaining a stamped receipt from your village FRC.',
      hi: 'दावा दाखिल करने के लिए निर्धारित आधिकारिक प्रारूप (क, ख या ग) भरें, नियम 13 के तहत कम से कम 2 साक्ष्य संलग्न करें और अपनी ग्राम वन अधिकार समिति (FRC) से मुहरबंद रसीद प्राप्त करें।',
      ur: 'سرکاری فارم (اے، بی یا سی) بھریں، کم از کم 2 ثبوت منسلک کریں اور ایف آر سی سے مہر شدہ رسید لیں۔',
      roman_ur: 'Official Form (A, B ya C) bharein, Rule 13 ke tehat 2 proofs lagayein aur FRC se stamped receipt lein.'
    },
    bulletPoints: {
      en: [
        'Step 1: Download & fill the official Form (Form A for individual land)',
        'Step 2: Collect at least 2 proofs (Voter ID, Ration Card, Old Fine Receipts, Elder Statement, Farm Bund)',
        'Step 3: Submit to FRC Secretary and collect the signed Acknowledgement Slip',
        'Step 4: Participate in physical spot verification when FRC visits your land',
        'Step 5: Attend the Gram Sabha open meeting when the claim is put up for resolution'
      ],
      hi: [
        'चरण 1: आधिकारिक फॉर्म डाउनलोड करें और भरें (व्यक्तिगत भूमि के लिए प्रारूप क)',
        'चरण 2: कम से कम 2 साक्ष्य एकत्र करें (वोटर आईडी, राशन कार्ड, पुरानी जुर्माना रसीद, बुजुर्ग का बयान, मेड़बंदी)',
        'चरण 3: FRC सचिव को जमा करें और हस्ताक्षरित पावती रसीद प्राप्त करें',
        'चरण 4: जब FRC आपकी जमीन पर आए तो भौतिक सत्यापन में उपस्थित रहें',
        'चरण 5: ग्राम सभा की खुली बैठक में उपस्थित रहें जब प्रस्ताव पारित हो'
      ],
      ur: [
        '1۔ سرکاری فارم حاصل کریں اور پر کریں',
        '2۔ کم از کم دو ثبوت منسلک کریں (ووٹر آئی ڈی، پرانے جرمانے، بزرگوں کے بیان)',
        '3۔ ایف آر سی کو جمع کرائیں اور رسید لیں',
        '4۔ زمین کے معائنے کے وقت موقع پر موجود رہیں',
        '5۔ گرام سبھا کے اجلاس میں شرکت کریں'
      ],
      roman_ur: [
        'Step 1: Form A download karke bharein',
        'Step 2: Kam az kam 2 proofs attach karein (Voter ID, POR fine slip, Elder statement)',
        'Step 3: FRC secretary ko de kar stamped receipt lein',
        'Step 4: Spot verification ke waqt mauqa par hazir rahein',
        'Step 5: Gram Sabha meeting attend karein'
      ]
    },
    actionLabel: {
      en: 'View Claim Timeline',
      hi: 'प्रक्रिया टाइमलाइन देखें',
      ur: 'ٹائم لائن دیکھیں',
      roman_ur: 'Process Timeline Dekhein'
    }
  },
  {
    id: 'learn-rejection',
    iconName: 'AlertCircle',
    readTime: '5 min read',
    title: {
      en: 'What to Do After Claim Rejection',
      hi: 'दावा खारिज होने पर क्या करें?',
      ur: 'اگر دعویٰ خارج ہو جائے تو کیا کریں؟',
      roman_ur: 'Claim Reject Ho Jaye To Kya Karein?'
    },
    subtitle: {
      en: 'Your legal remedies, 60-day appeal windows, and constitutional protections against eviction.',
      hi: 'आपके कानूनी उपाय, 60 दिन की अपील समय सीमा और बेदखली के खिलाफ सुरक्षा कवच।',
      ur: 'اپیل کے طریقے، 60 دن کی مدت اور بے دخلی کے خلاف تحفظ۔',
      roman_ur: '60 days appeal process aur eviction ke khilaf Section 4(5) protection.'
    },
    summary: {
      en: 'Do not panic if your claim is rejected or modified. You have a statutory right to appeal within 60 days, and Section 4(5) makes any eviction illegal during the appeal process.',
      hi: 'यदि आपका दावा खारिज या संशोधित होता है तो घबराएं नहीं। आपको 60 दिनों के भीतर अपील करने का कानूनी अधिकार है, और धारा 4(5) के तहत अपील प्रक्रिया के दौरान कोई भी बेदखली पूरी तरह अवैध है।',
      ur: 'اگر دعویٰ خارج ہو جائے تو پریشان نہ ہوں۔ آپ 60 دن کے اندر اپیل کر سکتے ہیں اور دفعہ 4(5) کے تحت بے دخلی غیر قانونی ہے۔',
      roman_ur: 'Agar claim reject ho to ghabraye nahi. 60 days mein appeal ka haq hai aur Section 4(5) eviction se protect karta hai.'
    },
    bulletPoints: {
      en: [
        'Demand written copy of rejection order with specific recorded reasons',
        'File First Appeal to SDLC within 60 days of Gram Sabha rejection',
        'If SDLC rejects, file Second Appeal to DLC within 60 days of SDLC order',
        'Attach additional evidence (elder statements, boundary photos, satellite maps)',
        'Quote Section 4(5) if forest staff attempts any harassment or eviction'
      ],
      hi: [
        'कारणों सहित खारिज आदेश की लिखित प्रतिलिपि की मांग करें',
        'ग्राम सभा अस्वीकृति के 60 दिनों के भीतर SDLC में प्रथम अपील दायर करें',
        'यदि SDLC खारिज करे, तो आदेश के 60 दिनों के भीतर जिला स्तरीय समिति (DLC) में द्वितीय अपील दायर करें',
        'अतिरिक्त साक्ष्य संलग्न करें (बुजुर्गों के बयान, मेड़बंदी के फोटो, नक्शे)',
        'यदि कोई वन कर्मी बेदखल करने का प्रयास करे तो धारा 4(5) का हवाला दें'
      ],
      ur: [
        'خارجی حکم کی تحریری نقل طلب کریں',
        '60 دن کے اندر ایس ڈی ایل سی میں اپیل دائر کریں',
        'اگر ایس ڈی ایل سی خارج کرے تو 60 دن میں ڈی ایل سی میں اپیل کریں',
        'مزید ثبوت ساتھ لگائیں',
        'بے دخلی کی صورت میں دفعہ 4(5) کا حوالہ دیں'
      ],
      roman_ur: [
        'Written rejection order ki copy lein jisme reasons likhe hon',
        'Gram Sabha rejection ke 60 days ke andar SDLC mein Appeal karein',
        'SDLC order ke khilaf 60 days mein DLC mein Appeal karein',
        'Section 4(5) quote karein agar koi be-dakhl karne aaye'
      ]
    },
    actionLabel: {
      en: 'Check Rejection FAQ',
      hi: 'अपील प्रश्नोत्तरी देखें',
      ur: 'اپیل سوالات دیکھیں',
      roman_ur: 'Appeal FAQ Dekhein'
    }
  },
  {
    id: 'learn-cfr',
    iconName: 'Trees',
    readTime: '6 min read',
    title: {
      en: 'Understand Community Forest Rights (CFR)',
      hi: 'सामुदायिक वन अधिकार (CFR) को समझें',
      ur: 'کمیونٹی فارسٹ رائٹس (CFR) کو سمجھیں',
      roman_ur: 'Community Forest Rights (CFR) Ko Samjhein'
    },
    subtitle: {
      en: 'How Gram Sabhas can map, claim, protect, and democratically govern village forests.',
      hi: 'ग्राम सभाएं अपने गाँव के जंगल का नक्शा बनाकर, दावा कर और स्वतंत्र प्रबंधन कैसे कर सकती हैं।',
      ur: 'گرام سبھا اپنے جنگل کا نقشہ بنا کر کیسے مکمل کنٹرول حاصل کر سکتی ہے۔',
      roman_ur: 'Gram Sabha jungle ka boundary map bana kar CFR claim kaise kare.'
    },
    summary: {
      en: 'CFR under Section 3(1)(i) and Form C transforms forest dwellers from passive subjects into democratic owners and managers of their customary forest boundaries.',
      hi: 'धारा 3(1)(झ) और प्रारूप ग के तहत CFR अधिकार वन निवासियों को अपने पारंपरिक वन क्षेत्र का मालिक और स्वतंत्र प्रबंधक बनाता है।',
      ur: 'سی ایف آر حقوق گاؤں والوں کو اپنے روایتی جنگل کا اصل محافظ اور منتظم بناتے ہیں۔',
      roman_ur: 'CFR rights Section 3(1)(i) ke tehat Gram Sabha ko jungle ka poora authority dete hain.'
    },
    bulletPoints: {
      en: [
        'Covers the entire customary forest boundary traditionally protected by the village',
        'Claimed using Form C with a community sketch map and traditional boundary markers',
        'Gram Sabha forms a CFR Management Committee under Rule 4(1)(e)',
        'Committee prepares a democratic Conservation and Management Plan',
        'Gram Sabha has full authority to protect forests from illegal diversion or destruction'
      ],
      hi: [
        'गाँव द्वारा पारंपरिक रूप से संरक्षित संपूर्ण वन सीमा को कवर करता है',
        'पारंपरिक सीमा चिह्नों और नजरी नक्शे के साथ प्रारूप ग (Form C) द्वारा दावा किया जाता है',
        'ग्राम सभा नियम 4(1)(e) के तहत अपनी CFR प्रबंधन समिति बनाती है',
        'समिति वनों के संरक्षण, पुनर्जनन और सतत उपयोग की योजना तैयार करती है',
        'ग्राम सभा को जंगलों को अवैध विनाश से बचाने का पूर्ण वैधानिक अधिकार है'
      ],
      ur: [
        'گاؤں کے روایتی جنگل کے پورے رقبے کا احاطہ کرتا ہے',
        'فارم سی کے ذریعے دعویٰ اور نقشہ ضروری ہے',
        'گرام سبھا رول 4(1)(e) کے تحت نگراں کمیٹی بناتی ہے',
        'جنگلاتی وسائل کے پائیدار استعمال کا منصوبہ تیار کیا جاتا ہے'
      ],
      roman_ur: [
        'Gaon ke poore traditional jungle boundary ko cover karta hai',
        'Form C ke zariye boundary map ke sath claim hota hai',
        'Rule 4(1)(e) ke tehat CFR committee banti hai',
        'Gram Sabha apne jungle ka conservation plan khud banati hai'
      ]
    },
    actionLabel: {
      en: 'View Form C Info',
      hi: 'प्रारूप ग विवरण देखें',
      ur: 'فارم سی کی معلومات',
      roman_ur: 'Form C Info Dekhein'
    }
  }
];

export const FRA_FORMS_EXPLANATION_DATA: Record<FraLanguage, {
  formA: { title: string; subtitle: string; annexure: string; target: string; desc: string; keyFields: string[]; cta: string };
  formB: { title: string; subtitle: string; annexure: string; target: string; desc: string; keyFields: string[]; cta: string };
  formC: { title: string; subtitle: string; annexure: string; target: string; desc: string; keyFields: string[]; cta: string };
}> = {
  en: {
    formA: {
      title: 'FORM A: Claim for Rights to Forest Land (Individual Forest Rights)',
      subtitle: 'For Individual / Family Habitation and Self-Cultivation',
      annexure: 'Annexure I (See Rule 6(1))',
      target: 'Individual forest dwellers (ST or OTFD) occupying forest land prior to 13 Dec 2005.',
      desc: 'Form A is used by an individual or family to claim permanent land title (Patta) for their residential house (habitation) and agricultural land actually under self-cultivation for livelihood (up to a maximum of 4 Hectares). The title deed is issued jointly in the name of husband and wife.',
      keyFields: [
        'Claimant, Spouse & Father/Mother name, address, ST/OTFD status',
        'Family members table with dependent status and ages',
        'Extent of land claimed: Habitation area, Cultivation area, Total area, Khasra & Compartment No.',
        'Four physical boundaries (North, South, East, West)',
        'Nature of claim: Habitation, Self-cultivation, Disputed land, Pattas/leases, Rehabilitation',
        'List of attached evidence under Rule 13 (min 2 proofs)',
        'Solemn declaration & FRC acknowledgement receipt'
      ],
      cta: 'Open Form A in Portal'
    },
    formB: {
      title: 'FORM B: Claim for Community Rights',
      subtitle: 'For Village-Level Customary & Resource Rights',
      annexure: 'Annexure II (See Rule 6(1))',
      target: 'Gram Sabha, Village Community, Pastoralists, Primitive Groups (PVTGs)',
      desc: 'Form B is used by the Gram Sabha or village community to claim collective customary rights under Section 3(1)(b), (c), (d), (e), (f), (g), (k), (l), (m) such as Nistar rights, collection and disposal of Minor Forest Produce (MFP), pastoralist grazing corridors, fishing in water bodies, sacred groves, and habitat rights.',
      keyFields: [
        'Name of Claimant Community / Gram Sabha / Hamlet',
        'Gram Panchayat, Tehsil, District, and State details',
        'FDST / OTFD community composition',
        'Nature of Community Rights claimed: Nistar, MFP collection, Grazing, Fish/water bodies, Habitat rights (PVTGs), Biodiversity & Traditional Knowledge',
        'Description of customary forest boundary with landmarks',
        'List of attached community evidence under Rule 13',
        'Signature of Gram Sabha representatives & FRC receipt'
      ],
      cta: 'Open Form B in Portal'
    },
    formC: {
      title: 'FORM C: Claim for Rights to Community Forest Resource (CFR)',
      subtitle: 'For Gram Sabha Forest Governance & Conservation (Section 3(1)(i))',
      annexure: 'Annexure III (See Rule 6(1) & Rule 11(1)(a))',
      target: 'Gram Sabha of a village or hamlet traditionally protecting a customary forest',
      desc: 'Form C (introduced via Amendment Rules 2012) is the flagship form for Community Forest Resource (CFR) rights. It grants the Gram Sabha supreme legal authority to protect, regenerate, conserve, and sustainably manage its traditional customary forest boundary, creating a Gram Sabha CFR Management Committee under Rule 4(1)(e).',
      keyFields: [
        'Name of Gram Sabha / Village / Traditional settlement',
        'Category of claimants (FDST community / OTFD / Mixed community)',
        'Name of Forest Block, Compartment Nos., and local forest landmarks',
        'Estimated area of Community Forest Resource (CFR) in Hectares',
        'Four physical boundaries of customary forest (North, South, East, West)',
        'Evidence of traditional protection & conservation (sacred groves, elder rules, protection rituals)',
        'Delineated community sketch map & Gram Sabha resolution'
      ],
      cta: 'Open Form C in Portal'
    }
  },
  hi: {
    formA: {
      title: 'प्रारूप क (Form A): वन भूमि के अधिकारों के लिए दावा प्रपत्र (व्यक्तिगत अधिकार)',
      subtitle: 'व्यक्तिगत / पारिवारिक आवास एवं स्वयं खेती हेतु',
      annexure: 'अनुलग्नक I (नियम 6(1) देखें)',
      target: '13 दिसंबर 2005 से पूर्व वन भूमि पर काबिज व्यक्तिगत वन निवासी (ST या OTFD)।',
      desc: 'प्रारूप क का उपयोग व्यक्तिगत दावेदार या परिवार द्वारा अपने रहने के मकान (आवास) और आजीविका हेतु स्वयं खेती की जा रही वन भूमि पर अधिकतम 4 हेक्टेयर तक का स्थायी पट्टा प्राप्त करने के लिए किया जाता है। पट्टा पति और पत्नी के संयुक्त नाम पर जारी होता है।',
      keyFields: [
        'दावेदार, पति/पत्नी, माता/पिता का नाम, पता, ST/OTFD स्थिति',
        'परिवार के सदस्यों की सूची (आयु व आश्रित स्थिति सहित)',
        'दावे का रकबा: आवास क्षेत्र, कृषि क्षेत्र, कुल क्षेत्रफल, खसरा व कंपार्टमेंट नंबर',
        'चारों दिशाओं की भौतिक सीमाएं (उत्तर, दक्षिण, पूर्व, पश्चिम)',
        'दावे का स्वरूप: आवास, स्वयं खेती, विवादित भूमि, पट्टे/लीज, पुनर्वास',
        'नियम 13 के तहत संलग्न साक्ष्यों की सूची (कम से कम 2 साक्ष्य)',
        'शपथपूर्वक घोषणा एवं FRC की पावती रसीद'
      ],
      cta: 'पोर्टल में प्रारूप क खोलें'
    },
    formB: {
      title: 'प्रारूप ख (Form B): सामुदायिक अधिकारों के लिए दावा प्रपत्र',
      subtitle: 'गाँव के पारंपरिक एवं संसाधन अधिकारों हेतु',
      annexure: 'अनुलग्नक II (नियम 6(1) देखें)',
      target: 'ग्राम सभा, ग्राम समुदाय, पशुपालक समुदाय, विशेष कमज़ोर जनजातीय समूह (PVTG)',
      desc: 'प्रारूप ख का उपयोग ग्राम सभा या ग्राम समुदाय द्वारा धारा 3(1)(ख), (ग), (घ), (ङ), (च), (छ), (ट) के तहत सामूहिक अधिकारों जैसे निस्तार, लघु वनोपज (MFP) का संग्रहण व विक्रय, चराई अधिकार, जल निकायों से मछली पकड़ने और पर्यावास अधिकारों के दावे के लिए किया जाता है।',
      keyFields: [
        'दावेदार समुदाय / ग्राम सभा / मजरे का नाम',
        'ग्राम पंचायत, तहसील, जिला एवं राज्य का विवरण',
        'FDST / OTFD समुदाय का विवरण',
        'सामुदायिक अधिकारों का स्वरूप: निस्तार, लघु वनोपज, चराई, जल स्रोत, PVTG पर्यावास, पारंपरिक ज्ञान',
        'पारंपरिक वन सीमा का विवरण एवं सीमा चिह्न',
        'नियम 13 के तहत सामुदायिक साक्ष्यों की सूची',
        'ग्राम सभा प्रतिनिधियों के हस्ताक्षर एवं FRC रसीद'
      ],
      cta: 'पोर्टल में प्रारूप ख खोलें'
    },
    formC: {
      title: 'प्रारूप ग (Form C): सामुदायिक वन संसाधन (CFR) अधिकारों के लिए दावा प्रपत्र',
      subtitle: 'ग्राम सभा द्वारा वन संरक्षण एवं प्रबंधन हेतु (धारा 3(1)(झ))',
      annexure: 'अनुलग्नक III (नियम 6(1) एवं नियम 11(1)(क) देखें)',
      target: 'पारंपरिक रूप से वनों का संरक्षण करने वाली ग्राम सभा या मजरा समुदाय',
      desc: 'प्रारूप ग (संशोधन नियम 2012 द्वारा जोड़ा गया) सामुदायिक वन संसाधन (CFR) का मुख्य प्रपत्र है। यह ग्राम सभा को अपनी पारंपरिक वन सीमा की रक्षा, पुनर्जनन, संरक्षण और स्वतंत्र प्रबंधन का पूर्ण कानूनी अधिकार प्रदान करता है।',
      keyFields: [
        'ग्राम सभा / गाँव / पारंपरिक बस्ती का नाम',
        'दावेदारों की श्रेणी (ST समुदाय / OTFD / मिश्रित समुदाय)',
        'वन ब्लॉक का नाम, कंपार्टमेंट नंबर एवं स्थानीय वन सीमा चिह्न',
        'सामुदायिक वन संसाधन (CFR) का अनुमानित क्षेत्रफल (हेक्टेयर में)',
        'पारंपरिक वन क्षेत्र की चारों सीमाएं (उत्तर, दक्षिण, पूर्व, पश्चिम)',
        'पारंपरिक संरक्षण एवं प्रबंधन के साक्ष्य (देवस्थान, सामुदायिक नियम, संरक्षण परंपरा)',
        'सीमांकित नजरी नक्शा एवं ग्राम सभा प्रस्ताव'
      ],
      cta: 'पोर्टल में प्रारूप ग खोलें'
    }
  },
  ur: {
    formA: {
      title: 'فارم اے: انفرادی جنگلاتی زمین کے حقوق کا دعویٰ',
      subtitle: 'ذاتی رہائش اور کھیتی کے حقوق کے لیے',
      annexure: 'ضمیمہ اول (رول 6(1))',
      target: '13 دسمبر 2005 سے پہلے قابض انفرادی جنگلاتی باشندے (ایس ٹی یا او ٹی ایف ڈی)',
      desc: 'فارم اے ذاتی یا خاندانی رہائش اور کھیتی کے لیے 4 ہیکٹر تک مستقل پٹہ حاصل کرنے کے لیے استعمال ہوتا ہے۔ پٹہ میاں اور بیوی کے مشترکہ نام پر جاری ہوتا ہے۔',
      keyFields: [
        'دعوے دار، شریک حیات اور والدین کا نام و پتہ',
        'خاندان کے ارکان کی فہرست',
        'زمین کا رقبہ: رہائش، کھیتی اور کل رقبہ',
        'چاروں اطراف کی حدود (شمال، جنوب، مشرق، مغرب)',
        'رول 13 کے تحت کم از کم 2 ثبوت',
        'حلفیہ بیان اور ایف آر سی رسید'
      ],
      cta: 'فارم اے کھولیں'
    },
    formB: {
      title: 'فارم بی: اجتماعی حقوق کا دعویٰ فارم',
      subtitle: 'گاؤں کے روایتی اور پیداواری حقوق کے لیے',
      annexure: 'ضمیمہ دوم (رول 6(1))',
      target: 'گرام سبھا، چرواہے برادری اور قدیم قبائل',
      desc: 'فارم بی نثار، معمولی پیداوار، چرائی اور پانی کے استعمال کے اجتماعی حقوق کے دعوے کے لیے ہے۔',
      keyFields: [
        'گرام سبھا یا برادری کا نام',
        'پنچایت، تحصیل اور ضلع کا پتہ',
        'حقوق کی نوعیت: چرائی، معمولی پیداوار، نثار',
        'روایتی حدود کی تفصیل اور شواہد'
      ],
      cta: 'فارم بی کھولیں'
    },
    formC: {
      title: 'فارم سی: کمیونٹی فارسٹ ریسورس (CFR) کا دعویٰ',
      subtitle: 'گرام سبھا کی جانب سے جنگل کے انتظام اور حفاظت کے لیے',
      annexure: 'ضمیمہ سوم (رول 6(1) اور رول 11(1)(a))',
      target: 'روایتی طور پر جنگل کی حفاظت کرنے والی گرام سبھا',
      desc: 'فارم سی گرام سبھا کو اپنے روایتی جنگل کے مکمل انتظام اور تحفظ کی خود مختاری دیتا ہے۔',
      keyFields: [
        'گرام سبھا اور جنگلاتی بلاک کا نام',
        'سی ایف آر رقبے کا تخمینہ (ہیکٹر میں)',
        'چاروں حدود اور نقشہ',
        'روایتی حفاظت کے شواہد اور قرارداد'
      ],
      cta: 'فارم سی کھولیں'
    }
  },
  roman_ur: {
    formA: {
      title: 'FORM A: Individual Forest Rights (IFR) Claim',
      subtitle: 'Ghar Aur Kheti Ki Zameen Ka Patta',
      annexure: 'Annexure I (Rule 6(1))',
      target: '13 Dec 2005 se pehle qabza shuda ST ya OTFD khandan',
      desc: 'Form A individual claim ke liye use hota hai jisse makaan aur kheti ki zameen par max 4 Hectare tak joint title deed (husband & wife) milti hai.',
      keyFields: [
        'Claimant, Spouse aur Father name, address, ST/OTFD status',
        'Family members table',
        'Zameen ka area (Habitation, Cultivation, Total), Khasra No.',
        'Charon hudood (North, South, East, West)',
        'Rule 13 ke tehat 2 proofs aur FRC stamped receipt'
      ],
      cta: 'Form A Portal Mein Kholein'
    },
    formB: {
      title: 'FORM B: Community Rights (CR) Claim',
      subtitle: 'Samudaik Nistar, Charai & MFP Huqooq',
      annexure: 'Annexure II (Rule 6(1))',
      target: 'Gram Sabha, Gaon Biradri, Gujjar-Bakarwal, PVTGs',
      desc: 'Form B gaon ke samudaik rights jaise Nistar, Minor Forest Produce (MFP) bechna, Charai aur water bodies ke liye claim hota hai.',
      keyFields: [
        'Gram Sabha / Hamlet / Community ka naam',
        'Rights claimed: Nistar, MFP, Grazing, Water bodies, PVTG habitat',
        'Customary boundary aur Rule 13 proofs'
      ],
      cta: 'Form B Portal Mein Kholein'
    },
    formC: {
      title: 'FORM C: Community Forest Resource (CFR) Claim',
      subtitle: 'Gram Sabha Jungle Governance & Conservation (Section 3(1)(i))',
      annexure: 'Annexure III (Rule 6(1) & Rule 11(1)(a))',
      target: 'Gram Sabha jo apne traditional jungle ko protect karti hai',
      desc: 'Form C Gram Sabha ko poora authority deta hai ke wo apne traditional jungle ka naksha bana kar use conserve aur govern kare.',
      keyFields: [
        'Gram Sabha ka naam, Forest Block aur Compartment No.',
        'CFR area (in Hectares) aur Charon Boundaries',
        'Traditional protection ke proofs aur Gram Sabha resolution'
      ],
      cta: 'Form C Portal Mein Kholein'
    }
  }
};

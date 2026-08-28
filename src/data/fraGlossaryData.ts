// Official Forest Rights Act, 2006 (FRA) Legal Glossary & Statutory Terminology
// Definitions across English, हिन्दी (Hindi), اردو (Urdu), and Roman Urdu

import { FraLanguage } from './fraInformationData';

export interface FraGlossaryItem {
  id: string;
  term: Record<FraLanguage, string>;
  letter: string; // A-Z for index
  category: 'statutory_body' | 'rights_type' | 'evidence_procedure' | 'protected_class' | 'governance_forest';
  definition: Record<FraLanguage, string>;
  statutoryReference: string;
  practicalImportance: Record<FraLanguage, string>;
  keywords: string[];
}

export const FRA_LEGAL_GLOSSARY: FraGlossaryItem[] = [
  {
    id: 'glossary-gram-sabha',
    term: {
      en: 'Gram Sabha',
      hi: 'ग्राम सभा',
      ur: 'گرام سبھا',
      roman_ur: 'Gram Sabha'
    },
    letter: 'G',
    category: 'statutory_body',
    statutoryReference: 'Section 2(g) & Section 6(1)',
    definition: {
      en: 'A village assembly comprising all adult persons whose names are included in electoral rolls for the Panchayat at village or hamlet (pada/tola) level.',
      hi: 'गाँव या मजरे (टोला/पाड़ा) स्तर की वह सभा जिसमें गाँव के सभी वयस्क मतदाता सदस्य होते हैं। FRA के तहत यह प्राथमिक निर्णयकारी और अधिकार निर्धारण की सर्वोच्च संस्था है।',
      ur: 'گاؤں یا بستی کی سطح پر تمام بالغ ووٹروں کا نمائندہ ادارہ جو جنگلاتی حقوق کی شروعات اور جانچ کی سب سے بااختیار باڈی ہے۔',
      roman_ur: 'Gaon ya tole/pada ke sabhi adult voters ki aam sabha jo FRA ke tehat supreme primary authority hai.'
    },
    practicalImportance: {
      en: 'Primary initiating authority for all IFR, CR, and CFR claims. Quorum requires at least 50% attendance with minimum 33% women.',
      hi: 'सभी व्यक्तिगत (IFR) और सामुदायिक (CFR) दावों की प्रक्रिया शुरू करने का कानूनी अधिकार केवल ग्राम सभा को है। न्यूनतम 50% उपस्थिति और 33% महिला उपस्थिति अनिवार्य है।',
      ur: 'تمام دعووں کی ابتدائی سماعت صرف گرام سبھا میں ہوتی ہے۔ کم از کم 50 فیصد حاضری اور 33 فیصد خواتین کی موجودگی لازمی ہے۔',
      roman_ur: 'Har claim ka faisla Gram Sabha se shuru hota hai. 50% attendance aur 33% women representation mandatory hai.'
    },
    keywords: ['Gram Sabha', 'Quorum', 'Section 6(1)', 'Section 2(g)', 'Village Assembly', 'Hamlet']
  },
  {
    id: 'glossary-frc',
    term: {
      en: 'Forest Rights Committee (FRC)',
      hi: 'वन अधिकार समिति (FRC)',
      ur: 'فارسٹ رائٹس کمیٹی (FRC)',
      roman_ur: 'Forest Rights Committee (FRC)'
    },
    letter: 'F',
    category: 'statutory_body',
    statutoryReference: 'Rule 3 & Rule 4',
    definition: {
      en: 'A statutory executive committee elected by the Gram Sabha comprising 10 to 15 members to receive claims, verify field boundaries, and prepare physical inspection reports.',
      hi: 'ग्राम सभा द्वारा चुनी गई 10 से 15 सदस्यीय वैधानिक समिति, जिसमें कम से कम 2/3 अनुसूचित जनजाति और 1/3 महिलाएं होती हैं।',
      ur: 'گرام سبھا کی منتخب کردہ 10 تا 15 رکنی کمیٹی جس کا کام دعوے وصول کرنا اور موقع پر زمین کی جانچ کرنا ہے۔',
      roman_ur: 'Gram Sabha ki chuni hui 10-15 members ki committee jo spot verification aur panchnama karti hai.'
    },
    practicalImportance: {
      en: 'Issues mandatory written acknowledgement receipts (Kabil Paoti) for claim forms and prepares the spot panchnama with forest/revenue officials.',
      hi: 'दावेदारों को अनिवार्य पावती रसीद देना, वन व राजस्व कर्मियों को 3 दिन पूर्व सूचना देकर मौके पर पंचनामा और नजरी नक्शा बनाना।',
      ur: 'دعوے دار کو رسید دینا اور موقع پر جا کر نقشہ اور پنچنامہ تیار کرنا۔',
      roman_ur: 'Claim ki receipt issue karna aur spot par jakar naap-jokh aur panchnama banana.'
    },
    keywords: ['FRC', 'Forest Rights Committee', 'Rule 3', 'Panchnama', 'Receipt', 'Quorum']
  },
  {
    id: 'glossary-fdst',
    term: {
      en: 'Forest Dwelling Scheduled Tribe (FDST)',
      hi: 'वन निवासी अनुसूचित जनजाति (FDST)',
      ur: 'جنگلاتی شیڈولڈ ٹرائبز (FDST)',
      roman_ur: 'Forest Dwelling Scheduled Tribe (FDST)'
    },
    letter: 'F',
    category: 'protected_class',
    statutoryReference: 'Section 2(o) & Section 4(1)',
    definition: {
      en: 'Members or communities of Scheduled Tribes who primarily reside in and depend on forests or forest lands for bona fide livelihood needs prior to 13th December 2005.',
      hi: 'अधिसूचित अनुसूचित जनजाति के वे सदस्य जो प्राथमिक रूप से वनों में निवास करते हैं, आजीविका के लिए वनों पर निर्भर हैं और 13 दिसंबर 2005 से पूर्व काबिज थे।',
      ur: 'ایسے شیڈولڈ ٹرائب کے افراد جو 13 دسمبر 2005 سے پہلے جنگل میں رہتے ہیں اور روزی کے لیے اس پر منحصر ہیں۔',
      roman_ur: 'Scheduled Tribes (ST) ke log jo 13 December 2005 se pehle jungle mein rehte aur kheti/rozi kamate hon.'
    },
    practicalImportance: {
      en: 'Eligible for both Individual (IFR) and Community (CR/CFR) rights. Need to prove occupation prior to 13 Dec 2005 (does NOT require 75-year/3-generation proof).',
      hi: 'व्यक्तिगत और सामुदायिक दोनों अधिकारों के हकदार हैं। केवल 13 दिसंबर 2005 से पहले का कब्जा साबित करना होता है (75 वर्ष के प्रमाण की आवश्यकता नहीं होती)।',
      ur: 'ان کے لیے 75 سال کا ثبوت درکار نہیں، صرف 13 دسمبر 2005 سے پہلے کا قبضہ ثابت کرنا کافی ہے۔',
      roman_ur: 'Inhe 75 saal ka proof nahi dena hota, sirf 13 Dec 2005 se pehle ka qabza dikhana hota hai.'
    },
    keywords: ['FDST', 'Scheduled Tribe', 'Section 2(o)', 'Cutoff date', '13 December 2005']
  },
  {
    id: 'glossary-otfd',
    term: {
      en: 'Other Traditional Forest Dweller (OTFD)',
      hi: 'अन्य पारंपरिक वन निवासी (OTFD)',
      ur: 'دیگر روایتی جنگلاتی باشندے (OTFD)',
      roman_ur: 'Other Traditional Forest Dweller (OTFD)'
    },
    letter: 'O',
    category: 'protected_class',
    statutoryReference: 'Section 2(o) & MoTA Clarification 2012',
    definition: {
      en: 'Any person or community who has resided in and depended on forest land for at least three generations (75 years, i.e. prior to 1930) and occupied land prior to 13 Dec 2005.',
      hi: 'कोई भी गैर-एसटी व्यक्ति या समुदाय जो कम से कम 3 पीढ़ियों (75 वर्ष यानी वर्ष 1930 से) से वन भूमि में रह रहा है और 13 दिसंबर 2005 से पूर्व भूमि पर काबिज था।',
      ur: 'ایسے غیر قبائلی افراد جو کم از کم تین نسلوں (75 سال یعنی 1930 سے) سے جنگل میں رہ رہے ہیں اور 13 دسمبر 2005 سے قابض ہیں۔',
      roman_ur: 'Ghair-ST log jo kam az kam 3 generations (75 years yaani 1930 se) jungle mein rehte aur depend karte hon.'
    },
    practicalImportance: {
      en: 'Requires evidence of 75 years residency in the forest area, which can be proved through village elder statements, old fines, or genealogies under Rule 13.',
      hi: 'वन क्षेत्र में 75 वर्ष (3 पीढ़ियों) के निवास का साक्ष्य आवश्यक है, जिसे बुजुर्गों के बयान, वंशावली, पुरानी जुर्माना रसीदों या अभिलेखों से सिद्ध किया जा सकता है।',
      ur: 'بزرگوں کے بیانات، خاندانی شجرہ یا پرانے سرکاری ریکارڈ کے ذریعے 75 سال کی رہائش ثابت کی جا سکتی ہے۔',
      roman_ur: 'Rule 13 ke tehat buzurgo ke bayan, shajra nasab ya purane records se 75 saal prove kiya ja sakta hai.'
    },
    keywords: ['OTFD', 'Three generations', '75 years', 'Section 2(o)', 'Traditional Dwellers']
  },
  {
    id: 'glossary-ifr',
    term: {
      en: 'Individual Forest Rights (IFR)',
      hi: 'व्यक्तिगत वन अधिकार (IFR)',
      ur: 'انفرادی جنگلاتی حقوق (IFR)',
      roman_ur: 'Individual Forest Rights (IFR)'
    },
    letter: 'I',
    category: 'rights_type',
    statutoryReference: 'Section 3(1)(a) & Form A',
    definition: {
      en: 'The right to hold and live in forest land for habitation or self-cultivation for livelihood, up to a statutory ceiling of 4.00 Hectares (9.88 Acres) per claimant family.',
      hi: 'आवास (रहने का मकान) या स्वयं खेती के माध्यम से आजीविका हेतु अधिकतम 4.00 हेक्टेयर (9.88 एकड़) तक वन भूमि पर कानूनी पट्टा प्राप्त करने का अधिकार।',
      ur: 'ذاتی رہائش یا کھیتی کے لیے فی خاندان زیادہ سے زیادہ 4 ہیکٹر تک زمین کا قانونی پٹہ حاصل کرنے کا حق۔',
      roman_ur: 'Makaan aur self-cultivation kheti ke liye max 4 Hectares (9.88 Acres) tak joint patta lene ka haq.'
    },
    practicalImportance: {
      en: 'Claimed via Form A. Issued as a joint title deed in the name of both spouses. Inheritable but strictly non-transferable.',
      hi: 'प्रारूप क (Form A) द्वारा दावा किया जाता है। पति-पत्नी के संयुक्त नाम पर जारी होता है। वंशानुगत है परंतु बेचा नहीं जा सकता।',
      ur: 'فارم اے کے تحت دعویٰ کیا جاتا ہے۔ میاں اور بیوی کے مشترکہ نام پر پٹہ ملتا ہے۔',
      roman_ur: 'Form A se claim hota hai. Husband aur Wife ke joint naam par Title Deed banti hai.'
    },
    keywords: ['IFR', 'Individual Rights', 'Form A', '4 Hectares', 'Self-cultivation', 'Habitation']
  },
  {
    id: 'glossary-cfr',
    term: {
      en: 'Community Forest Resource (CFR)',
      hi: 'सामुदायिक वन संसाधन (CFR)',
      ur: 'کمیونٹی فارسٹ ریسورس (CFR)',
      roman_ur: 'Community Forest Resource (CFR)'
    },
    letter: 'C',
    category: 'rights_type',
    statutoryReference: 'Section 3(1)(i) & Rule 4(1)(e) & Form C',
    definition: {
      en: 'Customary common forest land within the traditional or customary boundaries of the village to which the community had traditional access for sustainable use and conservation.',
      hi: 'गाँव की पारंपरिक या पारंपरिक सीमा के भीतर का वह साझा वन क्षेत्र, जिसकी रक्षा, पुनर्जनन, संरक्षण और प्रबंधन का अधिकार ग्राम सभा को प्राप्त होता है।',
      ur: 'گاؤں کی روایتی حدود میں آنے والا جنگل جس کی حفاظت اور انتظام کا مکمل حق گرام سبھا کو دیا جاتا ہے۔',
      roman_ur: 'Gaon ki customary boundary ka wo jungle jisko Gram Sabha Form C ke tehat khud manage aur protect karti hai.'
    },
    practicalImportance: {
      en: 'Claimed via Form C. Gives the Gram Sabha sovereign authority to govern the forest, replacing FD-controlled Joint Forest Management (JFM).',
      hi: 'प्रारूप ग (Form C) द्वारा दावा किया जाता है। ग्राम सभा नियम 4(1)(e) के तहत वन प्रबंधन समिति बनाकर स्वतंत्र रूप से वनों का संरक्षण व संवर्धन करती है।',
      ur: 'فارم سی کے ذریعے گرام سبھا کو جنگل کے تمام وسائل پر مکمل خود مختاری ملتی ہے۔',
      roman_ur: 'Form C se claim hota hai. Gram Sabha apni CFR management committee bana kar jungle govern karti hai.'
    },
    keywords: ['CFR', 'Community Forest Resource', 'Form C', 'Section 3(1)(i)', 'Rule 4(1)(e)', 'Forest Governance']
  },
  {
    id: 'glossary-mfp',
    term: {
      en: 'Minor Forest Produce (MFP / NTFP)',
      hi: 'गौण वनोपज / लघु वनोपज (MFP)',
      ur: 'معمولی جنگلاتی پیداوار (MFP / NTFP)',
      roman_ur: 'Minor Forest Produce (MFP)'
    },
    letter: 'M',
    category: 'rights_type',
    statutoryReference: 'Section 2(i) & Section 3(1)(c)',
    definition: {
      en: 'All non-timber forest produce of plant origin including bamboo, brushwood, stumps, cane, tussar, cocoons, honey, wax, lac, tendu leaves, medicinal plants, roots, and tubers.',
      hi: 'पौधों से प्राप्त होने वाली गैर-इमारती वनोपज जैसे बांस, कंद-मूल, महुआ, तेंदू पत्ता, शहद, मोम, लाख, औषधीय पौधे, घास, गोंद और जड़ी-बूटियां।',
      ur: 'درختوں اور پودوں سے حاصل ہونے والی غیر لکڑی پیداوار جیسے بانس، تیندول پتے، شہد، گوند اور جڑی بوٹیاں۔',
      roman_ur: 'Bamboo, tendu patta, mahua, shehad, gond, jari-bootiyan jo paudhon se milti hain.'
    },
    practicalImportance: {
      en: 'Gram Sabha and forest dwellers have absolute ownership to collect, use, and sell MFP without forest transit permits or seizure.',
      hi: 'ग्राम सभा और वन निवासियों को लघु वनोपज के संग्रहण, उपयोग और स्वतंत्र विक्रय का पूर्ण मालिकाना हक है। वन विभाग ट्रांजिट पास नहीं मांग सकता।',
      ur: 'گرام سبھا کو ایم ایف پی جمع کرنے، استعمال کرنے اور بیچنے کی مکمل ملکیت حاصل ہے۔ ٹرانزٹ پاس کی شرط ختم ہے۔',
      roman_ur: 'Gram Sabha ko MFP collect aur open market mein sell karne ka poora legal right hai.'
    },
    keywords: ['MFP', 'Minor Forest Produce', 'NTFP', 'Bamboo', 'Tendu Patta', 'Section 3(1)(c)', 'Transit Permit']
  },
  {
    id: 'glossary-nistar',
    term: {
      en: 'Nistar Rights',
      hi: 'निस्तार अधिकार (Nistar)',
      ur: 'نثار حقوق (روایتی حقوق)',
      roman_ur: 'Nistar Rights'
    },
    letter: 'N',
    category: 'rights_type',
    statutoryReference: 'Section 3(1)(b)',
    definition: {
      en: 'Community customary rights to forest produce for domestic use such as fuel-wood, fodder for cattle, timber for agricultural tools, thatch, and house repairs.',
      hi: 'घरेलू उपयोग हेतु वनोपज के पारंपरिक सामुदायिक अधिकार जैसे जलाऊ लकड़ी, पशुओं के लिए चारा, कृषि औजारों हेतु लकड़ी, झोपड़ी छाने हेतु घास आदि।',
      ur: 'گھریلو استعمال کے روایتی حقوق جیسے ایندھن کی لکڑی، مویشیوں کے لیے چارہ اور زرعی اوزاروں کے لیے لکڑی۔',
      roman_ur: 'Gharelu istemal ke liye lakdi, fodder, kheti ke ozaro ke liye customary rights.'
    },
    practicalImportance: {
      en: 'Claimed via Form B. Protects traditional access from harassment by forest guards for daily domestic fuel and grazing needs.',
      hi: 'प्रारूप ख (Form B) द्वारा दावा। दैनिक घरेलू ईंधन और चारा आवश्यकताओं के लिए वन विभाग द्वारा रोक-टोक से पूर्ण कानूनी संरक्षण।',
      ur: 'فارم بی کے تحت دعویٰ کیا جاتا ہے جس سے گھریلو ایندھن اور چارے کی مستقل ضمانت ملتی ہے۔',
      roman_ur: 'Form B se claim hota hai. Forest guard ki rok-tok se protection milti hai.'
    },
    keywords: ['Nistar', 'Section 3(1)(b)', 'Form B', 'Fuelwood', 'Fodder', 'Domestic use']
  },
  {
    id: 'glossary-pvtg',
    term: {
      en: 'Particularly Vulnerable Tribal Group (PVTG)',
      hi: 'विशेष कमज़ोर जनजातीय समूह (PVTG)',
      ur: 'خصوصی کمزور قبائلی گروہ (PVTG)',
      roman_ur: 'Particularly Vulnerable Tribal Group (PVTG)'
    },
    letter: 'P',
    category: 'protected_class',
    statutoryReference: 'Section 3(1)(e) & Section 2(c)',
    definition: {
      en: 'Specific tribal communities characterized by pre-agricultural technology, declining or stagnant population, extremely low literacy, and subsistence level economy.',
      hi: 'प्राचीन कृषि-पूर्व तकनीक, घटती या स्थिर जनसंख्या, अत्यंत न्यून साक्षरता और जीवन-निर्वाह स्तर की अर्थव्यवस्था वाले विशेष रूप से संवेदनशील आदिवासी समूह (जैसे बैगा, सहरिया, कमार, बिरहोर)।',
      ur: 'انتہائی پسماندہ اور قدیم قبائل جن کے تحفظ کے لیے خصوصی رہائشی اور روایتی حقوق تسلیم کیے جاتے ہیں۔',
      roman_ur: 'Baiga, Sahariya, Kamar, Birhor jaise pre-agricultural tribal groups jinke liye Habitat Rights hain.'
    },
    practicalImportance: {
      en: 'Entitled to broad Habitat Rights over their entire ancestral territory and landscape under Section 3(1)(e).',
      hi: 'धारा 3(1)(ङ) के तहत अपने पूरे पारंपरिक पर्यावास (Habitat) और भू-दृश्य पर सामूहिक पर्यावास अधिकारों के हकदार।',
      ur: 'دفعہ 3(1)(e) کے تحت ان کے روایتی رہائشی مسکن کے وسیع حقوق تسلیم کیے جاتے ہیں۔',
      roman_ur: 'Section 3(1)(e) ke tehat inko apne poore ancestral territory par Habitat Rights milte hain.'
    },
    keywords: ['PVTG', 'Primitive Tribal Groups', 'Section 3(1)(e)', 'Habitat Rights', 'Baiga', 'Birhor']
  },
  {
    id: 'glossary-habitat-rights',
    term: {
      en: 'Habitat Rights',
      hi: 'पर्यावास अधिकार (Habitat Rights)',
      ur: 'مسکن کے حقوق (Habitat Rights)',
      roman_ur: 'Habitat Rights'
    },
    letter: 'H',
    category: 'rights_type',
    statutoryReference: 'Section 3(1)(e) & Section 2(h)',
    definition: {
      en: 'The customary habitat and ancestral territory of PVTGs, nomadic, and pastoralist communities including food gathering zones, sacred places, cultural landscapes, and survival areas.',
      hi: 'PVTG, खानाबदोश और पशुपालक समुदायों का वह समग्र पारंपरिक क्षेत्र जिसमें उनके आवास, खाद्य संग्रहण क्षेत्र, पूजा स्थल और सांस्कृतिक भू-भाग शामिल हैं।',
      ur: 'قدیم اور خانہ بدوش قبائل کا روایتی مسکن جس میں ان کے رہائشی، ثقافتی اور خوراک کے تمام علاقے شامل ہیں۔',
      roman_ur: 'PVTGs aur pastoralist biradriyon ka ancestral ilaqah jisme unke rehne aur cultural sites shamil hon.'
    },
    practicalImportance: {
      en: 'Protects entire cultural landscapes and territories of vulnerable groups from diversion for mining, dams, or infrastructure without free prior informed consent.',
      hi: 'आदिवासियों के पारंपरिक पर्यावास को खनन, बांध या अन्य परियोजनाओं के लिए ग्राम सभा की सहमति के बिना अधिग्रहित करने से बचाता है।',
      ur: 'بغیر گرام سبھا کی اجازت کے اس زمین کو مائننگ یا ترقیاتی منصوبوں کے لیے لینے سے روکتا ہے۔',
      roman_ur: 'Mining ya projects se poore habitat ko safeguard karta hai.'
    },
    keywords: ['Habitat Rights', 'Section 3(1)(e)', 'Section 2(h)', 'PVTG', 'Ancestral territory']
  },
  {
    id: 'glossary-sdlc',
    term: {
      en: 'Sub-Divisional Level Committee (SDLC)',
      hi: 'अनुविभागीय स्तरीय समिति (SDLC)',
      ur: 'سب ڈویژنل لیول کمیٹی (SDLC)',
      roman_ur: 'Sub-Divisional Level Committee (SDLC)'
    },
    letter: 'S',
    category: 'statutory_body',
    statutoryReference: 'Section 6(2), (3), (4) & Rule 5',
    definition: {
      en: 'A statutory sub-division committee chaired by the Sub-Divisional Magistrate (SDM), with SDFO, Block Officer, and 3 elected Panchayat members (min 2 ST, 1 woman).',
      hi: 'एसडीएम की अध्यक्षता वाली उपखंड समिति, जिसमें एसडीएफओ, ब्लॉक अधिकारी और 3 निर्वाचित पंचायत सदस्य (कम से कम 2 ST, 1 महिला) होते हैं।',
      ur: 'ایس ڈی ایم کی زیر صدارت کمیٹی جو گرام سبھا کی قراردادوں کی جانچ اور 60 دن کے اندر اپیل سنتی ہے۔',
      roman_ur: 'SDM chaired committee jo Gram Sabha resolution check karti hai aur 60 days mein appeals sunti hai.'
    },
    practicalImportance: {
      en: 'Examines Gram Sabha resolutions, hears appeals filed within 60 days by claimants, and compiles draft records for the DLC.',
      hi: 'ग्राम सभा के प्रस्तावों की जांच करना, 60 दिनों में दायर अपीलों की सुनवाई करना और जिला समिति को संकलित रिपोर्ट भेजना।',
      ur: 'گرام سبھا کی قراردادوں کی جانچ اور اپیلوں کی سماعت کے بعد ڈی ایل سی کو بھیجنا۔',
      roman_ur: 'Draft record of rights bana kar DLC ko recommend karti hai.'
    },
    keywords: ['SDLC', 'Sub-Divisional Level Committee', 'SDM', 'Section 6(2)', 'Appeal 60 days']
  },
  {
    id: 'glossary-dlc',
    term: {
      en: 'District Level Committee (DLC)',
      hi: 'जिला स्तरीय समिति (DLC)',
      ur: 'ڈسٹرکٹ لیول کمیٹی (DLC)',
      roman_ur: 'District Level Committee (DLC)'
    },
    letter: 'D',
    category: 'statutory_body',
    statutoryReference: 'Section 6(5), (6), (7) & Rule 7',
    definition: {
      en: 'The highest district approving authority chaired by the District Magistrate / Collector, with DFO, District Tribal Officer, and 3 elected Zilla Panchayat members (min 2 ST, 1 woman).',
      hi: 'जिला कलेक्टर (DM) की अध्यक्षता वाली सर्वोच्च जिला समिति, जिसमें डीएफओ, जिला आदिवासी अधिकारी और 3 जिला पंचायत सदस्य (2 ST, 1 महिला) होते हैं।',
      ur: 'ضلع مجسٹریٹ / کلکٹر کی زیر صدارت حتمی منظوری دینے والا ادارہ جو پٹہ جاری کرنے کا حکم دیتا ہے۔',
      roman_ur: 'District Collector chaired final statutory committee jo Patta approve karti hai.'
    },
    practicalImportance: {
      en: 'Final approving authority for title deeds (pattas). Hears second appeals against SDLC decisions within 60 days.',
      hi: 'पट्टे को अंतिम वैधानिक स्वीकृति देने और SDLC के निर्णयों के विरुद्ध 60 दिनों में द्वितीय अपील सुनने का अंतिम अधिकार।',
      ur: 'پٹے کی حتمی منظوری دیتی ہے اور ایس ڈی ایل سی کے خلاف 60 دن میں اپیل سنتی ہے۔',
      roman_ur: 'Title deed ki final approval aur SDLC orders ke khilaf final appeal hearing.'
    },
    keywords: ['DLC', 'District Level Committee', 'District Collector', 'DM', 'Final Approval']
  },
  {
    id: 'glossary-sec-4-5',
    term: {
      en: 'Section 4(5) Protection Bar Against Eviction',
      hi: 'धारा 4(5) - बेदखली पर वैधानिक रोक',
      ur: 'دفعہ 4(5) - بے دخلی پر قانونی پابندی',
      roman_ur: 'Section 4(5) Eviction Bar'
    },
    letter: 'S',
    category: 'evidence_procedure',
    statutoryReference: 'Section 4(5) of FRA, 2006',
    definition: {
      en: 'A non-negotiable statutory shield stating that no member of a forest dwelling ST or OTFD shall be evicted or removed from forest land under his occupation till the recognition and verification procedure is complete.',
      hi: 'एक गैर-समझौतावादी कानूनी सुरक्षा कवच जिसके अनुसार जब तक अधिकार मान्यता व सत्यापन की पूरी कानूनी प्रक्रिया पूर्ण नहीं हो जाती, किसी भी वन निवासी को जमीन से बेदखल या हटाया नहीं जा सकता।',
      ur: 'ایک سخت قانونی تحفظ جس کی رو سے جب تک دعوے کی جانچ کا پورا عمل مکمل نہ ہو جائے، کسی بھی جنگلاتی باشندے کو بے دخل نہیں کیا جا سکتا۔',
      roman_ur: 'Jab tak poora claim process aur appeal complete na ho, forest department kisi ko be-dakhl nahi kar sakta.'
    },
    practicalImportance: {
      en: 'Prevents forest departments from demolishing houses, destroying crops, or registering fresh trespass cases while claims or appeals are under process.',
      hi: 'दावा लंबित रहने या अपील प्रक्रिया के दौरान वन विभाग द्वारा मकान गिराने, फसल नष्ट करने या बेदखली करने पर पूर्ण कानूनी रोक लगाता है।',
      ur: 'جانچ کے دوران مکانات گرانے یا فصلیں اجاڑنے کے خلاف قانونی دفاع۔',
      roman_ur: 'Pending claims ke dauran zameen par rehne ka complete protection deta hai.'
    },
    keywords: ['Section 4(5)', 'Eviction', 'Demolition', 'Protection', 'Stay', 'Interim Relief']
  },
  {
    id: 'glossary-rule-13',
    term: {
      en: 'Rule 13 Evidence Standard',
      hi: 'नियम 13 - साक्ष्य मानक',
      ur: 'رول 13 - ثبوتوں کا معیار',
      roman_ur: 'Rule 13 Evidence Standard'
    },
    letter: 'R',
    category: 'evidence_procedure',
    statutoryReference: 'Rule 13 of Forest Rights Rules, 2008/2012',
    definition: {
      en: 'The procedural standard specifying that a claimant must submit at least TWO pieces of evidence from recognized categories (Govt records, physical structures, elder statements, court orders) to prove a claim.',
      hi: 'वह प्रक्रियात्मक नियम जो निर्धारित करता है कि दावेदार को अपना दावा सिद्ध करने हेतु मान्य श्रेणियों में से कम से कम 2 साक्ष्य प्रस्तुत करने होंगे।',
      ur: 'وہ قانونی ضابطہ جس کے تحت دعوے کو ثابت کرنے کے لیے کم از کم 2 تسلیم شدہ ثبوت پیش کرنا لازمی ہے۔',
      roman_ur: 'Claim prove karne ke liye kam az kam 2 valid proofs (Voter ID, POR fine slip, elder statement) jama karne ka rule.'
    },
    practicalImportance: {
      en: 'MoTA guidelines clarify that non-availability of revenue records alone is NOT a ground for rejection if elder testimony or physical structures exist.',
      hi: 'MoTA दिशानिर्देशों के अनुसार, यदि भौतिक संरचना या बुजुर्गों के बयान मौजूद हैं, तो केवल राजस्व अभिलेख न होने के आधार पर दावा निरस्त नहीं किया जा सकता।',
      ur: 'صرف سرکاری ریکارڈ نہ ہونے کی وجہ سے دعویٰ خارج نہیں کیا جا سکتا اگر بزرگوں کے بیانات یا موقع کے نشانات موجود ہوں۔',
      roman_ur: 'Sirf patwari record na hone par claim reject nahi kiya ja sakta agar 2 doosre proofs available hon.'
    },
    keywords: ['Rule 13', 'Evidence', 'Proof', 'Two proofs', 'Elder statement', 'POR slip']
  },
  {
    id: 'glossary-non-alienable',
    term: {
      en: 'Non-Alienable and Non-Transferable',
      hi: 'अहस्तांतरणीय एवं अविभाज्य (Non-Transferable)',
      ur: 'ناقابل منتقلی اور وراثتی پٹہ',
      roman_ur: 'Non-Alienable & Non-Transferable'
    },
    letter: 'N',
    category: 'evidence_procedure',
    statutoryReference: 'Section 4(4)',
    definition: {
      en: 'A legal restriction stating that the forest rights recognized under the Act are inheritable by legal heirs but CANNOT be sold, transferred, leased, or mortgaged to any party.',
      hi: 'कानूनी प्रतिबंध जिसके अनुसार FRA के तहत मिला पट्टा वंशानुगत (बच्चों को वारिस के रूप में मिलेगा) है, परंतु इसे किसी भी व्यक्ति या बैंक को बेचा, लीज या गिरवी नहीं रखा जा सकता।',
      ur: 'قانون کی رو سے یہ زمین وراثت میں نسل در نسل جائے گی لیکن اسے بیچا، رہن یا لیز پر نہیں دیا جا سکتا۔',
      roman_ur: 'Ye zameen sirf virasat mein ja sakti hai, isko bechna ya kisi aur ko transfer karna mana hai.'
    },
    practicalImportance: {
      en: 'Protects tribal and forest dwellers from being defrauded or dispossessed by land sharks, corporate buyers, or commercial lenders.',
      hi: 'आदिवासियों को भू-माफियाओं, साहूकारों या निजी कंपनियों द्वारा जमीन हड़पने से स्थायी सुरक्षा प्रदान करता है।',
      ur: 'قبائلی زمین کو لینڈ مافیا یا پرائیویٹ کمپنیوں کے ہاتھوں چھن جانے سے بچاتا ہے۔',
      roman_ur: 'Tribal land ko kisi bhi bahar ke shakhs dwara khareede jane se rokta hai.'
    },
    keywords: ['Section 4(4)', 'Non-alienable', 'Non-transferable', 'Inheritable', 'Cannot sell']
  },
  {
    id: 'glossary-pastoralist',
    term: {
      en: 'Pastoralist & Transhumant Rights',
      hi: 'पशुपालक एवं मौसमी चराई अधिकार',
      ur: 'چرواہے اور موسمی چرائی کے حقوق',
      roman_ur: 'Pastoralist & Grazing Rights'
    },
    letter: 'P',
    category: 'rights_type',
    statutoryReference: 'Section 3(1)(d) & Form B',
    definition: {
      en: 'The customary right of nomadic or semi-nomadic pastoral communities (e.g. Gujjar-Bakarwal, Gaddi, Maldhari, Van Gujjars, Raika) to seasonal grazing routes, water points, and alpine pastures (Dhoks/Bugyals).',
      hi: 'खानाबदोश पशुपालक समुदायों (जैसे गुर्जर-बकरवाल, गद्दी, मालधारी, वन गुर्जर, राइका) का मौसमी चराई मार्गों, जलस्रोतों और उच्च पर्वतीय चरागाहों (ढोक/बुग्याल) पर पारंपरिक अधिकार।',
      ur: 'خانہ بدوش چرواہوں (جیسے گجر بکروال، گدی، مالدھاری) کا اپنے روایتی راستوں اور چراگاہوں پر موسمی حق۔',
      roman_ur: 'Gujjar-Bakarwal, Gaddi, Maldhari biradriyon ka mausi charai rasto aur Dhok/Bugyal par customary right.'
    },
    practicalImportance: {
      en: 'Claimed via Form B. Protects seasonal migration across interstate and inter-district forest divisions without fee extortion.',
      hi: 'प्रारूप ख (Form B) द्वारा दावा। विभिन्न जिलों व राज्यों में मौसमी प्रवास के दौरान बिना अवैध टैक्स या रोक-टोक के चराई की कानूनी सुरक्षा।',
      ur: 'فارم بی کے تحت دعویٰ کیا جاتا ہے جس سے موسمی نقل و حرکت کے دوران کوئی روک ٹوک نہیں ہو سکتی۔',
      roman_ur: 'Form B se claim hota hai. Inter-district seasonal migration safe rehti hai.'
    },
    keywords: ['Pastoralist', 'Transhumant', 'Grazing', 'Section 3(1)(d)', 'Gujjar Bakarwal', 'Gaddi', 'Maldhari']
  },
  {
    id: 'glossary-panchnama',
    term: {
      en: 'Spot Panchnama & Physical Verification',
      hi: 'मौका पंचनामा एवं भौतिक सत्यापन',
      ur: 'موقع کا پنچنامہ اور جسمانی تصدیق',
      roman_ur: 'Spot Panchnama & Verification'
    },
    letter: 'S',
    category: 'evidence_procedure',
    statutoryReference: 'Rule 12(1)(a) & Rule 12(1)(b)',
    definition: {
      en: 'On-site physical inspection of the claimed forest land conducted jointly by the FRC, claimant, adjacent plot holders, Forest Guard, and Revenue Patwari.',
      hi: 'वन अधिकार समिति (FRC), दावेदार, आसपास के काश्तकारों, वन रक्षक और राजस्व पटवारी की संयुक्त उपस्थिति में मौके पर जमीन की नाप-जोख व पंचनामा तैयार करना।',
      ur: 'ایف آر سی، دعوے دار، پٹواری اور فارسٹ گارڈ کی موجودگی میں زمین کا معائنہ اور دستخط شدہ پنچنامہ۔',
      roman_ur: 'FRC, Patwari aur Forest guard ka mauqe par ja kar zameen naapna aur joint Panchnama sign karna.'
    },
    practicalImportance: {
      en: 'FRC must give 3 days advance written notice. If officials fail to attend, FRC can proceed and record the panchnama autonomously.',
      hi: 'FRC को अधिकारियों को 3 दिन पूर्व लिखित नोटिस देना होता है। यदि अधिकारी अनुपस्थित रहें तो भी FRC स्वतंत्र रूप से पंचनामा बनाकर आगे बढ़ सकती है।',
      ur: '3 دن پہلے نوٹس دینا ضروری ہے۔ اگر افسران نہ آئیں تو ایف آر سی خود کارروائی مکمل کر سکتی ہے۔',
      roman_ur: '3 days advance notice zaroori hai. Officials na aayein tab bhi FRC akele verification complete kar sakti hai.'
    },
    keywords: ['Panchnama', 'Spot Verification', 'Rule 12', 'Notice 3 days', 'Measurement', 'FRC']
  },
  {
    id: 'glossary-sec-3-2',
    term: {
      en: 'Section 3(2) Developmental Facilities (13 Public Utilities)',
      hi: 'धारा 3(2) - 13 सार्वजनिक विकास सुविधाएं (1 हेक्टेयर तक)',
      ur: 'دفعہ 3(2) - 13 عوامی ترقیاتی سہولیات (ایک ہیکٹر تک)',
      roman_ur: 'Section 3(2) Public Utilities'
    },
    letter: 'S',
    category: 'governance_forest',
    statutoryReference: 'Section 3(2) of FRA, 2006',
    definition: {
      en: 'Statutory provision allowing diversion of forest land up to 1.00 Hectare per project for 13 specific public utilities (schools, hospitals, drinking water, roads, solar plants, electric lines, fair price shops) on Gram Sabha recommendation.',
      hi: 'ग्राम सभा की सिफारिश पर 13 निर्धारित सार्वजनिक सुविधाओं (स्कूल, डिस्पेंसरी, पेयजल पाइपलाइन, ग्रामीण सड़क, सौर ऊर्जा, राशन दुकान, आंगनवाड़ी) हेतु प्रति परियोजना 1 हेक्टेयर तक वन भूमि का सीधा डायवर्जन।',
      ur: 'گرام سبھا کی سفارش پر 13 بنیادی سہولیات (اسکول، اسپتال، سڑک، پانی کی لائن) کے لیے 1 ہیکٹر تک جنگلاتی زمین کے براہ راست استعمال کی اجازت۔',
      roman_ur: 'Gram Sabha recommendation par school, dispensary, road, drinking water ke liye up to 1 Hectare forest land diversion.'
    },
    practicalImportance: {
      en: 'Bypasses lengthy Central Forest (Conservation) Act clearance, provided felling of trees does not exceed 75 trees per hectare and Gram Sabha approves.',
      hi: 'केंद्रीय वन संरक्षण अधिनियम की जटिल मंजूरी के बिना सीधे ग्राम सभा अनुमोदन से काम शुरू हो सकता है, बशर्ते प्रति हेक्टेयर 75 से कम पेड़ काटे जाएं।',
      ur: 'مرکزی وزارت کی طویل اجازت کے بغیر گرام سبھا سے براہ راست منظوری ممکن ہے (فی ہیکٹر 75 سے کم درخت ہوں)۔',
      roman_ur: 'Central clearance ki zaroorat nahi hoti agar Gram Sabha pass kare aur 75 se kam trees cut hon.'
    },
    keywords: ['Section 3(2)', 'Developmental facilities', '1 Hectare', 'Schools', 'Hospitals', 'Roads', 'Drinking Water']
  }
];

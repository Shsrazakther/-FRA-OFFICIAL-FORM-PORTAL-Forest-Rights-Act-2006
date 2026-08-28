export interface StatutoryConfig {
  formVersion: string;
  lastVerifiedDate: string;
  sourceMinistry: string;
  sourceMinistryHindi: string;
  sourcePortalUrl: string;
  motaHelpline: string;
  gazetteNotifications: {
    actNo: string;
    actDate: string;
    rules2008: string;
    rules2012: string;
  };
  faqs: {
    question: { en: string; hi: string; ur: string };
    answer: { en: string; hi: string; ur: string };
  }[];
}

export const INITIAL_STATUTORY_CONFIG: StatutoryConfig = {
  formVersion: "FRA-MoTA-Statutory-2012.Rev2",
  lastVerifiedDate: "August 2026",
  sourceMinistry: "Ministry of Tribal Affairs, Government of India",
  sourceMinistryHindi: "जनजातीय कार्य मंत्रालय, भारत सरकार",
  sourcePortalUrl: "https://tribal.nic.in/FRA.aspx",
  motaHelpline: "tribal-fra@nic.in / 011-23381652",
  gazetteNotifications: {
    actNo: "Act No. 2 of 2007 (The Forest Rights Act, 2006)",
    actDate: "Enacted 29th December 2006, Came into force 31st December 2007",
    rules2008: "G.S.R. 1(E), dated 1st January, 2008 (Prescribed Form A & Form B)",
    rules2012: "G.S.R. 669(E), dated 6th September, 2012 (Prescribed Form C under Rule 11(2A))"
  },
  faqs: [
    {
      question: {
        en: "What is the difference between Form A, Form B, and Form C?",
        hi: "प्रपत्र क (Form A), प्रपत्र ख (Form B) और प्रपत्र ग (Form C) में क्या अंतर है?",
        ur: "فارم الف، فارم ب اور فارم ج میں کیا فرق ہے؟"
      },
      answer: {
        en: "Form A is for Individual Forest Rights (IFR) claimed by single households for habitation and self-cultivation up to 4 hectares. Form B is for Community Rights (CR) such as nistar, grazing, minor forest produce, and water bodies. Form C (introduced under 2012 Rules) is specifically for Community Forest Resource (CFR) rights to protect, regenerate, and manage traditional forest areas under Section 3(1)(i).",
        hi: "प्रपत्र 'क' व्यक्तिगत वन अधिकारों (IFR) के लिए है जो 4 हेक्टेयर तक आवास व खेती के लिए भरा जाता है। प्रपत्र 'ख' सामुदायिक अधिकारों (निस्तार, चराई, गौण वनोपज आदि) के लिए है। प्रपत्र 'ग' (2012 के नियमों द्वारा लागू) धारा 3(1)(झ) के तहत सामुदायिक वन संसाधन (CFR) के संरक्षण, पुनरुद्धार और प्रबंधन हेतु है।",
        ur: "فارم الف انفرادی حقوق (IFR) یعنی رہائش اور کھیتی کے لیے ہے (زیادہ سے زیادہ 4 ہیکٹر)۔ فارم ب کمیونٹی حقوق (جیسے چراگاہ، ایندھن، معمولی جنگلاتی پیداوار) کے لیے ہے۔ فارم ج (2012 رولز) کمیونٹی فارسٹ ریسورس کی حفاظت اور انتظام کے لیے ہے۔"
      }
    },
    {
      question: {
        en: "Who is eligible to file Form A as an Other Traditional Forest Dweller (OTFD)?",
        hi: "अन्य पारंपरिक वन निवासी (OTFD) के रूप में प्रपत्र 'क' भरने का पात्र कौन है?",
        ur: "دیگر روایتی جنگلاتی باشندے (OTFD) کے طور پر کون درخواست دے سکتا ہے؟"
      },
      answer: {
        en: "Under Section 2(o) of the Act, an OTFD is any member or community who has for at least three generations (75 years) prior to 13th December, 2005 primarily resided in and depended on the forest or forest land for bona fide livelihood needs.",
        hi: "अधिनियम की धारा 2(o) के अनुसार, OTFD वह व्यक्ति/समुदाय है जो 13 दिसम्बर 2005 से पूर्व कम से कम 3 पीढ़ियों (75 वर्ष) से प्राथमिक रूप से वन में निवास करता रहा हो और आजीविका के लिए वन भूमि पर निर्भर रहा हो।",
        ur: "قانون کے مطابق OTFD وہ فرد یا برادری ہے جو 13 دسمبر 2005 سے قبل کم از کم 3 نسلوں (75 سال) سے جنگلات میں رہائش پذیر ہو اور ذریعہ معاش کے لیے اس پر منحصر ہو۔"
      }
    },
    {
      question: {
        en: "Where should the completed printed form be submitted?",
        hi: "भरा हुआ और प्रिंट किया गया प्रपत्र कहाँ जमा करना होता है?",
        ur: "مکمل اور پرنٹ شدہ فارم کہاں جمع کرانا ہوگا؟"
      },
      answer: {
        en: "The printed form along with supporting documents must be physically submitted to the Forest Rights Committee (FRC) constituted by the Gram Sabha in your village. The FRC inspects the land, prepares the verification report, and submits it to the Gram Sabha for resolution.",
        hi: "प्रिंटेड फॉर्म को आवश्यक दस्तावेजों के साथ अपने गाँव की ग्राम सभा द्वारा गठित 'वन अधिकार समिति (FRC)' के समक्ष प्रस्तुत किया जाना चाहिए। समिति स्थल सत्यापन कर ग्राम सभा की बैठक में अनुमोदन हेतु प्रस्तुत करती है।",
        ur: "پرنٹ شدہ فارم ضروری دستاویزات کے ساتھ اپنے گاؤں کی گرام سبھا کی قائم کردہ 'فارسٹ رائٹس کمیٹی (FRC)' میں جمع کرانا ہوتا ہے۔"
      }
    },
    {
      question: {
        en: "Does filling this form online submit it to the Government?",
        hi: "क्या इस वेबसाइट पर फॉर्म भरने से वह सरकार के पास ऑनलाइन जमा हो जाता है?",
        ur: "کیا آن لائن فارم بھرنے سے یہ حکومت کے پاس خود بخود جمع ہو جاتا ہے؟"
      },
      answer: {
        en: "No. The official statutory procedure under the Forest Rights Act requires physical verification and Gram Sabha resolution. This website assists citizens in generating the exact official prescribed format with clean typography and without layout errors for physical printing and submission.",
        hi: "नहीं। वन अधिकार अधिनियम की कानूनी प्रक्रिया के अनुसार भौतिक सत्यापन और ग्राम सभा का प्रस्ताव अनिवार्य है। यह वेबसाइट केवल आधिकारिक विहित प्रारूप में त्रुटिरहित फॉर्म तैयार कर प्रिंट करने में सहायता करती है।",
        ur: "نہیں۔ قانونی عمل کے مطابق گرام سبھا میں کاغذی فارم اور فزیکل تصدیق ضروری ہے۔ یہ ویب سائٹ صرف درست سرکاری فارمیٹ میں فارم بھرنے اور پرنٹ کرنے میں مدد فراہم کرتی ہے۔"
      }
    }
  ]
};

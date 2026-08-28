import React, { useState, useMemo, useEffect, useRef } from 'react';
import { FormType } from '../types';
import {
  FraLanguage,
  FRA_ABOUT_DATA,
  FRA_SECTIONS_DATA,
  FRA_TIMELINE_STEPS,
  FRA_FAQS_DATA,
  FRA_OFFICIAL_DOCS_DATA,
  FRA_LEARNING_CARDS,
  FRA_FORMS_EXPLANATION_DATA,
  FraSectionItem,
  FraFaqItem,
  FRA_LEGAL_GLOSSARY,
  FraGlossaryItem,
  FRA_SECTION_3_1_FAQS
} from '../data/fraInformationData';
import {
  BookOpen,
  Search,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Clock,
  Layers,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  Scale,
  Trees,
  Award,
  AlertTriangle,
  ArrowRight,
  Info,
  Users,
  Compass,
  FileCheck,
  FilePlus,
  Zap,
  Sparkles,
  Bookmark,
  BookmarkCheck,
  Check,
  Volume2,
  VolumeX,
  Printer,
  RotateCcw,
  Star,
  Tag,
  Filter,
  Type,
  Eye,
  SlidersHorizontal,
  X
} from 'lucide-react';

interface FraInformationSectionProps {
  initialLanguage?: 'en' | 'hi' | 'ur';
  onNavigateToForm?: (formType: FormType) => void;
  onBackToEditor?: () => void;
}

// Combine all FAQs (General + Section 3(1) Deep FAQs)
const ALL_COMBINED_FAQS: FraFaqItem[] = [
  ...FRA_SECTION_3_1_FAQS,
  ...FRA_FAQS_DATA
];

export const FraInformationSection: React.FC<FraInformationSectionProps> = ({
  initialLanguage = 'en',
  onNavigateToForm,
  onBackToEditor
}) => {
  // Active Language State (en | hi | ur | roman_ur)
  const [lang, setLang] = useState<FraLanguage>(() => {
    if (initialLanguage === 'hi') return 'hi';
    if (initialLanguage === 'ur') return 'ur';
    return 'en';
  });

  // Active Navigation Tab
  const [activeTab, setActiveTab] = useState<
    'all' | 'about' | 'rights' | 'sec3_faq' | 'glossary' | 'timeline' | 'forms' | 'evidence' | 'faq' | 'wizard' | 'official_docs' | 'learning' | 'saved'
  >('all');

  // Search query & category filter
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchCategory, setSearchCategory] = useState<string>('all');

  // Expanded Accordion States
  const [expandedSectionId, setExpandedSectionId] = useState<string | null>('sec-3-1-a');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-sec-3-1-a');
  const [expandedGlossaryId, setExpandedGlossaryId] = useState<string | null>('glossary-gram-sabha');
  const [selectedGlossaryLetter, setSelectedGlossaryLetter] = useState<string>('ALL');
  const [glossaryCategory, setGlossaryCategory] = useState<string>('ALL');
  const [sec3FaqFilter, setSec3FaqFilter] = useState<string>('ALL');

  // Selected Learning Card Modal / Drawer
  const [selectedLearningCardId, setSelectedLearningCardId] = useState<string | null>(null);

  // Copy Feedback State
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  // Font Size Adjuster: 'normal' | 'large' | 'xlarge'
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');

  // Reading Theme: 'slate' | 'warm' | 'high_contrast'
  const [readingTheme, setReadingTheme] = useState<'slate' | 'warm' | 'high_contrast'>('slate');

  // Text-To-Speech (TTS) State
  const [speakingTextId, setSpeakingTextId] = useState<string | null>(null);

  // Bookmarks / Saved Articles (persisted in localStorage)
  const [savedItemIds, setSavedItemIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('fra_saved_articles_v1');
      return stored ? JSON.parse(stored) : ['sec-3-1-a', 'faq-sec-3-1-c', 'glossary-gram-sabha'];
    } catch {
      return ['sec-3-1-a', 'faq-sec-3-1-c', 'glossary-gram-sabha'];
    }
  });

  // Interactive Eligibility Wizard States
  const [wizardStep, setWizardStep] = useState<number>(1);
  const [wizardCategory, setWizardCategory] = useState<'ST' | 'OTFD' | 'NONE' | null>(null);
  const [wizardResidency, setWizardResidency] = useState<'BEFORE_2005' | '75_YEARS' | 'RECENT' | null>(null);
  const [wizardNeed, setWizardNeed] = useState<'INDIVIDUAL_CULTIVATION' | 'COMMUNITY_MFP_GRAZING' | 'CFR_CONSERVATION' | null>(null);

  // Save Bookmarks to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('fra_saved_articles_v1', JSON.stringify(savedItemIds));
    } catch {
      // ignore
    }
  }, [savedItemIds]);

  const toggleBookmark = (id: string) => {
    setSavedItemIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Text-to-Speech Handler
  const handleReadAloud = (text: string, id: string) => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-Speech is not supported in this browser.');
      return;
    }

    if (speakingTextId === id) {
      window.speechSynthesis.cancel();
      setSpeakingTextId(null);
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    if (lang === 'hi') {
      utterance.lang = 'hi-IN';
    } else if (lang === 'ur') {
      utterance.lang = 'ur-PK';
    } else {
      utterance.lang = 'en-IN';
    }
    utterance.rate = 0.95;

    utterance.onend = () => {
      setSpeakingTextId(null);
    };
    utterance.onerror = () => {
      setSpeakingTextId(null);
    };

    setSpeakingTextId(id);
    window.speechSynthesis.speak(utterance);
  };

  // Stop TTS on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const aboutData = FRA_ABOUT_DATA[lang] || FRA_ABOUT_DATA.en;
  const formsData = FRA_FORMS_EXPLANATION_DATA[lang] || FRA_FORMS_EXPLANATION_DATA.en;

  // Search filtering logic
  const queryLower = searchQuery.toLowerCase().trim();

  // Highlight matching text helper
  const renderHighlightedText = (text: string) => {
    if (!queryLower || queryLower.length < 2) return text;
    const parts = text.split(new RegExp(`(${queryLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
    return (
      <>
        {parts.map((part, i) =>
          part.toLowerCase() === queryLower ? (
            <mark key={i} className="bg-amber-400 text-slate-950 font-bold px-0.5 rounded">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  // Filtered Sections
  const filteredSections = useMemo(() => {
    if (!queryLower) return FRA_SECTIONS_DATA;
    return FRA_SECTIONS_DATA.filter((sec) => {
      const matchSectionNo = sec.sectionNumber.toLowerCase().includes(queryLower);
      const matchTitle = (sec.title[lang] || sec.title.en).toLowerCase().includes(queryLower);
      const matchText = (sec.simplifiedExplanation[lang] || sec.simplifiedExplanation.en).toLowerCase().includes(queryLower);
      const matchLaw = (sec.officialLawText[lang] || sec.officialLawText.en).toLowerCase().includes(queryLower);
      const matchKeywords = sec.keywords.some((k) => k.toLowerCase().includes(queryLower));
      return matchSectionNo || matchTitle || matchText || matchLaw || matchKeywords;
    });
  }, [queryLower, lang]);

  // Filtered Section 3(1) FAQs
  const filteredSec3Faqs = useMemo(() => {
    let list = FRA_SECTION_3_1_FAQS;
    if (sec3FaqFilter !== 'ALL') {
      list = list.filter((faq) => {
        if (sec3FaqFilter === 'IFR') return faq.id.includes('sec-3-1-a');
        if (sec3FaqFilter === 'MFP') return faq.id.includes('sec-3-1-c');
        if (sec3FaqFilter === 'GRAZING') return faq.id.includes('sec-3-1-d');
        if (sec3FaqFilter === 'PVTG') return faq.id.includes('sec-3-1-e');
        if (sec3FaqFilter === 'CFR') return faq.id.includes('sec-3-1-i');
        if (sec3FaqFilter === 'EVICTION') return faq.id.includes('sec-4-5') || faq.id.includes('sec-3-1-j-m');
        if (sec3FaqFilter === 'FACILITIES') return faq.id.includes('sec-3-2');
        return true;
      });
    }
    if (!queryLower) return list;
    return list.filter((faq) => {
      const matchQ = (faq.question[lang] || faq.question.en).toLowerCase().includes(queryLower);
      const matchA = (faq.answer[lang] || faq.answer.en).toLowerCase().includes(queryLower);
      const matchKeywords = faq.keywords.some((k) => k.toLowerCase().includes(queryLower));
      return matchQ || matchA || matchKeywords;
    });
  }, [queryLower, lang, sec3FaqFilter]);

  // Filtered General FAQs
  const filteredGeneralFaqs = useMemo(() => {
    if (!queryLower) return FRA_FAQS_DATA;
    return FRA_FAQS_DATA.filter((faq) => {
      const matchQ = (faq.question[lang] || faq.question.en).toLowerCase().includes(queryLower);
      const matchA = (faq.answer[lang] || faq.answer.en).toLowerCase().includes(queryLower);
      const matchKeywords = faq.keywords.some((k) => k.toLowerCase().includes(queryLower));
      return matchQ || matchA || matchKeywords;
    });
  }, [queryLower, lang]);

  // Filtered Glossary Items
  const filteredGlossary = useMemo(() => {
    let list = FRA_LEGAL_GLOSSARY;
    if (selectedGlossaryLetter !== 'ALL') {
      list = list.filter((item) => item.letter === selectedGlossaryLetter);
    }
    if (glossaryCategory !== 'ALL') {
      list = list.filter((item) => item.category === glossaryCategory);
    }
    if (!queryLower) return list;
    return list.filter((item) => {
      const matchTerm = (item.term[lang] || item.term.en).toLowerCase().includes(queryLower);
      const matchDef = (item.definition[lang] || item.definition.en).toLowerCase().includes(queryLower);
      const matchImp = (item.practicalImportance[lang] || item.practicalImportance.en).toLowerCase().includes(queryLower);
      const matchRef = item.statutoryReference.toLowerCase().includes(queryLower);
      const matchKeywords = item.keywords.some((k) => k.toLowerCase().includes(queryLower));
      return matchTerm || matchDef || matchImp || matchRef || matchKeywords;
    });
  }, [queryLower, lang, selectedGlossaryLetter, glossaryCategory]);

  // Filtered Official Docs
  const filteredDocs = useMemo(() => {
    if (!queryLower) return FRA_OFFICIAL_DOCS_DATA;
    return FRA_OFFICIAL_DOCS_DATA.filter((doc) => {
      return (
        doc.title.toLowerCase().includes(queryLower) ||
        doc.titleHi.toLowerCase().includes(queryLower) ||
        doc.description.toLowerCase().includes(queryLower) ||
        doc.gazetteRef.toLowerCase().includes(queryLower)
      );
    });
  }, [queryLower]);

  // Total search matches count
  const totalSearchMatches =
    (filteredSections.length > 0 ? filteredSections.length : 0) +
    (filteredSec3Faqs.length > 0 ? filteredSec3Faqs.length : 0) +
    (filteredGeneralFaqs.length > 0 ? filteredGeneralFaqs.length : 0) +
    (filteredGlossary.length > 0 ? filteredGlossary.length : 0) +
    (filteredDocs.length > 0 ? filteredDocs.length : 0);

  const handleQuickSearch = (keyword: string) => {
    setSearchQuery(keyword);
    setActiveTab('all');
  };

  const handleCopyCitation = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedLink(id);
    setTimeout(() => setCopiedLink(null), 2500);
  };

  const handlePrintGuide = () => {
    window.print();
  };

  // Font size class mapping
  const textSizeClass =
    fontSize === 'large'
      ? 'text-base sm:text-lg'
      : fontSize === 'xlarge'
      ? 'text-lg sm:text-xl'
      : 'text-xs sm:text-sm';

  const headingSizeClass =
    fontSize === 'large'
      ? 'text-lg sm:text-xl'
      : fontSize === 'xlarge'
      ? 'text-xl sm:text-2xl'
      : 'text-sm sm:text-base';

  // Theme styling
  const themeBgClass =
    readingTheme === 'warm'
      ? 'bg-[#181513] text-[#f2e9e1]'
      : readingTheme === 'high_contrast'
      ? 'bg-black text-white border-emerald-400'
      : 'bg-slate-950 text-slate-100';

  const themeCardBg =
    readingTheme === 'warm'
      ? 'bg-[#221e1a] border-[#3d342d]'
      : readingTheme === 'high_contrast'
      ? 'bg-black border-2 border-emerald-400'
      : 'bg-slate-900 border-slate-800';

  return (
    <div className={`${themeBgClass} min-h-screen transition-colors duration-200`}>
      {/* 🚀 STICKY QUICK-ACCESS LANGUAGE & CONTROLS TOP BAR */}
      <div className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-emerald-800/50 px-3 sm:px-6 py-2 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          {/* Brand & Badge */}
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-extrabold tracking-wide uppercase text-emerald-300 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              <span>FRA Information Portal</span>
            </span>
            <span className="hidden sm:inline-block text-[11px] font-mono text-slate-400">
              Act 2 of 2007
            </span>
          </div>

          {/* Quick-Access 4-Language Switcher (Prominently Highlighted) */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-300 hidden md:inline-flex items-center gap-1">
              <span>🌐 Quick Language:</span>
            </span>
            <div className="inline-flex rounded-xl bg-slate-900 border-2 border-emerald-500/60 p-0.5 shadow-inner text-xs font-extrabold">
              <button
                id="fra-lang-quick-en"
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                  lang === 'en'
                    ? 'bg-emerald-500 text-slate-950 shadow-md font-black ring-1 ring-white/50'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
                title="Switch portal to English"
              >
                <span>🇬🇧 English</span>
              </button>
              <button
                id="fra-lang-quick-hi"
                onClick={() => setLang('hi')}
                className={`px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                  lang === 'hi'
                    ? 'bg-emerald-500 text-slate-950 shadow-md font-black ring-1 ring-white/50'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
                title="पोर्टल को हिन्दी में बदलें"
              >
                <span>🇮🇳 हिन्दी</span>
              </button>
              <button
                id="fra-lang-quick-ur"
                onClick={() => setLang('ur')}
                className={`px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                  lang === 'ur'
                    ? 'bg-emerald-500 text-slate-950 shadow-md font-black ring-1 ring-white/50'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
                title="پورٹل کو اردو میں دیکھیں"
              >
                <span>🇵🇰 اردو</span>
              </button>
              <button
                id="fra-lang-quick-roman"
                onClick={() => setLang('roman_ur')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer hidden sm:flex items-center gap-1 ${
                  lang === 'roman_ur'
                    ? 'bg-emerald-500 text-slate-950 shadow-md font-black ring-1 ring-white/50'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
                title="Roman Urdu (Aasan Roman Script)"
              >
                <span>Roman Urdu</span>
              </button>
            </div>
          </div>

          {/* Quick Utility Tools: Font Size, Theme, Print, Saved */}
          <div className="flex items-center gap-2">
            {/* Font Size Adjuster */}
            <div className="hidden lg:inline-flex items-center bg-slate-900 border border-slate-700 rounded-lg p-0.5 text-xs text-slate-300">
              <button
                onClick={() => setFontSize('normal')}
                className={`px-2 py-0.5 rounded ${fontSize === 'normal' ? 'bg-emerald-600 text-white font-bold' : 'hover:text-white'}`}
                title="Normal Font Size"
              >
                A
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`px-2 py-0.5 rounded ${fontSize === 'large' ? 'bg-emerald-600 text-white font-bold' : 'hover:text-white'}`}
                title="Large Font Size"
              >
                A+
              </button>
              <button
                onClick={() => setFontSize('xlarge')}
                className={`px-2 py-0.5 rounded ${fontSize === 'xlarge' ? 'bg-emerald-600 text-white font-bold' : 'hover:text-white'}`}
                title="Extra Large Font Size"
              >
                A++
              </button>
            </div>

            {/* Reading Theme Toggle */}
            <button
              onClick={() => {
                if (readingTheme === 'slate') setReadingTheme('warm');
                else if (readingTheme === 'warm') setReadingTheme('high_contrast');
                else setReadingTheme('slate');
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 flex items-center gap-1 cursor-pointer"
              title="Switch Reading Theme (Dark Slate / Warm Sepia / High Contrast)"
            >
              <Eye className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">
                {readingTheme === 'slate' ? 'Slate' : readingTheme === 'warm' ? 'Warm' : 'Contrast'}
              </span>
            </button>

            {/* Print Guide Button */}
            <button
              onClick={handlePrintGuide}
              className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 flex items-center gap-1 cursor-pointer"
              title="Print FRA Legal Guide & FAQs"
            >
              <Printer className="w-3.5 h-3.5 text-teal-400" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>

            {/* Saved Bookmarks Pill */}
            <button
              onClick={() => setActiveTab('saved')}
              className={`px-2.5 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                activeTab === 'saved'
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-slate-900 border-slate-700 text-amber-300 hover:bg-slate-800'
              }`}
              title="View Bookmarked Legal Sections & FAQs"
            >
              <Bookmark className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>{savedItemIds.length}</span>
            </button>

            {/* Back to Form Editor */}
            {onBackToEditor && (
              <button
                onClick={onBackToEditor}
                className="px-3 py-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-lg shadow-xs flex items-center gap-1 transition-all cursor-pointer"
              >
                <span>Form Editor</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Header Banner */}
      <div className="bg-gradient-to-b from-emerald-950/40 via-slate-900/60 to-slate-950 border-b border-emerald-800/30 px-4 sm:px-6 py-6">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
              <ShieldCheck className="w-4 h-4" />
              <span>Ministry of Tribal Affairs (MoTA) Statutory Guide</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Act No. 2 of 2007 • Rules 2008 & Amendment Rules 2012
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <span>📚 {aboutData.title}</span>
          </h1>

          <p className="text-xs sm:text-sm text-emerald-200/90 font-medium max-w-4xl leading-relaxed">
            {aboutData.subtitle}
          </p>

          {/* Quick-Access Action Cards: Section 3(1), Eligibility Wizard, Legal Glossary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <button
              onClick={() => setActiveTab('sec3_faq')}
              className="p-3.5 bg-gradient-to-br from-emerald-950/70 to-slate-900 border border-emerald-500/50 hover:border-emerald-400 rounded-xl text-left flex items-start gap-3 transition-all hover:scale-[1.01] cursor-pointer shadow-md group"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-xs sm:text-sm text-white flex items-center gap-1.5">
                  <span>📜 Section 3(1) Statutory FAQ</span>
                </h4>
                <p className="text-[11px] text-emerald-300/80 line-clamp-2">
                  Deep questions & answers on 3(1)(a) to (m), MFP ownership, Grazing, PVTG, CFR, and Section 4(5).
                </p>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('glossary')}
              className="p-3.5 bg-gradient-to-br from-teal-950/70 to-slate-900 border border-teal-500/50 hover:border-teal-400 rounded-xl text-left flex items-start gap-3 transition-all hover:scale-[1.01] cursor-pointer shadow-md group"
            >
              <div className="w-10 h-10 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0 group-hover:bg-teal-500 group-hover:text-slate-950 transition-colors">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-xs sm:text-sm text-white flex items-center gap-1.5">
                  <span>📖 Legal Glossary (कानूनी शब्दावली)</span>
                </h4>
                <p className="text-[11px] text-teal-300/80 line-clamp-2">
                  Exhaustive A-Z legal dictionary: Gram Sabha, FRC, SDLC, DLC, MFP, CFR, Nistar, PVTG, and more.
                </p>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('wizard')}
              className="p-3.5 bg-gradient-to-br from-blue-950/70 to-slate-900 border border-blue-500/50 hover:border-blue-400 rounded-xl text-left flex items-start gap-3 transition-all hover:scale-[1.01] cursor-pointer shadow-md group"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0 group-hover:bg-blue-500 group-hover:text-slate-950 transition-colors">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-xs sm:text-sm text-white flex items-center gap-1.5">
                  <span>🎯 Eligibility & Form Wizard</span>
                </h4>
                <p className="text-[11px] text-blue-300/80 line-clamp-2">
                  3-step interactive questionnaire: Check whether you need Form A, Form B, or Form C.
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* 🔍 IMPROVED SEARCH BAR & FILTERING CONTROLS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-2 space-y-3">
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3 sm:p-4 shadow-xl space-y-3">
          {/* Main Search Input */}
          <div className="relative flex items-center">
            <Search className="w-5 h-5 text-emerald-400 absolute left-3.5 pointer-events-none" />
            <input
              id="fra-global-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'धारा 3(1), लघु वनोपज (MFP), नियम 13 साक्ष्य, पट्टा सीमा (4 हेक्टेयर), अपील, कानूनी शब्दावली खोजें...'
                  : lang === 'ur'
                  ? 'دفعہ 3(1)، معمولی پیداوار (MFP)، رول 13 ثبوت، بے دخلی، اپیل تلاش کریں...'
                  : 'Search Section 3(1), MFP ownership, Rule 13 evidence, 4 Ha limit, Section 4(5) eviction bar, Legal glossary...'
              }
              className="w-full pl-11 pr-24 py-3 bg-slate-950 border border-slate-700 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30 rounded-xl text-white placeholder-slate-400 text-xs sm:text-sm outline-none transition-all"
            />
            {searchQuery ? (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 flex items-center gap-1 cursor-pointer"
                title="Clear Search"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            ) : (
              <span className="absolute right-3 px-2 py-1 rounded-md bg-slate-800/70 border border-slate-700 text-[10px] text-slate-400 font-mono hidden sm:inline-block">
                Press / to focus
              </span>
            )}
          </div>

          {/* Quick Clickable Search Trigger Chips */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="text-slate-400 font-bold flex items-center gap-1 mr-1">
              <Tag className="w-3 h-3 text-emerald-400" />
              <span>Suggested:</span>
            </span>
            <button
              onClick={() => handleQuickSearch('Section 3(1)(c)')}
              className="px-2.5 py-1 bg-slate-950 hover:bg-emerald-950/70 border border-slate-800 hover:border-emerald-500/60 rounded-lg text-emerald-300 transition-colors cursor-pointer"
            >
              🌿 Section 3(1)(c) MFP & Transit
            </button>
            <button
              onClick={() => handleQuickSearch('Section 4(5)')}
              className="px-2.5 py-1 bg-slate-950 hover:bg-rose-950/70 border border-slate-800 hover:border-rose-500/60 rounded-lg text-rose-300 transition-colors cursor-pointer"
            >
              🛡️ Section 4(5) Eviction Bar
            </button>
            <button
              onClick={() => handleQuickSearch('Form C')}
              className="px-2.5 py-1 bg-slate-950 hover:bg-blue-950/70 border border-slate-800 hover:border-blue-500/60 rounded-lg text-blue-300 transition-colors cursor-pointer"
            >
              🌲 Form C CFR Rights
            </button>
            <button
              onClick={() => handleQuickSearch('Rule 13')}
              className="px-2.5 py-1 bg-slate-950 hover:bg-teal-950/70 border border-slate-800 hover:border-teal-500/60 rounded-lg text-teal-300 transition-colors cursor-pointer"
            >
              📑 Rule 13 Evidence (2 Proofs)
            </button>
            <button
              onClick={() => handleQuickSearch('OTFD')}
              className="px-2.5 py-1 bg-slate-950 hover:bg-purple-950/70 border border-slate-800 hover:border-purple-500/60 rounded-lg text-purple-300 transition-colors cursor-pointer"
            >
              ⏳ 75 Years (3 Generations) OTFD
            </button>
            <button
              onClick={() => handleQuickSearch('Pastoralist')}
              className="px-2.5 py-1 bg-slate-950 hover:bg-amber-950/70 border border-slate-800 hover:border-amber-500/60 rounded-lg text-amber-300 transition-colors cursor-pointer"
            >
              🐑 Nomadic Grazing (Gujjar/Gaddi)
            </button>
            <button
              onClick={() => handleQuickSearch('Gram Sabha')}
              className="px-2.5 py-1 bg-slate-950 hover:bg-indigo-950/70 border border-slate-800 hover:border-indigo-500/60 rounded-lg text-indigo-300 transition-colors cursor-pointer"
            >
              👥 Gram Sabha Quorum 50%
            </button>
          </div>

          {/* Search Result Counter Feedback */}
          {searchQuery && (
            <div className="flex items-center justify-between pt-1 border-t border-slate-800 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>
                  Found <strong>{totalSearchMatches}</strong> matching statutory references for "
                  <span className="text-emerald-300 font-bold">{searchQuery}</span>"
                </span>
              </span>
              <button
                onClick={() => setSearchQuery('')}
                className="text-slate-400 hover:text-white underline text-[11px]"
              >
                Reset Search
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 🧭 NAVIGATION TABS BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-3 pb-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin border-b border-slate-800">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'all'
                ? 'bg-emerald-600 text-white shadow-md ring-1 ring-emerald-400'
                : 'bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>🌟 All Compendium</span>
          </button>

          <button
            onClick={() => setActiveTab('sec3_faq')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'sec3_faq'
                ? 'bg-emerald-500 text-slate-950 font-black shadow-md ring-1 ring-white'
                : 'bg-slate-900 hover:bg-slate-850 text-emerald-300 border border-emerald-600/40'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>📜 Section 3(1) FAQ ({FRA_SECTION_3_1_FAQS.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('glossary')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'glossary'
                ? 'bg-teal-500 text-slate-950 font-black shadow-md ring-1 ring-white'
                : 'bg-slate-900 hover:bg-slate-850 text-teal-300 border border-teal-600/40'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>📖 Legal Glossary ({FRA_LEGAL_GLOSSARY.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('wizard')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'wizard'
                ? 'bg-blue-500 text-slate-950 font-black shadow-md ring-1 ring-white'
                : 'bg-slate-900 hover:bg-slate-850 text-blue-300 border border-blue-600/40'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>🎯 Eligibility & Form Wizard</span>
          </button>

          <button
            onClick={() => setActiveTab('about')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'about'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>1. About Act</span>
          </button>

          <button
            onClick={() => setActiveTab('sections')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'sections'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>2. Statutory Sections</span>
          </button>

          <button
            onClick={() => setActiveTab('timeline')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'timeline'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>3. Process & Authorities</span>
          </button>

          <button
            onClick={() => setActiveTab('forms')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'forms'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>4. Prescribed Forms</span>
          </button>

          <button
            onClick={() => setActiveTab('evidence')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'evidence'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800'
            }`}
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>5. Evidence (Rule 13)</span>
          </button>

          <button
            onClick={() => setActiveTab('faq')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'faq'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>6. General FAQs</span>
          </button>

          <button
            onClick={() => setActiveTab('official_docs')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'official_docs'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800'
            }`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>7. MoTA Documents</span>
          </button>

          <button
            onClick={() => setActiveTab('saved')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'saved'
                ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                : 'bg-slate-900 hover:bg-slate-850 text-amber-300 border border-amber-500/40'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 fill-amber-300" />
            <span>Saved ({savedItemIds.length})</span>
          </button>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-12">
        {/* ========================================================================= */}
        {/* TAB: SECTION 3(1) STATUTORY FAQ (FEATURED & EXPANDED) */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'sec3_faq') && (
          <section id="section-3-1-deep-faqs" className="space-y-4 scroll-mt-20">
            <div className="border-b border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-[11px] font-bold">
                    Statutory FAQ Deep Dive
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    Sections 3(1)(a) to 3(1)(m) • Section 3(2) • Section 4(5) • Section 5
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2 mt-1">
                  <HelpCircle className="w-6 h-6 text-emerald-400" />
                  <span>
                    {lang === 'hi'
                      ? 'धारा 3(1) विस्तृत कानूनी प्रश्नोत्तरी (Section 3(1) Statutory FAQs)'
                      : lang === 'ur'
                      ? 'دفعہ 3(1) کے حقوق کے تفصیلی سوالات و جوابات'
                      : 'Section 3(1) Rights & Protection Statutory FAQs'}
                  </span>
                </h2>
                <p className="text-xs text-slate-400 max-w-3xl">
                  Exhaustive answers to real-world statutory disputes: Minor Forest Produce ownership, Transit Passes, Grazing corridors, Habitat Rights, Disputed Pattas, CFR Autonomy, 4 Ha limit, and Eviction Bars.
                </p>
              </div>

              {/* Sub-Filters for Section 3(1) */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold self-start sm:self-center">
                <button
                  onClick={() => setSec3FaqFilter('ALL')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    sec3FaqFilter === 'ALL' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  All ({FRA_SECTION_3_1_FAQS.length})
                </button>
                <button
                  onClick={() => setSec3FaqFilter('IFR')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    sec3FaqFilter === 'IFR' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  3(1)(a) Land Limit
                </button>
                <button
                  onClick={() => setSec3FaqFilter('MFP')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    sec3FaqFilter === 'MFP' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  3(1)(c) MFP Ownership
                </button>
                <button
                  onClick={() => setSec3FaqFilter('GRAZING')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    sec3FaqFilter === 'GRAZING' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  3(1)(d) Grazing
                </button>
                <button
                  onClick={() => setSec3FaqFilter('CFR')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    sec3FaqFilter === 'CFR' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  3(1)(i) CFR
                </button>
                <button
                  onClick={() => setSec3FaqFilter('EVICTION')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    sec3FaqFilter === 'EVICTION' ? 'bg-rose-600 text-white' : 'bg-slate-900 text-rose-300 hover:text-white'
                  }`}
                >
                  4(5) Eviction Bar
                </button>
                <button
                  onClick={() => setSec3FaqFilter('FACILITIES')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    sec3FaqFilter === 'FACILITIES' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  3(2) Public Facilities
                </button>
              </div>
            </div>

            {/* List of Section 3(1) FAQ Items */}
            <div className="space-y-3">
              {filteredSec3Faqs.map((faq) => {
                const isExpanded = expandedFaqId === faq.id;
                const isSaved = savedItemIds.includes(faq.id);
                const questionText = faq.question[lang] || faq.question.en;
                const answerText = faq.answer[lang] || faq.answer.en;

                return (
                  <div
                    key={faq.id}
                    className={`${themeCardBg} rounded-2xl overflow-hidden transition-all duration-200 shadow-md ${
                      isExpanded ? 'ring-2 ring-emerald-500/60' : 'hover:border-slate-700'
                    }`}
                  >
                    <div className="p-4 flex items-start justify-between gap-3">
                      <button
                        onClick={() => setExpandedFaqId(isExpanded ? null : faq.id)}
                        className="flex-1 text-left flex items-start gap-3 cursor-pointer select-none"
                      >
                        <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                          ?
                        </div>
                        <div>
                          <h3 className={`font-bold text-white leading-snug ${headingSizeClass}`}>
                            {renderHighlightedText(questionText)}
                          </h3>
                          <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
                            {faq.keywords.slice(0, 4).map((kw, i) => (
                              <span
                                key={i}
                                className="px-2 py-0.5 rounded-md bg-slate-950 text-[10px] text-emerald-300/80 border border-slate-800 font-mono"
                              >
                                #{kw}
                              </span>
                            ))}
                          </div>
                        </div>
                      </button>

                      {/* Card Action Controls: TTS, Bookmark, Expand */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => handleReadAloud(`${questionText}. ${answerText}`, faq.id)}
                          className={`p-2 rounded-lg transition-colors cursor-pointer ${
                            speakingTextId === faq.id
                              ? 'bg-emerald-500 text-slate-950 animate-pulse font-bold'
                              : 'bg-slate-950 hover:bg-slate-800 text-slate-300'
                          }`}
                          title="Read aloud in current language"
                        >
                          {speakingTextId === faq.id ? (
                            <VolumeX className="w-4 h-4 text-slate-950" />
                          ) : (
                            <Volume2 className="w-4 h-4 text-emerald-400" />
                          )}
                        </button>

                        <button
                          onClick={() => toggleBookmark(faq.id)}
                          className={`p-2 rounded-lg transition-colors cursor-pointer ${
                            isSaved
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                              : 'bg-slate-950 hover:bg-slate-800 text-slate-400'
                          }`}
                          title={isSaved ? 'Remove from Saved' : 'Save this statutory answer'}
                        >
                          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
                        </button>

                        <button
                          onClick={() => setExpandedFaqId(isExpanded ? null : faq.id)}
                          className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-400 cursor-pointer"
                        >
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-4 pb-4 pt-2 border-t border-slate-800/80 bg-slate-950/60 space-y-3">
                        <div className={`text-slate-300 whitespace-pre-line leading-relaxed ${textSizeClass}`}>
                          {renderHighlightedText(answerText)}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-900 text-xs">
                          <span className="text-[11px] text-slate-500 font-mono">
                            Statutory Authority: Act No. 2 of 2007 & MoTA Binding Directions
                          </span>

                          <button
                            onClick={() => handleCopyCitation(`${questionText}\n\n${answerText}`, faq.id)}
                            className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-emerald-300 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            {copiedLink === faq.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Copied to Clipboard!</span>
                              </>
                            ) : (
                              <>
                                <FileText className="w-3.5 h-3.5" />
                                <span>Copy Citation Text</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB: LEGAL GLOSSARY (कानूनी शब्दावली / قانونی اصطلاحات) */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'glossary') && (
          <section id="section-legal-glossary" className="space-y-4 scroll-mt-20">
            <div className="border-b border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/40 text-[11px] font-bold">
                    Official FRA Dictionary
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    20+ Defined Statutory Terms
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2 mt-1">
                  <BookOpen className="w-6 h-6 text-teal-400" />
                  <span>
                    {lang === 'hi'
                      ? 'कानूनी शब्दावली एवं परिभाषाएं (FRA Legal Glossary)'
                      : lang === 'ur'
                      ? 'قانونی اصطلاحات اور تعریفات (Legal Glossary)'
                      : 'FRA Statutory & Legal Glossary'}
                  </span>
                </h2>
                <p className="text-xs text-slate-400 max-w-3xl">
                  Clear explanations of legal terms used in forest governance, claim petitions, spot inspections, and appellate proceedings.
                </p>
              </div>

              {/* Glossary Category Selector */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                <button
                  onClick={() => setGlossaryCategory('ALL')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    glossaryCategory === 'ALL' ? 'bg-teal-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  All Terms
                </button>
                <button
                  onClick={() => setGlossaryCategory('statutory_body')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    glossaryCategory === 'statutory_body' ? 'bg-teal-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  Statutory Bodies (GS/FRC/DLC)
                </button>
                <button
                  onClick={() => setGlossaryCategory('rights_type')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    glossaryCategory === 'rights_type' ? 'bg-teal-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  Rights (IFR/CFR/MFP/Nistar)
                </button>
                <button
                  onClick={() => setGlossaryCategory('evidence_procedure')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    glossaryCategory === 'evidence_procedure' ? 'bg-teal-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  Procedure & Proofs
                </button>
              </div>
            </div>

            {/* A-Z Alphabet Filter Strip */}
            <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-thin">
              {['ALL', 'A', 'B', 'C', 'D', 'F', 'G', 'H', 'I', 'M', 'N', 'O', 'P', 'R', 'S', 'T'].map((letter) => (
                <button
                  key={letter}
                  onClick={() => setSelectedGlossaryLetter(letter)}
                  className={`w-7 h-7 rounded-lg text-xs font-bold shrink-0 transition-all flex items-center justify-center cursor-pointer ${
                    selectedGlossaryLetter === letter
                      ? 'bg-teal-500 text-slate-950 font-black ring-1 ring-white'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-400'
                  }`}
                >
                  {letter}
                </button>
              ))}
            </div>

            {/* Glossary Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredGlossary.map((item) => {
                const isExpanded = expandedGlossaryId === item.id;
                const isSaved = savedItemIds.includes(item.id);
                const termName = item.term[lang] || item.term.en;
                const defText = item.definition[lang] || item.definition.en;
                const impText = item.practicalImportance[lang] || item.practicalImportance.en;

                return (
                  <div
                    key={item.id}
                    className={`${themeCardBg} rounded-2xl p-4 space-y-3 transition-all duration-200 flex flex-col justify-between shadow-md hover:border-teal-500/50`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-400/40 text-[11px] font-bold font-mono">
                          {item.statutoryReference}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleReadAloud(`${termName}. ${defText}. Importance: ${impText}`, item.id)}
                            className={`p-1.5 rounded-md ${
                              speakingTextId === item.id ? 'bg-teal-400 text-slate-950' : 'text-slate-400 hover:text-teal-300'
                            }`}
                            title="Listen"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => toggleBookmark(item.id)}
                            className={`p-1.5 rounded-md ${
                              isSaved ? 'text-amber-400' : 'text-slate-400 hover:text-amber-300'
                            }`}
                            title={isSaved ? 'Saved' : 'Save bookmark'}
                          >
                            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-400' : ''}`} />
                          </button>
                        </div>
                      </div>

                      <h3 className="font-extrabold text-base sm:text-lg text-white">
                        {renderHighlightedText(termName)}
                      </h3>

                      <p className={`text-slate-300 leading-relaxed ${textSizeClass}`}>
                        {renderHighlightedText(defText)}
                      </p>

                      <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800/80 space-y-1">
                        <span className="text-[10px] font-extrabold text-teal-400 uppercase tracking-wider flex items-center gap-1">
                          <Zap className="w-3 h-3 text-teal-400" />
                          <span>Practical Field Importance:</span>
                        </span>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {renderHighlightedText(impText)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                      <span className="capitalize text-slate-500 font-mono">
                        Category: {item.category.replace('_', ' ')}
                      </span>
                      <button
                        onClick={() => handleCopyCitation(`${termName} (${item.statutoryReference}):\n${defText}\n\nField Importance: ${impText}`, item.id)}
                        className="hover:text-teal-300 text-slate-400 flex items-center gap-1 font-semibold"
                      >
                        {copiedLink === item.id ? 'Copied!' : 'Copy Term'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB: INTERACTIVE ELIGIBILITY & FORM WIZARD */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'wizard') && (
          <section id="section-eligibility-wizard" className="space-y-4 scroll-mt-20">
            <div className="border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/40 text-[11px] font-bold">
                  Interactive Decision Helper
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2 mt-1">
                <Compass className="w-6 h-6 text-blue-400" />
                <span>
                  {lang === 'hi'
                    ? 'पात्रता एवं फॉर्म चयन सहायक (FRA Eligibility & Form Wizard)'
                    : lang === 'ur'
                    ? 'اہلیت اور فارم رہنمائی گائیڈ'
                    : 'FRA Eligibility & Prescribed Form Wizard'}
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Answer 3 simple questions to determine your legal category (FDST vs OTFD) and the exact claim form you need to file.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-900 via-blue-950/30 to-slate-900 border border-blue-500/40 rounded-3xl p-5 sm:p-7 space-y-6 shadow-2xl">
              {/* Progress Steps */}
              <div className="flex items-center justify-between max-w-xl mx-auto text-xs font-bold">
                <div className={`flex items-center gap-1.5 ${wizardStep >= 1 ? 'text-blue-400' : 'text-slate-500'}`}>
                  <span className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-400 flex items-center justify-center">1</span>
                  <span>Community Category</span>
                </div>
                <div className="w-12 h-0.5 bg-slate-700" />
                <div className={`flex items-center gap-1.5 ${wizardStep >= 2 ? 'text-blue-400' : 'text-slate-500'}`}>
                  <span className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-400 flex items-center justify-center">2</span>
                  <span>Residency / Cutoff</span>
                </div>
                <div className="w-12 h-0.5 bg-slate-700" />
                <div className={`flex items-center gap-1.5 ${wizardStep >= 3 ? 'text-blue-400' : 'text-slate-500'}`}>
                  <span className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-400 flex items-center justify-center">3</span>
                  <span>Nature of Right</span>
                </div>
              </div>

              {/* Step 1: Category */}
              {wizardStep === 1 && (
                <div className="space-y-4 max-w-2xl mx-auto">
                  <h3 className="text-base sm:text-lg font-bold text-white text-center">
                    Question 1: Do you belong to a recognized Scheduled Tribe (ST) in this area?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => {
                        setWizardCategory('ST');
                        setWizardStep(2);
                      }}
                      className="p-4 bg-slate-950 hover:bg-blue-950 border border-slate-800 hover:border-blue-400 rounded-2xl text-left space-y-1 transition-all cursor-pointer"
                    >
                      <span className="font-extrabold text-sm text-emerald-400 block">
                        ✅ Yes, Scheduled Tribe (ST)
                      </span>
                      <p className="text-xs text-slate-300">
                        I / my family belong to an officially notified Scheduled Tribe community in this state/district.
                      </p>
                    </button>

                    <button
                      onClick={() => {
                        setWizardCategory('OTFD');
                        setWizardStep(2);
                      }}
                      className="p-4 bg-slate-950 hover:bg-blue-950 border border-slate-800 hover:border-blue-400 rounded-2xl text-left space-y-1 transition-all cursor-pointer"
                    >
                      <span className="font-extrabold text-sm text-teal-400 block">
                        🏛️ Non-ST / Other Forest Dweller (OTFD)
                      </span>
                      <p className="text-xs text-slate-300">
                        I am non-ST (General/OBC/SC/Other) but our family has lived in and depended on this forest.
                      </p>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Residency Duration */}
              {wizardStep === 2 && (
                <div className="space-y-4 max-w-2xl mx-auto">
                  <h3 className="text-base sm:text-lg font-bold text-white text-center">
                    Question 2: How long has your family occupied or resided in this forest land?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => {
                        setWizardResidency(wizardCategory === 'ST' ? 'BEFORE_2005' : '75_YEARS');
                        setWizardStep(3);
                      }}
                      className="p-4 bg-slate-950 hover:bg-blue-950 border border-slate-800 hover:border-blue-400 rounded-2xl text-left space-y-1 transition-all cursor-pointer"
                    >
                      <span className="font-extrabold text-sm text-emerald-400 block">
                        {wizardCategory === 'ST' ? '📅 Before 13th December 2005' : '⏳ 3 Generations (75+ Years, since 1930)'}
                      </span>
                      <p className="text-xs text-slate-300">
                        {wizardCategory === 'ST'
                          ? 'Occupied and depended on forest land prior to 13 December 2005.'
                          : 'Resided in forest area for at least 75 years and occupied land before 13 Dec 2005.'}
                      </p>
                    </button>

                    <button
                      onClick={() => {
                        setWizardResidency('RECENT');
                        setWizardStep(3);
                      }}
                      className="p-4 bg-slate-950 hover:bg-rose-950 border border-slate-800 hover:border-rose-400 rounded-2xl text-left space-y-1 transition-all cursor-pointer"
                    >
                      <span className="font-extrabold text-sm text-rose-400 block">
                        ❌ Settled after 13th December 2005
                      </span>
                      <p className="text-xs text-slate-300">
                        Land occupation or settlement started after 13th December 2005.
                      </p>
                    </button>
                  </div>
                  <div className="text-center">
                    <button
                      onClick={() => setWizardStep(1)}
                      className="text-xs text-slate-400 hover:text-white underline"
                    >
                      ← Back to Step 1
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Nature of Right Needed */}
              {wizardStep === 3 && (
                <div className="space-y-4 max-w-3xl mx-auto">
                  <h3 className="text-base sm:text-lg font-bold text-white text-center">
                    Question 3: What type of forest right are you seeking?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      onClick={() => setWizardNeed('INDIVIDUAL_CULTIVATION')}
                      className={`p-4 bg-slate-950 border rounded-2xl text-left space-y-1 transition-all cursor-pointer ${
                        wizardNeed === 'INDIVIDUAL_CULTIVATION'
                          ? 'border-emerald-400 bg-emerald-950/40 ring-2 ring-emerald-400/40'
                          : 'border-slate-800 hover:border-blue-400'
                      }`}
                    >
                      <span className="font-extrabold text-sm text-emerald-300 block">
                        🏡 Individual Land Patta
                      </span>
                      <p className="text-xs text-slate-300">
                        For personal residence (house) and agricultural farming land (up to 4 Ha).
                      </p>
                    </button>

                    <button
                      onClick={() => setWizardNeed('COMMUNITY_MFP_GRAZING')}
                      className={`p-4 bg-slate-950 border rounded-2xl text-left space-y-1 transition-all cursor-pointer ${
                        wizardNeed === 'COMMUNITY_MFP_GRAZING'
                          ? 'border-teal-400 bg-teal-950/40 ring-2 ring-teal-400/40'
                          : 'border-slate-800 hover:border-blue-400'
                      }`}
                    >
                      <span className="font-extrabold text-sm text-teal-300 block">
                        👥 Village Community Rights
                      </span>
                      <p className="text-xs text-slate-300">
                        Nistar fuelwood, minor forest produce (MFP), grazing, fishing, or habitat rights.
                      </p>
                    </button>

                    <button
                      onClick={() => setWizardNeed('CFR_CONSERVATION')}
                      className={`p-4 bg-slate-950 border rounded-2xl text-left space-y-1 transition-all cursor-pointer ${
                        wizardNeed === 'CFR_CONSERVATION'
                          ? 'border-blue-400 bg-blue-950/40 ring-2 ring-blue-400/40'
                          : 'border-slate-800 hover:border-blue-400'
                      }`}
                    >
                      <span className="font-extrabold text-sm text-blue-300 block">
                        🌲 Community Forest Resource (CFR)
                      </span>
                      <p className="text-xs text-slate-300">
                        Gram Sabha forest governance, protection, and management over traditional customary forest.
                      </p>
                    </button>
                  </div>

                  {/* Result Box */}
                  {wizardNeed && (
                    <div className="bg-slate-950 p-5 rounded-2xl border-2 border-emerald-400 space-y-3 mt-4 animate-in fade-in">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        <h4 className="font-extrabold text-base text-white">
                          Wizard Recommendation & Prescribed Form
                        </h4>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                        <div>
                          <span className="font-bold text-slate-400">Claimant Status:</span>{' '}
                          <span className="text-emerald-300 font-bold">
                            {wizardCategory === 'ST' ? 'Forest Dwelling ST (FDST)' : 'Other Traditional Forest Dweller (OTFD)'}
                          </span>
                        </div>
                        <div>
                          <span className="font-bold text-slate-400">Prescribed Claim Form:</span>{' '}
                          <span className="text-white font-extrabold px-2 py-0.5 rounded bg-emerald-600 font-mono">
                            {wizardNeed === 'INDIVIDUAL_CULTIVATION'
                              ? 'FORM A (IFR)'
                              : wizardNeed === 'COMMUNITY_MFP_GRAZING'
                              ? 'FORM B (CR)'
                              : 'FORM C (CFR)'}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed">
                        {wizardNeed === 'INDIVIDUAL_CULTIVATION'
                          ? 'You are eligible to file Form A for your house and agricultural land (up to 4.00 Ha ceiling). Title Deed will be issued jointly in the name of both spouses.'
                          : wizardNeed === 'COMMUNITY_MFP_GRAZING'
                          ? 'The Gram Sabha / community should file Form B for collective customary rights (Nistar, MFP collection & sale, pastoralist grazing corridors).'
                          : 'The Gram Sabha should file Form C for Community Forest Resource (CFR) rights under Section 3(1)(i) and form its CFR Management Committee under Rule 4(1)(e).'}
                      </p>

                      {onNavigateToForm && (
                        <button
                          onClick={() =>
                            onNavigateToForm(
                              wizardNeed === 'INDIVIDUAL_CULTIVATION'
                                ? 'FORM_A'
                                : wizardNeed === 'COMMUNITY_MFP_GRAZING'
                                ? 'FORM_B'
                                : 'FORM_C'
                            )
                          }
                          className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01]"
                        >
                          <FilePlus className="w-4 h-4" />
                          <span>Open Recommended Form in Editor</span>
                        </button>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => setWizardStep(2)}
                      className="text-xs text-slate-400 hover:text-white underline"
                    >
                      ← Back to Step 2
                    </button>
                    <button
                      onClick={() => {
                        setWizardStep(1);
                        setWizardCategory(null);
                        setWizardResidency(null);
                        setWizardNeed(null);
                      }}
                      className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Wizard</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB: SAVED BOOKMARKS */}
        {/* ========================================================================= */}
        {activeTab === 'saved' && (
          <section id="section-saved-bookmarks" className="space-y-4">
            <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
                  <Bookmark className="w-6 h-6 text-amber-400 fill-amber-400" />
                  <span>Saved Bookmarks & Field References ({savedItemIds.length})</span>
                </h2>
                <p className="text-xs text-slate-400">
                  Quick access to statutory sections, FAQs, and glossary terms you have pinned for field reference.
                </p>
              </div>

              {savedItemIds.length > 0 && (
                <button
                  onClick={() => setSavedItemIds([])}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-rose-300 border border-slate-700 text-xs font-bold cursor-pointer"
                >
                  Clear All Saved
                </button>
              )}
            </div>

            {savedItemIds.length === 0 ? (
              <div className="text-center py-12 bg-slate-900/50 rounded-2xl border border-slate-800 space-y-2">
                <Bookmark className="w-8 h-8 text-slate-600 mx-auto" />
                <h4 className="font-bold text-white text-sm">No saved articles yet</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Click the bookmark icon (⭐) on any Section 3(1) FAQ, Legal Glossary term, or Statutory section to save it here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {savedItemIds.map((id) => {
                  // Look up in Section 3(1) FAQs, General FAQs, Sections, or Glossary
                  const faq = ALL_COMBINED_FAQS.find((f) => f.id === id);
                  const glossary = FRA_LEGAL_GLOSSARY.find((g) => g.id === id);
                  const section = FRA_SECTIONS_DATA.find((s) => s.id === id);

                  if (faq) {
                    return (
                      <div
                        key={id}
                        className="bg-slate-900 border border-emerald-500/50 rounded-2xl p-4 space-y-2 shadow-md"
                      >
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold text-[11px]">
                            FAQ Bookmark
                          </span>
                          <button
                            onClick={() => toggleBookmark(id)}
                            className="text-amber-400 hover:text-rose-400 p-1"
                            title="Remove bookmark"
                          >
                            <Bookmark className="w-4 h-4 fill-amber-400" />
                          </button>
                        </div>
                        <h4 className="font-bold text-white text-sm sm:text-base">
                          {faq.question[lang] || faq.question.en}
                        </h4>
                        <p className="text-xs text-slate-300 whitespace-pre-line leading-relaxed">
                          {faq.answer[lang] || faq.answer.en}
                        </p>
                      </div>
                    );
                  }

                  if (glossary) {
                    return (
                      <div
                        key={id}
                        className="bg-slate-900 border border-teal-500/50 rounded-2xl p-4 space-y-2 shadow-md"
                      >
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-0.5 rounded bg-teal-500/20 text-teal-300 font-bold text-[11px]">
                            Glossary ({glossary.statutoryReference})
                          </span>
                          <button
                            onClick={() => toggleBookmark(id)}
                            className="text-amber-400 hover:text-rose-400 p-1"
                            title="Remove bookmark"
                          >
                            <Bookmark className="w-4 h-4 fill-amber-400" />
                          </button>
                        </div>
                        <h4 className="font-bold text-white text-base">
                          {glossary.term[lang] || glossary.term.en}
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {glossary.definition[lang] || glossary.definition.en}
                        </p>
                      </div>
                    );
                  }

                  if (section) {
                    return (
                      <div
                        key={id}
                        className="bg-slate-900 border border-blue-500/50 rounded-2xl p-4 space-y-2 shadow-md"
                      >
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold text-[11px]">
                            {section.sectionNumber}
                          </span>
                          <button
                            onClick={() => toggleBookmark(id)}
                            className="text-amber-400 hover:text-rose-400 p-1"
                            title="Remove bookmark"
                          >
                            <Bookmark className="w-4 h-4 fill-amber-400" />
                          </button>
                        </div>
                        <h4 className="font-bold text-white text-base">
                          {section.title[lang] || section.title.en}
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {section.simplifiedExplanation[lang] || section.simplifiedExplanation.en}
                        </p>
                      </div>
                    );
                  }

                  return null;
                })}
              </div>
            )}
          </section>
        )}

        {/* ========================================================================= */}
        {/* SECTION 1: ABOUT THE ACT & ELIGIBILITY */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'about') && (
          <section id="section-about-fra" className="space-y-4 scroll-mt-20">
            <div className="border-b border-slate-800 pb-2">
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <Info className="w-5 h-5 text-emerald-400" />
                <span>
                  {lang === 'hi'
                    ? '1. अधिनियम की पृष्ठभूमि एवं पात्रता शर्तें'
                    : '1. About the Forest Rights Act & Statutory Eligibility'}
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3.5 shadow-md">
                <h3 className="font-bold text-sm text-emerald-300 flex items-center gap-2">
                  <Trees className="w-4 h-4" />
                  <span>Statutory Purpose & Historical Background</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {aboutData.whatIsFra}
                </p>
                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800/80 space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Core Objective:
                  </span>
                  <p className="text-xs text-slate-200 font-medium leading-relaxed">
                    {aboutData.purpose}
                  </p>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed italic border-l-2 border-emerald-500 pl-3">
                  "{aboutData.historicalInjustice}"
                </p>
              </div>

              {/* Who can claim cards */}
              <div className="space-y-3">
                {/* FDST Card */}
                <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl p-4 space-y-2 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold font-mono">
                      Category 1
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Section 2(o)</span>
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-white">
                    {aboutData.whoCanClaim.fdst.title}
                  </h4>
                  <ul className="text-xs text-slate-300 space-y-1">
                    {aboutData.whoCanClaim.fdst.criteria.map((c, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <Check className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* OTFD Card */}
                <div className="bg-slate-900 border border-teal-500/40 rounded-2xl p-4 space-y-2 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 text-[10px] font-bold font-mono">
                      Category 2
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">75 Years Rule</span>
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-white">
                    {aboutData.whoCanClaim.otfd.title}
                  </h4>
                  <ul className="text-xs text-slate-300 space-y-1">
                    {aboutData.whoCanClaim.otfd.criteria.map((c, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <Check className="w-3 h-3 text-teal-400 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* SECTION 2: STATUTORY SECTIONS ACCORDION */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'sections') && (
          <section id="section-statutory-sections" className="space-y-4 scroll-mt-20">
            <div className="border-b border-slate-800 pb-2 flex items-center justify-between">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                  <Scale className="w-5 h-5 text-emerald-400" />
                  <span>
                    {lang === 'hi'
                      ? '2. प्रमुख धाराएं एवं कानूनी अधिकार सूची'
                      : '2. Section-wise Statutory & Legal Rights Breakdown'}
                  </span>
                </h2>
                <p className="text-xs text-slate-400">
                  Direct statutory text and plain-language explanations of Section 3(1)(a) through (m), Section 3(2), Section 4(5), Section 5, and Section 6.
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-bold hidden sm:inline-block">
                {filteredSections.length} Sections
              </span>
            </div>

            <div className="space-y-3">
              {filteredSections.map((sec) => {
                const isExpanded = expandedSectionId === sec.id;
                const isSaved = savedItemIds.includes(sec.id);
                const titleText = sec.title[lang] || sec.title.en;
                const lawText = sec.officialLawText[lang] || sec.officialLawText.en;
                const simpleText = sec.simplifiedExplanation[lang] || sec.simplifiedExplanation.en;

                return (
                  <div
                    key={sec.id}
                    className={`${themeCardBg} rounded-2xl overflow-hidden transition-all duration-200 shadow-md ${
                      isExpanded ? 'border-emerald-500/70 ring-1 ring-emerald-400/40' : 'hover:border-slate-700'
                    }`}
                  >
                    <div className="p-4 flex items-center justify-between gap-3">
                      <button
                        onClick={() => setExpandedSectionId(isExpanded ? null : sec.id)}
                        className="flex-1 text-left flex items-center gap-3 cursor-pointer select-none"
                      >
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-mono font-extrabold text-xs shrink-0">
                          {sec.sectionNumber}
                        </span>
                        <div>
                          <h3 className="font-bold text-sm sm:text-base text-white">
                            {renderHighlightedText(titleText)}
                          </h3>
                        </div>
                      </button>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => handleReadAloud(`${sec.sectionNumber}: ${titleText}. ${simpleText}`, sec.id)}
                          className={`p-2 rounded-lg ${
                            speakingTextId === sec.id ? 'bg-emerald-500 text-slate-950' : 'bg-slate-950 text-slate-400 hover:text-white'
                          }`}
                          title="Listen"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => toggleBookmark(sec.id)}
                          className={`p-2 rounded-lg ${isSaved ? 'text-amber-400' : 'text-slate-400 hover:text-amber-300'}`}
                          title={isSaved ? 'Saved' : 'Save bookmark'}
                        >
                          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-400' : ''}`} />
                        </button>
                        <button
                          onClick={() => setExpandedSectionId(isExpanded ? null : sec.id)}
                          className="p-2 text-slate-400 cursor-pointer"
                        >
                          {isExpanded ? <ChevronDown className="w-4 h-4 text-emerald-400" /> : <ChevronRight className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="p-4 border-t border-slate-800/80 bg-slate-950/60 space-y-3">
                        <div>
                          <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                            Simplified Operational Meaning:
                          </span>
                          <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed">
                            {renderHighlightedText(simpleText)}
                          </p>
                        </div>

                        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400 font-serif italic leading-relaxed">
                          <span className="font-sans font-bold text-slate-500 text-[10px] block not-italic uppercase mb-0.5">
                            Official Statutory Text:
                          </span>
                          "{renderHighlightedText(lawText)}"
                        </div>

                        <div>
                          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                            Key Statutory Highlights:
                          </span>
                          <ul className="text-xs text-slate-300 space-y-1 mt-1">
                            {(sec.keyPoints[lang] || sec.keyPoints.en).map((kp, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <Check className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                                <span>{kp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* SECTION 3: STEP-BY-STEP PROCESS & AUTHORITIES TIMELINE */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'timeline') && (
          <section id="section-timeline-process" className="space-y-4 scroll-mt-20">
            <div className="border-b border-slate-800 pb-2">
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-400" />
                <span>
                  {lang === 'hi'
                    ? '3. दावा प्रक्रिया एवं प्राधिकारियों के दायित्व (Gram Sabha to DLC)'
                    : '3. Step-by-Step Claim Recognition Roadmap & Authority Hierarchy'}
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {FRA_TIMELINE_STEPS.map((step) => {
                const authorityText = step.authority[lang] || step.authority.en;
                const roleText = step.roleTitle[lang] || step.roleTitle.en;
                const compText = step.composition[lang] || step.composition.en;
                const dutiesList = step.duties[lang] || step.duties.en;

                return (
                  <div
                    key={step.stepNumber}
                    className={`${themeCardBg} rounded-2xl p-4 space-y-3 flex flex-col justify-between shadow-md border border-slate-800 hover:border-slate-700`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 font-extrabold text-xs flex items-center justify-center font-mono">
                          {step.stepNumber}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {step.statutoryRule}
                        </span>
                      </div>

                      <h3 className="font-bold text-sm sm:text-base text-white">
                        {authorityText}
                      </h3>
                      <p className="text-xs text-emerald-300 font-medium">
                        {roleText}
                      </p>

                      <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 text-[11px] text-slate-300 space-y-0.5">
                        <span className="font-bold text-slate-400">Composition:</span>
                        <p>{compText}</p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Core Duties:</span>
                        <ul className="text-xs text-slate-300 space-y-1">
                          {dutiesList.slice(0, 3).map((d, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <Check className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-800/80 text-[10px] text-slate-400 font-mono">
                      Duration: {step.duration[lang] || step.duration.en}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* SECTION 4: PRESCRIBED FORMS (A, B, C) */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'forms') && (
          <section id="section-prescribed-forms" className="space-y-4 scroll-mt-20">
            <div className="border-b border-slate-800 pb-2">
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-400" />
                <span>
                  {lang === 'hi'
                    ? '4. विहित दावा प्रपत्र (Form A, Form B, Form C)'
                    : '4. Prescribed Statutory Claim Forms (Forms A, B & C Guide)'}
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Form A */}
              <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl p-5 space-y-3 flex flex-col justify-between shadow-md">
                <div className="space-y-2">
                  <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono font-bold text-xs">
                    FORM A (IFR)
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-white">
                    {formsData.formA.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {formsData.formA.desc}
                  </p>
                </div>
                {onNavigateToForm && (
                  <button
                    onClick={() => onNavigateToForm('FORM_A')}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <FilePlus className="w-4 h-4" />
                    <span>{formsData.formA.cta}</span>
                  </button>
                )}
              </div>

              {/* Form B */}
              <div className="bg-slate-900 border border-teal-500/40 rounded-2xl p-5 space-y-3 flex flex-col justify-between shadow-md">
                <div className="space-y-2">
                  <span className="px-2.5 py-0.5 rounded bg-teal-500/20 text-teal-300 font-mono font-bold text-xs">
                    FORM B (CR)
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-white">
                    {formsData.formB.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {formsData.formB.desc}
                  </p>
                </div>
                {onNavigateToForm && (
                  <button
                    onClick={() => onNavigateToForm('FORM_B')}
                    className="w-full py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <FilePlus className="w-4 h-4" />
                    <span>{formsData.formB.cta}</span>
                  </button>
                )}
              </div>

              {/* Form C */}
              <div className="bg-slate-900 border border-blue-500/40 rounded-2xl p-5 space-y-3 flex flex-col justify-between shadow-md">
                <div className="space-y-2">
                  <span className="px-2.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono font-bold text-xs">
                    FORM C (CFR)
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-white">
                    {formsData.formC.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {formsData.formC.desc}
                  </p>
                </div>
                {onNavigateToForm && (
                  <button
                    onClick={() => onNavigateToForm('FORM_C')}
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <FilePlus className="w-4 h-4" />
                    <span>{formsData.formC.cta}</span>
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* SECTION 5: EVIDENCE & PROOFS (RULE 13) */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'evidence') && (
          <section id="section-evidence-rule-13" className="space-y-4 scroll-mt-20">
            <div className="border-b border-slate-800 pb-2">
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-emerald-400" />
                <span>
                  {lang === 'hi'
                    ? '5. साक्ष्य एवं दस्तावेज (नियम 13 - मान्य प्रमाण सूची)'
                    : '5. Evidence & Documents (Permissible Proofs under Rule 13)'}
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Rule 13 of FRA Rules specifies that claimants must submit at least TWO pieces of evidence from any permissible category.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2">
                <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold text-xs">1</span>
                <h4 className="font-bold text-sm text-white">Government Records</h4>
                <p className="text-xs text-slate-300">Voter ID list, Ration card, Census records, Jamabandi, Khasra, Forest fine slips (POR/Challan).</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2">
                <span className="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold text-xs">2</span>
                <h4 className="font-bold text-sm text-white">Physical & Field Proofs</h4>
                <p className="text-xs text-slate-300">Residential houses, cattle sheds, agricultural bunds (Medh), wells, burial grounds, sacred groves.</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2">
                <span className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center font-bold text-xs">3</span>
                <h4 className="font-bold text-sm text-white">Traditional & Elder Witness</h4>
                <p className="text-xs text-slate-300">Statements of village elders, genealogies tracing 3 generations, traditional headman statements.</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2">
                <span className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-300 flex items-center justify-center font-bold text-xs">4</span>
                <h4 className="font-bold text-sm text-white">Judicial & Lease Records</h4>
                <p className="text-xs text-slate-300">Past court stay orders, temporary leases, Tree Pattas, Bhoodan grants, administrative enquiry reports.</p>
              </div>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* SECTION 6: GENERAL FAQS */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'faq') && (
          <section id="section-general-faqs" className="space-y-4 scroll-mt-20">
            <div className="border-b border-slate-800 pb-2 flex items-center justify-between">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-emerald-400" />
                  <span>
                    {lang === 'hi'
                      ? '6. सामान्य प्रश्नोत्तरी (General FAQs)'
                      : '6. General Operational FAQs'}
                  </span>
                </h2>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-bold">
                {filteredGeneralFaqs.length} Answers
              </span>
            </div>

            <div className="space-y-2.5">
              {filteredGeneralFaqs.map((faq) => {
                const isExpanded = expandedFaqId === faq.id;
                const isSaved = savedItemIds.includes(faq.id);
                return (
                  <div
                    key={faq.id}
                    className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition-all"
                  >
                    <div className="p-3.5 sm:p-4 flex items-center justify-between gap-3">
                      <button
                        onClick={() => setExpandedFaqId(isExpanded ? null : faq.id)}
                        className="flex-1 text-left font-bold text-xs sm:text-sm text-white cursor-pointer select-none"
                      >
                        {faq.question[lang] || faq.question.en}
                      </button>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => toggleBookmark(faq.id)}
                          className={`p-1.5 rounded-md ${isSaved ? 'text-amber-400' : 'text-slate-400 hover:text-amber-300'}`}
                          title="Bookmark"
                        >
                          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-400' : ''}`} />
                        </button>
                        <button
                          onClick={() => setExpandedFaqId(isExpanded ? null : faq.id)}
                          className="text-slate-400"
                        >
                          {isExpanded ? <ChevronDown className="w-4 h-4 text-emerald-400" /> : <ChevronRight className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="p-4 border-t border-slate-800 bg-slate-950/70 text-xs sm:text-sm text-slate-300 whitespace-pre-line leading-relaxed">
                        {faq.answer[lang] || faq.answer.en}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* SECTION 7: OFFICIAL MOTA GAZETTE REPOSITORY */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'official_docs') && (
          <section id="section-official-docs" className="space-y-4 scroll-mt-20">
            <div className="border-b border-slate-800 pb-2">
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <ExternalLink className="w-5 h-5 text-emerald-400" />
                <span>
                  {lang === 'hi'
                    ? '7. आधिकारिक दस्तावेज एवं राजपत्र (Official MoTA Documents)'
                    : '7. Official FRA Documents & Ministry of Tribal Affairs Repository'}
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2.5 flex flex-col justify-between hover:border-slate-700 transition-all"
                >
                  <div className="space-y-1.5">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono font-bold text-[10px]">
                      {doc.fileType}
                    </span>
                    <h3 className="font-bold text-sm text-white leading-tight">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {doc.description}
                    </p>
                    <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 text-[10px] text-slate-400 font-mono">
                      <div><span className="text-slate-500">Gazette:</span> {doc.gazetteRef}</div>
                      <div><span className="text-slate-500">Issued:</span> {doc.issuedBy}</div>
                    </div>
                  </div>

                  <a
                    href={doc.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2 bg-slate-800 hover:bg-emerald-700 text-emerald-300 hover:text-white font-bold text-xs rounded-xl border border-slate-700 flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>View MoTA Official Document</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>

            {/* Ministry footer card */}
            <div className="bg-gradient-to-r from-emerald-950/60 to-slate-900 border border-emerald-800/40 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">
                    Ministry of Tribal Affairs, Government of India
                  </h4>
                  <p className="text-slate-300 text-xs">
                    Official FRA National Portal: <code className="text-emerald-300">tribal.nic.in</code> / <code className="text-emerald-300">fra.org.in</code>
                  </p>
                </div>
              </div>

              <a
                href="https://tribal.nic.in/FRA.aspx"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-colors shrink-0"
              >
                <span>Visit MoTA Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

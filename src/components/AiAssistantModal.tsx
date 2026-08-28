import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  FileSearch,
  Wand2,
  FileCheck2,
  Send,
  Loader2,
  X,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  ArrowRight,
  BookOpen,
  HelpCircle,
  Scale,
  Languages,
} from 'lucide-react';
import { FormType } from '../types';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentFormType: FormType;
  currentLanguage: 'en' | 'hi' | 'ur';
  onApplyExtractedFields?: (formType: FormType, fields: any) => void;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  isOpen,
  onClose,
  currentFormType,
  currentLanguage,
  onApplyExtractedFields,
}) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'autofill' | 'evidence' | 'resolution'>('chat');

  // Chat State
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content:
        currentLanguage === 'hi'
          ? 'नमस्ते! मैं वन अधिकार अधिनियम 2006 (FRA 2006) का AI विधिक मार्गदर्शक हूँ। आप मुझसे Form A (व्यक्तिगत), Form B (सामुदायिक), Form C (CFR), पात्रता नियम, 75 वर्ष साक्ष्य, या ग्राम सभा प्रक्रिया के बारे में कोई भी प्रश्न पूछ सकते हैं।'
          : currentLanguage === 'ur'
          ? 'السلام علیکم! میں فاریسٹ رائٹس ایکٹ (FRA 2006) کا AI قانونی مشیر ہوں۔ آپ فارم A، فارم B، فارم C، اہلیت اور ثبوت کے بارے میں سوالات پوچھ سکتے ہیں۔'
          : 'Hello! I am your Statutory AI Legal & Rights Advisor for the Forest Rights Act (FRA 2006). Ask me anything about Form A (IFR), Form B (CR), Form C (CFR), OTFD 75-year evidence, Gram Sabha quorums, or appeal timelines.',
    },
  ]);
  const [userInput, setUserInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  // AutoFill State
  const [rawClaimText, setRawClaimText] = useState('');
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedData, setExtractedData] = useState<any>(null);
  const [isApplied, setIsApplied] = useState(false);

  // Evidence Evaluator State
  const [evalCategory, setEvalCategory] = useState<'ST' | 'OTFD'>('ST');
  const [evidenceInput, setEvidenceInput] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evalResult, setEvalResult] = useState<any>(null);

  // Resolution Drafter State
  const [resolutionClaimant, setResolutionClaimant] = useState('');
  const [resolutionVillage, setResolutionVillage] = useState('');
  const [resolutionArea, setResolutionArea] = useState('');
  const [isDrafting, setIsDrafting] = useState(false);
  const [draftedText, setDraftedText] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Handle Send Chat
  const handleSendChat = async (queryText?: string) => {
    const textToSend = queryText || userInput;
    if (!textToSend.trim() || isChatLoading) return;

    const newMessages = [...chatMessages, { role: 'user' as const, content: textToSend }];
    setChatMessages(newMessages);
    if (!queryText) setUserInput('');
    setIsChatLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages,
          userQuery: textToSend,
          language: currentLanguage,
        }),
      });
      const data = await res.json();
      if (data.success && data.reply) {
        setChatMessages([...newMessages, { role: 'assistant', content: data.reply }]);
      } else {
        setChatMessages([
          ...newMessages,
          {
            role: 'assistant',
            content: 'क्षमस्व, AI प्रतिक्रिया उत्पन्न करने में समस्या आई। कृपया पुनः प्रयास करें। (Check server connection).',
          },
        ]);
      }
    } catch (err: any) {
      setChatMessages([
        ...newMessages,
        {
          role: 'assistant',
          content: `त्रुटि (Error): ${err.message || 'AI service unavailable.'}`,
        },
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Handle Extract Claim Details
  const handleExtractClaim = async () => {
    if (!rawClaimText.trim() || isExtracting) return;
    setIsExtracting(true);
    setExtractedData(null);
    setIsApplied(false);

    try {
      const res = await fetch('/api/ai/extract-claim-fields', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawText: rawClaimText,
          targetFormType: currentFormType,
        }),
      });
      const data = await res.json();
      if (data.success && data.extracted) {
        setExtractedData(data.extracted);
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setIsExtracting(false);
    }
  };

  // Handle Apply to Editor
  const handleApplyToEditor = () => {
    if (extractedData && onApplyExtractedFields) {
      onApplyExtractedFields(currentFormType, extractedData);
      setIsApplied(true);
      setTimeout(() => {
        onClose();
      }, 800);
    }
  };

  // Handle Evidence Evaluation
  const handleEvaluateEvidence = async () => {
    if (!evidenceInput.trim() || isEvaluating) return;
    setIsEvaluating(true);
    setEvalResult(null);

    try {
      const res = await fetch('/api/ai/evaluate-evidence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: currentFormType,
          claimantCategory: evalCategory,
          evidenceList: evidenceInput.split('\n').filter((l) => l.trim()),
          claimDetails: { category: evalCategory },
          language: currentLanguage,
        }),
      });
      const data = await res.json();
      if (data.success && data.result) {
        setEvalResult(data.result);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsEvaluating(false);
    }
  };

  // Handle Resolution Drafting
  const handleDraftResolution = async () => {
    if (isDrafting) return;
    setIsDrafting(true);
    setDraftedText('');

    try {
      const res = await fetch('/api/ai/draft-resolution', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          titleType: `Gram Sabha Statutory Resolution for ${currentFormType}`,
          claimInfo: {
            claimantName: resolutionClaimant || 'Shri Ramesh Kumar',
            village: resolutionVillage || 'Mandi',
            claimedArea: resolutionArea || '2.5 Acres',
            formType: currentFormType,
          },
          language: currentLanguage,
        }),
      });
      const data = await res.json();
      if (data.success && data.resolutionText) {
        setDraftedText(data.resolutionText);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsDrafting(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Quick Prompt chips
  const quickChips = [
    { label: 'Form A पात्रता एवं 13 Dec 2005 नियम', query: 'What is the cutoff date and eligibility criteria for Form A (IFR)?' },
    { label: 'OTFD के लिए 75 साल (3 पीढ़ी) साक्ष्य नियम', query: 'What evidence is required for OTFD claimants to prove 75 years residency under Section 2(o)?' },
    { label: 'ग्राम सभा कोरम एवं महिला भागीदारी नियम', query: 'What is the mandatory Gram Sabha quorum and women representation rule for FRA?' },
    { label: 'FRC स्थल सत्यापन (Physical Verification) प्रक्रिया', query: 'Explain Rule 11 physical verification procedure by FRC with Forest and Revenue depts.' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden text-white">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 px-5 py-4 border-b border-emerald-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-lg flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  FRA Gemini AI Statutory Assistant
                </h2>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 px-2 py-0.5 rounded-full font-bold uppercase">
                  Gemini 3.7 Flash
                </span>
              </div>
              <p className="text-xs text-slate-300">
                AI विधिक सलाहकार, साक्ष्य परीक्षक एवं स्मार्ट फॉर्म असिस्टेंट (FRA 2006)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-950/90 px-4 pt-2 gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex items-center gap-2 px-3.5 py-2.5 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'chat'
                ? 'border-emerald-400 text-emerald-400 bg-emerald-950/40 rounded-t-lg'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>AI Legal Q&A (कानूनी सलाह)</span>
          </button>

          <button
            onClick={() => setActiveTab('autofill')}
            className={`flex items-center gap-2 px-3.5 py-2.5 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'autofill'
                ? 'border-emerald-400 text-emerald-400 bg-emerald-950/40 rounded-t-lg'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Wand2 className="w-4 h-4" />
            <span>Smart Auto-Fill (फॉर्म भरें)</span>
          </button>

          <button
            onClick={() => setActiveTab('evidence')}
            className={`flex items-center gap-2 px-3.5 py-2.5 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'evidence'
                ? 'border-emerald-400 text-emerald-400 bg-emerald-950/40 rounded-t-lg'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileSearch className="w-4 h-4" />
            <span>Evidence Strength (साक्ष्य जांच)</span>
          </button>

          <button
            onClick={() => setActiveTab('resolution')}
            className={`flex items-center gap-2 px-3.5 py-2.5 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'resolution'
                ? 'border-emerald-400 text-emerald-400 bg-emerald-950/40 rounded-t-lg'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Resolution Drafter (प्रस्ताव ड्राफ्ट)</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {/* 1. CHAT TAB */}
          {activeTab === 'chat' && (
            <div className="flex flex-col h-full space-y-4">
              {/* Quick Chips */}
              <div className="flex flex-wrap gap-1.5 pb-2 border-b border-slate-800">
                <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1 mr-1">
                  <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
                  त्वरित प्रश्न (Quick Questions):
                </span>
                {quickChips.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendChat(chip.query)}
                    className="text-[11px] px-2.5 py-1 bg-slate-800/80 hover:bg-emerald-900/60 border border-slate-700 hover:border-emerald-500/50 text-slate-300 hover:text-white rounded-full transition-all text-left"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              {/* Chat Message Stream */}
              <div className="flex-1 space-y-3.5 min-h-[260px] max-h-[380px] overflow-y-auto pr-1">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 ${
                      msg.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-emerald-600 text-white rounded-tr-none'
                          : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-none whitespace-pre-wrap'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                {isChatLoading && (
                  <div className="flex items-center gap-2 text-xs text-emerald-400 bg-slate-800/60 p-3 rounded-xl w-fit border border-slate-700 animate-pulse">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Gemini AI कानूनी प्रावधानों का विश्लेषण कर रहा है...</span>
                  </div>
                )}
              </div>

              {/* Input Bar */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                  placeholder="Ask any question regarding FRA 2006, eligibility, evidence, or rules in Hindi, English or Urdu..."
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                />
                <button
                  onClick={() => handleSendChat()}
                  disabled={isChatLoading || !userInput.trim()}
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Ask AI</span>
                </button>
              </div>
            </div>
          )}

          {/* 2. AUTO-FILL TAB */}
          {activeTab === 'autofill' && (
            <div className="space-y-4">
              <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-xl p-3.5 text-xs text-emerald-200">
                <strong className="text-white flex items-center gap-1.5 mb-1">
                  <Wand2 className="w-4 h-4 text-emerald-400" />
                  प्राकृतिक भाषा से स्वचालित फॉर्म डेटा एक्सट्रैक्टर (Natural Language Auto-Fill)
                </strong>
                दावेदार का नाम, गांव, तहसील, रकबा (क्षेत्रफल), साक्ष्य आदि की जानकारी अपनी भाषा में टाइप करें या पेस्ट करें। AI इसे तुरंत पहचान कर {currentFormType} के आधिकारिक फील्ड्स में बदल देगा।
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  दावे की सामान्य जानकारी (Enter Rough Claim Information):
                </label>
                <textarea
                  rows={4}
                  value={rawClaimText}
                  onChange={(e) => setRawClaimText(e.target.value)}
                  placeholder="उदा: मेरा नाम सुखदेव सिंह (ST) है, पिता बलबीर सिंह। ग्राम राजपुर, तहसील बारामूला, जिला बारामूला। मैं 2.5 एकड़ वन भूमि पर 1995 से मक्की व सरसों की खेती कर रहा हूँ। पूरब में नाला, पश्चिम में जंगल रास्ता है..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={handleExtractClaim}
                  disabled={isExtracting || !rawClaimText.trim()}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
                >
                  {isExtracting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Extracting fields...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Extract Official Fields with Gemini AI</span>
                    </>
                  )}
                </button>

                {extractedData && (
                  <button
                    onClick={handleApplyToEditor}
                    className="px-4 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    {isApplied ? <Check className="w-4 h-4 text-white" /> : <ArrowRight className="w-4 h-4" />}
                    <span>{isApplied ? 'Applied to Editor!' : 'Apply to Active Form Editor'}</span>
                  </button>
                )}
              </div>

              {/* Extracted JSON Preview */}
              {extractedData && (
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      सफलतापूर्वक पहचाने गए फील्ड्स (Extracted Particulars):
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Target: {currentFormType}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    {Object.entries(extractedData).map(([key, val]) => (
                      <div key={key} className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                        <span className="text-[10px] text-slate-400 block font-mono uppercase">{key}</span>
                        <span className="font-semibold text-white">
                          {typeof val === 'object' ? JSON.stringify(val) : String(val || 'N/A')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3. EVIDENCE EVALUATOR TAB */}
          {activeTab === 'evidence' && (
            <div className="space-y-4">
              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300">
                <strong className="text-white block mb-1">
                  Rule 12 & 12A Statutory Evidence Strength Evaluator
                </strong>
                वन अधिकार नियम 12 के तहत दावे के साथ संलग्न किए जा रहे साक्ष्यों की कानूनी मजबूती जांचें।
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Claimant Category (दावेदार श्रेणी):
                  </label>
                  <select
                    value={evalCategory}
                    onChange={(e) => setEvalCategory(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="ST">Scheduled Tribe (ST / अनुसूचित जनजाति)</option>
                    <option value="OTFD">Other Traditional Forest Dweller (OTFD - 75 Years Residency)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Target Form:
                  </label>
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-emerald-400 font-bold">
                    {currentFormType} (Active Form)
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  संलग्न साक्ष्यों की सूची (List of Evidence Items - one per line):
                </label>
                <textarea
                  rows={4}
                  value={evidenceInput}
                  onChange={(e) => setEvidenceInput(e.target.value)}
                  placeholder="उदा:&#10;1. 1998 की वन विभाग जुर्माना रसीद (Forest Fine Receipt)&#10;2. ग्राम बुजुर्गों (Elders) का लिखित शपथ पत्र&#10;3. पुराने मकान की नींव व फलदार पेड़ के अवशेष&#10;4. 2002 की मतदाता सूची में नाम"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                onClick={handleEvaluateEvidence}
                disabled={isEvaluating || !evidenceInput.trim()}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
              >
                {isEvaluating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Evaluating Evidence with Gemini AI...</span>
                  </>
                ) : (
                  <>
                    <Scale className="w-4 h-4" />
                    <span>Evaluate Statutory Evidentiary Strength</span>
                  </>
                )}
              </button>

              {/* Evaluation Results Card */}
              {evalResult && (
                <div className="bg-slate-950 border border-emerald-500/40 rounded-xl p-4 space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">Evidentiary Score</span>
                      <div className="text-xl font-bold text-emerald-400 flex items-center gap-2">
                        <span>{evalResult.score}/100</span>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                          {evalResult.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                    {evalResult.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {evalResult.strengths?.length > 0 && (
                      <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                        <strong className="text-emerald-400 flex items-center gap-1 mb-1.5 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" /> मजबूत साक्ष्य (Strengths):
                        </strong>
                        <ul className="list-disc list-inside space-y-1 text-slate-300">
                          {evalResult.strengths.map((s: string, i: number) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {evalResult.gaps?.length > 0 && (
                      <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                        <strong className="text-amber-400 flex items-center gap-1 mb-1.5 font-bold">
                          <AlertTriangle className="w-3.5 h-3.5" /> कानूनी कमियां (Potential Gaps):
                        </strong>
                        <ul className="list-disc list-inside space-y-1 text-slate-300">
                          {evalResult.gaps.map((g: string, i: number) => (
                            <li key={i}>{g}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 4. RESOLUTION DRAFTER TAB */}
          {activeTab === 'resolution' && (
            <div className="space-y-4">
              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300">
                <strong className="text-white block mb-1">
                  Gram Sabha & FRC Statutory Resolution Drafter (ग्राम सभा प्रस्ताव जनरेटर)
                </strong>
                ग्राम सभा में दावे के पारित होने का कानूनी प्रस्ताव तैयार करें।
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Claimant / Community:
                  </label>
                  <input
                    type="text"
                    value={resolutionClaimant}
                    onChange={(e) => setResolutionClaimant(e.target.value)}
                    placeholder="उदा: Shri Ramesh Kumar"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Village Name:</label>
                  <input
                    type="text"
                    value={resolutionVillage}
                    onChange={(e) => setResolutionVillage(e.target.value)}
                    placeholder="उदा: Mandi / Rajpur"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Claimed Area:</label>
                  <input
                    type="text"
                    value={resolutionArea}
                    onChange={(e) => setResolutionArea(e.target.value)}
                    placeholder="उदा: 2.5 Acres"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <button
                onClick={handleDraftResolution}
                disabled={isDrafting}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
              >
                {isDrafting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Drafting Official Resolution...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Draft Gram Sabha Statutory Resolution</span>
                  </>
                )}
              </button>

              {draftedText && (
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-emerald-400">
                      आधिकारिक ग्राम सभा प्रस्ताव (Drafted Resolution):
                    </span>
                    <button
                      onClick={() => handleCopy(draftedText)}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy Resolution'}</span>
                    </button>
                  </div>
                  <pre className="text-xs text-slate-200 whitespace-pre-wrap font-sans leading-relaxed bg-slate-900/90 p-4 rounded-xl border border-slate-800/80 max-h-[280px] overflow-y-auto">
                    {draftedText}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-950 border-t border-slate-800 px-5 py-3 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-1.5 text-[11px]">
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
            <span>FRA 2006 (Rules 2008 & 2012) Statutory Intelligence</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

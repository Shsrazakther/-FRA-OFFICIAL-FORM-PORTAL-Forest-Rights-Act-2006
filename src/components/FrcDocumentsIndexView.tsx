import React from 'react';
import { FrcLetterData, Language, DocumentIndexItem } from '../types';
import { OFFICIAL_DOCUMENTS_INDEX_ITEMS } from '../data/frcLettersData';
import { Plus, Trash2, RotateCcw, CheckSquare, Square, Edit3 } from 'lucide-react';

interface FrcDocumentsIndexEditorProps {
  letterData: FrcLetterData;
  setLetterData: React.Dispatch<React.SetStateAction<FrcLetterData>>;
  previewLanguage: Language;
}


const translations = {
  en: {
    header: 'FRA Claim – Statutory Documents Index',
    subHeader: '(As per Official Statutory Checklist – Section 3(1) & 4(1), Forest Rights Act, 2006)',
    pageBadge: 'Standard Single A4 Page Case Dossier Format (Page 1 of 1)',
    claimantName: 'Claimant Name:',
    claimRef: 'Claim Ref / Reg No:',
    fatherSpouse: 'Father / Spouse:',
    location: 'Location:',
    thSNo: 'S.N',
    thDocName: 'Document Name',
    thDesc: 'Statutory Description / Verification Purpose',
    thPageNo: 'Page No.',
    declTitle: "Claimant's Statutory Declaration & Signature Verification",
    declText: "I / We hereby solemnly affirm that all aforementioned statutory documents (S.No. 1 to {len}) are genuine, verified, and enclosed in this FRA Claim Case Dossier for title recognition under Forest Rights Act, 2006.",
    place: 'Place:',
    date: 'Submission Date:',
    mobile: 'Claimant Mobile:',
    signTitle1: 'Signature / Thumb Impression of Claimant(s)',
    signName: 'Name:',
    signSo: 'S/o, W/o:',
    signFooter1: '[ Signature / Left Thumb Impression of Claimant ]',
    signTitle2: 'FRC Official Receiving & Committee Endorsement',
    signChecked: 'Checked By:',
    signFrc: 'FRC:',
    signFooter2: '[ Signature & Official Seal of FRC Secretary / Chairperson ]',
    footer1: 'Statutory Format under Rule 11 & 12, Forest Rights Rules, 2008 (As Amended 2012)',
    footer2: 'MoTA Standard Single A4 Page Case Dossier Index (Page 1 of 1)'
  },
  hi: {
    header: 'वन अधिकार दावा - सांविधिक दस्तावेज सूची',
    subHeader: '(आधिकारिक चेकलिस्ट के अनुसार – धारा 3(1) और 4(1), वन अधिकार अधिनियम, 2006)',
    pageBadge: 'मानक एकल A4 पृष्ठ दावा पत्रावली प्रारूप (पृष्ठ 1 / 1)',
    claimantName: 'दावेदार का नाम:',
    claimRef: 'दावा / पंजीकरण क्र.:',
    fatherSpouse: 'पिता / पति:',
    location: 'स्थान / ग्राम:',
    thSNo: 'क्र.',
    thDocName: 'दस्तावेज का नाम',
    thDesc: 'सांविधिक विवरण / सत्यापन उद्देश्य',
    thPageNo: 'पृष्ठ क्र.',
    declTitle: 'दावेदार की सांविधिक घोषणा एवं हस्ताक्षर सत्यापन',
    declText: "मैं / हम सत्यनिष्ठा से घोषणा करते हैं कि उपर्युक्त सभी सांविधिक दस्तावेज (क्र. 1 से {len}) वास्तविक एवं सत्यापित हैं और वन अधिकार अधिनियम, 2006 के तहत अधिकार मान्यता हेतु इस दावा पत्रावली में संलग्न हैं।",
    place: 'स्थान:',
    date: 'प्रस्तुति दिनांक:',
    mobile: 'दावेदार का मोबाइल:',
    signTitle1: 'दावेदार(ओं) के हस्ताक्षर / अंगूठे का निशान',
    signName: 'नाम:',
    signSo: 'पुत्र/पत्नी:',
    signFooter1: '[ दावेदार के हस्ताक्षर / बाएं अंगूठे का निशान ]',
    signTitle2: 'FRC आधिकारिक प्राप्ति एवं समिति पृष्ठांकन',
    signChecked: 'जांचकर्ता:',
    signFrc: 'FRC (समिति):',
    signFooter2: '[ FRC सचिव / अध्यक्ष के हस्ताक्षर एवं आधिकारिक मुहर ]',
    footer1: 'वन अधिकार नियम, 2008 (यथा संशोधित 2012) के नियम 11 और 12 के तहत सांविधिक प्रारूप',
    footer2: 'MoTA मानक एकल A4 पृष्ठ दावा पत्रावली (पृष्ठ 1 / 1)'
  },
  ur: {
    header: 'فارسٹ رائٹس دعویٰ - قانونی دستاویزات کی فہرست',
    subHeader: '(سرکاری چیک لسٹ کے مطابق - دفعہ 3(1) اور 4(1)، فارسٹ رائٹس ایکٹ، 2006)',
    pageBadge: 'معیاری سنگل A4 صفحہ دعویٰ ڈوزیئر فارمیٹ (صفحہ 1 از 1)',
    claimantName: 'دعویدار کا نام:',
    claimRef: 'دعویٰ ریفری / رجسٹریشن نمبر:',
    fatherSpouse: 'والد / شریک حیات:',
    location: 'مقام:',
    thSNo: 'نمبر',
    thDocName: 'دستاویز کا نام',
    thDesc: 'قانونی تفصیل / تصدیق کا مقصد',
    thPageNo: 'صفحہ نمبر',
    declTitle: 'دعویدار کا حلف نامہ اور دستخط کی تصدیق',
    declText: "میں / ہم حلفیہ بیان کرتے ہیں کہ تمام مذکورہ بالا قانونی دستاویزات (نمبر 1 سے {len}) اصلی اور تصدیق شدہ ہیں اور فارسٹ رائٹس ایکٹ 2006 کے تحت حقوق کی منظوری کے لیے اس دعویٰ ڈوزیئر میں منسلک ہیں۔",
    place: 'مقام:',
    date: 'جمع کرانے کی تاریخ:',
    mobile: 'دعویدار کا موبائل:',
    signTitle1: 'دعویدار (ان) کے دستخط / انگوٹھے کا نشان',
    signName: 'نام:',
    signSo: 'ولد/زوجہ:',
    signFooter1: '[ دعویدار کے دستخط / بائیں انگوٹھے کا نشان ]',
    signTitle2: 'FRC سرکاری وصولی اور کمیٹی کی توثیق',
    signChecked: 'چیک کنندہ:',
    signFrc: 'FRC:',
    signFooter2: '[ FRC سیکرٹری / چیئرپرسن کے دستخط اور سرکاری مہر ]',
    footer1: 'فارسٹ رائٹس رولز، 2008 (ترمیم شدہ 2012) کے قاعدہ 11 اور 12 کے تحت قانونی شکل',
    footer2: 'MoTA معیاری سنگل A4 صفحہ ڈوزیئر (صفحہ 1 از 1)'
  }
};

export const FrcDocumentsIndexEditor: React.FC<FrcDocumentsIndexEditorProps> = ({
  letterData,
  setLetterData,
  previewLanguage
}) => {
  const items = letterData.documentsIndexItems || OFFICIAL_DOCUMENTS_INDEX_ITEMS;
  const isRtl = previewLanguage === 'ur';
  const t = translations[previewLanguage] || translations.en;


  const handleUpdateItem = (index: number, field: keyof DocumentIndexItem, val: any) => {
    const next = [...items];
    next[index] = { ...next[index], [field]: val };
    setLetterData(prev => ({ ...prev, documentsIndexItems: next }));
  };

  const handleAddItem = () => {
    const next = [
      ...items,
      {
        sNo: items.length + 1,
        documentName: 'Additional Supporting Document',
        description: 'Specify details and nature of the enclosed supporting proof.',
        pageNo: `${items.length + 1}`,
        isAttached: true
      }
    ];
    setLetterData(prev => ({ ...prev, documentsIndexItems: next }));
  };

  const handleRemoveItem = (index: number) => {
    const next = items.filter((_, idx) => idx !== index).map((item, idx) => ({ ...item, sNo: idx + 1 }));
    setLetterData(prev => ({ ...prev, documentsIndexItems: next }));
  };

  const handleResetDefaultItems = () => {
    setLetterData(prev => ({
      ...prev,
      documentsIndexItems: OFFICIAL_DOCUMENTS_INDEX_ITEMS
    }));
  };

  return (
    <div className="space-y-4">
      {/* Claimant & Submission Details Header */}
      <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-3.5 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
            <Edit3 className="w-3.5 h-3.5" />
            <span>Claimant & Signature Info (दावेदार व हस्ताक्षर विवरण)</span>
          </h4>
          <span className="text-[10px] text-slate-400">Statutory Index</span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Claimant Name (दावेदार का नाम):</label>
            <input
              type="text"
              value={letterData.claimantName || ''}
              onChange={e => setLetterData(prev => ({ ...prev, claimantName: e.target.value }))}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
              placeholder="e.g. Ramu Ram Kamar"
            />
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Father / Spouse Name (पिता/पति):</label>
            <input
              type="text"
              value={letterData.claimantFatherName || letterData.claimantSpouseOrFather || ''}
              onChange={e => setLetterData(prev => ({ ...prev, claimantFatherName: e.target.value, claimantSpouseOrFather: e.target.value }))}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
              placeholder="e.g. Late Sukhram Kamar"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Mobile / Phone No. (मोबाइल):</label>
            <input
              type="text"
              value={letterData.claimantPhone || ''}
              onChange={e => setLetterData(prev => ({ ...prev, claimantPhone: e.target.value }))}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
              placeholder="e.g. 9876543210"
            />
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Claim Ref / Reg No. (पंजीयन सं.):</label>
            <input
              type="text"
              value={letterData.claimRefNo || ''}
              onChange={e => setLetterData(prev => ({ ...prev, claimRefNo: e.target.value }))}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
              placeholder="e.g. FRA-2026-A-0042"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Submission Place (स्थान):</label>
            <input
              type="text"
              value={letterData.village || letterData.gramPanchayat || ''}
              onChange={e => setLetterData(prev => ({ ...prev, village: e.target.value }))}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
              placeholder="e.g. Birgudi"
            />
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Submission Date (दिनांक):</label>
            <input
              type="date"
              value={letterData.date || ''}
              onChange={e => setLetterData(prev => ({ ...prev, date: e.target.value }))}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:bg-slate-900 focus:border-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* 18 Documents Table Editor */}
      <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-3.5 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              18 Statutory Documents Checklist (दस्तावेज अनुक्रमणिका)
            </h4>
            <p className="text-[11px] text-slate-400">Edit Page Numbers and descriptions directly below</p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleResetDefaultItems}
              className="flex items-center gap-1 px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-medium rounded-md border border-slate-600 transition-colors"
              title="Reset to 18 official documents"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset (18)</span>
            </button>
            <button
              type="button"
              onClick={handleAddItem}
              className="flex items-center gap-1 px-2 py-1 bg-emerald-700 hover:bg-emerald-600 text-white text-[10px] font-bold rounded-md transition-colors"
            >
              <Plus className="w-3 h-3" />
              <span>Add Item</span>
            </button>
          </div>
        </div>

        <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-lg border border-slate-700/70 bg-slate-800/60 hover:bg-slate-800/90 transition-all space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold flex items-center justify-center border border-emerald-500/40 shrink-0">
                    {item.sNo}
                  </span>
                  <input
                    type="text"
                    value={previewLanguage === 'en' ? item.documentName : (previewLanguage === 'ur' ? (item.documentNameUr || item.documentName) : (item.documentNameHi || item.documentName))}
                    onChange={e => handleUpdateItem(idx, 'documentName', e.target.value)}
                    className="bg-transparent text-xs font-bold text-slate-100 focus:bg-slate-900 border-b border-transparent focus:border-emerald-500 px-1 py-0.5 rounded-sm w-full"
                    placeholder="Document Title"
                  />
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="flex items-center gap-1 bg-slate-900 px-2 py-0.5 rounded-md border border-slate-700">
                    <span className="text-[10px] text-slate-400 font-mono">Pg:</span>
                    <input
                      type="text"
                      value={item.pageNo}
                      onChange={e => handleUpdateItem(idx, 'pageNo', e.target.value)}
                      className="bg-transparent text-xs font-bold text-emerald-400 w-12 text-center focus:outline-none"
                      placeholder="e.g. 1-4"
                    />
                  </div>
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(idx)}
                      className="p-1 text-slate-500 hover:text-rose-400 rounded-md hover:bg-slate-700/50 transition-colors"
                      title="Remove row"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <textarea
                rows={1}
                value={previewLanguage === 'en' ? item.description : (previewLanguage === 'ur' ? (item.descriptionUr || item.description) : (item.descriptionHi || item.description))}
                onChange={e => handleUpdateItem(idx, 'description', e.target.value)}
                className="w-full bg-slate-900/60 border border-slate-700/60 rounded-md px-2 py-1 text-[11px] text-slate-300 placeholder:text-slate-500 focus:bg-slate-900 focus:border-emerald-500"
                placeholder="Description of document"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface FrcDocumentsIndexPreviewProps {
  letterData: FrcLetterData;
  previewLanguage: Language;
}

export const FrcDocumentsIndexPreview: React.FC<FrcDocumentsIndexPreviewProps> = ({
  letterData,
  previewLanguage
}) => {
  const items = letterData.documentsIndexItems || OFFICIAL_DOCUMENTS_INDEX_ITEMS;
  const t = translations[previewLanguage] || translations.en;

  return (
    <div className="frc-documents-index-root w-full h-full flex flex-col justify-between text-black font-sans text-[11.5px] leading-normal select-text">
      {/* Embedded Print CSS for exact A4 single-page fit */}
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 10mm;
          }
          body {
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          #frc-letter-official-document {
            padding: 0 !important;
            margin: 0 !important;
            border: none !important;
            box-shadow: none !important;
            width: 100% !important;
            max-width: 100% !important;
            min-height: 100% !important;
          }
          .frc-documents-index-root {
            height: 100% !important;
            min-height: 277mm !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: space-between !important;
          }
          table {
            page-break-inside: avoid !important;
          }
          tr {
            page-break-inside: avoid !important;
          }
        }
      `}</style>

      {/* 1. Official Checklist Header */}
      <div className="text-center pb-2 border-b-2 border-black space-y-0.5 shrink-0">
        <h1 className="text-base sm:text-[17px] font-bold tracking-tight uppercase font-serif text-black leading-tight">{t.header}</h1>
        <h2 className="text-xs sm:text-[12.5px] font-semibold text-gray-800 font-sans">{t.subHeader}</h2>
        <div className="inline-block px-2.5 py-0.5 bg-slate-100 text-slate-800 border border-slate-400 rounded-sm text-[10px] font-semibold tracking-wide">{t.pageBadge}</div>
      </div>

      {/* 2. Claimant Information Banner */}
      <div className="border border-black p-2.5 sm:p-3 bg-slate-50/90 text-xs grid grid-cols-2 gap-x-6 gap-y-1.5 shrink-0 my-1.5">
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-gray-900 shrink-0">{t.claimantName}</span>
          <span className="font-semibold text-black truncate">{letterData.claimantName || 'Ramu Ram Kamar'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-gray-900 shrink-0">{t.claimRef}</span>
          <span className="font-mono font-bold text-black truncate">{letterData.claimRefNo || 'FRA-2026-A-0042'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-gray-900 shrink-0">{t.fatherSpouse}</span>
          <span className="text-gray-900 truncate">{letterData.claimantFatherName || letterData.claimantSpouseOrFather || 'Late Sukhram Kamar'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-gray-900 shrink-0">{t.location}</span>
          <span className="text-gray-900 truncate">{[letterData.village, letterData.tehsil, letterData.district].filter(Boolean).join(', ') || 'Birgudi, Nagri, Dhamtari'}</span>
        </div>
      </div>

      {/* 3. Main 18-Point Checklist Table (Full-bleed single A4 layout) */}
      <div className="w-full grow flex flex-col justify-center my-1.5">
        <table className="w-full border-collapse border border-black text-[11px] sm:text-[11.5px]">
          <thead>
            <tr className="bg-slate-200 border-b border-black text-black font-bold">
              <th className="border border-black px-2 py-2 text-center w-9 text-xs">{t.thSNo}</th>
              <th className="border border-black px-2.5 py-2 text-left w-52 text-xs">{t.thDocName}</th>
              <th className="border border-black px-2.5 py-2 text-left text-xs">{t.thDesc}</th>
              <th className="border border-black px-2 py-2 text-center w-20 text-xs">{t.thPageNo}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}>
                <td className="border border-black px-2 py-[6.5px] text-center font-bold align-middle text-[11px]">
                  {item.sNo}
                </td>
                <td className="border border-black px-2.5 py-[6.5px] font-bold text-gray-900 align-middle leading-snug">
                  {previewLanguage === 'en' ? item.documentName : (previewLanguage === 'ur' ? (item.documentNameUr || item.documentName) : (item.documentNameHi || item.documentName))}
                </td>
                <td className="border border-black px-2.5 py-[6.5px] text-gray-700 text-[10.5px] sm:text-[11px] align-middle leading-snug">
                  {previewLanguage === 'en' ? item.description : (previewLanguage === 'ur' ? (item.descriptionUr || item.description) : (item.descriptionHi || item.description))}
                </td>
                <td className="border border-black px-2 py-[6.5px] text-center font-mono font-bold text-black bg-slate-50/40 align-middle text-[11px]">
                  {item.pageNo || '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 4. Claimant's Statutory Declaration & Signature Verification */}
      <div className="pt-2 border-t-2 border-black space-y-1.5 text-xs shrink-0 mt-1">
        <div className="bg-slate-100 border border-black px-2.5 py-0.5 font-bold text-center uppercase tracking-wider text-[10.5px] text-black">{t.declTitle}</div>

        <p className="text-[10px] sm:text-[10.5px] text-gray-800 leading-snug italic px-1">{t.declText.replace('{len}', items.length.toString())}</p>

        {/* Date, Place & Mobile Bar */}
        <div className="flex justify-between items-center text-[11px] font-semibold px-2.5 py-1 bg-gray-50 border border-gray-300">
          <div>
            <span>{t.place} </span>
            <strong className="underline underline-offset-2">{letterData.village || letterData.gramPanchayat || 'Birgudi'}</strong>
          </div>
          <div>
            <span>{t.date} </span>
            <strong className="underline underline-offset-2 font-mono">{letterData.date || new Date().toISOString().split('T')[0]}</strong>
          </div>
          <div>
            <span>{t.mobile} </span>
            <strong className="font-mono">{letterData.claimantPhone || '9876543210'}</strong>
          </div>
        </div>

        {/* Signatures Dual Block (Compact Size) */}
        <div className="grid grid-cols-2 gap-3 pt-0.5">
          {/* Box 1: Claimant Signature */}
          <div className="border border-black p-2 bg-slate-50 flex flex-col justify-between min-h-[66px] sm:min-h-[70px]">
            <div>
              <div className="font-bold text-[9.5px] sm:text-[10px] text-gray-900 uppercase border-b border-gray-300 pb-0.5">{t.signTitle1}</div>
              <div className="text-[9.5px] text-gray-700 mt-0.5 truncate">
                Name: <strong>{letterData.claimantName || '—'}</strong> | {t.signSo} <strong>{letterData.claimantFatherName || letterData.claimantSpouseOrFather || '—'}</strong>
              </div>
            </div>
            <div className="pt-1.5 border-t border-black text-center text-[9px] text-gray-700 font-semibold italic">{t.signFooter1}</div>
          </div>

          {/* Box 2: FRC Receiving & Seal */}
          <div className="border border-black p-2 bg-slate-50 flex flex-col justify-between min-h-[66px] sm:min-h-[70px]">
            <div>
              <div className="font-bold text-[9.5px] sm:text-[10px] text-gray-900 uppercase border-b border-gray-300 pb-0.5">{t.signTitle2}</div>
              <div className="text-[9.5px] text-gray-700 mt-0.5 truncate">
                Checked By: <strong>{letterData.frcSecretaryName || 'Secretary, FRC'}</strong> | {t.signFrc} <strong>{letterData.village}</strong>
              </div>
            </div>
            <div className="pt-1.5 border-t border-black text-center text-[9px] text-gray-700 font-semibold italic">{t.signFooter2}</div>
          </div>
        </div>

        {/* Footer Gazette Legal Note */}
        <div className="pt-1 flex justify-between text-[9px] text-gray-600 italic">
          <span>{t.footer1}</span>
          <span className="font-bold text-gray-800">{t.footer2}</span>
        </div>
      </div>
    </div>
  );
};

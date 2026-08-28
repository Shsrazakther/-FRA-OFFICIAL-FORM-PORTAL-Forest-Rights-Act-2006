import React from 'react';
import { FormType, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { OFFICIAL_METADATA } from '../data/officialFormsData';
import { User, Users, Trees, CheckCircle2, ArrowRight, ShieldCheck, BookOpen, FileSpreadsheet, Sparkles } from 'lucide-react';

interface FormSelectorProps {
  currentFormType: FormType;
  currentLanguage: Language;
  onSelectForm: (type: FormType) => void;
  onLoadSample: () => void;
}

export const FormSelector: React.FC<FormSelectorProps> = ({
  currentFormType,
  currentLanguage,
  onSelectForm,
  onLoadSample
}) => {
  const t = TRANSLATIONS[currentLanguage];

  return (
    <div className="bg-slate-50 border-b border-slate-200 py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Banner Section */}
        <div className="text-center max-w-3xl mx-auto mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold mb-3 border border-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>{OFFICIAL_METADATA.ministry[currentLanguage]}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {t.siteTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 font-normal">
            {t.siteSubtitle}
          </p>
        </div>

        {/* 3 Form Cards Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card Form A */}
          <div
            id="card-select-forma"
            onClick={() => onSelectForm('FORM_A')}
            className={`cursor-pointer rounded-xl p-5 transition-all duration-200 relative border-2 flex flex-col justify-between ${
              currentFormType === 'FORM_A'
                ? 'bg-white border-emerald-600 shadow-lg ring-2 ring-emerald-500/20'
                : 'bg-white border-slate-200 hover:border-emerald-400 hover:shadow-md'
            }`}
          >
            <div>
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xl border border-emerald-200">
                  <User className="w-6 h-6 text-emerald-700" />
                </div>
                <span className="text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                  FORM A • Rule 11(1)
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-1">
                {currentLanguage === 'hi'
                  ? "प्रपत्र 'क' (व्यक्तिगत वन अधिकार - IFR)"
                  : currentLanguage === 'ur'
                  ? "فارم الف (انفرادی حقوق - IFR)"
                  : "FORM A (Individual Rights - IFR)"}
              </h3>
              <p className="text-xs font-semibold text-emerald-700 mb-2">
                Claim Form for Rights to Forest Land
              </p>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                For individual households belonging to Scheduled Tribes (FDST) or Other Traditional Forest Dwellers (OTFD) for habitation and self-cultivation (up to 4 hectares).
              </p>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Section 3(1)(a), (f), (g), (h), (m) & Sec 4(1)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Family dependents & 4-direction boundaries</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Evidence checklist & blank signature block</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                className={`w-full py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
                  currentFormType === 'FORM_A'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700'
                }`}
              >
                <span>{currentFormType === 'FORM_A' ? 'Currently Selected' : 'Fill Form A'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card Form B */}
          <div
            id="card-select-formb"
            onClick={() => onSelectForm('FORM_B')}
            className={`cursor-pointer rounded-xl p-5 transition-all duration-200 relative border-2 flex flex-col justify-between ${
              currentFormType === 'FORM_B'
                ? 'bg-white border-emerald-600 shadow-lg ring-2 ring-emerald-500/20'
                : 'bg-white border-slate-200 hover:border-emerald-400 hover:shadow-md'
            }`}
          >
            <div>
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xl border border-teal-200">
                  <Users className="w-6 h-6 text-teal-700" />
                </div>
                <span className="text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded bg-teal-50 text-teal-800 border border-teal-200">
                  FORM B • Rule 11(1)
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-1">
                {currentLanguage === 'hi'
                  ? "प्रपत्र 'ख' (सामुदायिक वन अधिकार - CR)"
                  : currentLanguage === 'ur'
                  ? "فارم ب (کمیونٹی حقوق - CR)"
                  : "FORM B (Community Rights - CR)"}
              </h3>
              <p className="text-xs font-semibold text-teal-700 mb-2">
                Claim Form for Community Rights
              </p>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                For Gram Sabhas & forest communities claiming nistar, minor forest produce, grazing, water bodies, pastoralist access, traditional knowledge, and community tenures.
              </p>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>Section 3(1)(b) to (m) coverage</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>Nistar, MFP collection, Grazing & Fishing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>Gram Sabha representative endorsement</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                className={`w-full py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
                  currentFormType === 'FORM_B'
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-teal-50 hover:text-teal-700'
                }`}
              >
                <span>{currentFormType === 'FORM_B' ? 'Currently Selected' : 'Fill Form B'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card Form C */}
          <div
            id="card-select-formc"
            onClick={() => onSelectForm('FORM_C')}
            className={`cursor-pointer rounded-xl p-5 transition-all duration-200 relative border-2 flex flex-col justify-between ${
              currentFormType === 'FORM_C'
                ? 'bg-white border-emerald-600 shadow-lg ring-2 ring-emerald-500/20'
                : 'bg-white border-slate-200 hover:border-emerald-400 hover:shadow-md'
            }`}
          >
            <div>
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xl border border-amber-200">
                  <Trees className="w-6 h-6 text-amber-800" />
                </div>
                <span className="text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200">
                  FORM C • Rule 11(2A)
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-1">
                {currentLanguage === 'hi'
                  ? "प्रपत्र 'ग' (सामुदायिक वन संसाधन - CFR)"
                  : currentLanguage === 'ur'
                  ? "فارم ج (کمیونٹی فارسٹ ریسورس - CFR)"
                  : "FORM C (Community Forest Resource - CFR)"}
              </h3>
              <p className="text-xs font-semibold text-amber-800 mb-2">
                Claim Form for Rights to Community Forest Resource
              </p>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Prescribed under FRA Amendment Rules, 2012 for Gram Sabhas to claim rights to protect, regenerate, conserve, and sustainably manage traditional CFR forests.
              </p>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>Section 3(1)(i) specific statutory format</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>Gram Sabha resolution & boundary map reference</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>FRC Office Bearers & Pradhan signatures block</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                className={`w-full py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
                  currentFormType === 'FORM_C'
                    ? 'bg-amber-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-amber-50 hover:text-amber-800'
                }`}
              >
                <span>{currentFormType === 'FORM_C' ? 'Currently Selected' : 'Fill Form C'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Helper Bar */}
        <div className="mt-5 bg-emerald-950/5 border border-emerald-200/60 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              <strong>Note:</strong> Forms strictly preserve the exact wording and structure of the statutory Government format. No unsolicited redesign.
            </span>
          </div>
          <button
            id="load-sample-btn"
            onClick={onLoadSample}
            className="flex items-center gap-1.5 font-bold text-emerald-800 bg-white hover:bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-300 shadow-xs transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>{t.sampleDemo}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { AlertCircle, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { FormValidationSummary, scrollToField } from '../utils/validation';
import { Language } from '../types';

interface ValidationTrackerBannerProps {
  validation: FormValidationSummary;
  language: Language;
  onPreviewClick?: () => void;
}

export const ValidationTrackerBanner: React.FC<ValidationTrackerBannerProps> = ({
  validation,
  language,
  onPreviewClick
}) => {
  const isHi = language === 'hi';

  return (
    <div
      className={`rounded-xl border p-4 transition-all duration-300 shadow-sm ${
        validation.isValid
          ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100'
          : 'bg-slate-900/90 border-slate-700 text-slate-100'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 shadow-inner ${
              validation.isValid
                ? 'bg-emerald-600 text-white'
                : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
            }`}
          >
            {validation.isValid ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-sm sm:text-base font-extrabold tracking-tight flex items-center gap-2">
                <span>
                  {validation.isValid
                    ? isHi
                      ? 'सभी अनिवार्य फ़ील्ड पूर्ण हैं'
                      : 'All Mandatory Fields Completed'
                    : isHi
                    ? 'अनिवार्य फ़ील्ड प्रगति'
                    : 'Mandatory Fields Progress'}
                </span>
                <span className="text-xs font-mono font-bold text-white bg-slate-800 border border-slate-600 px-2 py-0.5 rounded-md shadow-xs">
                  {validation.completedMandatory}/{validation.totalMandatory} {isHi ? 'फ़ील्ड पूर्ण' : 'fields complete'}
                </span>
              </h4>
              <span
                className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border shadow-xs ${
                  validation.isValid
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : validation.percentage >= 50
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                }`}
              >
                {validation.percentage}%
              </span>
              {validation.isValid ? (
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 flex items-center gap-1 shadow-xs">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{isHi ? 'प्रस्तुति हेतु तैयार' : 'Ready for Submission'}</span>
                </span>
              ) : (
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-rose-950/80 text-rose-300 border border-rose-600/50 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 text-rose-400" />
                  <span>{validation.missingFields.length} {isHi ? 'अनिवार्य शेष' : 'required remaining'}</span>
                </span>
              )}
            </div>
            <p className="text-xs text-slate-300 mt-1">
              {validation.isValid
                ? isHi
                  ? 'यह प्रपत्र पूर्ण है और राजपत्र पूर्वावलोकन, मुद्रण एवं ग्राम सभा / FRC में आधिकारिक प्रस्तुति के लिए तैयार है।'
                  : 'All statutory mandatory particulars are completed. The form is ready for official Gazette preview & submission.'
                : isHi
                ? `${validation.missingFields.length} अनिवार्य फ़ील्ड अभी भी खाली हैं (नीचे लाल बॉर्डर वाले फ़ील्ड भरें):`
                : `${validation.missingFields.length} mandatory field${validation.missingFields.length > 1 ? 's' : ''} currently empty (highlighted in red below):`}
            </p>
          </div>
        </div>

        {onPreviewClick && (
          <button
            type="button"
            onClick={onPreviewClick}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 shrink-0 shadow-xs ${
              validation.isValid
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600'
            }`}
          >
            <span>{isHi ? 'पूर्वावलोकन देखें' : 'View Preview'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800 rounded-full h-1.5 mt-3 overflow-hidden border border-slate-700/50">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            validation.isValid
              ? 'bg-emerald-400'
              : validation.percentage > 50
              ? 'bg-amber-400'
              : 'bg-rose-400'
          }`}
          style={{ width: `${validation.percentage}%` }}
        />
      </div>

      {/* Missing field quick-jump chips */}
      {!validation.isValid && validation.missingFields.length > 0 && (
        <div className="mt-3 pt-2.5 border-t border-slate-800/80">
          <div className="text-[11px] font-semibold text-slate-400 mb-1.5">
            {isHi ? 'सीधे फ़ील्ड पर जाने के लिए क्लिक करें:' : 'Click to jump to missing input:'}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {validation.missingFields.map((field) => (
              <button
                key={field.id}
                type="button"
                onClick={() => scrollToField(field.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-rose-950/60 hover:bg-rose-900/80 text-rose-200 border border-rose-800/60 transition-colors cursor-pointer group"
                title={field.message}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 group-hover:scale-125 transition-transform" />
                <span>{field.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

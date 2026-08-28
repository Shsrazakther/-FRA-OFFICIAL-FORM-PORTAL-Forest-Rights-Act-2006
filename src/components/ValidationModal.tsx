import React from 'react';
import { FormType, FormAData, FormBData, FormCData, Language, ValidationError } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { CheckCircle2, AlertTriangle, X, ArrowRight, FileCheck, Eye } from 'lucide-react';

interface ValidationModalProps {
  isOpen: boolean;
  onClose: () => void;
  formType: FormType;
  formAData: FormAData;
  formBData: FormBData;
  formCData: FormCData;
  onProceedToPreview: () => void;
  language: Language;
}

export function validateFormData(
  formType: FormType,
  formAData: FormAData,
  formBData: FormBData,
  formCData: FormCData
): ValidationError[] {
  const errors: ValidationError[] = [];

  if (formType === 'FORM_A') {
    if (!formAData.claimantName.trim()) {
      errors.push({
        field: 'claimantName',
        message: {
          en: 'Please complete: 1. Name of the claimant(s)',
          hi: 'कृपया पूर्ण करें: 1. दावेदार(रों) का नाम',
          ur: 'برائے مہربانی مکمل کریں: 1. دعویدار کا نام'
        }
      });
    }
    if (!formAData.fatherOrMotherName.trim()) {
      errors.push({
        field: 'fatherOrMotherName',
        message: {
          en: 'Please complete: 3. Name of father/mother',
          hi: 'कृपया पूर्ण करें: 3. माता / पिता का नाम',
          ur: 'برائے مہربانی مکمل کریں: 3. والد / والدہ کا نام'
        }
      });
    }
    if (!formAData.address.trim()) {
      errors.push({
        field: 'address',
        message: {
          en: 'Please complete: 4. Permanent Address',
          hi: 'कृपया पूर्ण करें: 4. स्थायी पता',
          ur: 'برائے مہربانی مکمل کریں: 4. مستقل پتہ'
        }
      });
    }
    if (!formAData.village.trim()) {
      errors.push({
        field: 'village',
        message: {
          en: 'Please complete: 5. Village name',
          hi: 'कृपया पूर्ण करें: 5. ग्राम का नाम',
          ur: 'برائے مہربانی مکمل کریں: 5. گاؤں کا نام'
        }
      });
    }
    if (!formAData.gramPanchayat.trim()) {
      errors.push({
        field: 'gramPanchayat',
        message: {
          en: 'Please complete: 6. Gram Panchayat',
          hi: 'कृपया पूर्ण करें: 6. ग्राम पंचायत',
          ur: 'برائے مہربانی مکمل کریں: 6. گرام پنچایت'
        }
      });
    }
    if (!formAData.district.trim()) {
      errors.push({
        field: 'district',
        message: {
          en: 'Please complete: 8. District',
          hi: 'कृपया पूर्ण करें: 8. जिला',
          ur: 'برائے مہربانی مکمل کریں: 8. ضلع'
        }
      });
    }
    if (formAData.isScheduledTribe === null && formAData.isOtherTraditionalForestDweller === null) {
      errors.push({
        field: 'stStatus',
        message: {
          en: 'Please select: 9. Category status (Scheduled Tribe or OTFD Yes/No)',
          hi: 'कृपया चुनें: 9. वन निवासी श्रेणी (अनुसूचित जनजाति अथवा OTFD हाँ/नहीं)',
          ur: 'برائے مہربانی منتخب کریں: 9. زمرہ کی حیثیت (ST یا OTFD ہاں/نہیں)'
        }
      });
    }
    if (!formAData.landExtent.cultivationArea.trim() && !formAData.landExtent.habitationArea.trim() && !formAData.landExtent.totalArea.trim()) {
      errors.push({
        field: 'landExtent',
        message: {
          en: 'Please complete: 11. Extent of forest land occupied (Area in Ha / Acres)',
          hi: 'कृपया पूर्ण करें: 11. अधिगृहीत वन भूमि का विस्तार (क्षेत्रफल)',
          ur: 'برائے مہربانی مکمل کریں: 11. زیر قبضہ اراضی کا رقبہ'
        }
      });
    }
  } else if (formType === 'FORM_B') {
    if (!formBData.communityName.trim()) {
      errors.push({
        field: 'communityName',
        message: {
          en: 'Please complete: 1. Name of the claimant community / Gram Sabha',
          hi: 'कृपया पूर्ण करें: 1. दावेदार समुदाय / ग्राम सभा का नाम',
          ur: 'برائے مہربانی مکمل کریں: 1. دعویدار برادری / گرام سبھا کا نام'
        }
      });
    }
    if (!formBData.village.trim() || !formBData.gramPanchayat.trim() || !formBData.district.trim()) {
      errors.push({
        field: 'location',
        message: {
          en: 'Please complete: 2-5. Village, Gram Panchayat, and District',
          hi: 'कृपया पूर्ण करें: 2-5. ग्राम, ग्राम पंचायत एवं जिला',
          ur: 'برائے مہربانی مکمل کریں: 2-5. گاؤں، گرام پنچایت اور ضلع'
        }
      });
    }
  } else if (formType === 'FORM_C') {
    if (!formCData.gramSabhaName.trim()) {
      errors.push({
        field: 'gramSabhaName',
        message: {
          en: 'Please complete: 5. Name of the Gram Sabha',
          hi: 'कृपया पूर्ण करें: 5. ग्राम सभा का नाम',
          ur: 'برائے مہربانی مکمل کریں: 5. گرام سبھا کا نام'
        }
      });
    }
    if (!formCData.village.trim() || !formCData.district.trim()) {
      errors.push({
        field: 'location',
        message: {
          en: 'Please complete: 1-4. Village and District',
          hi: 'कृपया पूर्ण करें: 1-4. ग्राम एवं जिला',
          ur: 'برائے مہربانی مکمل کریں: 1-4. گاؤں اور ضلع'
        }
      });
    }
    if (!formCData.cfrDescription.approxAreaHectares.trim()) {
      errors.push({
        field: 'cfrArea',
        message: {
          en: 'Please complete: 6. Approximate Area of Community Forest Resource (CFR)',
          hi: 'कृपया पूर्ण करें: 6. सामुदायिक वन संसाधन (CFR) का अनुमानित क्षेत्रफल',
          ur: 'برائے مہربانی مکمل کریں: 6. کمیونٹی فارسٹ ریسورس کا تخمینی رقبہ'
        }
      });
    }
  }

  return errors;
}

export const ValidationModal: React.FC<ValidationModalProps> = ({
  isOpen,
  onClose,
  formType,
  formAData,
  formBData,
  formCData,
  onProceedToPreview,
  language
}) => {
  if (!isOpen) return null;

  const t = TRANSLATIONS[language];
  const errors = validateFormData(formType, formAData, formBData, formCData);
  const isComplete = errors.length === 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className={`p-5 flex items-center justify-between ${
          isComplete ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
        }`}>
          <div className="flex items-center gap-3">
            {isComplete ? (
              <CheckCircle2 className="w-6 h-6 text-white" />
            ) : (
              <AlertTriangle className="w-6 h-6 text-white" />
            )}
            <div>
              <h3 className="font-bold text-base">
                {t.validationCheck}
              </h3>
              <p className="text-xs text-white/90">
                {isComplete ? 'All Mandatory Fields Completed' : 'Required Information Missing'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4">
          {isComplete ? (
            <div className="text-center py-4 space-y-3">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <FileCheck className="w-8 h-8" />
              </div>
              <p className="text-sm font-semibold text-slate-800">
                {t.formStatusComplete}
              </p>
              <p className="text-xs text-slate-600">
                You can now preview the official prescribed form layout and download the printable A4 PDF.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-slate-700 font-semibold">
                {t.formStatusIncomplete}
              </p>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {errors.map((err, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800 flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-600 mt-1.5 shrink-0"></span>
                    <span>{err.message[language]}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
          >
            {isComplete ? 'Cancel' : 'Go Back & Fill'}
          </button>

          {isComplete ? (
            <button
              onClick={() => {
                onClose();
                onProceedToPreview();
              }}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg shadow-sm flex items-center gap-2 transition-colors"
            >
              <span>{t.continueToPreview}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => {
                onClose();
                onProceedToPreview();
              }}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-lg flex items-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Proceed to Preview Draft Anyway</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

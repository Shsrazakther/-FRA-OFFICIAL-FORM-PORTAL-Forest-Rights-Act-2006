import React from 'react';
import { FormCData, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Plus, Trash2, Trees, Map, Compass, ShieldAlert, AlertCircle, CheckCircle2, Printer, Eye } from 'lucide-react';
import { validateFormCFields } from '../utils/validation';
import { ValidationTrackerBanner } from './ValidationTrackerBanner';

interface FormCEditorProps {
  data: FormCData;
  onChange: (updated: FormCData) => void;
  language: Language;
  onPreviewClick?: () => void;
  onDirectPrint?: () => void;
}

export const FormCEditor: React.FC<FormCEditorProps> = ({ data, onChange, language, onPreviewClick, onDirectPrint }) => {
  const t = TRANSLATIONS[language];
  const validation = validateFormCFields(data, language);
  const { errors } = validation;

  const updateField = <K extends keyof FormCData>(key: K, value: FormCData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const updateCfrDesc = (field: string, value: any) => {
    onChange({
      ...data,
      cfrDescription: {
        ...data.cfrDescription,
        [field]: value
      }
    });
  };

  const updateBoundary = (direction: 'north' | 'south' | 'east' | 'west', value: string) => {
    onChange({
      ...data,
      cfrDescription: {
        ...data.cfrDescription,
        boundaries: {
          ...data.cfrDescription.boundaries,
          [direction]: value
        }
      }
    });
  };

  const updateManagement = (field: keyof FormCData['managementPractices'], value: string) => {
    onChange({
      ...data,
      managementPractices: {
        ...data.managementPractices,
        [field]: value
      }
    });
  };

  const updateEvidence = (field: keyof FormCData['evidence'], value: any) => {
    onChange({
      ...data,
      evidence: {
        ...data.evidence,
        [field]: value
      }
    });
  };

  const addFrcMember = () => {
    const newMember = {
      id: `frc-${Date.now()}`,
      name: '',
      designation: 'Member, Forest Rights Committee'
    };
    onChange({
      ...data,
      frcMembers: [...data.frcMembers, newMember]
    });
  };

  const removeFrcMember = (id: string) => {
    onChange({
      ...data,
      frcMembers: data.frcMembers.filter(m => m.id !== id)
    });
  };

  const updateFrcMember = (id: string, field: string, value: string) => {
    onChange({
      ...data,
      frcMembers: data.frcMembers.map(m => m.id === id ? { ...m, [field]: value } : m)
    });
  };

  return (
    <div className="space-y-6">
      {/* Official Form Header Banner */}
      <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-mono font-bold tracking-widest uppercase bg-amber-700/60 text-amber-200 px-2.5 py-0.5 rounded border border-amber-500/30">
            ANNEXURE - FORM C [See Rule 11(2A)]
          </span>
          <span className="text-xs text-slate-300 font-medium">
            Section 3(1)(i) of FRA 2006 (Inserted by Amendment Rules, 2012)
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          CLAIM FORM FOR RIGHTS TO COMMUNITY FOREST RESOURCE (FORM C)
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">
          Prescribed claim format for recognition of rights of the Gram Sabha to protect, regenerate, conserve, and manage traditional Community Forest Resources (CFR).
        </p>
      </div>

      {/* Live Real-time Validation Tracker Banner */}
      <ValidationTrackerBanner
        validation={validation}
        language={language}
        onPreviewClick={onPreviewClick}
      />

      {/* 1 to 5: Location & Gram Sabha */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
              1-5
            </div>
            <h3 className="text-base font-bold text-slate-900">
              1-5. Gram Sabha & Administrative Identification
            </h3>
          </div>
          {errors.gramSabhaName || errors.village || errors.gramPanchayat || errors.tehsil || errors.district ? (
            <span className="text-[11px] font-bold text-rose-600 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>Mandatory inputs missing</span>
            </span>
          ) : (
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Identification Complete</span>
            </span>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
            5. Name of the Gram Sabha / Village Community <span className="text-rose-600 font-bold">*</span>
          </label>
          <input
            id="input-formc-gramsabha"
            type="text"
            value={data.gramSabhaName}
            onChange={(e) => updateField('gramSabhaName', e.target.value)}
            placeholder="e.g. Gram Sabha Dhamtari / FRC Birgudi" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
            className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
              errors.gramSabhaName
                ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                : 'border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 bg-white'
            }`}
          />
          {errors.gramSabhaName && (
            <p className="mt-1.5 text-xs text-rose-600 font-semibold flex items-center gap-1.5 animate-fadeIn">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
              <span>{errors.gramSabhaName}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              1. {t.village} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-formc-village"
              type="text"
              value={data.village}
              onChange={(e) => updateField('village', e.target.value)}
              placeholder="e.g. Dhamtari Forest Village" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.village
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 bg-white'
              }`}
            />
            {errors.village && (
              <p className="mt-1 text-[11px] text-rose-600 font-semibold flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0 text-rose-500" />
                <span>{errors.village}</span>
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              2. {t.gramPanchayat} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-formc-gp"
              type="text"
              value={data.gramPanchayat}
              onChange={(e) => updateField('gramPanchayat', e.target.value)}
              placeholder="e.g. Birgudi" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.gramPanchayat
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 bg-white'
              }`}
            />
            {errors.gramPanchayat && (
              <p className="mt-1 text-[11px] text-rose-600 font-semibold flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0 text-rose-500" />
                <span>{errors.gramPanchayat}</span>
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              3. {t.tehsil} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-formc-tehsil"
              type="text"
              value={data.tehsil}
              onChange={(e) => updateField('tehsil', e.target.value)}
              placeholder="e.g. Nagri" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.tehsil
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 bg-white'
              }`}
            />
            {errors.tehsil && (
              <p className="mt-1 text-[11px] text-rose-600 font-semibold flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0 text-rose-500" />
                <span>{errors.tehsil}</span>
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              4. {t.district} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-formc-district"
              type="text"
              value={data.district}
              onChange={(e) => updateField('district', e.target.value)}
              placeholder="e.g. Dhamtari" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.district
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 bg-white'
              }`}
            />
            {errors.district && (
              <p className="mt-1 text-[11px] text-rose-600 font-semibold flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0 text-rose-500" />
                <span>{errors.district}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 6. Description of Community Forest Resource Claimed */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
              6
            </div>
            <h3 className="text-base font-bold text-slate-900">
              6. Description of the Community Forest Resource (CFR) Claimed
            </h3>
          </div>
          {errors.approxAreaHectares && (
            <span className="text-[11px] font-bold text-rose-600 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>Area Required</span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              Approximate Area of Community Forest Resource (in Hectares / Acres) <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-formc-approxarea"
              type="text"
              value={data.cfrDescription.approxAreaHectares}
              onChange={(e) => updateCfrDesc('approxAreaHectares', e.target.value)}
              placeholder="e.g. 850.5 Hectares" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.approxAreaHectares
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500 bg-white'
              }`}
            />
            {errors.approxAreaHectares && (
              <p className="mt-1.5 text-xs text-rose-600 font-semibold flex items-center gap-1.5 animate-fadeIn">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                <span>{errors.approxAreaHectares}</span>
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              Forest Compartment / Khasra / Survey Numbers
            </label>
            <input
              type="text"
              value={data.cfrDescription.compartmentNumbers}
              onChange={(e) => updateCfrDesc('compartmentNumbers', e.target.value)}
              placeholder="e.g. Compartments RF-245, RF-246, RF-248" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
            />
          </div>
        </div>

        {/* Boundaries */}
        <div className="pt-2">
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-amber-700" />
            <span>Customary / Traditional Boundaries (चौहद्दी)</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.north}:</label>
              <input
                type="text"
                value={data.cfrDescription.boundaries.north}
                onChange={(e) => updateBoundary('north', e.target.value)}
                placeholder="Northern ridgeline / village boundary" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.south}:</label>
              <input
                type="text"
                value={data.cfrDescription.boundaries.south}
                onChange={(e) => updateBoundary('south', e.target.value)}
                placeholder="Southern river/stream boundary" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.east}:</label>
              <input
                type="text"
                value={data.cfrDescription.boundaries.east}
                onChange={(e) => updateBoundary('east', e.target.value)}
                placeholder="Eastern compartment boundary" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.west}:</label>
              <input
                type="text"
                value={data.cfrDescription.boundaries.west}
                onChange={(e) => updateBoundary('west', e.target.value)}
                placeholder="Western reserve forest trench" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 7. Customary Management, Conservation & Protection Practices */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-200 pb-3 flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
            7
          </div>
          <h3 className="text-base font-bold text-slate-900">
            7. Traditional Conservation, Protection & Management Practices
          </h3>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              (a) Customary protection, conservation, regeneration or management practices
            </label>
            <textarea
              rows={2}
              value={data.managementPractices.protectionConservationDetails}
              onChange={(e) => updateManagement('protectionConservationDetails', e.target.value)}
              placeholder="Describe community patrolling (Thengpalli/Kotwar system), forest fire prevention, controlled rotational grazing, water conservation..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              (b) Traditional rules/customs governing conservation and sustainable harvest
            </label>
            <textarea
              rows={2}
              value={data.managementPractices.traditionalRulesRulesFollowed}
              onChange={(e) => updateManagement('traditionalRulesRulesFollowed', e.target.value)}
              placeholder="Rules prohibiting cutting green fruit-bearing trees, seasonal ban on hunting/fishing during breeding seasons..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              (c) Prominent forest species & resources conserved
            </label>
            <input
              type="text"
              value={data.managementPractices.keySpeciesAndResourcesProtected}
              onChange={(e) => updateManagement('keySpeciesAndResourcesProtected', e.target.value)}
              placeholder="e.g. Sal, Teak, Mahua, Harra, Baheda, Tendu, Aonla, Bamboo, natural springs and wildlife corridors..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded bg-white"
            />
          </div>
        </div>
      </div>

      {/* 8. Evidence in Support of CFR Claim */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-200 pb-3 flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
            8
          </div>
          <h3 className="text-base font-bold text-slate-900">
            8. Evidence in Support of Community Forest Resource Claim
          </h3>
        </div>

        <div className="space-y-3">
          <div className="p-3 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.evidence.gramSabhaResolution}
                onChange={(e) => updateEvidence('gramSabhaResolution', e.target.checked)}
                className="w-4 h-4 text-amber-700 rounded mt-0.5"
              />
              <span className="font-bold text-xs text-slate-800">
                8(a) Resolution of the Gram Sabha authorizing the CFR claim
              </span>
            </label>
            {data.evidence.gramSabhaResolution && (
              <input
                type="text"
                value={data.evidence.gramSabhaResolutionDate}
                onChange={(e) => updateEvidence('gramSabhaResolutionDate', e.target.value)}
                placeholder="Meeting date and Resolution Number of Gram Sabha..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-1.5 px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            )}
          </div>

          <div className="p-3 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.evidence.boundaryMapPrepared}
                onChange={(e) => updateEvidence('boundaryMapPrepared', e.target.checked)}
                className="w-4 h-4 text-amber-700 rounded mt-0.5"
              />
              <span className="font-bold text-xs text-slate-800">
                8(b) Map of traditional / customary CFR boundary prepared by Gram Sabha / FRC
              </span>
            </label>
            {data.evidence.boundaryMapPrepared && (
              <input
                type="text"
                value={data.evidence.boundaryMapDetails}
                onChange={(e) => updateEvidence('boundaryMapDetails', e.target.value)}
                placeholder="Details of participatory map / GPS boundary survey..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-1.5 px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            )}
          </div>

          <div className="p-3 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.evidence.elderTestimonies}
                onChange={(e) => updateEvidence('elderTestimonies', e.target.checked)}
                className="w-4 h-4 text-amber-700 rounded mt-0.5"
              />
              <span className="font-bold text-xs text-slate-800">
                8(c) Elder testimonies / collective community records of traditional protection & harvest
              </span>
            </label>
            {data.evidence.elderTestimonies && (
              <input
                type="text"
                value={data.evidence.elderTestimoniesDetails}
                onChange={(e) => updateEvidence('elderTestimoniesDetails', e.target.value)}
                placeholder="Names of village elders and summary of testimony..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-1.5 px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            )}
          </div>
        </div>
      </div>

      {/* Forest Rights Committee (FRC) Members Table */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
              9
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                9. Forest Rights Committee (FRC) & Gram Sabha Office Bearers
              </h3>
              <p className="text-xs text-slate-500">Signatories of the CFR Claim Form</p>
            </div>
          </div>
          <button
            type="button"
            onClick={addFrcMember}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-300 rounded-lg text-xs font-bold transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Add Office Bearer</span>
          </button>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="py-2.5 px-3 w-12 text-center">S.No</th>
                <th className="py-2.5 px-3">Name of Office Bearer / Member</th>
                <th className="py-2.5 px-3">Designation / Role</th>
                <th className="py-2.5 px-3 w-16 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {data.frcMembers.map((member, index) => (
                <tr key={member.id} className="hover:bg-slate-50">
                  <td className="py-2 px-3 text-center font-semibold text-slate-500">{index + 1}</td>
                  <td className="py-2 px-3">
                    <input
                      type="text"
                      value={member.name}
                      onChange={(e) => updateFrcMember(member.id, 'name', e.target.value)}
                      placeholder="Full Name" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                      className="w-full px-2 py-1 border border-slate-300 rounded bg-white"
                    />
                  </td>
                  <td className="py-2 px-3">
                    <input
                      type="text"
                      value={member.designation}
                      onChange={(e) => updateFrcMember(member.id, 'designation', e.target.value)}
                      placeholder="e.g. President FRC / Secretary / Sarpanch" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                      className="w-full px-2 py-1 border border-slate-300 rounded bg-white"
                    />
                  </td>
                  <td className="py-2 px-3 text-center">
                    <button
                      type="button"
                      onClick={() => removeFrcMember(member.id)}
                      className="p-1 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              {t.place}
            </label>
            <input
              type="text"
              value={data.placeOfSubmission}
              onChange={(e) => updateField('placeOfSubmission', e.target.value)}
              placeholder="e.g. Dhamtari" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              {t.date}
            </label>
            <input
              type="date"
              value={data.dateOfSubmission}
              onChange={(e) => updateField('dateOfSubmission', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
            />
          </div>
        </div>

        {/* Signature Notice Box */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3.5 flex items-start gap-2.5 text-xs text-amber-900 mt-2">
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong>Official Signature / Stamp Area:</strong> The generated official PDF includes the prescribed blank signature and seal block for the President, Secretary, and Members of the Forest Rights Committee.
          </div>
        </div>

        {/* Direct A4 Print Action Prompt Card */}
        <div className="bg-gradient-to-r from-emerald-950/80 to-teal-950/80 border border-emerald-500/40 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-white shadow-md mt-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shrink-0">
              <Printer className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-bold text-emerald-100 flex items-center gap-1.5">
                <span>{language === 'hi' ? 'विवरण पूरा भर लिया? सीधा A4 प्रिंट करें' : (language === 'ur' ? 'تفصیلات مکمل ہیں؟ براہ راست A4 پرنٹ کریں' : 'Form C Details Filled? Direct A4 Print Ready')}</span>
              </div>
              <p className="text-[11px] text-slate-300">
                {language === 'hi' ? 'विहित सरकारी राजपत्र Form C (CFR) प्रारूप में सभी भरी हुई जानकारियों के साथ तुरंत प्रिंट करें।' : (language === 'ur' ? 'سرکاری A4 فارمیٹ میں تمام سی ایف آر دعوے کے مندرجات کے ساتھ فوری پرنٹ کریں۔' : 'Instantly print official statutory Form C (CFR) on standard A4 paper with all filled data.')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onDirectPrint && (
              <button
                type="button"
                id="formc-bottom-direct-print-btn"
                onClick={onDirectPrint}
                className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs sm:text-sm font-bold rounded-lg shadow-md border border-emerald-400/40 flex items-center gap-1.5 transition-all cursor-pointer hover:scale-[1.02]"
              >
                <Printer className="w-4 h-4 text-emerald-100" />
                <span>{t.directA4Print || 'Direct A4 Print'}</span>
              </button>
            )}
            {onPreviewClick && (
              <button
                type="button"
                onClick={onPreviewClick}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-600 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t.previewAndDownload}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

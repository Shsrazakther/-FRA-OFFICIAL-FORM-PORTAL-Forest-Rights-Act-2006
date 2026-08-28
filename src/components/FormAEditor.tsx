import React from 'react';
import { FormAData, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Plus, Trash2, HelpCircle, MapPin, Users, FileCheck2, Compass, AlertCircle, CheckCircle2, Printer, Eye } from 'lucide-react';
import { validateFormAFields } from '../utils/validation';
import { ValidationTrackerBanner } from './ValidationTrackerBanner';

interface FormAEditorProps {
  data: FormAData;
  onChange: (updated: FormAData) => void;
  language: Language;
  onPreviewClick?: () => void;
  onDirectPrint?: () => void;
}

export const FormAEditor: React.FC<FormAEditorProps> = ({ data, onChange, language, onPreviewClick, onDirectPrint }) => {
  const t = TRANSLATIONS[language];
  const validation = validateFormAFields(data, language);
  const { errors } = validation;

  const updateField = <K extends keyof FormAData>(key: K, value: FormAData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const updateLandExtent = (field: string, value: any) => {
    onChange({
      ...data,
      landExtent: {
        ...data.landExtent,
        [field]: value
      }
    });
  };

  const updateBoundary = (direction: 'north' | 'south' | 'east' | 'west', value: string) => {
    onChange({
      ...data,
      landExtent: {
        ...data.landExtent,
        boundaries: {
          ...data.landExtent.boundaries,
          [direction]: value
        }
      }
    });
  };

  const updateNatureOfClaim = (field: keyof FormAData['natureOfClaim'], value: any) => {
    onChange({
      ...data,
      natureOfClaim: {
        ...data.natureOfClaim,
        [field]: value
      }
    });
  };

  const updateEvidence = (field: keyof FormAData['evidence'], value: any) => {
    onChange({
      ...data,
      evidence: {
        ...data.evidence,
        [field]: value
      }
    });
  };

  const addFamilyMember = () => {
    const newMember = {
      id: `fam-${Date.now()}`,
      name: '',
      relationship: '',
      age: '',
      dependent: true
    };
    onChange({
      ...data,
      familyMembers: [...data.familyMembers, newMember]
    });
  };

  const removeFamilyMember = (id: string) => {
    onChange({
      ...data,
      familyMembers: data.familyMembers.filter(m => m.id !== id)
    });
  };

  const updateFamilyMember = (id: string, field: string, value: any) => {
    onChange({
      ...data,
      familyMembers: data.familyMembers.map(m => m.id === id ? { ...m, [field]: value } : m)
    });
  };

  return (
    <div className="space-y-6">
      {/* Official Form Header Banner */}
      <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-mono font-bold tracking-widest uppercase bg-emerald-700/60 text-emerald-200 px-2.5 py-0.5 rounded border border-emerald-500/30">
            ANNEXURE - FORM A [See Rule 11(1)]
          </span>
          <span className="text-xs text-slate-300 font-medium">
            Sections 3(1)(a), (c), (d), (f), (g), (h), (m) & 4(1)
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          CLAIM FORM FOR RIGHTS TO FOREST LAND (FORM A)
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">
          Individual Forest Rights (IFR) claim for Scheduled Tribes and Other Traditional Forest Dwellers.
        </p>
      </div>

      {/* Live Real-time Validation Tracker Banner */}
      <ValidationTrackerBanner
        validation={validation}
        language={language}
        onPreviewClick={onPreviewClick}
      />

      {/* Section 1 to 8: Claimant & Address Details */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
              1-8
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {t.claimantDetailsHeading}
            </h3>
          </div>
          {errors.claimantName || errors.fatherOrMotherName || errors.address || errors.village || errors.gramPanchayat || errors.tehsil || errors.district ? (
            <span className="text-[11px] font-bold text-rose-600 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>Mandatory inputs missing</span>
            </span>
          ) : (
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Details Complete</span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              1. {t.nameOfClaimant} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-claimant-name"
              type="text"
              value={data.claimantName}
              onChange={(e) => updateField('claimantName', e.target.value)}
              placeholder="e.g. Somaru Ram Gond" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.claimantName
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 bg-white'
              }`}
            />
            {errors.claimantName && (
              <p className="mt-1.5 text-xs text-rose-600 font-semibold flex items-center gap-1.5 animate-fadeIn">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                <span>{errors.claimantName}</span>
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              2. {t.spouseName}
            </label>
            <input
              id="input-spouse-name"
              type="text"
              value={data.spouseName}
              onChange={(e) => updateField('spouseName', e.target.value)}
              placeholder="e.g. Phoolo Bai Gond (Joint Claimant)" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              3. {t.fatherMotherName} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-father-name"
              type="text"
              value={data.fatherOrMotherName}
              onChange={(e) => updateField('fatherOrMotherName', e.target.value)}
              placeholder="e.g. Late Sukhdev Gond" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.fatherOrMotherName
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 bg-white'
              }`}
            />
            {errors.fatherOrMotherName && (
              <p className="mt-1.5 text-xs text-rose-600 font-semibold flex items-center gap-1.5 animate-fadeIn">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                <span>{errors.fatherOrMotherName}</span>
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              4. {t.address} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-address"
              type="text"
              value={data.address}
              onChange={(e) => updateField('address', e.target.value)}
              placeholder="e.g. House No. 42, Purana Para, Jamun Tola" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.address
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 bg-white'
              }`}
            />
            {errors.address && (
              <p className="mt-1.5 text-xs text-rose-600 font-semibold flex items-center gap-1.5 animate-fadeIn">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                <span>{errors.address}</span>
              </p>
            )}
          </div>
        </div>

        {/* Location Sub-Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              5. {t.village} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-village"
              type="text"
              value={data.village}
              onChange={(e) => updateField('village', e.target.value)}
              placeholder="e.g. Dhamtari Forest Village" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.village
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 bg-white'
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
              6. {t.gramPanchayat} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-gp"
              type="text"
              value={data.gramPanchayat}
              onChange={(e) => updateField('gramPanchayat', e.target.value)}
              placeholder="e.g. Birgudi" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.gramPanchayat
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 bg-white'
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
              7. {t.tehsil} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-tehsil"
              type="text"
              value={data.tehsil}
              onChange={(e) => updateField('tehsil', e.target.value)}
              placeholder="e.g. Nagri" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.tehsil
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 bg-white'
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
              8. {t.district} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-district"
              type="text"
              value={data.district}
              onChange={(e) => updateField('district', e.target.value)}
              placeholder="e.g. Dhamtari" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.district
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 bg-white'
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              {t.state}
            </label>
            <input
              type="text"
              value={data.state}
              onChange={(e) => updateField('state', e.target.value)}
              placeholder="e.g. Chhattisgarh / Odisha / Maharashtra" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              {t.pinCode}
            </label>
            <input
              type="text"
              value={data.pinCode}
              onChange={(e) => updateField('pinCode', e.target.value)}
              placeholder="e.g. 493778" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            />
          </div>
        </div>
      </div>

      {/* Section 9: Scheduled Tribe / OTFD Status */}
      <div
        id="section-forma-category"
        className={`rounded-xl p-5 sm:p-6 shadow-xs space-y-4 transition-all ${
          errors.categoryStatus
            ? 'bg-rose-50/30 border-2 border-rose-400 ring-1 ring-rose-400/20'
            : 'bg-white border border-slate-200'
        }`}
      >
        <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
              9
            </div>
            <h3 className="text-base font-bold text-slate-900">
              9. {t.categoryHeading} <span className="text-rose-600 font-bold">*</span>
            </h3>
          </div>
          {errors.categoryStatus ? (
            <span className="text-xs font-bold text-rose-600 bg-rose-100 border border-rose-300 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Selection Required</span>
            </span>
          ) : (
            <span className="text-xs text-slate-500 font-medium">Prescribed Checkboxes</span>
          )}
        </div>

        {errors.categoryStatus && (
          <div className="p-2.5 rounded-lg bg-rose-100/70 border border-rose-300 text-xs font-semibold text-rose-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errors.categoryStatus}</span>
          </div>
        )}

        {/* 9(a) Scheduled Tribe */}
        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="font-semibold text-sm text-slate-800">
              9(a). {t.stQuestion}
            </div>
            <div className="flex items-center gap-3">
              <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-bold text-slate-700 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 has-checked:border-emerald-600 has-checked:bg-emerald-50 has-checked:text-emerald-800">
                <input
                  id="radio-st-yes"
                  type="radio"
                  name="st-status"
                  checked={data.isScheduledTribe === true}
                  onChange={() => updateField('isScheduledTribe', true)}
                  className="w-4 h-4 text-emerald-600"
                />
                <span>{t.yes}</span>
              </label>

              <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-bold text-slate-700 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 has-checked:border-slate-600 has-checked:bg-slate-100">
                <input
                  id="radio-st-no"
                  type="radio"
                  name="st-status"
                  checked={data.isScheduledTribe === false}
                  onChange={() => updateField('isScheduledTribe', false)}
                  className="w-4 h-4 text-slate-600"
                />
                <span>{t.no}</span>
              </label>
            </div>
          </div>

          {data.isScheduledTribe && (
            <div className="pt-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Scheduled Tribe Community / Caste Certificate No. & Details (Attach proof):
              </label>
              <input
                type="text"
                value={data.stCommunityName}
                onChange={(e) => updateField('stCommunityName', e.target.value)}
                placeholder="e.g. Gond (Certificate No: CG/DHM/2018/8892)" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              />
            </div>
          )}
        </div>

        {/* 9(b) Other Traditional Forest Dweller */}
        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="font-semibold text-sm text-slate-800">
              9(b). {t.otfdQuestion}
            </div>
            <div className="flex items-center gap-3">
              <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-bold text-slate-700 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 has-checked:border-emerald-600 has-checked:bg-emerald-50 has-checked:text-emerald-800">
                <input
                  id="radio-otfd-yes"
                  type="radio"
                  name="otfd-status"
                  checked={data.isOtherTraditionalForestDweller === true}
                  onChange={() => updateField('isOtherTraditionalForestDweller', true)}
                  className="w-4 h-4 text-emerald-600"
                />
                <span>{t.yes}</span>
              </label>

              <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-bold text-slate-700 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 has-checked:border-slate-600 has-checked:bg-slate-100">
                <input
                  id="radio-otfd-no"
                  type="radio"
                  name="otfd-status"
                  checked={data.isOtherTraditionalForestDweller === false}
                  onChange={() => updateField('isOtherTraditionalForestDweller', false)}
                  className="w-4 h-4 text-slate-600"
                />
                <span>{t.no}</span>
              </label>
            </div>
          </div>

          {data.isOtherTraditionalForestDweller && (
            <div className="pt-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                {t.otfd75YearsHelp}:
              </label>
              <textarea
                rows={2}
                value={data.otfdGenerationProofYears}
                onChange={(e) => updateField('otfdGenerationProofYears', e.target.value)}
                placeholder="Mention ancestral residence details and evidence of continuous presence for 75 years (3 generations) prior to 13-12-2005..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              />
            </div>
          )}
        </div>
      </div>

      {/* Section 10: Family Members Table */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
              10
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                10. {t.familyMembersHeading}
              </h3>
              <p className="text-xs text-slate-500">{t.familyMembersNote}</p>
            </div>
          </div>
          <button
            id="add-family-member-btn"
            type="button"
            onClick={addFamilyMember}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-300 rounded-lg text-xs font-bold transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.addFamilyMember}</span>
          </button>
        </div>

        {/* Dynamic Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="py-2.5 px-3 w-12 text-center">S.No</th>
                <th className="py-2.5 px-3">{t.name}</th>
                <th className="py-2.5 px-3">{t.relationship}</th>
                <th className="py-2.5 px-3 w-28">{t.age}</th>
                <th className="py-2.5 px-3 w-28 text-center">{t.dependent}</th>
                <th className="py-2.5 px-3 w-16 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {data.familyMembers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-4 text-center text-slate-400">
                    No family members added. Click "+ Add Family Member" above.
                  </td>
                </tr>
              ) : (
                data.familyMembers.map((member, index) => (
                  <tr key={member.id} className="hover:bg-slate-50">
                    <td className="py-2 px-3 text-center font-semibold text-slate-500">
                      {index + 1}
                    </td>
                    <td className="py-2 px-3">
                      <input
                        type="text"
                        value={member.name}
                        onChange={(e) => updateFamilyMember(member.id, 'name', e.target.value)}
                        placeholder="Full name" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                        className="w-full px-2 py-1 border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
                      />
                    </td>
                    <td className="py-2 px-3">
                      <input
                        type="text"
                        value={member.relationship}
                        onChange={(e) => updateFamilyMember(member.id, 'relationship', e.target.value)}
                        placeholder="e.g. Spouse / Son / Mother" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                        className="w-full px-2 py-1 border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
                      />
                    </td>
                    <td className="py-2 px-3">
                      <input
                        type="text"
                        value={member.age}
                        onChange={(e) => updateFamilyMember(member.id, 'age', e.target.value)}
                        placeholder="Age in yrs" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                        className="w-full px-2 py-1 border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white text-center"
                      />
                    </td>
                    <td className="py-2 px-3 text-center">
                      <input
                        type="checkbox"
                        checked={member.dependent}
                        onChange={(e) => updateFamilyMember(member.id, 'dependent', e.target.checked)}
                        className="w-4 h-4 text-emerald-600 rounded"
                      />
                    </td>
                    <td className="py-2 px-3 text-center">
                      <button
                        type="button"
                        onClick={() => removeFamilyMember(member.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                        title={t.remove}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 11: Extent of Forest Land Occupied */}
      <div
        id="section-forma-land"
        className={`rounded-xl p-5 sm:p-6 shadow-xs space-y-4 transition-all ${
          errors.landExtent
            ? 'bg-rose-50/20 border-2 border-rose-400 ring-1 ring-rose-400/20'
            : 'bg-white border border-slate-200'
        }`}
      >
        <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
              11
            </div>
            <h3 className="text-base font-bold text-slate-900">
              11. {t.extentOfLandHeading}
            </h3>
          </div>
          <span className="text-xs bg-amber-50 text-amber-800 px-2 py-0.5 rounded border border-amber-200 font-semibold">
            Max 4 Hectares (10 Acres) under Sec 4(6)
          </span>
        </div>

        {errors.landExtent && (
          <div className="p-2.5 rounded-lg bg-rose-100/70 border border-rose-300 text-xs font-semibold text-rose-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errors.landExtent}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              {t.habitationArea}
            </label>
            <input
              type="text"
              value={data.landExtent.habitationArea}
              onChange={(e) => updateLandExtent('habitationArea', e.target.value)}
              placeholder="e.g. 0.15 Hectares (House & courtyard)" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              {t.cultivationArea} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-cultivation-area"
              type="text"
              value={data.landExtent.cultivationArea}
              onChange={(e) => updateLandExtent('cultivationArea', e.target.value)}
              placeholder="e.g. 1.85 Hectares (Paddy & millets plot)" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.landExtent
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900'
                  : 'border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 bg-white'
              }`}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              {t.totalArea}
            </label>
            <input
              type="text"
              value={data.landExtent.totalArea}
              onChange={(e) => updateLandExtent('totalArea', e.target.value)}
              placeholder="e.g. 2.00 Hectares" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              {t.khasraNo} / {t.compartmentNo}
            </label>
            <input
              type="text"
              value={data.landExtent.compartmentNo}
              onChange={(e) => updateLandExtent('compartmentNo', e.target.value)}
              placeholder="e.g. Plot 14/2, Compartment RF-248" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            />
          </div>
        </div>
      </div>

      {/* Section 12: Nature of Claim on Forest Land */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
              12
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                12. {t.natureOfClaimHeading}
              </h3>
              <p className="text-xs text-slate-500">{t.natureOfClaimIntro}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {/* 12(a) Habitation or self-cultivation */}
          <div className="p-3.5 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.natureOfClaim.habitation || data.natureOfClaim.selfCultivation}
                onChange={(e) => {
                  updateNatureOfClaim('habitation', e.target.checked);
                  updateNatureOfClaim('selfCultivation', e.target.checked);
                }}
                className="w-4 h-4 text-emerald-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  12(a) Habitation or self-cultivation for livelihood (Section 3(1)(a))
                </span>
                <span className="text-xs text-slate-500">
                  Claim for personal dwelling and self-cultivated forest land held prior to 13th Dec 2005.
                </span>
              </div>
            </label>
          </div>

          {/* 12(b) Disputed Land */}
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.natureOfClaim.disputedLand}
                onChange={(e) => updateNatureOfClaim('disputedLand', e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  12(b) Disputed land under claim (Section 3(1)(f))
                </span>
                <span className="text-xs text-slate-500">
                  Rights in and over disputed lands under any nomenclature in any State where claims are disputed.
                </span>
              </div>
            </label>
            {data.natureOfClaim.disputedLand && (
              <input
                type="text"
                value={data.natureOfClaim.disputedLandDetails}
                onChange={(e) => updateNatureOfClaim('disputedLandDetails', e.target.value)}
                placeholder="Specify dispute background / case reference if any..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
              />
            )}
          </div>

          {/* 12(c) Pattas / Leases / Grants */}
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.natureOfClaim.pattasLeasesGrants}
                onChange={(e) => updateNatureOfClaim('pattasLeasesGrants', e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  12(c) Pattas / leases / grants issued by any local authority or State Govt (Section 3(1)(g))
                </span>
                <span className="text-xs text-slate-500">
                  Conversion of pattas or leases or grants on forest land to titles.
                </span>
              </div>
            </label>
            {data.natureOfClaim.pattasLeasesGrants && (
              <input
                type="text"
                value={data.natureOfClaim.pattasLeasesDetails}
                onChange={(e) => updateNatureOfClaim('pattasLeasesDetails', e.target.value)}
                placeholder="Enter Patta/Lease/Grant number, date and issuing authority..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
              />
            )}
          </div>

          {/* 12(d) Forest Villages / Old Habitation */}
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.natureOfClaim.forestVillageLand}
                onChange={(e) => updateNatureOfClaim('forestVillageLand', e.target.value)}
                className="w-4 h-4 text-emerald-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  12(d) Forest village land / old habitation / un-surveyed village (Section 3(1)(h))
                </span>
                <span className="text-xs text-slate-500">
                  Settlement and conversion of forest village lands into revenue village titles.
                </span>
              </div>
            </label>
            {data.natureOfClaim.forestVillageLand && (
              <input
                type="text"
                value={data.natureOfClaim.forestVillageDetails}
                onChange={(e) => updateNatureOfClaim('forestVillageDetails', e.target.value)}
                placeholder="Specify forest village name / settlement details..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
              />
            )}
          </div>

          {/* 12(e) Rehabilitation / Displacement without compensation */}
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.natureOfClaim.displacementWithoutCompensation || data.natureOfClaim.rehabilitationLand}
                onChange={(e) => {
                  updateNatureOfClaim('displacementWithoutCompensation', e.target.checked);
                  updateNatureOfClaim('rehabilitationLand', e.target.checked);
                }}
                className="w-4 h-4 text-emerald-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  12(e) Displacement without compensation / Entitlement for rehabilitation (Section 3(1)(m))
                </span>
                <span className="text-xs text-slate-500">
                  Land for which alternative land was provided or entitled for rehabilitation.
                </span>
              </div>
            </label>
            {(data.natureOfClaim.displacementWithoutCompensation || data.natureOfClaim.rehabilitationLand) && (
              <input
                type="text"
                value={data.natureOfClaim.displacementDetails}
                onChange={(e) => updateNatureOfClaim('displacementDetails', e.target.value)}
                placeholder="Details of displacement / project name / year..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
              />
            )}
          </div>

          {/* 12(f) Other traditional rights */}
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.natureOfClaim.otherTraditionalRights}
                onChange={(e) => updateNatureOfClaim('otherTraditionalRights', e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  12(f) Any other traditional right customarily enjoyed (Section 3(1)(l))
                </span>
              </div>
            </label>
            {data.natureOfClaim.otherTraditionalRights && (
              <input
                type="text"
                value={data.natureOfClaim.otherTraditionalRightsDetails}
                onChange={(e) => updateNatureOfClaim('otherTraditionalRightsDetails', e.target.value)}
                placeholder="Describe any other traditional right..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
              />
            )}
          </div>
        </div>
      </div>

      {/* Section 13: Evidence in Support */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
              13
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                13. {t.evidenceHeading}
              </h3>
              <p className="text-xs text-slate-500">{t.evidenceIntro}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {/* Govt records */}
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.evidence.govtRecords}
                onChange={(e) => updateEvidence('govtRecords', e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  13(a) Government records / Voter List / Census / Maps / Offence receipts (POR) / Forest settlement records
                </span>
              </div>
            </label>
            {data.evidence.govtRecords && (
              <input
                type="text"
                value={data.evidence.govtRecordsDetails}
                onChange={(e) => updateEvidence('govtRecordsDetails', e.target.value)}
                placeholder="e.g. Voter List 1995 serial 142; Forest Offence Receipt 1998..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
              />
            )}
          </div>

          {/* Physical structures */}
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.evidence.physicalStructures}
                onChange={(e) => updateEvidence('physicalStructures', e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  13(b) Physical structures / Houses / Wells / Bunds (medhbandi) / Agricultural improvements / Graves / Old fruit trees
                </span>
              </div>
            </label>
            {data.evidence.physicalStructures && (
              <input
                type="text"
                value={data.evidence.physicalStructuresDetails}
                onChange={(e) => updateEvidence('physicalStructuresDetails', e.target.value)}
                placeholder="e.g. Ancestral mud house, stone bunding, 1 dug well, 6 Mahua trees..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
              />
            )}
          </div>

          {/* Statements of elders */}
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.evidence.elderStatements}
                onChange={(e) => updateEvidence('elderStatements', e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  13(c) Statements of elders / Village headmen / Traditional authority / Gram Sabha resolution
                </span>
              </div>
            </label>
            {data.evidence.elderStatements && (
              <input
                type="text"
                value={data.evidence.elderStatementsDetails}
                onChange={(e) => updateEvidence('elderStatementsDetails', e.target.value)}
                placeholder="e.g. Testimony by elder Shri Mangal Ram and Gram Sabha Resolution..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
              />
            )}
          </div>

          {/* Traditional Structures */}
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.evidence.traditionalStructures}
                onChange={(e) => updateEvidence('traditionalStructures', e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  13(d) Traditional structures / Customary marks / Cattle pens
                </span>
              </div>
            </label>
            {data.evidence.traditionalStructures && (
              <input
                type="text"
                value={data.evidence.traditionalStructuresDetails}
                onChange={(e) => updateEvidence('traditionalStructuresDetails', e.target.value)}
                placeholder="Describe traditional structures / markers..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
              />
            )}
          </div>
        </div>
      </div>

      {/* Section 14: Other Information & Signatures Block */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-200 pb-3 flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
            14
          </div>
          <h3 className="text-base font-bold text-slate-900">
            14. {t.otherInfoHeading}
          </h3>
        </div>

        <div>
          <textarea
            rows={3}
            value={data.otherInformation}
            onChange={(e) => updateField('otherInformation', e.target.value)}
            placeholder="Any other customary facts, historical notes or livelihood details..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              {t.place}
            </label>
            <input
              type="text"
              value={data.placeOfSubmission}
              onChange={(e) => updateField('placeOfSubmission', e.target.value)}
              placeholder="e.g. Dhamtari" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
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
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            />
          </div>
        </div>

        {/* Signature Notice Box */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3.5 flex items-start gap-2.5 text-xs text-amber-900 mt-2">
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong>{t.signatureHeading}:</strong> {t.signatureBlankNote}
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
                <span>{language === 'hi' ? 'विवरण पूरा भर लिया? सीधा A4 प्रिंट करें' : (language === 'ur' ? 'تفصیلات مکمل ہیں؟ براہ راست A4 پرنٹ کریں' : 'Form Details Filled? Direct A4 Print Ready')}</span>
              </div>
              <p className="text-[11px] text-slate-300">
                {language === 'hi' ? 'विहित सरकारी राजपत्र A4 प्रारूप में सभी भरी हुई जानकारियों के साथ तुरंत प्रिंट करें।' : (language === 'ur' ? 'سرکاری A4 فارمیٹ میں تمام مندرجات کے ساتھ فوری پرنٹ کریں۔' : 'Instantly print official statutory Form A on standard A4 paper with all filled data.')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onDirectPrint && (
              <button
                type="button"
                id="forma-bottom-direct-print-btn"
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

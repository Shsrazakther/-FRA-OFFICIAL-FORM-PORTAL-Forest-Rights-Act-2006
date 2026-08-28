import React from 'react';
import { FormBData, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Compass, Users, CheckSquare, FileText, AlertCircle, CheckCircle2, Printer, Eye } from 'lucide-react';
import { validateFormBFields } from '../utils/validation';
import { ValidationTrackerBanner } from './ValidationTrackerBanner';

interface FormBEditorProps {
  data: FormBData;
  onChange: (updated: FormBData) => void;
  language: Language;
  onPreviewClick?: () => void;
  onDirectPrint?: () => void;
}

export const FormBEditor: React.FC<FormBEditorProps> = ({ data, onChange, language, onPreviewClick, onDirectPrint }) => {
  const t = TRANSLATIONS[language];
  const validation = validateFormBFields(data, language);
  const { errors } = validation;

  const updateField = <K extends keyof FormBData>(key: K, value: FormBData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const updateCommunityRight = (field: keyof FormBData['communityRights'], value: any) => {
    onChange({
      ...data,
      communityRights: {
        ...data.communityRights,
        [field]: value
      }
    });
  };

  const updateBoundary = (direction: 'north' | 'south' | 'east' | 'west', value: string) => {
    onChange({
      ...data,
      boundaries: {
        ...data.boundaries,
        [direction]: value
      }
    });
  };

  const updateEvidence = (field: keyof FormBData['evidence'], value: any) => {
    onChange({
      ...data,
      evidence: {
        ...data.evidence,
        [field]: value
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Official Form Header Banner */}
      <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-mono font-bold tracking-widest uppercase bg-teal-700/60 text-teal-200 px-2.5 py-0.5 rounded border border-teal-500/30">
            ANNEXURE - FORM B [See Rule 11(1)]
          </span>
          <span className="text-xs text-slate-300 font-medium">
            Sections 3(1)(b), (c), (d), (e), (f), (g), (h), (i), (j), (k), (l), (m) & 4(1)
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          CLAIM FORM FOR COMMUNITY RIGHTS (FORM B)
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">
          Prescribed format for Gram Sabhas & Forest Dwelling Communities claiming collective customary forest rights.
        </p>
      </div>

      {/* Live Real-time Validation Tracker Banner */}
      <ValidationTrackerBanner
        validation={validation}
        language={language}
        onPreviewClick={onPreviewClick}
      />

      {/* 1. Name of Claimants & Category */}
      <div
        id="section-formb-category"
        className={`rounded-xl p-5 sm:p-6 shadow-xs space-y-4 transition-all ${
          errors.communityName || errors.categoryStatus
            ? 'bg-rose-50/20 border-2 border-rose-400 ring-1 ring-rose-400/20'
            : 'bg-white border border-slate-200'
        }`}
      >
        <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
              1
            </div>
            <h3 className="text-base font-bold text-slate-900">
              1. Name of Claimant(s) / Community Identification
            </h3>
          </div>
          {errors.communityName || errors.categoryStatus ? (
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

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
            Name of the Claimant(s) / Gram Sabha / Forest Community <span className="text-rose-600 font-bold">*</span>
          </label>
          <input
            id="input-formb-community"
            type="text"
            value={data.communityName}
            onChange={(e) => updateField('communityName', e.target.value)}
            placeholder="e.g. Gram Sabha Birgudi / Gond & Baiga Tribal Community" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
            className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
              errors.communityName
                ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                : 'border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-500 bg-white'
            }`}
          />
          {errors.communityName && (
            <p className="mt-1.5 text-xs text-rose-600 font-semibold flex items-center gap-1.5 animate-fadeIn">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
              <span>{errors.communityName}</span>
            </p>
          )}
        </div>

        {errors.categoryStatus && (
          <div className="p-2.5 rounded-lg bg-rose-100/70 border border-rose-300 text-xs font-semibold text-rose-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errors.categoryStatus}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* FDST Community */}
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">
                (a) FDST Community (Forest Dwelling ST):
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateField('isFDSTCommunity', true)}
                  className={`px-3 py-1 text-xs font-bold rounded ${
                    data.isFDSTCommunity === true ? 'bg-teal-700 text-white' : 'bg-white border text-slate-700'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => updateField('isFDSTCommunity', false)}
                  className={`px-3 py-1 text-xs font-bold rounded ${
                    data.isFDSTCommunity === false ? 'bg-slate-700 text-white' : 'bg-white border text-slate-700'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
            {data.isFDSTCommunity && (
              <input
                type="text"
                value={data.fdstDetails}
                onChange={(e) => updateField('fdstDetails', e.target.value)}
                placeholder="Specify Scheduled Tribe community name(s)..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            )}
          </div>

          {/* OTFD Community */}
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">
                (b) OTFD Community (Other Traditional Forest Dweller):
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateField('isOTFDCommunity', true)}
                  className={`px-3 py-1 text-xs font-bold rounded ${
                    data.isOTFDCommunity === true ? 'bg-teal-700 text-white' : 'bg-white border text-slate-700'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => updateField('isOTFDCommunity', false)}
                  className={`px-3 py-1 text-xs font-bold rounded ${
                    data.isOTFDCommunity === false ? 'bg-slate-700 text-white' : 'bg-white border text-slate-700'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
            {data.isOTFDCommunity && (
              <input
                type="text"
                value={data.otfdDetails}
                onChange={(e) => updateField('otfdDetails', e.target.value)}
                placeholder="Specify 75 years / 3 generations proof details..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            )}
          </div>
        </div>
      </div>

      {/* 2 to 5: Village, GP, Tehsil, District */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
              2-5
            </div>
            <h3 className="text-base font-bold text-slate-900">
              2-5. Administrative Jurisdiction Details
            </h3>
          </div>
          {errors.village || errors.gramPanchayat || errors.tehsil || errors.district ? (
            <span className="text-[11px] font-bold text-rose-600 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>Location missing</span>
            </span>
          ) : (
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Jurisdiction Complete</span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              2. {t.village} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-formb-village"
              type="text"
              value={data.village}
              onChange={(e) => updateField('village', e.target.value)}
              placeholder="e.g. Birgudi Forest Area" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.village
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-500 bg-white'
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
              3. {t.gramPanchayat} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-formb-gp"
              type="text"
              value={data.gramPanchayat}
              onChange={(e) => updateField('gramPanchayat', e.target.value)}
              placeholder="e.g. Birgudi" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.gramPanchayat
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-500 bg-white'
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
              4. {t.tehsil} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-formb-tehsil"
              type="text"
              value={data.tehsil}
              onChange={(e) => updateField('tehsil', e.target.value)}
              placeholder="e.g. Nagri" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.tehsil
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-500 bg-white'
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
              5. {t.district} <span className="text-rose-600 font-bold">*</span>
            </label>
            <input
              id="input-formb-district"
              type="text"
              value={data.district}
              onChange={(e) => updateField('district', e.target.value)}
              placeholder="e.g. Dhamtari" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
              className={`w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-all ${
                errors.district
                  ? 'border-2 border-rose-500 ring-1 ring-rose-500/30 focus:border-rose-600 focus:ring-rose-500 bg-rose-50/20 text-slate-900 placeholder:text-slate-400'
                  : 'border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-500 bg-white'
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

      {/* 6. Nature of Community Rights Enjoyed (Section 3(1)(b)-(m)) */}
      <div
        id="section-formb-rights"
        className={`rounded-xl p-5 sm:p-6 shadow-xs space-y-4 transition-all ${
          errors.communityRights
            ? 'bg-rose-50/20 border-2 border-rose-400 ring-1 ring-rose-400/20'
            : 'bg-white border border-slate-200'
        }`}
      >
        <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
              6
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                6. Nature of Community Rights Enjoyed [Section 3(1)] <span className="text-rose-600 font-bold">*</span>
              </h3>
              <p className="text-xs text-slate-500">
                Check all customary collective rights claimed by the Gram Sabha/Community:
              </p>
            </div>
          </div>
          {errors.communityRights && (
            <span className="text-[11px] font-bold text-rose-600 bg-rose-100 border border-rose-300 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>Select At Least 1 Right</span>
            </span>
          )}
        </div>

        {errors.communityRights && (
          <div className="p-2.5 rounded-lg bg-rose-100/70 border border-rose-300 text-xs font-semibold text-rose-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errors.communityRights}</span>
          </div>
        )}

        <div className="space-y-3">
          {/* Nistar */}
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.communityRights.nistarRights}
                onChange={(e) => updateCommunityRight('nistarRights', e.target.checked)}
                className="w-4 h-4 text-teal-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  6(a) Community rights such as nistar (fuelwood, timber for agriculture/housing, small bamboo, etc.) (Section 3(1)(b))
                </span>
              </div>
            </label>
            {data.communityRights.nistarRights && (
              <input
                type="text"
                value={data.communityRights.nistarDetails}
                onChange={(e) => updateCommunityRight('nistarDetails', e.target.value)}
                placeholder="Details of nistar rights customarily exercised..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            )}
          </div>

          {/* MFP */}
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.communityRights.minorForestProduce}
                onChange={(e) => updateCommunityRight('minorForestProduce', e.target.checked)}
                className="w-4 h-4 text-teal-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  6(b) Right of ownership, access to collect, use, and dispose of minor forest produce (MFP) (Section 3(1)(c))
                </span>
                <span className="text-xs text-slate-500">
                  Includes Tendu patta, Mahua, Harra, Baheda, Lac, Honey, Sal seeds, medicinal herbs, bamboo, etc.
                </span>
              </div>
            </label>
            {data.communityRights.minorForestProduce && (
              <input
                type="text"
                value={data.communityRights.mfpDetails}
                onChange={(e) => updateCommunityRight('mfpDetails', e.target.value)}
                placeholder="List major minor forest produces collected and traded..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            )}
          </div>

          {/* Water bodies & Fishing */}
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.communityRights.waterBodiesAndFishing}
                onChange={(e) => updateCommunityRight('waterBodiesAndFishing', e.target.checked)}
                className="w-4 h-4 text-teal-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  6(c) Community uses of water bodies and fish & other products of water bodies (Section 3(1)(d))
                </span>
              </div>
            </label>
            {data.communityRights.waterBodiesAndFishing && (
              <input
                type="text"
                value={data.communityRights.waterBodiesDetails}
                onChange={(e) => updateCommunityRight('waterBodiesDetails', e.target.value)}
                placeholder="Specify names of ponds, streams, checkdams and fishing rights..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            )}
          </div>

          {/* Grazing */}
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.communityRights.grazingAndPastoral}
                onChange={(e) => updateCommunityRight('grazingAndPastoral', e.target.checked)}
                className="w-4 h-4 text-teal-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  6(d) Grazing rights (both settled or transhumant) and pastoralist seasonal access (Section 3(1)(d))
                </span>
              </div>
            </label>
            {data.communityRights.grazingAndPastoral && (
              <input
                type="text"
                value={data.communityRights.grazingDetails}
                onChange={(e) => updateCommunityRight('grazingDetails', e.target.value)}
                placeholder="Details of traditional pastures, cattle numbers and seasonal routes..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            )}
          </div>

          {/* Biodiversity & Traditional Knowledge */}
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.communityRights.biodiversityTraditionalKnowledge}
                onChange={(e) => updateCommunityRight('biodiversityTraditionalKnowledge', e.target.checked)}
                className="w-4 h-4 text-teal-600 rounded mt-0.5"
              />
              <div>
                <span className="font-bold text-xs text-slate-800 block">
                  6(e) Right of access to biodiversity and community intellectual property / traditional knowledge (Section 3(1)(k))
                </span>
              </div>
            </label>
            {data.communityRights.biodiversityTraditionalKnowledge && (
              <input
                type="text"
                value={data.communityRights.biodiversityDetails}
                onChange={(e) => updateCommunityRight('biodiversityDetails', e.target.value)}
                placeholder="Details of traditional medicinal knowledge / cultural heritage..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            )}
          </div>
        </div>
      </div>

      {/* 7. Extent of Community Rights Area & Boundaries */}
      {/* 7. Extent of Community Rights / Forest Area Claimed */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-200 pb-3 flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
            7
          </div>
          <h3 className="text-base font-bold text-slate-900">
            7. Extent of Community Rights / Forest Area Claimed
          </h3>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
            Approximate Forest Area Claimed (in Hectares / Acres)
          </label>
          <input
            type="text"
            value={data.extentOfAreaClaimed}
            onChange={(e) => updateField('extentOfAreaClaimed', e.target.value)}
            placeholder="e.g. 450 Hectares (Encompassing Compartments 104, 105 and customary Nistar boundary)" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
          />
        </div>
      </div>

      {/* 8 & 9. Evidence & Signatures */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-200 pb-3 flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
            8-9
          </div>
          <h3 className="text-base font-bold text-slate-900">
            8-9. Evidence in Support & Gram Sabha Representatives
          </h3>
        </div>

        <div className="space-y-3">
          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.evidence.communityRecords}
                onChange={(e) => updateEvidence('communityRecords', e.target.checked)}
                className="w-4 h-4 text-teal-600 rounded mt-0.5"
              />
              <span className="font-bold text-xs text-slate-800">
                8(a) Community records / Nistar Patrak / Wajib-ul-arz / Customary settlement registers
              </span>
            </label>
            {data.evidence.communityRecords && (
              <input
                type="text"
                value={data.evidence.communityRecordsDetails}
                onChange={(e) => updateEvidence('communityRecordsDetails', e.target.value)}
                placeholder="Details of Nistar Patrak / entry numbers..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            )}
          </div>

          <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={data.evidence.elderVillageStatements}
                onChange={(e) => updateEvidence('elderVillageStatements', e.target.checked)}
                className="w-4 h-4 text-teal-600 rounded mt-0.5"
              />
              <span className="font-bold text-xs text-slate-800">
                8(b) Gram Sabha resolution / Statements of village elders / Traditional councils
              </span>
            </label>
            {data.evidence.elderVillageStatements && (
              <input
                type="text"
                value={data.evidence.elderStatementsDetails}
                onChange={(e) => updateEvidence('elderStatementsDetails', e.target.value)}
                placeholder="Gram Sabha meeting date, resolution number..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
                className="w-full mt-2 px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
              />
            )}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
            9. Any Other Information
          </label>
          <textarea
            rows={2}
            value={data.otherInformation}
            onChange={(e) => updateField('otherInformation', e.target.value)}
            placeholder="Historical notes or customary practices..." onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded bg-white"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              Authorized Representatives of Gram Sabha / Community
            </label>
            <input
              type="text"
              value={data.authorizedRepresentatives}
              onChange={(e) => updateField('authorizedRepresentatives', e.target.value)}
              placeholder="e.g. Pradhan / Sarpanch / FRC Members" onFocus={(e) => { e.target.dataset.ph = e.target.placeholder; e.target.placeholder = ''; }} onBlur={(e) => { e.target.placeholder = e.target.dataset.ph || ''; }}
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
        <div className="bg-teal-50 border border-teal-200 rounded-lg p-3.5 flex items-start gap-2.5 text-xs text-teal-900 mt-2">
          <AlertCircle className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
          <div>
            <strong>Official Signature / Seal Box:</strong> In the generated official PDF, spaces for signature/thumb impressions of Gram Sabha members & Forest Rights Committee are preserved blank for physical signing.
          </div>
        </div>

        {/* Direct A4 Print Action Prompt Card */}
        <div className="bg-gradient-to-r from-teal-950/80 to-emerald-950/80 border border-teal-500/40 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-white shadow-md mt-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-300 shrink-0">
              <Printer className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-bold text-teal-100 flex items-center gap-1.5">
                <span>{language === 'hi' ? 'विवरण पूरा भर लिया? सीधा A4 प्रिंट करें' : (language === 'ur' ? 'تفصیلات مکمل ہیں؟ براہ راست A4 پرنٹ کریں' : 'Form B Details Filled? Direct A4 Print Ready')}</span>
              </div>
              <p className="text-[11px] text-slate-300">
                {language === 'hi' ? 'विहित सरकारी राजपत्र Form B प्रारूप में सभी भरी हुई जानकारियों के साथ तुरंत प्रिंट करें।' : (language === 'ur' ? 'سرکاری A4 فارمیٹ میں تمام کمیونٹی دعوے کے مندرجات کے ساتھ فوری پرنٹ کریں۔' : 'Instantly print official statutory Form B on standard A4 paper with all filled data.')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onDirectPrint && (
              <button
                type="button"
                id="formb-bottom-direct-print-btn"
                onClick={onDirectPrint}
                className="px-4 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white text-xs sm:text-sm font-bold rounded-lg shadow-md border border-teal-400/40 flex items-center gap-1.5 transition-all cursor-pointer hover:scale-[1.02]"
              >
                <Printer className="w-4 h-4 text-teal-100" />
                <span>{t.directA4Print || 'Direct A4 Print'}</span>
              </button>
            )}
            {onPreviewClick && (
              <button
                type="button"
                onClick={onPreviewClick}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-600 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-teal-400" />
                <span>{t.previewAndDownload}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

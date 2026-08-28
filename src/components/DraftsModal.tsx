import React, { useState } from 'react';
import { SavedDraft, FormType, Language, FormAData, FormBData, FormCData } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { FolderOpen, Save, Trash2, Download, Upload, Clock, CheckCircle2, X, FileText, ArrowRight } from 'lucide-react';

interface DraftsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedDrafts: SavedDraft[];
  onLoadDraft: (draft: SavedDraft) => void;
  onSaveCurrentAsDraft: (title: string) => void;
  onDeleteDraft: (id: string) => void;
  currentFormType: FormType;
  language: Language;
}

export const DraftsModal: React.FC<DraftsModalProps> = ({
  isOpen,
  onClose,
  savedDrafts,
  onLoadDraft,
  onSaveCurrentAsDraft,
  onDeleteDraft,
  currentFormType,
  language
}) => {
  if (!isOpen) return null;

  const t = TRANSLATIONS[language];
  const [newDraftTitle, setNewDraftTitle] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSave = () => {
    const title = newDraftTitle.trim() || `Draft ${currentFormType} - ${new Date().toLocaleDateString()}`;
    onSaveCurrentAsDraft(title);
    setNewDraftTitle('');
    setSuccessMsg('Draft saved successfully to browser storage!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleExportJson = (draft: SavedDraft) => {
    const jsonStr = JSON.stringify(draft, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FRA_Draft_${draft.formType}_${draft.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.formType && parsed.data) {
          onLoadDraft(parsed);
          onClose();
        } else if (parsed.activeFormType && (parsed.formAData || parsed.formBData || parsed.formCData)) {
          const type = parsed.activeFormType;
          const data = type === 'FORM_A' ? parsed.formAData : type === 'FORM_B' ? parsed.formBData : parsed.formCData;
          onLoadDraft({
            id: `imported-${Date.now()}`,
            formType: type,
            title: `Restored Snapshot - ${new Date().toLocaleDateString()}`,
            updatedAt: new Date().toLocaleString(),
            data,
            supportingDocs: parsed.attachedDocs || [],
          });
          onClose();
        } else {
          alert('Invalid FRA draft backup JSON format.');
        }
      } catch (err) {
        alert('Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[85vh] flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center">
              <FolderOpen className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-bold text-base">
                {t.loadDraft}
              </h3>
              <p className="text-xs text-slate-300">
                Save in browser & continue anytime on this device
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 text-xs">
          {/* Quick Save Current Form Box */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <h4 className="font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <Save className="w-4 h-4 text-emerald-600" />
              <span>Save Current Progress as New Draft</span>
            </h4>
            <div className="flex gap-2">
              <input
                type="text"
                value={newDraftTitle}
                onChange={(e) => setNewDraftTitle(e.target.value)}
                placeholder={`e.g. My ${currentFormType} Claim - Village Dhamtari`}
                className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg shadow-xs transition-colors shrink-0"
              >
                Save Draft
              </button>
            </div>
            {successMsg && (
              <div className="text-emerald-700 font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{successMsg}</span>
              </div>
            )}
          </div>

          {/* Saved Drafts List */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 uppercase tracking-wide">
              Saved Drafts on this Device ({savedDrafts.length})
            </h4>

            {savedDrafts.length === 0 ? (
              <div className="text-center py-8 border border-dashed border-slate-300 rounded-xl text-slate-400">
                No saved drafts found yet.
              </div>
            ) : (
              <div className="space-y-2.5">
                {savedDrafts.map((draft) => (
                  <div
                    key={draft.id}
                    className="p-3.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white shadow-2xs flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-800 border">
                          {draft.formType}
                        </span>
                        <span className="font-bold text-slate-900 text-sm">
                          {draft.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Saved on: {draft.updatedAt}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onDeleteDraft(draft.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded bg-slate-100 hover:bg-rose-50"
                        title="Delete draft"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => {
                          onLoadDraft(draft);
                          onClose();
                        }}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg flex items-center gap-1 text-xs"
                      >
                        <span>Load Form</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-100 p-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg text-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

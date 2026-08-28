import React, { useState } from 'react';
import { AttachedDoc, Language, FormType } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { FileCheck, Upload, Trash2, FileText, CheckCircle2, ShieldCheck, X, Plus, AlertCircle } from 'lucide-react';

interface SupportingDocsManagerProps {
  isOpen: boolean;
  onClose: () => void;
  attachedDocs: AttachedDoc[];
  onAddDoc: (doc: AttachedDoc) => void;
  onRemoveDoc: (id: string) => void;
  formType: FormType;
  language: Language;
}

export const SupportingDocsManager: React.FC<SupportingDocsManagerProps> = ({
  isOpen,
  onClose,
  attachedDocs,
  onAddDoc,
  onRemoveDoc,
  formType,
  language
}) => {
  if (!isOpen) return null;

  const t = TRANSLATIONS[language];
  const [docName, setDocName] = useState('');
  const [docType, setDocType] = useState('Govt Record / Voter ID');
  const [notes, setNotes] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const newDoc: AttachedDoc = {
      id: `doc-${Date.now()}`,
      name: docName.trim() || file.name,
      docType: docType,
      size: file.size,
      uploadedAt: new Date().toLocaleDateString(),
      notes: notes.trim() || 'Attached for Gram Sabha submission file'
    };

    onAddDoc(newDoc);
    setDocName('');
    setNotes('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-teal-600/30 border border-teal-400/40 flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <h3 className="font-bold text-base">
                {t.docsChecklistTitle}
              </h3>
              <p className="text-xs text-slate-300">
                Statutory Evidence Documents Envelope (Separate from Prescribed Form)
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

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {/* Statutory Separation Notice */}
          <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
            <div>
              <strong className="block mb-0.5">Separate Supporting Documents File:</strong>
              {t.uploadDocumentNote}
            </div>
          </div>

          {/* Acceptable Evidence Checklist Guide under Rule 13 */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <h4 className="font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Official List of Acceptable Evidence under Rule 13 of FRA Rules</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
              <div className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Voter ID Card / Electoral Rolls prior to 13.12.2005</span>
              </div>
              <div className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Ration Card, Caste Certificate (ST) / Tribal record</span>
              </div>
              <div className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Forest Offence Receipts (POR), Fine slips, Nistar pass</span>
              </div>
              <div className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Old Pattas, Leases, Revenue records, Census listing</span>
              </div>
              <div className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Village Elder testimonies & Gram Sabha Resolution</span>
              </div>
              <div className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Proof of 75 yrs continuous residence for OTFDs</span>
              </div>
            </div>
          </div>

          {/* Upload New Document Box */}
          <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3">
            <h4 className="font-bold text-slate-900 uppercase tracking-wide">
              Add Document to Personal Filing Envelope
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Document Label / Title:</label>
                <input
                  type="text"
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  placeholder="e.g. ST Caste Certificate / Voter List 1995"
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Category Type:</label>
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                >
                  <option value="ST Caste Certificate">ST Caste Certificate</option>
                  <option value="OTFD 75-Year Residence Proof">OTFD 75-Year Residence Proof</option>
                  <option value="Voter ID / Electoral Roll">Voter ID / Electoral Roll</option>
                  <option value="Ration Card / Govt ID">Ration Card / Govt ID</option>
                  <option value="Forest Department Record / Lease Slip">Forest Department Record / Lease Slip</option>
                  <option value="Gram Sabha Resolution Copy">Gram Sabha Resolution Copy</option>
                  <option value="Boundary Map / Khasra Survey">Boundary Map / Khasra Survey</option>
                  <option value="Elder Statement / Affidavit">Elder Statement / Affidavit</option>
                  <option value="Other Evidence">Other Evidence</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Notes / Certificate No:</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. CG/DHM/2018/8892 issued by SDM Nagri"
                className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg shadow-xs transition-colors">
                <Upload className="w-4 h-4" />
                <span>Upload File Attachment</span>
                <input
                  type="file"
                  onChange={handleFileUpload}
                  className="hidden"
                  accept="image/*,.pdf,.doc,.docx"
                />
              </label>
            </div>
          </div>

          {/* List of Attached Documents */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 uppercase tracking-wide">
              Your Attached Document Checklist ({attachedDocs.length})
            </h4>

            {attachedDocs.length === 0 ? (
              <div className="text-center py-6 border border-dashed border-slate-300 rounded-xl text-slate-400">
                No supporting documents added yet. Upload files above to maintain your submission file envelope.
              </div>
            ) : (
              <div className="space-y-2">
                {attachedDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{doc.name}</div>
                        <div className="text-slate-500 text-[11px]">
                          {doc.docType} • {doc.notes}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveDoc(doc.id)}
                      className="text-slate-400 hover:text-rose-600 p-1.5 rounded"
                      title="Remove attachment"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

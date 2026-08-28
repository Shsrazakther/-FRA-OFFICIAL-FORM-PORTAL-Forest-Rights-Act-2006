import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserDocument } from '../types';
import { 
  Printer, Download, Eye, Trash2, X, Search, FileText, 
  Calendar, CheckCircle2, AlertCircle, Sparkles, Filter 
} from 'lucide-react';

interface MyDocumentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPreviewDoc?: (doc: UserDocument) => void;
}

export const MyDocumentsModal: React.FC<MyDocumentsModalProps> = ({
  isOpen,
  onClose,
  onOpenPreviewDoc
}) => {
  const { fetchUserDocuments, deleteUserDocument } = useAuth();
  const [documents, setDocuments] = useState<UserDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<string>('ALL');

  const loadDocs = async () => {
    setLoading(true);
    const docs = await fetchUserDocuments();
    setDocuments(docs || []);
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      loadDocs();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDelete = async (docId: string) => {
    if (window.confirm('Are you sure you want to remove this document record?')) {
      await deleteUserDocument(docId);
      await loadDocs();
    }
  };

  const filtered = documents.filter(d => {
    const matchesSearch = 
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.docType.toLowerCase().includes(search.toLowerCase()) ||
      (d.claimantName && d.claimantName.toLowerCase().includes(search.toLowerCase()));
    
    if (!matchesSearch) return false;
    if (filterType === 'ALL') return true;
    return d.docType === filterType;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden max-h-[85vh] flex flex-col animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-slate-950 p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Official Generated Documents & PDFs
              </h3>
              <p className="text-xs text-slate-400">
                Generated statutory FRA forms, notices, evidence checklists & FRC resolutions
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="p-4 bg-slate-900/50 border-b border-slate-800 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search documents by title, claimant or type..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <select
            value={filterType}
            onChange={e => setFilterType(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:border-blue-500 focus:outline-none"
          >
            <option value="ALL">All Document Types</option>
            <option value="FORM_A_PDF">Form A Statutory PDF</option>
            <option value="FORM_B_PDF">Form B Statutory PDF</option>
            <option value="FORM_C_PDF">Form C Statutory PDF</option>
            <option value="FRC_LETTER">FRC Official Notice</option>
            <option value="EVIDENCE_CHECKLIST">Evidence Checklist</option>
          </select>
        </div>

        {/* List of Documents */}
        <div className="p-6 overflow-y-auto flex-1 space-y-3">
          {loading ? (
            <div className="p-12 text-center text-slate-400 space-y-2">
              <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs">Loading document records...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-slate-400 space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-800 text-slate-500 flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-slate-300">
                {search ? 'No matching documents found.' : 'No generated documents recorded yet.'}
              </p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                When you click "Print / Generate PDF" or create an FRC official notice, it is automatically cataloged in your private document vault.
              </p>
            </div>
          ) : (
            filtered.map(doc => (
              <div
                key={doc.docId}
                className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 hover:border-blue-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      {doc.docType.replace('_', ' ')}
                    </span>
                    <span className="font-bold text-white text-sm">
                      {doc.title}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400">
                    {doc.claimantName && (
                      <span>Claimant: <strong className="text-slate-200">{doc.claimantName}</strong></span>
                    )}
                    <span className="flex items-center gap-1 font-mono text-slate-500">
                      <Calendar className="w-3 h-3" />
                      {new Date(doc.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  {onOpenPreviewDoc && (
                    <button
                      onClick={() => {
                        onOpenPreviewDoc(doc);
                        onClose();
                      }}
                      className="px-3 py-1.5 bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview / Print</span>
                    </button>
                  )}

                  <button
                    onClick={() => handleDelete(doc.docId)}
                    className="p-1.5 bg-rose-950/40 hover:bg-rose-900/60 text-rose-400 rounded-lg transition-colors cursor-pointer"
                    title="Delete document record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Total Documents: {documents.length}
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

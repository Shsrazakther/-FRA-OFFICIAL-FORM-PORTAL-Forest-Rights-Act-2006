import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserActivity } from '../types';
import { 
  Activity, Calendar, Clock, X, Search, ShieldCheck, 
  FileText, CheckCircle2, UserPlus, Save, Trash2, ArrowUpRight
} from 'lucide-react';

interface ActivityLogModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ActivityLogModal: React.FC<ActivityLogModalProps> = ({
  isOpen,
  onClose
}) => {
  const { fetchUserActivities } = useAuth();
  const [activities, setActivities] = useState<UserActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const loadLogs = async () => {
    setLoading(true);
    const logs = await fetchUserActivities();
    setActivities(logs || []);
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      loadLogs();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filtered = activities.filter(a => 
    a.description.toLowerCase().includes(search.toLowerCase()) ||
    a.action.toLowerCase().includes(search.toLowerCase()) ||
    (a.details && JSON.stringify(a.details).toLowerCase().includes(search.toLowerCase()))
  );

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'CLAIMANT_CREATED':
      case 'CLAIMANT_UPDATED':
        return <UserPlus className="w-4 h-4 text-emerald-400" />;
      case 'CLAIM_SAVED':
      case 'FORM_AUTOSAVED':
        return <Save className="w-4 h-4 text-teal-400" />;
      case 'CLAIM_DELETED':
      case 'CLAIMANT_DELETED':
        return <Trash2 className="w-4 h-4 text-rose-400" />;
      case 'DOCUMENT_GENERATED':
        return <FileText className="w-4 h-4 text-blue-400" />;
      default:
        return <Activity className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden max-h-[85vh] flex flex-col animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-slate-950 p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Account Activity & Audit Logs
              </h3>
              <p className="text-xs text-slate-400">
                Chronological record of form submissions, autosaves, edits, and claim modifications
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

        {/* Search */}
        <div className="p-4 bg-slate-900/50 border-b border-slate-800">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search audit trail by keyword, action or description..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder:text-slate-500 focus:border-teal-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Activities List */}
        <div className="p-6 overflow-y-auto flex-1 space-y-3">
          {loading ? (
            <div className="p-12 text-center text-slate-400 space-y-2">
              <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs">Fetching encrypted activity trail...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-slate-400 space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-800 text-slate-500 flex items-center justify-center mx-auto">
                <Activity className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-slate-300">
                {search ? 'No activities matched your search.' : 'No recorded activity yet.'}
              </p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                As you create claimants, fill forms, and export PDFs, all operations will be tracked here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map(act => (
                <div
                  key={act.activityId}
                  className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-start gap-3.5"
                >
                  <div className="p-2 rounded-xl bg-slate-900 border border-slate-700 shrink-0 mt-0.5">
                    {getActionIcon(act.action)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-white text-xs">
                        {act.description}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1 shrink-0">
                        <Clock className="w-3 h-3" />
                        {new Date(act.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400/80 uppercase block mt-0.5">
                      Action: {act.action}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Total Activities Logged: {activities.length}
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

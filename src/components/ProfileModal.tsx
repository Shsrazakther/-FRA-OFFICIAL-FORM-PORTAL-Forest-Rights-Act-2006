import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, Mail, Shield, Calendar, Clock, X, CheckCircle2, 
  MapPin, Phone, Building2, KeyRound, Award
} from 'lucide-react';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose
}) => {
  const { user, profile, fetchClaimants } = useAuth();
  const [claimantCount, setClaimantCount] = useState(0);

  useEffect(() => {
    if (isOpen) {
      fetchClaimants().then(c => setClaimantCount(c?.length || 0));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-slate-950 p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                User Profile & Account Info
              </h3>
              <p className="text-xs text-emerald-400">
                Verified Portal Sign-In Credentials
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

        {/* Content */}
        <div className="p-6 space-y-6 text-xs">
          
          {/* User Card */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
            {user?.photoURL ? (
              <img 
                src={user.photoURL} 
                alt="Profile" 
                className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-500/40"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-emerald-700 text-white flex items-center justify-center text-xl font-black">
                {user?.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <h4 className="text-base font-bold text-white truncate">
                {user?.displayName || profile?.displayName || 'FRA Portal User'}
              </h4>
              <p className="text-slate-400 text-xs truncate mt-0.5">
                {user?.email || profile?.email || 'N/A'}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                  profile?.role === 'SUPER_ADMIN' || profile?.role === 'ADMIN'
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}>
                  {profile?.role || 'NORMAL_USER'}
                </span>
                <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  Authenticated
                </span>
              </div>
            </div>
          </div>

          {/* Details Table */}
          <div className="space-y-3 p-4 rounded-2xl bg-slate-800/40 border border-slate-700/40">
            <div className="flex items-center justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400 flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-slate-500" />
                <span>Account Role:</span>
              </span>
              <span className="font-bold text-white">{profile?.role || 'NORMAL_USER'}</span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400 flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-slate-500" />
                <span>Total Claimants Registered:</span>
              </span>
              <span className="font-bold text-emerald-400 font-mono">{claimantCount}</span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span>Account Created:</span>
              </span>
              <span className="font-mono text-slate-300">
                {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : 'Active Session'}
              </span>
            </div>

            <div className="flex items-center justify-between py-1">
              <span className="text-slate-400 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span>Last Access / Login:</span>
              </span>
              <span className="font-mono text-slate-300">
                {profile?.lastLoginAt ? new Date(profile.lastLoginAt).toLocaleDateString() : 'Just now'}
              </span>
            </div>
          </div>

          {/* Security Note */}
          <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-400 text-[11px] flex items-start gap-2.5">
            <KeyRound className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <p>
              Your account uses Google Identity OAuth. All claims, notes, and records are isolated under your private User ID in Firestore.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-end">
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

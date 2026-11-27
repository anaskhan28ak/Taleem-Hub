import React from 'react';
import { X, Check, Sparkles, Shield, Zap, BookOpen } from 'lucide-react';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      id="upgrade-modal-backdrop"
      className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 z-50 animate-in fade-in duration-200"
    >
      <div className="bg-white rounded-2xl sm:rounded-3xl max-w-lg w-full p-4 sm:p-8 shadow-2xl border border-slate-100 relative max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition min-w-[36px] min-h-[36px] flex items-center justify-center"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Sparkles className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">SkillSet Pro</h3>
          <p className="text-xs text-slate-500 mt-1">
            Empower your private teaching channels with unlimited capacity
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50">
            <div className="text-xs font-bold text-slate-500 uppercase mb-1">Standard</div>
            <div className="text-2xl font-bold text-slate-900 mb-3">Free</div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-indigo-600" />
                <span>Up to 2 Channels</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-indigo-600" />
                <span>Up to 50 Students</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-indigo-600" />
                <span>Standard PDF uploads</span>
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl border-2 border-indigo-600 bg-indigo-50/30 relative">
            <span className="absolute -top-2.5 right-4 px-2 py-0.5 bg-indigo-600 text-white text-[10px] font-bold rounded-full uppercase">
              Popular
            </span>
            <div className="text-xs font-bold text-indigo-700 uppercase mb-1">Academy Pro</div>
            <div className="text-2xl font-bold text-slate-900 mb-3">
              $19<span className="text-xs font-normal text-slate-500">/mo</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-700 font-medium">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-indigo-600" />
                <span>Unlimited Channels & Groups</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-indigo-600" />
                <span>Unlimited Students & Parents</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-indigo-600" />
                <span>Digital Book Store monetization</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-indigo-600" />
                <span>Custom School Branding</span>
              </li>
            </ul>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold text-sm rounded-2xl shadow-md shadow-indigo-200 transition"
        >
          Upgrade Channel Now
        </button>
      </div>
    </div>
  );
};

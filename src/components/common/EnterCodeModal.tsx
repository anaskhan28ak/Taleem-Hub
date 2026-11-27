import React, { useState } from 'react';
import {
  X,
  KeyRound,
  CheckCircle2,
  Clock,
  AlertCircle,
  Users,
  Shield,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface EnterCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const EnterCodeModal: React.FC<EnterCodeModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const {
    currentUser,
    currentRole,
    channels,
    allUsers,
    joinChannelWithCode,
  } = useApp();

  const [code, setCode] = useState('');
  const [selectedChildId, setSelectedChildId] = useState('');
  const [customChildName, setCustomChildName] = useState('');
  const [resultState, setResultState] = useState<{
    status: 'idle' | 'success' | 'pending' | 'error';
    message: string;
    channelName?: string;
  }>({ status: 'idle', message: '' });

  if (!isOpen) return null;

  // Filter students for the parent child selector
  const availableStudents = allUsers.filter(u => u.role === 'student');

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    // Check if code matches a channel parent code
    const matchingChannel = channels.find(
      c => c.parentCode.toUpperCase() === code.trim().toUpperCase()
    );
    const isParentCode = !!matchingChannel;

    let childId = selectedChildId;
    let childName = '';
    if (selectedChildId === 'other') {
      childName = customChildName;
    } else {
      const stu = availableStudents.find(s => s.id === selectedChildId);
      childName = stu ? stu.name : '';
    }

    if (currentRole === 'parent' && isParentCode && !childId && !childName) {
      setResultState({
        status: 'error',
        message: 'Please select or enter your child’s student name to link them.',
      });
      return;
    }

    const res = joinChannelWithCode(code, childId !== 'other' ? childId : undefined, childName);

    if (res.success) {
      if (res.requiresApproval) {
        setResultState({
          status: 'pending',
          message: res.message,
          channelName: res.channelName,
        });
      } else {
        setResultState({
          status: 'success',
          message: res.message,
          channelName: res.channelName,
        });
        if (onSuccess) onSuccess();
      }
    } else {
      setResultState({
        status: 'error',
        message: res.message,
      });
    }
  };

  const handleQuickFill = (demoCode: string) => {
    setCode(demoCode);
    setResultState({ status: 'idle', message: '' });
  };

  return (
    <div
      id="enter-code-modal-backdrop"
      className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 z-50 animate-in fade-in duration-200"
    >
      <div className="bg-white rounded-2xl sm:rounded-3xl max-w-md w-full p-4 sm:p-6 shadow-2xl border border-slate-100 relative max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          id="close-code-modal-btn"
          onClick={() => {
            setResultState({ status: 'idle', message: '' });
            setCode('');
            onClose();
          }}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition min-w-[36px] min-h-[36px] flex items-center justify-center"
        >
          <X className="w-5 h-5" />
        </button>

        {/* State 1: Success Instant Join */}
        {resultState.status === 'success' ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">You're In!</h3>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              {resultState.message}
            </p>
            <button
              id="success-enter-channel-btn"
              onClick={() => {
                setResultState({ status: 'idle', message: '' });
                setCode('');
                onClose();
              }}
              className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-2xl shadow-md transition"
            >
              Enter Channel Dashboard
            </button>
          </div>
        ) : resultState.status === 'pending' ? (
          /* State 2: Pending Approval */
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Request Sent to Teacher</h3>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              {resultState.message}
            </p>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-500 text-left mb-6">
              <div className="flex items-center gap-2 font-semibold text-slate-700 mb-1">
                <Shield className="w-4 h-4 text-indigo-600" />
                <span>Private Channel Verification</span>
              </div>
              The teacher conducts approvals to preserve privacy. You will receive an
              in-app notification as soon as your access is approved.
            </div>
            <button
              id="pending-dismiss-btn"
              onClick={() => {
                setResultState({ status: 'idle', message: '' });
                setCode('');
                onClose();
              }}
              className="w-full py-3 px-4 bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-2xl transition"
            >
              Got it
            </button>
          </div>
        ) : (
          /* State 3: Code Entry Form */
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <KeyRound className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Join Private Channel</h3>
                <p className="text-xs text-slate-500">
                  Enter the secure code provided by your teacher
                </p>
              </div>
            </div>

            {/* Error banner */}
            {resultState.status === 'error' && (
              <div className="p-3 mb-4 rounded-xl bg-rose-50 border border-rose-200/80 flex items-start gap-2.5 text-xs text-rose-700 animate-in fade-in">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{resultState.message}</span>
              </div>
            )}

            <form onSubmit={handleJoin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Channel Code
                </label>
                <div className="relative">
                  <input
                    id="channel-code-input"
                    type="text"
                    value={code}
                    onChange={e => setCode(e.target.value.toUpperCase())}
                    placeholder="e.g. SKILL-STU-77 or SKILL-PAR-88"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-base font-mono font-bold text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none tracking-widest placeholder:tracking-normal placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 uppercase"
                    autoFocus
                  />
                </div>
              </div>

              {/* If user is a parent, ask for child's student identity */}
              {currentRole === 'parent' && (
                <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-900">
                    <Users className="w-4 h-4 text-indigo-600" />
                    <span>Which child are you linking?</span>
                  </div>
                  <div>
                    <select
                      id="parent-child-select"
                      value={selectedChildId}
                      onChange={e => setSelectedChildId(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-indigo-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
                    >
                      <option value="">-- Select Enrolled Student --</option>
                      {availableStudents.map(st => (
                        <option key={st.id} value={st.id}>
                          {st.name} ({st.email})
                        </option>
                      ))}
                      <option value="other">Enter student name manually...</option>
                    </select>
                  </div>

                  {selectedChildId === 'other' && (
                    <input
                      type="text"
                      placeholder="Student full name"
                      value={customChildName}
                      onChange={e => setCustomChildName(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-indigo-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
                    />
                  )}
                </div>
              )}

              {/* Demo quick-fills for testing ease */}
              <div className="pt-2">
                <div className="text-[11px] font-semibold text-slate-400 mb-2">
                  Demo Codes to try:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleQuickFill('SKILL-STU-77')}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-mono rounded-lg transition"
                  >
                    SKILL-STU-77 (Instant)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickFill('SKILL-PAR-88')}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-mono rounded-lg transition"
                  >
                    SKILL-PAR-88 (Parent Instant)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickFill('HORIZON-STU-10')}
                    className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 text-[11px] font-mono rounded-lg transition"
                  >
                    HORIZON-STU-10 (Needs Approval)
                  </button>
                </div>
              </div>

              <div className="pt-3">
                <button
                  id="submit-channel-code-btn"
                  type="submit"
                  className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold text-sm rounded-2xl shadow-md shadow-indigo-200 transition active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Verify & Join Channel</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  KeyRound,
  Copy,
  Check,
  RefreshCw,
  Power,
  Shield,
  Plus,
  Building2,
  Calendar,
  Share2,
  Lock,
  Unlock,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ChannelType, JoinMode } from '../../types';

export const TeacherChannels: React.FC = () => {
  const {
    channels,
    activeChannel,
    activeChannelId,
    setActiveChannelId,
    createChannel,
    updateChannel,
    renewChannelCode,
    toggleCodesActive,
  } = useApp();

  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newChannelData, setNewChannelData] = useState({
    name: '',
    type: 'academy' as ChannelType,
    description: '',
    joinMode: 'instant' as JoinMode,
  });

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChannelData.name) return;

    createChannel(newChannelData);
    setNewChannelData({
      name: '',
      type: 'academy',
      description: '',
      joinMode: 'instant',
    });
    setShowCreateModal(false);
  };

  if (!activeChannel) return null;

  return (
    <div className="space-y-6 pb-12">
      {/* Header with Title & Create Channel Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Channel & Access Codes</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage private student and parent join credentials and access modes
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Channel</span>
        </button>
      </div>

      {/* Active Channel Details Card */}
      <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-2xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <img
              src={activeChannel.logo}
              alt={activeChannel.name}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-indigo-100"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900">{activeChannel.name}</h3>
                <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full bg-indigo-50 text-indigo-700">
                  {activeChannel.type.replace('_', ' ')}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 max-w-xl">
                {activeChannel.description}
              </p>
              <div className="text-[11px] text-slate-400 mt-1">
                Owner: {activeChannel.ownerTeacherName} • Established {activeChannel.createdAt}
              </div>
            </div>
          </div>

          {/* Join Mode Toggle */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase">
              Current Join Mode
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateChannel(activeChannel.id, { joinMode: 'instant' })}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                  activeChannel.joinMode === 'instant'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                Instant Join
              </button>
              <button
                onClick={() => updateChannel(activeChannel.id, { joinMode: 'approval' })}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                  activeChannel.joinMode === 'approval'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                Teacher Approval
              </button>
            </div>
            <p className="text-[10px] text-slate-400">
              {activeChannel.joinMode === 'instant'
                ? 'Valid code grants immediate entrance.'
                : 'Users submit requests that require your manual approval.'}
            </p>
          </div>
        </div>

        {/* Channel Codes Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm font-bold text-slate-900">Channel Access Codes</h4>
              <p className="text-xs text-slate-500">
                Share these codes with students and parents. Codes are verified on entry.
              </p>
            </div>

            {/* Enable/Disable Codes Toggle */}
            <button
              onClick={() => toggleCodesActive(activeChannel.id, !activeChannel.isCodesActive)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                activeChannel.isCodesActive
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                  : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
              }`}
            >
              <Power className="w-3.5 h-3.5" />
              <span>{activeChannel.isCodesActive ? 'Codes Active' : 'Codes Disabled'}</span>
            </button>
          </div>

          {!activeChannel.isCodesActive && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>
                Channel codes are currently disabled. No new students or parents can join until enabled.
              </span>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            {/* Student Code Card */}
            <div className="p-5 rounded-2xl bg-indigo-50/50 border border-indigo-100 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                    STU
                  </div>
                  <div>
                    <span className="text-xs font-bold text-indigo-950 uppercase tracking-wider block">
                      Student Channel Code
                    </span>
                    <span className="text-[11px] text-slate-500">
                      For pupil enrollment
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => renewChannelCode(activeChannel.id, 'student')}
                  className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-lg transition"
                  title="Regenerate new code"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              {/* Code Display */}
              <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-indigo-200/80 shadow-2xs font-mono font-bold text-base text-indigo-900 tracking-wider">
                <span>{activeChannel.studentCode}</span>
                <button
                  onClick={() => handleCopy(activeChannel.studentCode)}
                  className="p-1 text-slate-400 hover:text-indigo-600 rounded transition"
                  title="Copy code"
                >
                  {copiedCode === activeChannel.studentCode ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                <span>Expiry: {activeChannel.codeExpiryDate || 'Never'}</span>
                <span className="text-indigo-600 font-medium cursor-pointer hover:underline">
                  Copy Student Invitation Link
                </span>
              </div>
            </div>

            {/* Parent Code Card */}
            <div className="p-5 rounded-2xl bg-violet-50/50 border border-violet-100 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-violet-600 text-white flex items-center justify-center font-bold text-xs">
                    PAR
                  </div>
                  <div>
                    <span className="text-xs font-bold text-violet-950 uppercase tracking-wider block">
                      Parent Channel Code
                    </span>
                    <span className="text-[11px] text-slate-500">
                      For parent monitoring & linking
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => renewChannelCode(activeChannel.id, 'parent')}
                  className="p-1.5 text-slate-400 hover:text-violet-600 hover:bg-white rounded-lg transition"
                  title="Regenerate new code"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              {/* Code Display */}
              <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-violet-200/80 shadow-2xs font-mono font-bold text-base text-violet-900 tracking-wider">
                <span>{activeChannel.parentCode}</span>
                <button
                  onClick={() => handleCopy(activeChannel.parentCode)}
                  className="p-1 text-slate-400 hover:text-violet-600 rounded transition"
                  title="Copy code"
                >
                  {copiedCode === activeChannel.parentCode ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                <span>Expiry: {activeChannel.codeExpiryDate || 'Never'}</span>
                <span className="text-violet-600 font-medium cursor-pointer hover:underline">
                  Copy Parent Invitation Link
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Switch or View Other Channels */}
      <div>
        <h3 className="text-sm font-bold text-slate-900 mb-3">All Channels You Own</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {channels.map(ch => {
            const isSelected = ch.id === activeChannelId;
            return (
              <div
                key={ch.id}
                onClick={() => setActiveChannelId(ch.id)}
                className={`p-4 bg-white rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'border-indigo-600 ring-2 ring-indigo-100 shadow-sm'
                    : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={ch.logo}
                    alt={ch.name}
                    className="w-12 h-12 rounded-xl object-cover ring-1 ring-slate-100"
                  />
                  <div>
                    <div className="font-bold text-xs sm:text-sm text-slate-900">{ch.name}</div>
                    <div className="text-[11px] text-slate-500 capitalize">
                      {ch.type.replace('_', ' ')} • {ch.joinMode === 'instant' ? 'Instant' : 'Approval'}
                    </div>
                  </div>
                </div>

                {isSelected ? (
                  <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-lg">
                    Active
                  </span>
                ) : (
                  <button className="px-2.5 py-1 text-slate-400 hover:text-indigo-600 text-xs font-semibold">
                    Select
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Create Channel Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Create Private Channel</h3>
            <p className="text-xs text-slate-500 mb-4">
              Set up a private learning channel for your school, academy, or tutoring batch.
            </p>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Channel Name
                </label>
                <input
                  type="text"
                  required
                  value={newChannelData.name}
                  onChange={e => setNewChannelData({ ...newChannelData, name: e.target.value })}
                  placeholder="e.g. Cambridge Math & Physics Hub"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Channel Type
                </label>
                <select
                  value={newChannelData.type}
                  onChange={e =>
                    setNewChannelData({ ...newChannelData, type: e.target.value as ChannelType })
                  }
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                >
                  <option value="academy">Academy / Coaching Center</option>
                  <option value="school">School / Institution</option>
                  <option value="tuition_center">Tuition Center / Batch</option>
                  <option value="individual_teacher">Individual Teaching Business</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={newChannelData.description}
                  onChange={e =>
                    setNewChannelData({ ...newChannelData, description: e.target.value })
                  }
                  placeholder="Briefly describe the syllabus, levels, and objectives..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Join Mode
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewChannelData({ ...newChannelData, joinMode: 'instant' })}
                    className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition ${
                      newChannelData.joinMode === 'instant'
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    Instant Join
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewChannelData({ ...newChannelData, joinMode: 'approval' })}
                    className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition ${
                      newChannelData.joinMode === 'approval'
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    Teacher Approval
                  </button>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-xs transition"
                >
                  Create Channel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

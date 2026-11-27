import React, { useState } from 'react';
import { Video, Plus, ExternalLink, Clock, Calendar, Shield, Radio, Copy, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { OnlineClassSession } from '../../types';

export const TeacherOnlineClass: React.FC = () => {
  const { onlineClasses, activeChannel, classGroups, scheduleOnlineClass } = useApp();

  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const [newSession, setNewSession] = useState({
    title: '',
    subject: 'Mathematics',
    classGroupId: classGroups[0]?.id || '',
    scheduledTime: new Date(Date.now() + 86400000).toISOString().slice(0, 16),
    durationMinutes: 60,
    platform: 'Google Meet' as 'Google Meet' | 'Zoom' | 'Microsoft Teams',
    meetingUrl: 'https://meet.google.com/abc-skillset-xyz',
    passcode: '',
  });

  const channelSessions = onlineClasses.filter(
    c => c.channelId === activeChannel?.id || !c.channelId
  );

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSession.title || !newSession.meetingUrl) return;

    scheduleOnlineClass({
      title: newSession.title,
      subject: newSession.subject,
      classGroupId: newSession.classGroupId,
      scheduledTime: new Date(newSession.scheduledTime).toISOString(),
      durationMinutes: Number(newSession.durationMinutes),
      platform: newSession.platform,
      meetingUrl: newSession.meetingUrl,
      passcode: newSession.passcode || undefined,
      isLive: false,
    });

    setShowScheduleModal(false);
  };

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedLink(url);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Online Live Class Schedule</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Post and manage external live class links (Google Meet, Zoom, Teams) for scheduled lectures
          </p>
        </div>

        <button
          onClick={() => setShowScheduleModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule Live Class</span>
        </button>
      </div>

      {/* Info notice about future expansion */}
      <div className="p-4 bg-indigo-50/70 rounded-2xl border border-indigo-100 flex items-start gap-3">
        <Video className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
        <div className="text-xs text-indigo-950 leading-relaxed">
          <span className="font-bold">Live Class Integration: </span>
          Students and linked parents can launch their session with a single click. Links are
          protected so only approved channel members have direct access.
        </div>
      </div>

      {/* Sessions Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {channelSessions.map(session => {
          const group = classGroups.find(g => g.id === session.classGroupId);
          return (
            <div
              key={session.id}
              className={`p-5 rounded-3xl border transition-all ${
                session.isLive
                  ? 'bg-rose-50/40 border-rose-200 shadow-sm'
                  : 'bg-white border-slate-100 shadow-2xs'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-indigo-50 text-indigo-700">
                    {group?.name || 'Class'}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-semibold text-slate-500 bg-slate-100 rounded-full">
                    {session.platform}
                  </span>
                </div>

                {session.isLive ? (
                  <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white animate-pulse">
                    <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                    LIVE NOW
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-400">Scheduled</span>
                )}
              </div>

              <h3 className="font-bold text-sm sm:text-base text-slate-900 mb-1.5">
                {session.title}
              </h3>

              <div className="space-y-1.5 text-xs text-slate-500 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>
                    {new Date(session.scheduledTime).toLocaleString([], {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  <span>({session.durationMinutes} min)</span>
                </div>

                {session.passcode && (
                  <div className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      Passcode: <span className="font-mono font-bold text-slate-700">{session.passcode}</span>
                    </span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                <button
                  onClick={() => handleCopy(session.meetingUrl)}
                  className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-slate-100 rounded-xl transition text-xs flex items-center gap-1.5"
                  title="Copy meeting link"
                >
                  {copiedLink === session.meetingUrl ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>Copy Link</span>
                </button>

                <a
                  href={session.meetingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 inline-flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-xs font-bold transition ${
                    session.isLive
                      ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs shadow-rose-200'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs shadow-indigo-200'
                  }`}
                >
                  <span>{session.isLive ? 'Enter Live Room' : 'Start Meeting'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Schedule Online Class</h3>
            <p className="text-xs text-slate-500 mb-4">
              Post meeting details so enrolled students can attend your live session.
            </p>

            <form onSubmit={handleScheduleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Topic / Title</label>
                <input
                  type="text"
                  required
                  value={newSession.title}
                  onChange={e => setNewSession({ ...newSession, title: e.target.value })}
                  placeholder="e.g. Saturday Coordinate Geometry Marathon"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Class Group
                  </label>
                  <select
                    value={newSession.classGroupId}
                    onChange={e =>
                      setNewSession({ ...newSession, classGroupId: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  >
                    {classGroups.map(g => (
                      <option key={g.id} value={g.id}>
                        {g.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Platform</label>
                  <select
                    value={newSession.platform}
                    onChange={e =>
                      setNewSession({
                        ...newSession,
                        platform: e.target.value as any,
                      })
                    }
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  >
                    <option value="Google Meet">Google Meet</option>
                    <option value="Zoom">Zoom</option>
                    <option value="Microsoft Teams">Microsoft Teams</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={newSession.scheduledTime}
                    onChange={e =>
                      setNewSession({ ...newSession, scheduledTime: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Duration (Minutes)
                  </label>
                  <input
                    type="number"
                    min={15}
                    max={240}
                    value={newSession.durationMinutes}
                    onChange={e =>
                      setNewSession({ ...newSession, durationMinutes: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Meeting URL
                </label>
                <input
                  type="url"
                  required
                  value={newSession.meetingUrl}
                  onChange={e =>
                    setNewSession({ ...newSession, meetingUrl: e.target.value })
                  }
                  placeholder="https://meet.google.com/xxx-xxxx-xxx or zoom link"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Passcode / PIN (Optional)
                </label>
                <input
                  type="text"
                  value={newSession.passcode}
                  onChange={e => setNewSession({ ...newSession, passcode: e.target.value })}
                  placeholder="e.g. MATH2026"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowScheduleModal(false)}
                  className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-xs transition"
                >
                  Schedule Class
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

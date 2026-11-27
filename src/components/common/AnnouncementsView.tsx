import React, { useState } from 'react';
import { Megaphone, Pin, Plus, Calendar, Paperclip, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AnnouncementsView: React.FC = () => {
  const { announcements, currentRole, activeChannel, classGroups, postAnnouncement } = useApp();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [targetGroup, setTargetGroup] = useState('all');
  const [isPinned, setIsPinned] = useState(false);

  const channelAnnouncements = announcements.filter(
    a => a.channelId === activeChannel?.id || !a.channelId
  );

  const isTeacher = currentRole === 'teacher';

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    postAnnouncement({
      title: newTitle,
      content: newContent,
      classGroupId: targetGroup === 'all' ? undefined : targetGroup,
      isPinned,
    });

    setShowCreateModal(false);
    setNewTitle('');
    setNewContent('');
    setTargetGroup('all');
    setIsPinned(false);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Notice Board & Announcements</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Official announcements, schedule revisions, holiday notices, and channel updates
          </p>
        </div>

        {isTeacher && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Post New Announcement</span>
          </button>
        )}
      </div>

      <div className="space-y-4">
        {channelAnnouncements.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-3xl border border-slate-100 shadow-2xs">
            <Megaphone className="w-12 h-12 text-slate-300 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-slate-800">No Announcements Yet</h4>
            <p className="text-xs text-slate-500 mt-1">
              Important alerts and notifications will appear here.
            </p>
          </div>
        ) : (
          channelAnnouncements.map(ann => {
            const group = classGroups.find(g => g.id === ann.classGroupId);

            return (
              <div
                key={ann.id}
                className={`p-5 rounded-3xl border transition-all ${
                  ann.isPinned
                    ? 'bg-amber-50/40 border-amber-200/80 shadow-xs'
                    : 'bg-white border-slate-100 shadow-2xs'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {ann.isPinned && (
                      <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900">
                        <Pin className="w-3 h-3 fill-amber-700" />
                        PINNED
                      </span>
                    )}
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700">
                      {group ? group.name : 'All Channel Groups'}
                    </span>
                  </div>

                  <span className="text-[11px] text-slate-400">
                    {new Date(ann.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="font-bold text-sm sm:text-base text-slate-900 mb-2">
                  {ann.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-wrap">
                  {ann.content}
                </p>

                <div className="pt-3 mt-3 border-t border-slate-100/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Author: {ann.authorName}</span>
                  <span className="text-slate-400">{ann.channelName}</span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Post Announcement Modal (Teachers only) */}
      {showCreateModal && isTeacher && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Post Announcement</h3>
            <p className="text-xs text-slate-500 mb-4">
              Publish an official notice to all students and parents in this channel.
            </p>

            <form onSubmit={handlePost} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Notice Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="e.g. Schedule Change: Saturday Review Class Moved to 3 PM"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Audience Group
                  </label>
                  <select
                    value={targetGroup}
                    onChange={e => setTargetGroup(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  >
                    <option value="all">All Groups in Channel</option>
                    {classGroups.map(g => (
                      <option key={g.id} value={g.id}>
                        {g.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2 pt-6">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700">
                    <input
                      type="checkbox"
                      checked={isPinned}
                      onChange={e => setIsPinned(e.target.checked)}
                      className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                    />
                    <span>Pin to top</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Notice Details
                </label>
                <textarea
                  rows={4}
                  required
                  value={newContent}
                  onChange={e => setNewContent(e.target.value)}
                  placeholder="Type full instructions, details, agenda, and guidelines..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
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
                  Publish Announcement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

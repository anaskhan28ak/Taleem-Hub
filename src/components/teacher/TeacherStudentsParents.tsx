import React, { useState } from 'react';
import { Users, UserPlus, Mail, Phone, BookOpen, ShieldCheck, Check, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const TeacherStudentsParents: React.FC = () => {
  const { allUsers, classGroups, activeChannel, createClassGroup } = useApp();

  const [activeTab, setActiveTab] = useState<'students' | 'parents' | 'groups'>('students');
  const [showCreateGroupModal, setShowCreateGroupModal] = useState(false);
  const [newGroupData, setNewGroupData] = useState({
    name: '',
    subject: 'Mathematics',
    description: '',
    scheduleInfo: 'Mon, Wed • 4:00 PM',
  });

  const students = allUsers.filter(u => u.role === 'student');
  const parents = allUsers.filter(u => u.role === 'parent');
  const channelGroups = classGroups.filter(g => g.channelId === activeChannel?.id);

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupData.name) return;

    createClassGroup({
      channelId: activeChannel?.id,
      name: newGroupData.name,
      subject: newGroupData.subject,
      description: newGroupData.description,
      scheduleInfo: newGroupData.scheduleInfo,
      studentIds: [],
    });

    setShowCreateGroupModal(false);
    setNewGroupData({
      name: '',
      subject: 'Mathematics',
      description: '',
      scheduleInfo: 'Mon, Wed • 4:00 PM',
    });
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Enrolled Learners & Families</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage students, linked parent accounts, and batch class groups in {activeChannel?.name}
          </p>
        </div>

        {activeTab === 'groups' && (
          <button
            onClick={() => setShowCreateGroupModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Create Class Group</span>
          </button>
        )}
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
        <button
          onClick={() => setActiveTab('students')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
            activeTab === 'students'
              ? 'bg-indigo-50 text-indigo-700 font-bold'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Students ({students.length})
        </button>
        <button
          onClick={() => setActiveTab('parents')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
            activeTab === 'parents'
              ? 'bg-indigo-50 text-indigo-700 font-bold'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Parents ({parents.length})
        </button>
        <button
          onClick={() => setActiveTab('groups')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
            activeTab === 'groups'
              ? 'bg-indigo-50 text-indigo-700 font-bold'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Class Groups ({channelGroups.length})
        </button>
      </div>

      {/* Tab 1: Students */}
      {activeTab === 'students' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {students.map(st => {
            const studentGroups = channelGroups.filter(g => g.studentIds.includes(st.id));
            const linkedParent = parents.find(p => p.linkedChildrenIds?.includes(st.id));

            return (
              <div
                key={st.id}
                className="p-5 bg-white rounded-3xl border border-slate-100 shadow-2xs space-y-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={st.avatar}
                    alt={st.name}
                    className="w-12 h-12 rounded-2xl object-cover ring-2 ring-slate-100"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{st.name}</h4>
                    <span className="text-xs text-slate-500">{st.email}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <div>
                    <span className="font-semibold text-slate-400 text-[11px] block">
                      Enrolled Groups:
                    </span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {studentGroups.length > 0 ? (
                        studentGroups.map(g => (
                          <span
                            key={g.id}
                            className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-[10px] font-bold"
                          >
                            {g.name}
                          </span>
                        ))
                      ) : (
                        <span className="text-slate-400 text-[11px] italic">Not in a group</span>
                      )}
                    </div>
                  </div>

                  <div className="pt-1">
                    <span className="font-semibold text-slate-400 text-[11px] block">
                      Linked Parent:
                    </span>
                    <span className="text-slate-700 font-medium text-xs">
                      {linkedParent ? linkedParent.name : 'No parent linked yet'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: Parents */}
      {activeTab === 'parents' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {parents.map(pr => {
            const linkedStudents = students.filter(s => pr.linkedChildrenIds?.includes(s.id));

            return (
              <div
                key={pr.id}
                className="p-5 bg-white rounded-3xl border border-slate-100 shadow-2xs space-y-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={pr.avatar}
                    alt={pr.name}
                    className="w-12 h-12 rounded-2xl object-cover ring-2 ring-purple-100"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{pr.name}</h4>
                    <span className="text-xs text-slate-500">{pr.email}</span>
                    {pr.phone && (
                      <div className="text-[11px] text-slate-400">{pr.phone}</div>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-1 text-xs">
                  <span className="font-semibold text-slate-400 text-[11px] block">
                    Linked Children ({linkedStudents.length}):
                  </span>
                  <div className="space-y-1">
                    {linkedStudents.map(child => (
                      <div
                        key={child.id}
                        className="flex items-center gap-2 p-1.5 bg-slate-50 rounded-xl text-slate-800 font-medium"
                      >
                        <img
                          src={child.avatar}
                          alt={child.name}
                          className="w-5 h-5 rounded-full object-cover"
                        />
                        <span>{child.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 3: Class Groups */}
      {activeTab === 'groups' && (
        <div className="grid sm:grid-cols-2 gap-4">
          {channelGroups.map(group => (
            <div
              key={group.id}
              className="p-5 bg-white rounded-3xl border border-slate-100 shadow-2xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-bold text-white uppercase"
                  style={{ backgroundColor: group.color }}
                >
                  {group.subject}
                </span>
                <span className="text-xs text-slate-400">
                  {group.studentIds.length} Students
                </span>
              </div>

              <h4 className="font-bold text-base text-slate-900">{group.name}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{group.description}</p>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>{group.scheduleInfo || 'Mon, Wed • 4:00 PM'}</span>
                <span className="font-semibold text-indigo-600 hover:underline cursor-pointer">
                  Manage Roster →
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Class Group Modal */}
      {showCreateGroupModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Create Class Group</h3>
            <p className="text-xs text-slate-500 mb-4">
              Add a class batch (e.g. Grade 7 Math, Batch B) inside {activeChannel?.name}.
            </p>

            <form onSubmit={handleCreateGroup} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Group Name</label>
                <input
                  type="text"
                  required
                  value={newGroupData.name}
                  onChange={e => setNewGroupData({ ...newGroupData, name: e.target.value })}
                  placeholder="e.g. Grade 9 Advanced Physics"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={newGroupData.subject}
                  onChange={e => setNewGroupData({ ...newGroupData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Schedule</label>
                <input
                  type="text"
                  value={newGroupData.scheduleInfo}
                  onChange={e =>
                    setNewGroupData({ ...newGroupData, scheduleInfo: e.target.value })
                  }
                  placeholder="e.g. Tue, Thu • 3:30 PM - 5:00 PM"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newGroupData.description}
                  onChange={e =>
                    setNewGroupData({ ...newGroupData, description: e.target.value })
                  }
                  placeholder="Syllabus overview and target goals..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateGroupModal(false)}
                  className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-xs transition"
                >
                  Create Group
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

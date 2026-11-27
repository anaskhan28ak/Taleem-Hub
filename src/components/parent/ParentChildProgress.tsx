import React, { useState } from 'react';
import {
  FileText,
  CalendarCheck,
  Award,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ParentChildProgress: React.FC = () => {
  const { currentUser, allUsers, tasks, submissions, attendance, marks, classGroups, activeChannel } = useApp();

  const linkedChildren = allUsers.filter(u =>
    currentUser.linkedChildrenIds?.includes(u.id)
  );

  const [selectedChildId, setSelectedChildId] = useState<string>(
    linkedChildren[0]?.id || ''
  );
  const [activeTab, setActiveTab] = useState<'homework' | 'attendance' | 'marks'>('homework');

  const activeChild = linkedChildren.find(c => c.id === selectedChildId) || linkedChildren[0];

  const childGroups = classGroups.filter(g => g.studentIds.includes(activeChild?.id));
  const childGroupIds = childGroups.map(g => g.id);

  const childTasks = tasks.filter(t => childGroupIds.includes(t.classGroupId));
  const childSubmissions = submissions.filter(s => s.studentId === activeChild?.id);

  // Child attendance records
  const childAttendanceList: { date: string; groupName: string; status: string; note?: string }[] = [];
  attendance.forEach(att => {
    const rec = att.records.find(r => r.studentId === activeChild?.id);
    if (rec) {
      const group = classGroups.find(g => g.id === att.classGroupId);
      childAttendanceList.push({
        date: att.date,
        groupName: group?.name || 'Class',
        status: rec.status,
        note: rec.note,
      });
    }
  });

  // Child marks list
  const childMarksList: {
    assessmentName: string;
    subject: string;
    date: string;
    score: number;
    maxMarks: number;
    grade: string;
  }[] = [];

  marks.forEach(m => {
    const sc = m.studentScores.find(s => s.studentId === activeChild?.id);
    if (sc) {
      childMarksList.push({
        assessmentName: m.assessmentName,
        subject: m.subject,
        date: m.date,
        score: sc.score,
        maxMarks: m.maxMarks,
        grade: sc.grade || 'A',
      });
    }
  });

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Child Progress & Performance</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Monitor homework submissions, teacher grading comments, and attendance history
          </p>
        </div>

        {/* Linked Children Selectors */}
        {linkedChildren.length > 1 && (
          <div className="flex items-center gap-2">
            {linkedChildren.map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedChildId(c.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                  c.id === activeChild?.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <img src={c.avatar} alt={c.name} className="w-4 h-4 rounded-full object-cover" />
                <span>{c.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Child Summary Profile Card */}
      {activeChild && (
        <div className="p-5 bg-white rounded-3xl border border-slate-100 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={activeChild.avatar}
              alt={activeChild.name}
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-100"
            />
            <div>
              <h3 className="font-bold text-base text-slate-900">{activeChild.name}</h3>
              <p className="text-xs text-slate-500">{activeChild.email}</p>
              <div className="flex items-center gap-2 mt-1">
                {childGroups.map(g => (
                  <span
                    key={g.id}
                    className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-[10px] font-bold"
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-center sm:text-right">
            <div>
              <div className="text-base font-bold text-slate-900">
                {childSubmissions.length} / {childTasks.length}
              </div>
              <div className="text-[11px] text-slate-400">Homework Submitted</div>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div>
              <div className="text-base font-bold text-emerald-600">
                {childAttendanceList.filter(a => a.status === 'present').length} Days
              </div>
              <div className="text-[11px] text-slate-400">Present</div>
            </div>
          </div>
        </div>
      )}

      {/* Progress Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
        <button
          onClick={() => setActiveTab('homework')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
            activeTab === 'homework'
              ? 'bg-indigo-50 text-indigo-700 font-bold'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Homework & Feedback ({childTasks.length})
        </button>
        <button
          onClick={() => setActiveTab('attendance')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
            activeTab === 'attendance'
              ? 'bg-indigo-50 text-indigo-700 font-bold'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Attendance Record ({childAttendanceList.length})
        </button>
        <button
          onClick={() => setActiveTab('marks')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
            activeTab === 'marks'
              ? 'bg-indigo-50 text-indigo-700 font-bold'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Grades & Marks ({childMarksList.length})
        </button>
      </div>

      {/* Tab 1: Homework */}
      {activeTab === 'homework' && (
        <div className="space-y-4">
          {childTasks.map(task => {
            const sub = childSubmissions.find(s => s.taskId === task.id);
            return (
              <div
                key={task.id}
                className="p-5 bg-white rounded-3xl border border-slate-100 shadow-2xs space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-indigo-700 uppercase">
                      {task.subject}
                    </span>
                    <h4 className="font-bold text-sm text-slate-900">{task.title}</h4>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize self-start sm:self-center ${
                      !sub
                        ? 'bg-amber-50 text-amber-800'
                        : sub.status === 'reviewed'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-indigo-50 text-indigo-700'
                    }`}
                  >
                    {sub ? sub.status.replace('_', ' ') : 'Pending Submission'}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{task.instructions}</p>

                {sub && (
                  <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                    <div className="p-3 bg-slate-50 rounded-xl">
                      <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                        Child's Work:
                      </span>
                      <p className="text-slate-700">{sub.submissionText}</p>
                    </div>

                    {sub.teacherFeedback && (
                      <div className="p-3 bg-indigo-50/70 border border-indigo-100 rounded-xl space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-indigo-950 flex items-center gap-1.5">
                            <MessageSquare className="w-3.5 h-3.5 text-indigo-600" />
                            Teacher Written Remark:
                          </span>
                          {sub.marksAwarded !== undefined && (
                            <span className="font-bold text-indigo-700">
                              Score: {sub.marksAwarded} / {task.maxMarks || 100}
                            </span>
                          )}
                        </div>
                        <p className="text-indigo-900 italic">"{sub.teacherFeedback}"</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: Attendance */}
      {activeTab === 'attendance' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-2xs divide-y divide-slate-100 overflow-hidden">
          {childAttendanceList.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              No attendance logs found for this child yet.
            </div>
          ) : (
            childAttendanceList.map((rec, i) => (
              <div key={i} className="p-4 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-800">{rec.date}</span>
                  <span className="text-slate-400 text-[11px] ml-2">{rec.groupName}</span>
                  {rec.note && (
                    <div className="text-[11px] text-slate-500 italic mt-0.5">
                      Teacher Note: {rec.note}
                    </div>
                  )}
                </div>

                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                    rec.status === 'present'
                      ? 'bg-emerald-50 text-emerald-700'
                      : rec.status === 'late'
                      ? 'bg-amber-50 text-amber-700'
                      : rec.status === 'absent'
                      ? 'bg-rose-50 text-rose-700'
                      : 'bg-purple-50 text-purple-700'
                  }`}
                >
                  {rec.status}
                </span>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 3: Marks */}
      {activeTab === 'marks' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-2xs divide-y divide-slate-100 overflow-hidden">
          {childMarksList.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              No assessment marks entered yet.
            </div>
          ) : (
            childMarksList.map((m, i) => (
              <div key={i} className="p-4 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-800">{m.assessmentName}</div>
                  <div className="text-[11px] text-slate-400">
                    {m.subject} • {m.date}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 bg-indigo-100 text-indigo-800 font-bold rounded-md text-[11px]">
                    Grade {m.grade}
                  </span>
                  <span className="font-bold text-slate-900 text-sm">
                    {m.score} / {m.maxMarks}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import {
  Users,
  Award,
  CalendarCheck,
  FileText,
  Clock,
  CheckCircle2,
  Bookmark,
  ChevronRight,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LearningResource } from '../../types';

interface ParentDashboardProps {
  onNavigateTab: (tab: any) => void;
  onSelectResource: (resource: LearningResource) => void;
  onOpenJoinModal: () => void;
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({
  onNavigateTab,
  onSelectResource,
  onOpenJoinModal,
}) => {
  const {
    currentUser,
    allUsers,
    activeChannel,
    classGroups,
    tasks,
    submissions,
    attendance,
    marks,
    resources,
  } = useApp();

  // Find linked children
  const linkedChildren = allUsers.filter(u =>
    currentUser.linkedChildrenIds?.includes(u.id)
  );

  const [selectedChildId, setSelectedChildId] = useState<string>(
    linkedChildren[0]?.id || ''
  );

  const activeChild = linkedChildren.find(c => c.id === selectedChildId) || linkedChildren[0];

  // Child statistics
  const childGroups = classGroups.filter(g => g.studentIds.includes(activeChild?.id));
  const childGroupIds = childGroups.map(g => g.id);

  const childTasks = tasks.filter(t => childGroupIds.includes(t.classGroupId));
  const childSubmissions = submissions.filter(s => s.studentId === activeChild?.id);

  const childPendingCount = childTasks.filter(
    t => !childSubmissions.some(s => s.taskId === t.id)
  ).length;

  // Attendance for child
  let totalAttendanceDays = 0;
  let presentDays = 0;
  attendance.forEach(a => {
    const rec = a.records.find(r => r.studentId === activeChild?.id);
    if (rec) {
      totalAttendanceDays++;
      if (rec.status === 'present' || rec.status === 'late') presentDays++;
    }
  });
  const attendancePercentage =
    totalAttendanceDays > 0 ? Math.round((presentDays / totalAttendanceDays) * 100) : 100;

  // Child marks
  const childScores: { assessmentName: string; score: number; max: number; grade: string }[] = [];
  marks.forEach(m => {
    const sc = m.studentScores.find(s => s.studentId === activeChild?.id);
    if (sc) {
      childScores.push({
        assessmentName: m.assessmentName,
        score: sc.score,
        max: m.maxMarks,
        grade: sc.grade || 'A',
      });
    }
  });

  const popularResources = resources.slice(0, 4);

  const cardPastels = [
    'bg-sky-100/70 text-sky-800 border-sky-200/60',
    'bg-amber-100/70 text-amber-800 border-amber-200/60',
    'bg-purple-100/70 text-purple-800 border-purple-200/60',
    'bg-rose-100/70 text-rose-800 border-rose-200/60',
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner - Following Reference Image 1 */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#6b66f7] via-[#7471f8] to-[#8a85ff] p-6 sm:p-8 text-white shadow-lg shadow-indigo-200/50 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left flex-1 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-xs rounded-full text-xs font-semibold mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Parent Portal • {activeChannel?.name}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
              Welcome, {currentUser.name}
            </h1>
            <p className="text-white/85 text-xs sm:text-sm font-normal leading-relaxed mb-4">
              Monitor your child's daily homework completion, teacher feedback, and attendance
              records in this private classroom space.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <button
                onClick={() => onNavigateTab('parent_child')}
                className="px-4 py-2 bg-white text-indigo-700 hover:bg-white/95 rounded-full text-xs font-bold shadow-xs transition active:scale-95 cursor-pointer"
              >
                Detailed Progress Report
              </button>
              <button
                onClick={onOpenJoinModal}
                className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full text-xs font-semibold backdrop-blur-xs transition"
              >
                + Link Another Child / Channel
              </button>
            </div>
          </div>

          {/* Child Profile Card in Hero */}
          {activeChild && (
            <div className="p-4 bg-white/15 backdrop-blur-md rounded-2xl border border-white/25 shadow-md flex items-center gap-3 shrink-0">
              <img
                src={activeChild.avatar}
                alt={activeChild.name}
                className="w-14 h-14 rounded-2xl object-cover ring-2 ring-white/50"
              />
              <div>
                <div className="text-[11px] uppercase font-bold text-white/70">
                  Currently Viewing
                </div>
                <div className="font-bold text-base text-white">{activeChild.name}</div>
                <div className="text-xs text-white/80">{childGroups[0]?.name || 'Student'}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Child Switcher (if parent has multiple children) */}
      {linkedChildren.length > 1 && (
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Select Child:
          </span>
          {linkedChildren.map(child => (
            <button
              key={child.id}
              onClick={() => setSelectedChildId(child.id)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                child.id === activeChild?.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              <img
                src={child.avatar}
                alt={child.name}
                className="w-5 h-5 rounded-full object-cover"
              />
              <span>{child.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Child Key Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">
            Homework Pending
          </span>
          <div className="text-2xl font-bold text-slate-900 mt-1">
            {childPendingCount}
          </div>
          <div className="text-[11px] text-amber-600 font-medium mt-0.5">Need attention</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">
            Submissions Done
          </span>
          <div className="text-2xl font-bold text-indigo-600 mt-1">
            {childSubmissions.length}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">Handed in</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">
            Attendance Rate
          </span>
          <div className="text-2xl font-bold text-emerald-600 mt-1">
            {attendancePercentage}%
          </div>
          <div className="text-[11px] text-emerald-600 font-medium mt-0.5">Presence</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">
            Latest Grade
          </span>
          <div className="text-2xl font-bold text-purple-600 mt-1">
            {childScores[0]?.grade || 'A'}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {childScores[0]?.score || 95} Marks
          </div>
        </div>
      </div>

      {/* Recent Teacher Feedback & Recent Assessments */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Homework Feedback */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-2xs p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-600" />
              <span>Recent Teacher Feedback</span>
            </h3>
            <button
              onClick={() => onNavigateTab('parent_child')}
              className="text-xs text-indigo-600 font-semibold hover:underline"
            >
              View All →
            </button>
          </div>

          <div className="space-y-3">
            {childSubmissions.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-400">
                No submissions or feedback yet.
              </div>
            ) : (
              childSubmissions.slice(0, 3).map(sub => {
                const task = tasks.find(t => t.id === sub.taskId);
                return (
                  <div
                    key={sub.id}
                    className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-100 space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">{task?.title || 'Homework'}</span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-indigo-50 text-indigo-700">
                        {sub.status.replace('_', ' ')}
                      </span>
                    </div>

                    {sub.teacherFeedback ? (
                      <p className="text-slate-600 italic">"{sub.teacherFeedback}"</p>
                    ) : (
                      <p className="text-slate-400 italic">Awaiting teacher marks and review</p>
                    )}

                    {sub.marksAwarded !== undefined && (
                      <div className="text-[11px] font-bold text-emerald-700">
                        Score Awarded: {sub.marksAwarded} / {sub.maxMarks || 100}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Child's Test Results */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-2xs p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-600" />
              <span>Assessment & Exam Results</span>
            </h3>
            <button
              onClick={() => onNavigateTab('parent_child')}
              className="text-xs text-indigo-600 font-semibold hover:underline"
            >
              View All →
            </button>
          </div>

          <div className="space-y-2.5">
            {childScores.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-400">
                No test marks recorded for this child yet.
              </div>
            ) : (
              childScores.slice(0, 4).map((sc, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs"
                >
                  <span className="font-semibold text-slate-800">{sc.assessmentName}</span>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 font-bold rounded-md text-[10px]">
                      {sc.grade}
                    </span>
                    <span className="font-bold text-slate-900">
                      {sc.score} / {sc.max}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recommended Books & Notes Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Recommended Notes & Study Books
          </h2>
          <button
            onClick={() => onNavigateTab('library')}
            className="text-[11px] font-bold text-slate-400 hover:text-indigo-600 uppercase tracking-wider transition"
          >
            VIEW ALL
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {popularResources.map((res, index) => {
            const pastel = cardPastels[index % cardPastels.length];
            return (
              <div
                key={res.id}
                onClick={() => onSelectResource(res)}
                className="group p-4 bg-white rounded-2xl border border-slate-100 hover:border-indigo-200 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div
                  className={`w-full h-36 rounded-xl mb-3 flex flex-col items-center justify-center p-3 relative overflow-hidden ${pastel}`}
                >
                  <Bookmark className="w-4 h-4 absolute top-2.5 right-2.5 fill-current opacity-70" />
                  <div className="flex flex-col items-center transform group-hover:scale-105 transition-transform duration-300">
                    <div className="w-14 h-3 bg-white/80 rounded-xs shadow-xs mb-0.5"></div>
                    <div className="w-16 h-4 bg-slate-800/80 rounded-xs shadow-xs mb-0.5"></div>
                    <div className="w-18 h-5 bg-white/90 rounded-sm shadow-sm flex items-center justify-center text-[8px] font-bold tracking-tight uppercase">
                      {res.category.slice(0, 10)}
                    </div>
                  </div>
                  <span className="mt-2 text-[10px] font-bold uppercase tracking-wider opacity-80">
                    {res.access === 'free' ? 'FREE NOTE' : `$${res.price?.toFixed(2)}`}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-indigo-600 transition line-clamp-1">
                    {res.title}
                  </h3>
                  <p className="text-slate-500 text-[11px] line-clamp-2 mt-1 leading-relaxed">
                    {res.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

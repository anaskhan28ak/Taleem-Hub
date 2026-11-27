import React from 'react';
import {
  FileText,
  Clock,
  CheckCircle2,
  Bookmark,
  Calendar,
  Award,
  Video,
  ExternalLink,
  Plus,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LearningResource } from '../../types';

interface StudentDashboardProps {
  onNavigateTab: (tab: any) => void;
  onSelectResource: (resource: LearningResource) => void;
  onOpenJoinModal: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  onNavigateTab,
  onSelectResource,
  onOpenJoinModal,
}) => {
  const {
    currentUser,
    activeChannel,
    classGroups,
    tasks,
    submissions,
    resources,
    onlineClasses,
  } = useApp();

  // Find tasks assigned to this student
  const studentGroups = classGroups.filter(g => g.studentIds.includes(currentUser.id));
  const studentGroupIds = studentGroups.map(g => g.id);

  const studentTasks = tasks.filter(t => studentGroupIds.includes(t.classGroupId));
  const mySubmissions = submissions.filter(s => s.studentId === currentUser.id);

  const pendingTasks = studentTasks.filter(
    t => !mySubmissions.some(s => s.taskId === t.id)
  );
  const submittedCount = mySubmissions.length;
  const reviewedCount = mySubmissions.filter(s => s.status === 'reviewed' || s.status === 'completed').length;

  const popularResources = resources.slice(0, 4);
  const ongoingResources = resources.slice(2, 6);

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
          <div className="hidden lg:flex flex-col items-center justify-center shrink-0">
            <div className="w-24 h-20 relative flex items-center justify-center">
              <div className="w-16 h-4 bg-emerald-400 rounded-md shadow-md transform -rotate-3 mb-1"></div>
              <div className="w-20 h-5 bg-purple-500 rounded-md shadow-md mb-1"></div>
              <div className="w-22 h-6 bg-amber-500 rounded-md shadow-lg"></div>
            </div>
          </div>

          <div className="text-center md:text-left flex-1 max-w-xl">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
              Hi, {currentUser.name}
            </h1>
            <p className="text-white/85 text-xs sm:text-sm font-normal leading-relaxed mb-4">
              Welcome back to your private classroom! You have{' '}
              <span className="font-bold underline">{pendingTasks.length} homework tasks</span> pending submission.
              Stay organized and check your teacher feedback regularly.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <button
                onClick={() => onNavigateTab('courses')}
                className="px-4 py-2 bg-white text-indigo-700 hover:bg-white/95 rounded-full text-xs font-bold shadow-xs transition active:scale-95 cursor-pointer"
              >
                View Pending Homework ({pendingTasks.length})
              </button>
              <button
                onClick={onOpenJoinModal}
                className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full text-xs font-semibold backdrop-blur-xs transition"
              >
                + Join Another Channel
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center shrink-0">
            <div className="p-3 bg-white/15 backdrop-blur-md rounded-2xl border border-white/20 shadow-md">
              <div className="flex items-end gap-1.5 h-16 px-2">
                <div className="w-3.5 h-12 bg-amber-400 rounded-xs"></div>
                <div className="w-4 h-14 bg-sky-400 rounded-xs"></div>
                <div className="w-3.5 h-10 bg-rose-400 rounded-xs"></div>
                <div className="w-4 h-15 bg-violet-400 rounded-xs"></div>
                <div className="w-3 h-11 bg-emerald-400 rounded-xs"></div>
              </div>
              <div className="h-1.5 w-32 bg-amber-800/80 rounded-full mt-1"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">
              Pending Tasks
            </span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{pendingTasks.length}</div>
          <div className="text-[11px] text-amber-600 font-medium mt-0.5">Awaiting submission</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">
              Submitted
            </span>
            <FileText className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{submittedCount}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Total handed in</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">
              Graded Works
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{reviewedCount}</div>
          <div className="text-[11px] text-emerald-600 font-medium mt-0.5">With feedback</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">
              Class Groups
            </span>
            <Award className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{studentGroups.length}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Enrolled Batches</div>
        </div>
      </div>

      {/* Popular Section - Matching Reference Image 1 Layout */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">Popular</h2>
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

      {/* Ongoing Section - Matching Reference Image 1 Layout */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">Ongoing</h2>
          <button
            onClick={() => onNavigateTab('courses')}
            className="text-[11px] font-bold text-slate-400 hover:text-indigo-600 uppercase tracking-wider transition"
          >
            VIEW ALL
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ongoingResources.map((res, index) => {
            const pastel = cardPastels[(index + 2) % cardPastels.length];
            return (
              <div
                key={res.id + '-ongoing-student'}
                onClick={() => onSelectResource(res)}
                className="group p-4 bg-white rounded-2xl border border-slate-100 hover:border-indigo-200 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div
                  className={`w-full h-36 rounded-xl mb-3 flex flex-col items-center justify-center p-3 relative overflow-hidden ${pastel}`}
                >
                  <Bookmark className="w-4 h-4 absolute top-2.5 right-2.5 fill-current opacity-70" />
                  <div className="flex flex-col items-center transform group-hover:scale-105 transition-transform duration-300">
                    <div className="w-12 h-14 bg-white/90 rounded-sm shadow-md border-l-3 border-indigo-600 flex flex-col justify-between p-1">
                      <div className="w-full h-1 bg-slate-300 rounded-full"></div>
                      <div className="w-3/4 h-1 bg-slate-300 rounded-full"></div>
                      <div className="w-1/2 h-1 bg-slate-300 rounded-full"></div>
                    </div>
                  </div>
                  <span className="mt-2 text-[10px] font-bold uppercase tracking-wider opacity-80">
                    {res.subject}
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

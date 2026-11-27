import React from 'react';
import {
  Users,
  BookOpen,
  CalendarCheck,
  ShieldCheck,
  Plus,
  ArrowRight,
  Bookmark,
  Sparkles,
  FileText,
  Clock,
  ExternalLink,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LearningResource } from '../../types';

interface TeacherDashboardProps {
  onNavigateTab: (tab: any) => void;
  onOpenCreateTask: () => void;
  onOpenCreateGroup: () => void;
  onSelectResource: (resource: LearningResource) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  onNavigateTab,
  onOpenCreateTask,
  onOpenCreateGroup,
  onSelectResource,
}) => {
  const {
    currentUser,
    activeChannel,
    classGroups,
    tasks,
    submissions,
    joinRequests,
    resources,
    announcements,
  } = useApp();

  const channelGroups = classGroups.filter(g => g.channelId === activeChannel?.id);
  const pendingRequests = joinRequests.filter(
    r => r.channelId === activeChannel?.id && r.status === 'pending'
  );
  const pendingSubmissions = submissions.filter(s => s.status === 'submitted');

  // Count total distinct students enrolled
  const enrolledStudentIds = new Set<string>();
  channelGroups.forEach(g => g.studentIds.forEach(id => enrolledStudentIds.add(id)));

  // Popular and ongoing resources matching Reference 1 cards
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
      {/* Top Banner - Exactly Recreating Reference Image 1 */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#6b66f7] via-[#7471f8] to-[#8a85ff] p-6 sm:p-8 text-white shadow-lg shadow-indigo-200/50 overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 left-10 w-48 h-48 bg-indigo-900/15 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Decorative 3D Book Graphic */}
          <div className="hidden lg:flex flex-col items-center justify-center shrink-0">
            <div className="w-24 h-20 relative flex items-center justify-center">
              {/* Stacked books illustration */}
              <div className="w-16 h-4 bg-emerald-400 rounded-md shadow-md transform -rotate-3 mb-1"></div>
              <div className="w-20 h-5 bg-purple-500 rounded-md shadow-md mb-1"></div>
              <div className="w-22 h-6 bg-amber-500 rounded-md shadow-lg"></div>
              {/* Glasses glyph */}
              <div className="absolute -top-3 left-3 w-8 h-4 border-2 border-amber-300 rounded-full"></div>
              <div className="absolute -top-3 right-3 w-8 h-4 border-2 border-amber-300 rounded-full"></div>
              <div className="absolute -top-1 left-10 w-2 h-0.5 bg-amber-300"></div>
            </div>
          </div>

          {/* Center Welcome Text */}
          <div className="text-center md:text-left flex-1 max-w-xl">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
              Hi, {currentUser.name}
            </h1>
            <p className="text-white/85 text-xs sm:text-sm font-normal leading-relaxed mb-4">
              The library serves as a welcoming home for knowledge seekers and avid readers
              alike. Manage class groups, assign homework, and share learning resources.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <button
                id="hero-create-task-btn"
                onClick={onOpenCreateTask}
                className="px-4 py-2 bg-white text-indigo-700 hover:bg-white/95 rounded-full text-xs font-bold shadow-xs transition active:scale-95 cursor-pointer"
              >
                + Create Homework
              </button>
              <button
                id="hero-learn-more-btn"
                onClick={() => onNavigateTab('channel_codes')}
                className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full text-xs font-semibold backdrop-blur-xs transition"
              >
                View Channel Codes
              </button>
            </div>
          </div>

          {/* Right Decorative 3D Bookshelf Graphic */}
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

      {/* Actionable Alerts for Teacher */}
      {(pendingRequests.length > 0 || pendingSubmissions.length > 0) && (
        <div className="grid sm:grid-cols-2 gap-4">
          {pendingRequests.length > 0 && (
            <div
              onClick={() => onNavigateTab('join_requests')}
              className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-between cursor-pointer hover:bg-amber-100/70 transition shadow-2xs group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-200/80 text-amber-900 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-amber-900">
                    {pendingRequests.length} Pending Join Requests
                  </div>
                  <div className="text-[11px] text-amber-700">
                    Students/Parents waiting for channel approval
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-amber-700 group-hover:translate-x-0.5 transition" />
            </div>
          )}

          {pendingSubmissions.length > 0 && (
            <div
              onClick={() => onNavigateTab('courses')}
              className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200/80 flex items-center justify-between cursor-pointer hover:bg-indigo-100/70 transition shadow-2xs group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-200/80 text-indigo-900 flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-indigo-900">
                    {pendingSubmissions.length} Submissions To Review
                  </div>
                  <div className="text-[11px] text-indigo-700">
                    Students submitted homework awaiting grading
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-indigo-700 group-hover:translate-x-0.5 transition" />
            </div>
          )}
        </div>
      )}

      {/* KPI Overview Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">
              Class Groups
            </span>
            <BookOpen className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{channelGroups.length}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">In this Channel</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">Students</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{enrolledStudentIds.size}</div>
          <div className="text-[11px] text-emerald-600 font-medium mt-0.5">Active Learners</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">
              Homework Tasks
            </span>
            <FileText className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{tasks.length}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Assigned works</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">Join Mode</span>
            <ShieldCheck className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-base font-bold text-slate-900 capitalize">
            {activeChannel?.joinMode === 'instant' ? 'Instant Join' : 'Approval Required'}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">Channel Access</div>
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

        {/* 4 Cards Grid from Reference 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {popularResources.map((res, index) => {
            const pastel = cardPastels[index % cardPastels.length];
            return (
              <div
                key={res.id}
                onClick={() => onSelectResource(res)}
                className="group p-4 bg-white rounded-2xl border border-slate-100 hover:border-indigo-200 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                {/* Visual Thumbnail Area */}
                <div
                  className={`w-full h-36 rounded-xl mb-3 flex flex-col items-center justify-center p-3 relative overflow-hidden ${pastel}`}
                >
                  {/* Bookmark ribbon icon on card */}
                  <Bookmark className="w-4 h-4 absolute top-2.5 right-2.5 fill-current opacity-70" />

                  {/* 3D Stack / Mock Book Visual */}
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

                {/* Title & Description from Reference 1 */}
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

        {/* 4 Cards Grid from Reference 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ongoingResources.map((res, index) => {
            const pastel = cardPastels[(index + 2) % cardPastels.length];
            return (
              <div
                key={res.id + '-ongoing'}
                onClick={() => onSelectResource(res)}
                className="group p-4 bg-white rounded-2xl border border-slate-100 hover:border-indigo-200 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                {/* Visual Thumbnail Area */}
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

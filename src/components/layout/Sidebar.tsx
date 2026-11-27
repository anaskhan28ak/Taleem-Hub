import React from 'react';
import {
  Home,
  Users,
  UserCheck,
  BookOpen,
  Video,
  CalendarCheck,
  CircleDollarSign,
  Bookmark,
  BarChart3,
  KeyRound,
  Bell,
  ArrowRight,
  ShieldCheck,
  X,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NavTab } from '../../types';

interface SidebarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onOpenCodeModal?: () => void;
  onOpenJoinCodeModal?: () => void;
  onOpenUpgradeModal?: () => void;
  onNavigateToWelcome?: () => void;
  onNavigateToAuth?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  isOpenMobile,
  onCloseMobile,
  onOpenCodeModal,
  onOpenJoinCodeModal,
  onOpenUpgradeModal,
  onNavigateToWelcome,
  onNavigateToAuth,
}) => {
  const triggerCodeModal = onOpenCodeModal || onOpenJoinCodeModal;
  const { currentRole, joinRequests, activeChannel } = useApp();

  const pendingRequestsCount = joinRequests.filter(
    r => r.channelId === activeChannel?.id && r.status === 'pending'
  ).length;

  const getNavItems = (): { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }>; counter?: number; badge?: string }[] => {
    if (currentRole === 'teacher') {
      return [
        { id: 'dashboard', label: 'Dashboard', icon: Home },
        { id: 'courses', label: 'Homework & Tasks', icon: BookOpen },
        { id: 'students_parents', label: 'Learners & Batches', icon: Users },
        { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
        { id: 'marks', label: 'Marks & Results', icon: BarChart3 },
        { id: 'library', label: 'Notes & Books', icon: Bookmark },
        { id: 'online_class', label: 'Live Online Class', icon: Video, badge: 'Live' },
        { id: 'announcements', label: 'Announcements', icon: Bell },
        {
          id: 'join_requests',
          label: 'Join Requests',
          icon: ShieldCheck,
          counter: pendingRequestsCount > 0 ? pendingRequestsCount : undefined,
        },
        { id: 'channel_codes', label: 'Channel Codes', icon: KeyRound },
      ];
    } else if (currentRole === 'student') {
      return [
        { id: 'dashboard', label: 'Dashboard', icon: Home },
        { id: 'courses', label: 'My Homework', icon: BookOpen },
        { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
        { id: 'marks', label: 'My Marks', icon: BarChart3 },
        { id: 'library', label: 'Notes & Books', icon: Bookmark },
        { id: 'online_class', label: 'Live Online Class', icon: Video },
        { id: 'announcements', label: 'Announcements', icon: Bell },
      ];
    } else {
      // Parent
      return [
        { id: 'dashboard', label: 'Dashboard', icon: Home },
        { id: 'parent_child', label: 'Child Progress', icon: Users },
        { id: 'attendance', label: 'Attendance Logs', icon: CalendarCheck },
        { id: 'marks', label: 'Report Cards', icon: BarChart3 },
        { id: 'library', label: 'Notes & Resources', icon: Bookmark },
        { id: 'online_class', label: 'Live Online Class', icon: Video },
        { id: 'announcements', label: 'Announcements', icon: Bell },
      ];
    }
  };

  const navItems = getNavItems();

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          id="mobile-sidebar-backdrop"
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      <aside
        id="app-sidebar"
        className={`fixed lg:static top-0 left-0 bottom-0 w-64 max-w-[85vw] bg-white border-r border-slate-100 flex flex-col justify-between py-6 px-4 z-50 transition-transform duration-300 ease-in-out lg:translate-x-0 overflow-y-auto ${
          isOpenMobile ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="flex items-center justify-between px-3 mb-8">
            <div className="flex items-center gap-3">
              {/* Reference 1 Brand Icon with 4 horizontal rounded bars */}
              <div className="flex flex-col gap-1 w-6 justify-center">
                <span className="h-1 w-6 bg-indigo-600 rounded-full"></span>
                <span className="h-1 w-4 bg-indigo-600 rounded-full"></span>
                <span className="h-1 w-6 bg-indigo-600 rounded-full"></span>
                <span className="h-1 w-3 bg-indigo-600 rounded-full"></span>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 font-sans">
                Taleem Hub
              </span>
            </div>

            {/* Mobile close button */}
            <button
              id="sidebar-close-btn"
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => {
                    onSelectTab(item.id as NavTab);
                    onCloseMobile();
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group relative ${
                    isActive
                      ? 'text-indigo-600 bg-indigo-50/70 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`w-5 h-5 transition-colors ${
                        isActive
                          ? 'text-indigo-600'
                          : 'text-slate-400 group-hover:text-slate-600'
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>

                  {/* Badges */}
                  {item.badge && (
                    <span className="px-2 py-0.5 text-[10px] font-bold text-rose-600 bg-rose-50 border border-rose-200 rounded-full animate-pulse">
                      {item.badge}
                    </span>
                  )}
                  {item.counter !== undefined && (
                    <span className="px-2 py-0.5 text-xs font-bold text-white bg-indigo-600 rounded-full">
                      {item.counter}
                    </span>
                  )}

                  {/* Active Indicator Bar */}
                  {isActive && (
                    <span className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-indigo-600 rounded-r-md"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Join Code Quick Action for Students/Parents */}
          {(currentRole === 'student' || currentRole === 'parent') && (
            <div className="mt-4 px-2">
              <button
                id="sidebar-join-channel-btn"
                onClick={() => {
                  triggerCodeModal?.();
                  onCloseMobile();
                }}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/70 rounded-xl transition"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>Enter Channel Code</span>
              </button>
            </div>
          )}
        </div>

        {/* Upgrade Card from Reference Image 1 */}
        <div className="px-2 flex flex-col gap-2">
          {/* Welcome Page Link */}
          {onNavigateToWelcome && (
            <button
              onClick={() => {
                onNavigateToWelcome();
                onCloseMobile();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-slate-100/90 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-xs font-semibold border border-slate-200 transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Welcome Overview</span>
            </button>
          )}

          {onNavigateToAuth && (
            <button
              onClick={() => {
                onNavigateToAuth();
                onCloseMobile();
              }}
              className="w-full flex items-center justify-center gap-2 py-1.5 px-3 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 text-[11px] font-medium transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Switch User / Sign Out</span>
            </button>
          )}

          <div className="p-3 bg-gradient-to-br from-indigo-50/90 via-violet-50/50 to-slate-50 rounded-2xl border border-indigo-100/70 text-center shadow-xs">
            <p className="text-[11px] font-medium text-slate-700 mb-2 leading-relaxed">
              Upgrade to Pro for more features
            </p>
            <button
              id="sidebar-upgrade-btn"
              onClick={onOpenUpgradeModal}
              className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-xs font-semibold shadow-xs shadow-indigo-200 transition active:scale-95 cursor-pointer"
            >
              <span>Upgrade</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

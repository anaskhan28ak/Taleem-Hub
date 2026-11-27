import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Moon,
  Sun,
  Bell,
  Menu,
  ChevronDown,
  LogOut,
  Sparkles,
  Radio,
  Check,
  Building2,
  GraduationCap,
  Users,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

interface HeaderProps {
  onToggleMobileSidebar?: () => void;
  onOpenMobileMenu?: () => void;
  onOpenCodeModal?: () => void;
  onOpenJoinCodeModal?: () => void;
  onNavigateToWelcome?: () => void;
  onNavigateToAuth?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleMobileSidebar,
  onOpenMobileMenu,
  onOpenCodeModal,
  onOpenJoinCodeModal,
  onNavigateToWelcome,
  onNavigateToAuth,
}) => {
  const triggerMobileToggle = onToggleMobileSidebar || onOpenMobileMenu;
  const triggerOpenCode = onOpenCodeModal || onOpenJoinCodeModal;
  const {
    currentUser,
    currentRole,
    allUsers,
    switchRole,
    channels,
    activeChannelId,
    setActiveChannelId,
    activeChannel,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [showChannelDropdown, setShowChannelDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const channelRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (channelRef.current && !channelRef.current.contains(e.target as Node)) {
        setShowChannelDropdown(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setShowUserDropdown(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const userNotifications = notifications.filter(n => n.userId === currentUser.id);
  const unreadCount = userNotifications.filter(n => !n.isRead).length;

  return (
    <header className="h-16 sm:h-18 px-3 sm:px-4 lg:px-8 border-b border-slate-100 bg-white/90 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between gap-2 sm:gap-4">
      {/* Left: Mobile Toggle & Search Bar */}
      <div className="flex items-center gap-2 sm:gap-3 flex-1 max-w-xl min-w-0">
        <button
          id="header-mobile-menu-btn"
          onClick={() => triggerMobileToggle?.()}
          className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search Bar - Exactly matching Reference Image 1 pill format */}
        <div className="relative w-full max-w-[200px] sm:max-w-xs md:max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="header-search-input"
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="w-full pl-9 pr-3 sm:pr-4 py-1.5 sm:py-2 bg-slate-50/90 border border-slate-200/80 hover:border-slate-300 focus:border-indigo-400 focus:bg-white focus:outline-none rounded-full text-xs md:text-sm text-slate-700 transition placeholder:text-slate-400"
          />
        </div>

        {/* Active Channel Selector Dropdown */}
        <div className="relative hidden md:block" ref={channelRef}>
          <button
            id="header-channel-selector-btn"
            onClick={() => setShowChannelDropdown(!showChannelDropdown)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100/80 hover:bg-slate-200/70 text-slate-800 text-xs font-medium transition cursor-pointer border border-slate-200/60"
          >
            <Building2 className="w-3.5 h-3.5 text-indigo-600" />
            <span className="max-w-[140px] truncate font-semibold">
              {activeChannel?.name || 'Select Channel'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </button>

          {showChannelDropdown && (
            <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 animate-in fade-in zoom-in-95">
              <div className="px-3 py-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                My Channels
              </div>
              <div className="space-y-1">
                {channels.map(ch => {
                  const isMember = currentUser.channelIds.includes(ch.id);
                  const isCurrent = ch.id === activeChannelId;
                  return (
                    <button
                      key={ch.id}
                      id={`channel-select-item-${ch.id}`}
                      onClick={() => {
                        setActiveChannelId(ch.id);
                        setShowChannelDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-xs text-left transition ${
                        isCurrent
                          ? 'bg-indigo-50 text-indigo-700 font-semibold'
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="truncate mr-2">
                        <div className="truncate font-medium">{ch.name}</div>
                        <div className="text-[10px] text-slate-400 capitalize">
                          {ch.type.replace('_', ' ')} • Code: {ch.studentCode}
                        </div>
                      </div>
                      {isCurrent && <Check className="w-4 h-4 text-indigo-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {(currentRole === 'student' || currentRole === 'parent') && (
                <div className="pt-2 mt-2 border-t border-slate-100">
                  <button
                    id="channel-dropdown-enter-code"
                    onClick={() => {
                      setShowChannelDropdown(false);
                      triggerOpenCode?.();
                    }}
                    className="w-full py-2 px-3 text-center text-xs font-semibold text-indigo-600 hover:bg-indigo-50 rounded-xl transition"
                  >
                    + Enter New Channel Code
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Controls: Live status, Theme, Notifications, Role Switcher, User Avatar */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Live Indicator Badge - Matching Reference Image 1 */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-rose-600 text-xs font-semibold shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
          <span className="w-2 h-2 rounded-full bg-rose-500 -ml-3.5"></span>
          <span>Live</span>
        </div>

        {/* Theme Toggle Button - Matching Reference 1 icon */}
        <button
          id="theme-toggle-btn"
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition"
          title={isDarkMode ? 'Switch to Light' : 'Dark Mode (Preview)'}
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notification Bell - Matching Reference 1 */}
        <div className="relative" ref={notifRef}>
          <button
            id="notifications-bell-btn"
            onClick={() => setShowNotifDropdown(!showNotifDropdown)}
            className="p-2 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
            )}
          </button>

          {showNotifDropdown && (
            <div className="absolute right-0 mt-2 w-[calc(100vw-2rem)] max-w-sm sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-50 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="font-semibold text-slate-800 text-sm">
                  Notifications ({userNotifications.length})
                </div>
                {unreadCount > 0 && (
                  <button
                    id="mark-all-notifications-read-btn"
                    onClick={markAllNotificationsAsRead}
                    className="text-xs text-indigo-600 hover:underline font-medium"
                  >
                    Mark all as read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-50 mt-2">
                {userNotifications.length === 0 ? (
                  <div className="py-6 text-center text-xs text-slate-400">
                    No notifications yet.
                  </div>
                ) : (
                  userNotifications.map(n => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationAsRead(n.id)}
                      className={`p-2.5 rounded-xl transition cursor-pointer ${
                        !n.isRead ? 'bg-indigo-50/60 hover:bg-indigo-50' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-medium text-xs text-slate-800">{n.title}</div>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap">
                          {new Date(n.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Welcome Overview Button */}
        {onNavigateToWelcome && (
          <button
            onClick={onNavigateToWelcome}
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-full border border-indigo-200/80 transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Welcome Overview</span>
          </button>
        )}

        {/* Quick Role Switcher Pill - Essential for evaluating Teacher, Student, Parent flows */}
        <div className="relative" ref={userRef}>
          <button
            id="user-profile-menu-btn"
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            className="flex items-center gap-2 p-1 pl-2.5 rounded-full border border-slate-200/80 hover:border-indigo-300 bg-white shadow-2xs transition cursor-pointer"
          >
            <div className="flex flex-col text-right hidden sm:block">
              <span className="text-xs font-semibold text-slate-800 leading-tight">
                {currentUser.name}
              </span>
              <span className="text-[10px] font-medium text-indigo-600 capitalize">
                {currentRole}
              </span>
            </div>
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-100"
            />
          </button>

          {showUserDropdown && (
            <div className="absolute right-0 mt-2 w-[calc(100vw-2rem)] max-w-xs sm:w-72 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 z-50 animate-in fade-in zoom-in-95">
              <div className="px-3 py-2 border-b border-slate-100">
                <div className="font-semibold text-slate-800 text-sm">{currentUser.name}</div>
                <div className="text-xs text-slate-500">{currentUser.email}</div>
                <div className="inline-block mt-1 px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-indigo-50 text-indigo-700">
                  Role: {currentRole}
                </div>
              </div>

              {/* Fast Role Switcher */}
              <div className="py-2">
                <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Switch Demo Persona
                </div>

                {/* Switch to Teacher */}
                <button
                  id="role-switch-teacher-btn"
                  onClick={() => {
                    switchRole('teacher', 'teacher-1');
                    setShowUserDropdown(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition ${
                    currentRole === 'teacher'
                      ? 'bg-indigo-50 text-indigo-700 font-semibold'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-indigo-600" />
                    <span>Teacher (Irham Shidiq)</span>
                  </div>
                  {currentRole === 'teacher' && <Check className="w-3.5 h-3.5" />}
                </button>

                {/* Switch to Student */}
                <button
                  id="role-switch-student-btn"
                  onClick={() => {
                    switchRole('student', 'student-1');
                    setShowUserDropdown(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition ${
                    currentRole === 'student' && currentUser.id === 'student-1'
                      ? 'bg-indigo-50 text-indigo-700 font-semibold'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-emerald-600" />
                    <span>Student (Arjun Patel)</span>
                  </div>
                  {currentRole === 'student' && <Check className="w-3.5 h-3.5" />}
                </button>

                {/* Switch to Parent */}
                <button
                  id="role-switch-parent-btn"
                  onClick={() => {
                    switchRole('parent', 'parent-1');
                    setShowUserDropdown(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition ${
                    currentRole === 'parent'
                      ? 'bg-indigo-50 text-indigo-700 font-semibold'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-amber-600" />
                    <span>Parent (Farhan Patel)</span>
                  </div>
                  {currentRole === 'parent' && <Check className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Welcome Page & Logout */}
              <div className="pt-2 border-t border-slate-100 flex flex-col gap-1">
                {onNavigateToWelcome && (
                  <button
                    id="dropdown-welcome-page-btn"
                    onClick={() => {
                      onNavigateToWelcome();
                      setShowUserDropdown(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-indigo-700 bg-indigo-50/70 hover:bg-indigo-50 transition"
                  >
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    <span>View Welcome Page (Overview)</span>
                  </button>
                )}

                {onNavigateToAuth && (
                  <button
                    id="dropdown-signout-btn"
                    onClick={() => {
                      onNavigateToAuth();
                      setShowUserDropdown(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-rose-600 hover:bg-rose-50 transition"
                  >
                    <LogOut className="w-4 h-4 text-rose-500" />
                    <span>Sign Out / Switch Account</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

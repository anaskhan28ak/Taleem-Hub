/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { RightSidebar } from './components/layout/RightSidebar';
import { EnterCodeModal } from './components/common/EnterCodeModal';
import { UpgradeModal } from './components/common/UpgradeModal';
import { ResourceDetailModal } from './components/common/ResourceDetailModal';

// Teacher Views
import { TeacherDashboard } from './components/teacher/TeacherDashboard';
import { TeacherChannels } from './components/teacher/TeacherChannels';
import { TeacherJoinRequests } from './components/teacher/TeacherJoinRequests';
import { TeacherHomework } from './components/teacher/TeacherHomework';
import { TeacherAttendance } from './components/teacher/TeacherAttendance';
import { TeacherMarks } from './components/teacher/TeacherMarks';
import { TeacherResources } from './components/teacher/TeacherResources';
import { TeacherOnlineClass } from './components/teacher/TeacherOnlineClass';
import { TeacherStudentsParents } from './components/teacher/TeacherStudentsParents';

// Student Views
import { StudentDashboard } from './components/student/StudentDashboard';
import { StudentTasks } from './components/student/StudentTasks';
import { StudentAttendanceMarks } from './components/student/StudentAttendanceMarks';

// Parent Views
import { ParentDashboard } from './components/parent/ParentDashboard';
import { ParentChildProgress } from './components/parent/ParentChildProgress';

// Common Views
import { AnnouncementsView } from './components/common/AnnouncementsView';
import { WelcomePage } from './components/welcome/WelcomePage';
import { AuthPage } from './components/auth/AuthPage';
import { NavTab, LearningResource, PageView } from './types';

const AppContent: React.FC = () => {
  const { currentRole, activeChannel } = useApp();

  const [pageView, setPageView] = useState<PageView>('welcome');
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');
  const [currentTab, setCurrentTab] = useState<NavTab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isJoinCodeModalOpen, setIsJoinCodeModalOpen] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState<LearningResource | null>(null);
  const [openCreateTaskDirectly, setOpenCreateTaskDirectly] = useState(false);

  // Handle opening create task modal
  const handleOpenCreateTask = () => {
    setCurrentTab('courses');
    setOpenCreateTaskDirectly(true);
  };

  // Handle opening create group modal
  const handleOpenCreateGroup = () => {
    setCurrentTab('students_parents');
  };

  // Render role-aware main view
  const renderMainView = () => {
    // Teacher Views
    if (currentRole === 'teacher') {
      switch (currentTab) {
        case 'dashboard':
          return (
            <TeacherDashboard
              onNavigateTab={tab => setCurrentTab(tab)}
              onOpenCreateTask={handleOpenCreateTask}
              onOpenCreateGroup={handleOpenCreateGroup}
              onSelectResource={res => setSelectedResource(res)}
            />
          );
        case 'channel_codes':
          return <TeacherChannels />;
        case 'join_requests':
          return <TeacherJoinRequests />;
        case 'courses':
          return <TeacherHomework initialCreateOpen={openCreateTaskDirectly} />;
        case 'attendance':
          return <TeacherAttendance />;
        case 'marks':
          return <TeacherMarks />;
        case 'library':
          return <TeacherResources />;
        case 'online_class':
          return <TeacherOnlineClass />;
        case 'students_parents':
          return <TeacherStudentsParents />;
        case 'announcements':
          return <AnnouncementsView />;
        default:
          return (
            <TeacherDashboard
              onNavigateTab={tab => setCurrentTab(tab)}
              onOpenCreateTask={handleOpenCreateTask}
              onOpenCreateGroup={handleOpenCreateGroup}
              onSelectResource={res => setSelectedResource(res)}
            />
          );
      }
    }

    // Student Views
    if (currentRole === 'student') {
      switch (currentTab) {
        case 'dashboard':
          return (
            <StudentDashboard
              onNavigateTab={tab => setCurrentTab(tab)}
              onSelectResource={res => setSelectedResource(res)}
              onOpenJoinModal={() => setIsJoinCodeModalOpen(true)}
            />
          );
        case 'courses':
          return <StudentTasks />;
        case 'attendance':
        case 'marks':
          return <StudentAttendanceMarks />;
        case 'library':
          return <TeacherResources />;
        case 'online_class':
          return <TeacherOnlineClass />;
        case 'announcements':
          return <AnnouncementsView />;
        default:
          return (
            <StudentDashboard
              onNavigateTab={tab => setCurrentTab(tab)}
              onSelectResource={res => setSelectedResource(res)}
              onOpenJoinModal={() => setIsJoinCodeModalOpen(true)}
            />
          );
      }
    }

    // Parent Views
    if (currentRole === 'parent') {
      switch (currentTab) {
        case 'dashboard':
          return (
            <ParentDashboard
              onNavigateTab={tab => setCurrentTab(tab)}
              onSelectResource={res => setSelectedResource(res)}
              onOpenJoinModal={() => setIsJoinCodeModalOpen(true)}
            />
          );
        case 'parent_child':
        case 'courses':
        case 'attendance':
        case 'marks':
          return <ParentChildProgress />;
        case 'library':
          return <TeacherResources />;
        case 'online_class':
          return <TeacherOnlineClass />;
        case 'announcements':
          return <AnnouncementsView />;
        default:
          return (
            <ParentDashboard
              onNavigateTab={tab => setCurrentTab(tab)}
              onSelectResource={res => setSelectedResource(res)}
              onOpenJoinModal={() => setIsJoinCodeModalOpen(true)}
            />
          );
      }
    }

    return null;
  };

  if (pageView === 'welcome') {
    return (
      <>
        <WelcomePage
          onGoToAuth={mode => {
            setAuthMode(mode || 'signup');
            setPageView('auth');
          }}
          onEnterPlatform={() => setPageView('app')}
          onOpenCodeModal={() => setIsJoinCodeModalOpen(true)}
        />
        <EnterCodeModal
          isOpen={isJoinCodeModalOpen}
          onClose={() => setIsJoinCodeModalOpen(false)}
        />
      </>
    );
  }

  if (pageView === 'auth') {
    return (
      <AuthPage
        initialMode={authMode}
        onBackToWelcome={() => setPageView('welcome')}
        onAuthSuccess={() => setPageView('app')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-slate-800 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
      <div className="flex-1 flex max-w-[1720px] w-full mx-auto relative overflow-x-hidden">
        {/* Left Sidebar */}
        <Sidebar
          currentTab={currentTab}
          onSelectTab={tab => {
            setCurrentTab(tab);
            setOpenCreateTaskDirectly(false);
          }}
          isOpenMobile={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onOpenCodeModal={() => setIsJoinCodeModalOpen(true)}
          onOpenJoinCodeModal={() => setIsJoinCodeModalOpen(true)}
          onOpenUpgradeModal={() => setIsUpgradeModalOpen(true)}
          onNavigateToWelcome={() => setPageView('welcome')}
          onNavigateToAuth={() => {
            setAuthMode('signin');
            setPageView('auth');
          }}
        />

        {/* Center Main Content Container */}
        <div className="flex-1 flex flex-col min-w-0 px-4 sm:px-6 lg:px-8 py-4 sm:py-6 overflow-y-auto">
          {/* Top Header */}
          <Header
            onToggleMobileSidebar={() => setMobileMenuOpen(true)}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            onOpenCodeModal={() => setIsJoinCodeModalOpen(true)}
            onOpenJoinCodeModal={() => setIsJoinCodeModalOpen(true)}
            onNavigateToWelcome={() => setPageView('welcome')}
            onNavigateToAuth={() => {
              setAuthMode('signin');
              setPageView('auth');
            }}
          />

          {/* Main Dynamic View */}
          <main className="flex-1 mt-2">
            {renderMainView()}
          </main>
        </div>

        {/* Right Sidebar (Matching Reference Image 1 Layout) */}
        <RightSidebar
          onSelectResource={res => setSelectedResource(res)}
          onOpenLiveClass={() => setCurrentTab('online_class')}
        />
      </div>

      {/* Global Modals */}
      <EnterCodeModal
        isOpen={isJoinCodeModalOpen}
        onClose={() => setIsJoinCodeModalOpen(false)}
      />

      <UpgradeModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
      />

      <ResourceDetailModal
        resource={selectedResource}
        onClose={() => setSelectedResource(null)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

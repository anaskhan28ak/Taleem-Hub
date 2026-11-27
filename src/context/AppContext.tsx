import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  User,
  UserRole,
  Channel,
  ClassGroup,
  Task,
  Submission,
  LearningResource,
  Announcement,
  AttendanceRecord,
  MarkRecord,
  JoinRequest,
  OnlineClassSession,
  AppNotification,
  SubmissionStatus,
  AttendanceStatus,
  TaskAttachment,
} from '../types';
import {
  initialUsers,
  initialChannels,
  initialClassGroups,
  initialTasks,
  initialSubmissions,
  initialResources,
  initialAnnouncements,
  initialAttendance,
  initialMarks,
  initialJoinRequests,
  initialOnlineClasses,
  initialNotifications,
} from '../data/mockData';
import {
  syncChannelToFirestore,
  syncClassGroupToFirestore,
  syncTaskToFirestore,
  syncSubmissionToFirestore,
  syncAnnouncementToFirestore,
  syncAttendanceToFirestore,
  syncMarkToFirestore,
  syncJoinRequestToFirestore,
  syncResourceToFirestore,
  seedTaleemHubToFirestore,
} from '../firebase/firestoreSync';

interface AppContextType {
  currentUser: User;
  currentRole: UserRole | 'public';
  allUsers: User[];
  channels: Channel[];
  activeChannelId: string;
  activeChannel: Channel | undefined;
  classGroups: ClassGroup[];
  tasks: Task[];
  submissions: Submission[];
  resources: LearningResource[];
  announcements: Announcement[];
  attendance: AttendanceRecord[];
  marks: MarkRecord[];
  joinRequests: JoinRequest[];
  onlineClasses: OnlineClassSession[];
  notifications: AppNotification[];
  selectedChildId: string;
  setSelectedChildId: (childId: string) => void;
  // Navigation & role switching
  switchRole: (role: UserRole | 'public', userId?: string) => void;
  setActiveChannelId: (channelId: string) => void;
  // Code join logic
  joinChannelWithCode: (
    code: string,
    childStudentId?: string,
    childStudentName?: string
  ) => {
    success: boolean;
    message: string;
    requiresApproval?: boolean;
    isParent?: boolean;
    channelName?: string;
    error?: string;
  };
  // Teacher actions
  approveJoinRequest: (requestId: string) => void;
  rejectJoinRequest: (requestId: string) => void;
  createChannel: (channel: Partial<Channel>) => Channel;
  updateChannel: (channelId: string, updates: Partial<Channel>) => void;
  renewChannelCode: (channelId: string, type: 'student' | 'parent') => string;
  toggleCodesActive: (channelId: string, active: boolean) => void;
  createClassGroup: (group: Partial<ClassGroup>) => ClassGroup;
  createTask: (task: Partial<Task>) => Task;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  deleteTask: (taskId: string) => void;
  reviewSubmission: (
    submissionId: string,
    status: SubmissionStatus,
    marksAwarded?: number,
    feedback?: string
  ) => void;
  uploadResource: (resource: Partial<LearningResource>) => LearningResource;
  purchaseResource: (resourceId: string) => void;
  recordAttendance: (
    classGroupId: string,
    date: string,
    records: { studentId: string; studentName: string; status: AttendanceStatus; note?: string }[]
  ) => void;
  recordMarks: (
    classGroupId: string,
    assessmentName: string,
    subject: string,
    date: string,
    maxMarks: number,
    scores: { studentId: string; studentName: string; score: number; grade?: string; remarks?: string }[]
  ) => void;
  postAnnouncement: (announcement: Partial<Announcement>) => Announcement;
  scheduleOnlineClass: (session: Partial<OnlineClassSession>) => OnlineClassSession;
  // Student actions
  submitHomework: (taskId: string, text: string, files?: TaskAttachment[]) => void;
  // Auth helpers
  loginUser: (email: string, role?: UserRole) => boolean;
  registerUser: (name: string, email: string, role: UserRole) => User;
  // Notifications
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  resetToDefaults: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_PREFIX = 'taleemhub_app_v1_';

function getStoredItem<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(STORAGE_PREFIX + key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setStoredItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.error('Storage error:', e);
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [allUsers, setAllUsers] = useState<User[]>(() => getStoredItem('users', initialUsers));
  const [currentRole, setCurrentRole] = useState<UserRole | 'public'>(() => getStoredItem('current_role', 'teacher'));
  const [currentUserId, setCurrentUserId] = useState<string>(() => getStoredItem('current_user_id', 'teacher-1'));
  const [channels, setChannels] = useState<Channel[]>(() => getStoredItem('channels', initialChannels));
  const [activeChannelId, setActiveChannelIdState] = useState<string>(() => getStoredItem('active_channel_id', 'channel-1'));
  const [classGroups, setClassGroups] = useState<ClassGroup[]>(() => getStoredItem('class_groups', initialClassGroups));
  const [tasks, setTasks] = useState<Task[]>(() => getStoredItem('tasks', initialTasks));
  const [submissions, setSubmissions] = useState<Submission[]>(() => getStoredItem('submissions', initialSubmissions));
  const [resources, setResources] = useState<LearningResource[]>(() => getStoredItem('resources', initialResources));
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => getStoredItem('announcements', initialAnnouncements));
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() => getStoredItem('attendance', initialAttendance));
  const [marks, setMarks] = useState<MarkRecord[]>(() => getStoredItem('marks', initialMarks));
  const [joinRequests, setJoinRequests] = useState<JoinRequest[]>(() => getStoredItem('join_requests', initialJoinRequests));
  const [onlineClasses, setOnlineClasses] = useState<OnlineClassSession[]>(() => getStoredItem('online_classes', initialOnlineClasses));
  const [notifications, setNotifications] = useState<AppNotification[]>(() => getStoredItem('notifications', initialNotifications));
  const [selectedChildId, setSelectedChildIdState] = useState<string>(() => getStoredItem('selected_child_id', 'student-1'));

  // Seed / sync Taleem Hub initial data with Firestore
  useEffect(() => {
    seedTaleemHubToFirestore({
      channels,
      classGroups,
      tasks,
      resources,
      announcements,
    });
  }, []);

  // Sync to local storage
  useEffect(() => setStoredItem('users', allUsers), [allUsers]);
  useEffect(() => setStoredItem('current_role', currentRole), [currentRole]);
  useEffect(() => setStoredItem('current_user_id', currentUserId), [currentUserId]);
  useEffect(() => setStoredItem('channels', channels), [channels]);
  useEffect(() => setStoredItem('active_channel_id', activeChannelId), [activeChannelId]);
  useEffect(() => setStoredItem('class_groups', classGroups), [classGroups]);
  useEffect(() => setStoredItem('tasks', tasks), [tasks]);
  useEffect(() => setStoredItem('submissions', submissions), [submissions]);
  useEffect(() => setStoredItem('resources', resources), [resources]);
  useEffect(() => setStoredItem('announcements', announcements), [announcements]);
  useEffect(() => setStoredItem('attendance', attendance), [attendance]);
  useEffect(() => setStoredItem('marks', marks), [marks]);
  useEffect(() => setStoredItem('join_requests', joinRequests), [joinRequests]);
  useEffect(() => setStoredItem('online_classes', onlineClasses), [onlineClasses]);
  useEffect(() => setStoredItem('notifications', notifications), [notifications]);
  useEffect(() => setStoredItem('selected_child_id', selectedChildId), [selectedChildId]);

  const currentUser = useMemo(() => {
    const found = allUsers.find(u => u.id === currentUserId);
    return found || allUsers[0];
  }, [allUsers, currentUserId]);

  const activeChannel = useMemo(() => {
    return channels.find(c => c.id === activeChannelId) || channels[0];
  }, [channels, activeChannelId]);

  const setSelectedChildId = (childId: string) => {
    setSelectedChildIdState(childId);
  };

  const setActiveChannelId = (channelId: string) => {
    setActiveChannelIdState(channelId);
  };

  const switchRole = (role: UserRole | 'public', userId?: string) => {
    setCurrentRole(role);
    if (role === 'public') return;

    if (userId) {
      setCurrentUserId(userId);
    } else {
      const firstUserWithRole = allUsers.find(u => u.role === role);
      if (firstUserWithRole) {
        setCurrentUserId(firstUserWithRole.id);
        if (role === 'parent' && firstUserWithRole.linkedChildrenIds?.length) {
          setSelectedChildIdState(firstUserWithRole.linkedChildrenIds[0]);
        }
      }
    }
  };

  const loginUser = (email: string, role?: UserRole): boolean => {
    const trimmed = email.trim().toLowerCase();
    const found = allUsers.find(
      u => u.email.toLowerCase() === trimmed || (role && u.role === role)
    );
    if (found) {
      setCurrentUserId(found.id);
      setCurrentRole(found.role);
      if (found.role === 'parent' && found.linkedChildrenIds?.length) {
        setSelectedChildIdState(found.linkedChildrenIds[0]);
      }
      return true;
    }
    return false;
  };

  const registerUser = (name: string, email: string, role: UserRole): User => {
    const defaultAvatars: Record<UserRole, string> = {
      teacher: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      student: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      parent: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    };

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name.trim() || 'New User',
      email: email.trim().toLowerCase(),
      role,
      avatar: defaultAvatars[role],
      channelIds: ['channel-1'],
      linkedChildrenIds: role === 'parent' ? ['student-1'] : undefined,
    };

    setAllUsers(prev => [newUser, ...prev]);
    setCurrentUserId(newUser.id);
    setCurrentRole(role);
    if (role === 'parent') {
      setSelectedChildIdState('student-1');
    }
    return newUser;
  };

  // Join Channel with Code Logic
  const joinChannelWithCode = (
    code: string,
    childStudentId?: string,
    childStudentName?: string
  ) => {
    const cleanCode = code.trim().toUpperCase();
    if (!cleanCode) {
      return { success: false, message: 'Please enter a channel code', error: 'empty_code' };
    }

    // Find channel matching student or parent code
    const targetChannel = channels.find(
      c => c.studentCode.toUpperCase() === cleanCode || c.parentCode.toUpperCase() === cleanCode
    );

    if (!targetChannel) {
      return {
        success: false,
        message: 'Invalid channel code. Please check with your teacher and try again.',
        error: 'invalid_code',
      };
    }

    if (!targetChannel.isCodesActive) {
      return {
        success: false,
        message: 'This channel code has been temporarily disabled by the teacher.',
        error: 'disabled_code',
      };
    }

    const isStudentCode = targetChannel.studentCode.toUpperCase() === cleanCode;
    const isParentCode = targetChannel.parentCode.toUpperCase() === cleanCode;

    // Check if user is already an approved member
    if (currentUser.channelIds.includes(targetChannel.id)) {
      setActiveChannelIdState(targetChannel.id);
      return {
        success: true,
        message: `Welcome back! You are already a member of ${targetChannel.name}.`,
        channelName: targetChannel.name,
      };
    }

    // Check if there is already a pending join request
    const existingPending = joinRequests.find(
      r => r.channelId === targetChannel.id && r.userId === currentUser.id && r.status === 'pending'
    );
    if (existingPending) {
      return {
        success: true,
        requiresApproval: true,
        message: 'Your join request is already pending approval by the teacher.',
        channelName: targetChannel.name,
      };
    }

    // Check Join Mode
    if (targetChannel.joinMode === 'instant') {
      // INSTANT JOIN: add channel to user directly
      setAllUsers(prev =>
        prev.map(u => {
          if (u.id === currentUser.id) {
            const updatedChannelIds = Array.from(new Set([...u.channelIds, targetChannel.id]));
            const updatedLinked = isParentCode && childStudentId
              ? Array.from(new Set([...(u.linkedChildrenIds || []), childStudentId]))
              : u.linkedChildrenIds;
            return {
              ...u,
              channelIds: updatedChannelIds,
              linkedChildrenIds: updatedLinked,
            };
          }
          return u;
        })
      );
      setActiveChannelIdState(targetChannel.id);

      // Create notification for teacher
      const newNotif: AppNotification = {
        id: `notif-${Date.now()}`,
        userId: targetChannel.ownerTeacherId,
        title: 'New Member Joined Channel',
        message: `${currentUser.name} (${isStudentCode ? 'Student' : 'Parent'}) joined ${targetChannel.name} via Instant Code`,
        type: 'join_request',
        createdAt: new Date().toISOString(),
        isRead: false,
        linkAction: 'students',
      };
      setNotifications(prev => [newNotif, ...prev]);

      return {
        success: true,
        message: `Success! You have joined ${targetChannel.name}.`,
        channelName: targetChannel.name,
        isParent: isParentCode,
      };
    } else {
      // TEACHER APPROVAL REQUIRED
      const newRequest: JoinRequest = {
        id: `req-${Date.now()}`,
        channelId: targetChannel.id,
        channelName: targetChannel.name,
        userId: currentUser.id,
        userName: currentUser.name,
        userEmail: currentUser.email,
        role: isStudentCode ? 'student' : 'parent',
        enteredCode: cleanCode,
        requestedAt: new Date().toISOString(),
        status: 'pending',
        childStudentId,
        childStudentName,
      };

      setJoinRequests(prev => [newRequest, ...prev]);

      // Notify Teacher
      const newNotif: AppNotification = {
        id: `notif-${Date.now()}`,
        userId: targetChannel.ownerTeacherId,
        title: 'New Join Request Pending Approval',
        message: `${currentUser.name} requested to join ${targetChannel.name}`,
        type: 'join_request',
        createdAt: new Date().toISOString(),
        isRead: false,
        linkAction: 'requests',
      };
      setNotifications(prev => [newNotif, ...prev]);

      return {
        success: true,
        requiresApproval: true,
        message: 'Your request has been sent to the teacher. You will be granted access once approved.',
        channelName: targetChannel.name,
        isParent: isParentCode,
      };
    }
  };

  const approveJoinRequest = (requestId: string) => {
    const req = joinRequests.find(r => r.id === requestId);
    if (!req) return;

    // Update request status
    const updatedReq: JoinRequest = { ...req, status: 'approved' as const };
    setJoinRequests(prev =>
      prev.map(r => (r.id === requestId ? updatedReq : r))
    );
    syncJoinRequestToFirestore(updatedReq);

    // Grant user access to channel
    setAllUsers(prev =>
      prev.map(u => {
        if (u.id === req.userId) {
          const updatedChannelIds = Array.from(new Set([...u.channelIds, req.channelId]));
          const updatedLinked = req.childStudentId
            ? Array.from(new Set([...(u.linkedChildrenIds || []), req.childStudentId]))
            : u.linkedChildrenIds;
          return {
            ...u,
            channelIds: updatedChannelIds,
            linkedChildrenIds: updatedLinked,
          };
        }
        return u;
      })
    );

    // If request had a child link, ensure child is in student group if needed
    // Notify User
    const userNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      userId: req.userId,
      title: 'Channel Join Request Approved!',
      message: `The teacher approved your access to ${req.channelName}. You can now access all classroom materials.`,
      type: 'join_request',
      createdAt: new Date().toISOString(),
      isRead: false,
      linkAction: 'home',
    };
    setNotifications(prev => [userNotif, ...prev]);
  };

  const rejectJoinRequest = (requestId: string) => {
    const req = joinRequests.find(r => r.id === requestId);
    if (!req) return;

    const updatedReq: JoinRequest = { ...req, status: 'rejected' as const };
    setJoinRequests(prev =>
      prev.map(r => (r.id === requestId ? updatedReq : r))
    );
    syncJoinRequestToFirestore(updatedReq);

    const userNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      userId: req.userId,
      title: 'Channel Request Update',
      message: `Your request to join ${req.channelName} was not approved at this time. Please contact your instructor.`,
      type: 'join_request',
      createdAt: new Date().toISOString(),
      isRead: false,
    };
    setNotifications(prev => [userNotif, ...prev]);
  };

  const createChannel = (channelData: Partial<Channel>): Channel => {
    const baseCodePrefix = (channelData.name || 'SKILL')
      .replace(/[^A-Za-z]/g, '')
      .slice(0, 5)
      .toUpperCase();
    const randSuffix = Math.floor(10 + Math.random() * 90);

    const newChannel: Channel = {
      id: `channel-${Date.now()}`,
      name: channelData.name || 'New Learning Channel',
      type: channelData.type || 'academy',
      description: channelData.description || '',
      logo: channelData.logo || 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=150&auto=format&fit=crop&q=80',
      ownerTeacherId: currentUser.id,
      ownerTeacherName: currentUser.name,
      studentCode: channelData.studentCode || `${baseCodePrefix}-STU-${randSuffix}`,
      parentCode: channelData.parentCode || `${baseCodePrefix}-PAR-${randSuffix + 5}`,
      isCodesActive: true,
      joinMode: channelData.joinMode || 'instant',
      codeExpiryDate: '2027-12-31',
      createdAt: new Date().toISOString().split('T')[0],
      themeColor: channelData.themeColor || '#6366f1',
    };

    setChannels(prev => [...prev, newChannel]);
    // Add channel to teacher's channels
    setAllUsers(prev =>
      prev.map(u => (u.id === currentUser.id ? { ...u, channelIds: [...u.channelIds, newChannel.id] } : u))
    );
    setActiveChannelIdState(newChannel.id);
    syncChannelToFirestore(newChannel);
    return newChannel;
  };

  const updateChannel = (channelId: string, updates: Partial<Channel>) => {
    setChannels(prev => {
      const updated = prev.map(c => (c.id === channelId ? { ...c, ...updates } : c));
      const target = updated.find(c => c.id === channelId);
      if (target) syncChannelToFirestore(target);
      return updated;
    });
  };

  const renewChannelCode = (channelId: string, type: 'student' | 'parent'): string => {
    const ch = channels.find(c => c.id === channelId);
    const prefix = (ch?.name || 'CODE').replace(/[^A-Za-z]/g, '').slice(0, 4).toUpperCase();
    const newCode = `${prefix}-${type === 'student' ? 'STU' : 'PAR'}-${Math.floor(100 + Math.random() * 900)}`;

    setChannels(prev => {
      const updated = prev.map(c =>
        c.id === channelId
          ? {
              ...c,
              [type === 'student' ? 'studentCode' : 'parentCode']: newCode,
            }
          : c
      );
      const target = updated.find(c => c.id === channelId);
      if (target) syncChannelToFirestore(target);
      return updated;
    });
    return newCode;
  };

  const toggleCodesActive = (channelId: string, active: boolean) => {
    setChannels(prev => {
      const updated = prev.map(c => (c.id === channelId ? { ...c, isCodesActive: active } : c));
      const target = updated.find(c => c.id === channelId);
      if (target) syncChannelToFirestore(target);
      return updated;
    });
  };

  const createClassGroup = (groupData: Partial<ClassGroup>): ClassGroup => {
    const colors = ['#6366f1', '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
    const newGroup: ClassGroup = {
      id: `group-${Date.now()}`,
      channelId: groupData.channelId || activeChannelId,
      name: groupData.name || 'New Class Group',
      subject: groupData.subject || 'General Studies',
      description: groupData.description || '',
      teacherIds: [currentUser.id],
      studentIds: groupData.studentIds || [],
      scheduleInfo: groupData.scheduleInfo || 'Mon, Wed • 4:00 PM',
      color: colors[Math.floor(Math.random() * colors.length)],
    };

    setClassGroups(prev => [...prev, newGroup]);
    syncClassGroupToFirestore(newGroup);
    return newGroup;
  };

  const createTask = (taskData: Partial<Task>): Task => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      channelId: taskData.channelId || activeChannelId,
      classGroupId: taskData.classGroupId || classGroups[0]?.id || 'group-1',
      title: taskData.title || 'Untitled Homework',
      instructions: taskData.instructions || '',
      subject: taskData.subject || 'General',
      dueDate: taskData.dueDate || new Date(Date.now() + 5 * 86400000).toISOString(),
      maxMarks: taskData.maxMarks ?? 100,
      status: taskData.status || 'published',
      createdAt: new Date().toISOString(),
      authorTeacherId: currentUser.id,
      attachments: taskData.attachments || [],
    };

    setTasks(prev => [newTask, ...prev]);
    syncTaskToFirestore(newTask);

    // Broadcast notification to enrolled students
    const group = classGroups.find(g => g.id === newTask.classGroupId);
    if (group && newTask.status === 'published') {
      const studentNotifs: AppNotification[] = group.studentIds.map(sid => ({
        id: `notif-${Date.now()}-${sid}`,
        userId: sid,
        title: 'New Homework Assigned',
        message: `${newTask.title} due by ${new Date(newTask.dueDate).toLocaleDateString()}`,
        type: 'homework',
        createdAt: new Date().toISOString(),
        isRead: false,
        linkAction: 'homework',
      }));
      setNotifications(prev => [...studentNotifs, ...prev]);
    }

    return newTask;
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setTasks(prev => {
      const updated = prev.map(t => (t.id === taskId ? { ...t, ...updates } : t));
      const target = updated.find(t => t.id === taskId);
      if (target) syncTaskToFirestore(target);
      return updated;
    });
  };

  const deleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    setSubmissions(prev => prev.filter(s => s.taskId !== taskId));
  };

  const submitHomework = (taskId: string, text: string, files?: TaskAttachment[]) => {
    const existing = submissions.find(s => s.taskId === taskId && s.studentId === currentUser.id);
    const targetTask = tasks.find(t => t.id === taskId);

    if (existing) {
      const updatedSub: Submission = {
        ...existing,
        submissionText: text,
        files: files && files.length ? files : existing.files,
        submittedAt: new Date().toISOString(),
        status: 'submitted' as const,
      };
      setSubmissions(prev =>
        prev.map(s => (s.id === existing.id ? updatedSub : s))
      );
      syncSubmissionToFirestore(updatedSub);
    } else {
      const newSub: Submission = {
        id: `sub-${Date.now()}`,
        taskId,
        studentId: currentUser.id,
        studentName: currentUser.name,
        studentAvatar: currentUser.avatar,
        submittedAt: new Date().toISOString(),
        submissionText: text,
        files: files || [
          {
            id: `f-${Date.now()}`,
            name: `${currentUser.name.replace(/\s+/g, '_')}_Submission.pdf`,
            url: '#',
            type: 'pdf',
            size: '1.2 MB',
          },
        ],
        status: 'submitted',
        maxMarks: targetTask?.maxMarks || 100,
      };
      setSubmissions(prev => [newSub, ...prev]);
      syncSubmissionToFirestore(newSub);
    }

    // Notify teacher
    if (targetTask) {
      const teachNotif: AppNotification = {
        id: `notif-${Date.now()}`,
        userId: targetTask.authorTeacherId,
        title: 'Homework Submitted',
        message: `${currentUser.name} submitted work for "${targetTask.title}"`,
        type: 'homework',
        createdAt: new Date().toISOString(),
        isRead: false,
        linkAction: 'submissions',
      };
      setNotifications(prev => [teachNotif, ...prev]);
    }
  };

  const reviewSubmission = (
    submissionId: string,
    status: SubmissionStatus,
    marksAwarded?: number,
    feedback?: string
  ) => {
    const sub = submissions.find(s => s.id === submissionId);
    if (!sub) return;

    const updatedSub: Submission = {
      ...sub,
      status,
      marksAwarded: marksAwarded !== undefined ? marksAwarded : sub.marksAwarded,
      teacherFeedback: feedback !== undefined ? feedback : sub.teacherFeedback,
      reviewedAt: new Date().toISOString(),
    };

    setSubmissions(prev =>
      prev.map(s => (s.id === submissionId ? updatedSub : s))
    );
    syncSubmissionToFirestore(updatedSub);

    // Notify student
    const studentNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      userId: sub.studentId,
      title: status === 'needs_correction' ? 'Homework Needs Revision' : 'Homework Reviewed & Graded',
      message: `Teacher reviewed your submission${marksAwarded !== undefined ? `: ${marksAwarded}/${sub.maxMarks || 100}` : ''}. Check feedback.`,
      type: 'feedback',
      createdAt: new Date().toISOString(),
      isRead: false,
      linkAction: 'homework',
    };

    // Also notify linked parents
    const linkedParents = allUsers.filter(u => u.role === 'parent' && u.linkedChildrenIds?.includes(sub.studentId));
    const parentNotifs: AppNotification[] = linkedParents.map(p => ({
      id: `notif-${Date.now()}-${p.id}`,
      userId: p.id,
      title: `Teacher Feedback for ${sub.studentName}`,
      message: `Submission marked as "${status.replace('_', ' ')}"${marksAwarded !== undefined ? ` (${marksAwarded}/${sub.maxMarks || 100})` : ''}`,
      type: 'feedback',
      createdAt: new Date().toISOString(),
      isRead: false,
      linkAction: 'homework',
    }));

    setNotifications(prev => [studentNotif, ...parentNotifs, ...prev]);
  };

  const uploadResource = (resourceData: Partial<LearningResource>): LearningResource => {
    const newRes: LearningResource = {
      id: `res-${Date.now()}`,
      channelId: resourceData.channelId || activeChannelId,
      classGroupId: resourceData.classGroupId,
      title: resourceData.title || 'Untitled Resource',
      description: resourceData.description || '',
      subject: resourceData.subject || 'General Studies',
      category: resourceData.category || 'Study Material',
      type: resourceData.type || 'pdf',
      access: resourceData.access || 'free',
      price: resourceData.price,
      fileUrl: resourceData.fileUrl || '#',
      coverImage: resourceData.coverImage || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80',
      uploadedAt: new Date().toISOString().split('T')[0],
      downloadsCount: 0,
      rating: 5.0,
      isPurchasedBy: [],
    };

    setResources(prev => [newRes, ...prev]);
    syncResourceToFirestore(newRes);
    return newRes;
  };

  const purchaseResource = (resourceId: string) => {
    setResources(prev =>
      prev.map(r =>
        r.id === resourceId
          ? {
              ...r,
              isPurchasedBy: Array.from(new Set([...(r.isPurchasedBy || []), currentUser.id])),
              downloadsCount: r.downloadsCount + 1,
            }
          : r
      )
    );

    const buyerNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      userId: currentUser.id,
      title: 'Resource Unlocked',
      message: 'You have successfully purchased this digital book/material.',
      type: 'resource',
      createdAt: new Date().toISOString(),
      isRead: false,
    };
    setNotifications(prev => [buyerNotif, ...prev]);
  };

  const recordAttendance = (
    classGroupId: string,
    date: string,
    records: { studentId: string; studentName: string; status: AttendanceStatus; note?: string }[]
  ) => {
    const existingIndex = attendance.findIndex(a => a.classGroupId === classGroupId && a.date === date);
    if (existingIndex >= 0) {
      setAttendance(prev => {
        const updated = prev.map((a, idx) => (idx === existingIndex ? { ...a, records } : a));
        syncAttendanceToFirestore(updated[existingIndex]);
        return updated;
      });
    } else {
      const newRec: AttendanceRecord = {
        id: `att-rec-${Date.now()}`,
        channelId: activeChannelId,
        classGroupId,
        date,
        records,
      };
      setAttendance(prev => [newRec, ...prev]);
      syncAttendanceToFirestore(newRec);
    }
  };

  const recordMarks = (
    classGroupId: string,
    assessmentName: string,
    subject: string,
    date: string,
    maxMarks: number,
    scores: { studentId: string; studentName: string; score: number; grade?: string; remarks?: string }[]
  ) => {
    const newMarkRec: MarkRecord = {
      id: `mark-${Date.now()}`,
      channelId: activeChannelId,
      classGroupId,
      assessmentName,
      subject,
      date,
      maxMarks,
      studentScores: scores,
    };

    setMarks(prev => [newMarkRec, ...prev]);
    syncMarkToFirestore(newMarkRec);

    // Notify parents and students
    scores.forEach(s => {
      const notif: AppNotification = {
        id: `notif-${Date.now()}-${s.studentId}`,
        userId: s.studentId,
        title: `Test Results: ${assessmentName}`,
        message: `Your score: ${s.score}/${maxMarks}${s.grade ? ` (Grade ${s.grade})` : ''}`,
        type: 'marks',
        createdAt: new Date().toISOString(),
        isRead: false,
        linkAction: 'marks',
      };
      setNotifications(prev => [notif, ...prev]);
    });
  };

  const postAnnouncement = (annData: Partial<Announcement>): Announcement => {
    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      channelId: annData.channelId || activeChannelId,
      classGroupId: annData.classGroupId,
      title: annData.title || 'Announcement',
      content: annData.content || '',
      authorName: currentUser.name,
      priority: annData.priority || 'normal',
      createdAt: new Date().toISOString(),
      readByUsers: [currentUser.id],
    };

    setAnnouncements(prev => [newAnn, ...prev]);
    syncAnnouncementToFirestore(newAnn);
    return newAnn;
  };

  const scheduleOnlineClass = (sessionData: Partial<OnlineClassSession>): OnlineClassSession => {
    const newSession: OnlineClassSession = {
      id: `class-${Date.now()}`,
      channelId: sessionData.channelId || activeChannelId,
      classGroupId: sessionData.classGroupId || classGroups[0]?.id || 'group-1',
      title: sessionData.title || 'Live Interactive Class',
      subject: sessionData.subject || 'General',
      scheduledTime: sessionData.scheduledTime || new Date(Date.now() + 86400000).toISOString(),
      durationMinutes: sessionData.durationMinutes || 60,
      platform: sessionData.platform || 'Google Meet',
      meetingUrl: sessionData.meetingUrl || 'https://meet.google.com/abc-demo-xyz',
      passcode: sessionData.passcode,
      isLive: sessionData.isLive ?? false,
    };

    setOnlineClasses(prev => [newSession, ...prev]);
    return newSession;
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev =>
      prev.map(n => (n.userId === currentUser.id ? { ...n, isRead: true } : n))
    );
  };

  const resetToDefaults = () => {
    setAllUsers(initialUsers);
    setChannels(initialChannels);
    setClassGroups(initialClassGroups);
    setTasks(initialTasks);
    setSubmissions(initialSubmissions);
    setResources(initialResources);
    setAnnouncements(initialAnnouncements);
    setAttendance(initialAttendance);
    setMarks(initialMarks);
    setJoinRequests(initialJoinRequests);
    setOnlineClasses(initialOnlineClasses);
    setNotifications(initialNotifications);
    setActiveChannelIdState('channel-1');
    setSelectedChildIdState('student-1');
    setCurrentRole('teacher');
    setCurrentUserId('teacher-1');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole,
        allUsers,
        channels,
        activeChannelId,
        activeChannel,
        classGroups,
        tasks,
        submissions,
        resources,
        announcements,
        attendance,
        marks,
        joinRequests,
        onlineClasses,
        notifications,
        selectedChildId,
        setSelectedChildId,
        switchRole,
        setActiveChannelId,
        joinChannelWithCode,
        approveJoinRequest,
        rejectJoinRequest,
        createChannel,
        updateChannel,
        renewChannelCode,
        toggleCodesActive,
        createClassGroup,
        createTask,
        updateTask,
        deleteTask,
        reviewSubmission,
        uploadResource,
        purchaseResource,
        recordAttendance,
        recordMarks,
        postAnnouncement,
        scheduleOnlineClass,
        submitHomework,
        loginUser,
        registerUser,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        resetToDefaults,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

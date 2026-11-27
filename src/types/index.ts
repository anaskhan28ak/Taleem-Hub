export type UserRole = 'teacher' | 'student' | 'parent';

export type ChannelType = 'school' | 'tuition_center' | 'academy' | 'individual_teacher';

export type JoinMode = 'instant' | 'approval';

export type TaskStatus = 'draft' | 'published' | 'closed';

export type SubmissionStatus = 'pending' | 'submitted' | 'reviewed' | 'needs_correction' | 'completed';

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export type ResourceType = 'note' | 'worksheet' | 'pdf' | 'book' | 'link';

export type ResourceAccess = 'free' | 'paid';

export type RequestStatus = 'pending' | 'approved' | 'rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  phone?: string;
  linkedChildrenIds?: string[]; // For parents: IDs of linked students
  channelIds: string[]; // Channels the user is an approved member of
}

export interface Channel {
  id: string;
  name: string;
  type: ChannelType;
  description: string;
  logo: string;
  ownerTeacherId: string;
  ownerTeacherName: string;
  studentCode: string;
  parentCode: string;
  isCodesActive: boolean;
  joinMode: JoinMode;
  codeExpiryDate?: string;
  createdAt: string;
  themeColor?: string;
}

export interface ClassGroup {
  id: string;
  channelId: string;
  name: string; // e.g. "Grade 7 Mathematics"
  subject: string;
  description: string;
  teacherIds: string[];
  studentIds: string[];
  scheduleInfo?: string;
  color: string;
}

export interface TaskAttachment {
  id: string;
  name: string;
  url: string;
  type: 'pdf' | 'image' | 'doc' | 'sheet';
  size: string;
}

export interface Task {
  id: string;
  channelId: string;
  classGroupId: string;
  title: string;
  instructions: string;
  subject: string;
  dueDate: string;
  maxMarks?: number;
  attachments: TaskAttachment[];
  status: TaskStatus;
  createdAt: string;
  authorTeacherId: string;
}

export interface Submission {
  id: string;
  taskId: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  submittedAt: string;
  submissionText: string;
  files: TaskAttachment[];
  status: SubmissionStatus;
  marksAwarded?: number;
  maxMarks?: number;
  teacherFeedback?: string;
  reviewedAt?: string;
}

export interface LearningResource {
  id: string;
  channelId: string;
  classGroupId?: string; // Optional: all channel or specific class
  title: string;
  description: string;
  subject: string;
  category: string;
  type: ResourceType;
  access: ResourceAccess;
  price?: number; // in USD or local currency
  fileUrl?: string;
  externalLink?: string;
  coverImage?: string;
  uploadedAt: string;
  downloadsCount: number;
  rating: number;
  isPurchasedBy?: string[]; // IDs of students/parents who bought it
}

export interface Announcement {
  id: string;
  channelId: string;
  classGroupId?: string;
  title: string;
  content: string;
  authorName: string;
  priority: 'low' | 'normal' | 'urgent';
  createdAt: string;
  readByUsers: string[];
}

export interface AttendanceRecord {
  id: string;
  channelId: string;
  classGroupId: string;
  date: string; // YYYY-MM-DD
  records: {
    studentId: string;
    studentName: string;
    status: AttendanceStatus;
    note?: string;
  }[];
}

export interface MarkRecord {
  id: string;
  channelId: string;
  classGroupId: string;
  assessmentName: string; // e.g. "Term 1 Midterm Exam"
  subject: string;
  date: string;
  maxMarks: number;
  studentScores: {
    studentId: string;
    studentName: string;
    score: number;
    grade?: string;
    remarks?: string;
  }[];
}

export interface JoinRequest {
  id: string;
  channelId: string;
  channelName: string;
  userId: string;
  userName: string;
  userEmail: string;
  role: 'student' | 'parent';
  enteredCode: string;
  requestedAt: string;
  status: RequestStatus;
  childStudentId?: string; // For parent requests
  childStudentName?: string;
}

export interface OnlineClassSession {
  id: string;
  channelId: string;
  classGroupId: string;
  title: string;
  subject: string;
  scheduledTime: string;
  durationMinutes: number;
  platform: 'Google Meet' | 'Zoom' | 'Microsoft Teams';
  meetingUrl: string;
  passcode?: string;
  isLive: boolean;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'homework' | 'announcement' | 'feedback' | 'join_request' | 'attendance' | 'marks' | 'resource';
  createdAt: string;
  isRead: boolean;
  linkAction?: string;
}

export type NavTab =
  | 'dashboard'
  | 'courses'
  | 'library'
  | 'online_class'
  | 'channel_codes'
  | 'join_requests'
  | 'attendance'
  | 'marks'
  | 'students_parents'
  | 'parent_child'
  | 'announcements'
  | 'settings';

export type PageView = 'welcome' | 'auth' | 'app';


import {
  collection,
  doc,
  setDoc,
  getDocs,
  onSnapshot,
  query,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './config';
import {
  Channel,
  ClassGroup,
  Task,
  Submission,
  LearningResource,
  Announcement,
  AttendanceRecord,
  MarkRecord,
  JoinRequest,
} from '../types';

// Helper to sanitize undefined values before sending to Firestore
function sanitizeData<T extends object>(data: T): Record<string, unknown> {
  const sanitized: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(data)) {
    if (val !== undefined) {
      sanitized[key] = val;
    }
  }
  return sanitized;
}

// Sync Channel to Firestore
export async function syncChannelToFirestore(channel: Channel): Promise<void> {
  const path = `channels/${channel.id}`;
  try {
    await setDoc(doc(db, 'channels', channel.id), sanitizeData(channel), { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Sync ClassGroup to Firestore
export async function syncClassGroupToFirestore(group: ClassGroup): Promise<void> {
  const path = `classGroups/${group.id}`;
  try {
    await setDoc(doc(db, 'classGroups', group.id), sanitizeData(group), { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Sync Task to Firestore
export async function syncTaskToFirestore(task: Task): Promise<void> {
  const path = `tasks/${task.id}`;
  try {
    await setDoc(doc(db, 'tasks', task.id), sanitizeData(task), { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Sync Submission to Firestore
export async function syncSubmissionToFirestore(submission: Submission): Promise<void> {
  const path = `submissions/${submission.id}`;
  try {
    await setDoc(doc(db, 'submissions', submission.id), sanitizeData(submission), { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Sync Announcement to Firestore
export async function syncAnnouncementToFirestore(announcement: Announcement): Promise<void> {
  const path = `announcements/${announcement.id}`;
  try {
    await setDoc(doc(db, 'announcements', announcement.id), sanitizeData(announcement), { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Sync Attendance to Firestore
export async function syncAttendanceToFirestore(record: AttendanceRecord): Promise<void> {
  const path = `attendance/${record.id}`;
  try {
    await setDoc(doc(db, 'attendance', record.id), sanitizeData(record), { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Sync Mark to Firestore
export async function syncMarkToFirestore(mark: MarkRecord): Promise<void> {
  const path = `marks/${mark.id}`;
  try {
    await setDoc(doc(db, 'marks', mark.id), sanitizeData(mark), { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Sync Join Request to Firestore
export async function syncJoinRequestToFirestore(request: JoinRequest): Promise<void> {
  const path = `joinRequests/${request.id}`;
  try {
    await setDoc(doc(db, 'joinRequests', request.id), sanitizeData(request), { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Sync Resource to Firestore
export async function syncResourceToFirestore(resource: LearningResource): Promise<void> {
  const path = `resources/${resource.id}`;
  try {
    await setDoc(doc(db, 'resources', resource.id), sanitizeData(resource), { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Seed initial Taleem Hub data to Firestore if collection is empty
export async function seedTaleemHubToFirestore(data: {
  channels: Channel[];
  classGroups: ClassGroup[];
  tasks: Task[];
  resources: LearningResource[];
  announcements: Announcement[];
}): Promise<void> {
  try {
    const channelsSnapshot = await getDocs(collection(db, 'channels'));
    if (channelsSnapshot.empty) {
      console.log('Seeding initial Taleem Hub records to Firestore database...');
      for (const ch of data.channels) {
        await syncChannelToFirestore(ch);
      }
      for (const grp of data.classGroups) {
        await syncClassGroupToFirestore(grp);
      }
      for (const t of data.tasks) {
        await syncTaskToFirestore(t);
      }
      for (const res of data.resources) {
        await syncResourceToFirestore(res);
      }
      for (const ann of data.announcements) {
        await syncAnnouncementToFirestore(ann);
      }
      console.log('Seeding Taleem Hub to Firestore complete.');
    }
  } catch (err) {
    // If offline or permission requires rules deploy, log and continue gracefully
    console.warn('Firestore initial sync check:', err);
  }
}

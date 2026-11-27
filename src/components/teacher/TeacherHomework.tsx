import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  Eye,
  Paperclip,
  Calendar,
  Award,
  ChevronDown,
  Trash2,
  Edit3,
  X,
  Send,
  Download,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Task, Submission, SubmissionStatus } from '../../types';

interface TeacherHomeworkProps {
  initialCreateOpen?: boolean;
}

export const TeacherHomework: React.FC<TeacherHomeworkProps> = ({
  initialCreateOpen = false,
}) => {
  const {
    tasks,
    submissions,
    classGroups,
    activeChannel,
    createTask,
    updateTask,
    deleteTask,
    reviewSubmission,
  } = useApp();

  const [showCreateModal, setShowCreateModal] = useState(initialCreateOpen);
  const [selectedTaskForReview, setSelectedTaskForReview] = useState<Task | null>(null);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);

  // Review drawer state
  const [reviewMarks, setReviewMarks] = useState<number>(100);
  const [reviewFeedback, setReviewFeedback] = useState<string>('');
  const [reviewStatus, setReviewStatus] = useState<SubmissionStatus>('reviewed');

  // New task form state
  const [newTask, setNewTask] = useState({
    title: '',
    instructions: '',
    subject: 'Mathematics',
    classGroupId: classGroups[0]?.id || '',
    dueDate: new Date(Date.now() + 4 * 86400000).toISOString().slice(0, 16),
    maxMarks: 100,
    attachmentName: '',
  });

  const channelGroups = classGroups.filter(g => g.channelId === activeChannel?.id);
  const channelTasks = tasks.filter(t => t.channelId === activeChannel?.id);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title) return;

    createTask({
      title: newTask.title,
      instructions: newTask.instructions,
      subject: newTask.subject,
      classGroupId: newTask.classGroupId || channelGroups[0]?.id,
      dueDate: new Date(newTask.dueDate).toISOString(),
      maxMarks: Number(newTask.maxMarks) || 100,
      status: 'published',
      attachments: newTask.attachmentName
        ? [
            {
              id: `att-${Date.now()}`,
              name: newTask.attachmentName,
              url: '#',
              type: 'pdf',
              size: '1.5 MB',
            },
          ]
        : [],
    });

    setShowCreateModal(false);
    setNewTask({
      title: '',
      instructions: '',
      subject: 'Mathematics',
      classGroupId: channelGroups[0]?.id || '',
      dueDate: new Date(Date.now() + 4 * 86400000).toISOString().slice(0, 16),
      maxMarks: 100,
      attachmentName: '',
    });
  };

  const handleOpenReviewModal = (sub: Submission, task: Task) => {
    setSelectedTaskForReview(task);
    setSelectedSubmission(sub);
    setReviewMarks(sub.marksAwarded ?? task.maxMarks ?? 100);
    setReviewFeedback(sub.teacherFeedback || '');
    setReviewStatus(sub.status === 'submitted' ? 'reviewed' : sub.status);
  };

  const handleSaveReview = () => {
    if (!selectedSubmission) return;
    reviewSubmission(selectedSubmission.id, reviewStatus, reviewMarks, reviewFeedback);
    setSelectedSubmission(null);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Homework & Submissions</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Assign homework worksheets, review student submissions, and award marks with written feedback
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Assign New Homework</span>
        </button>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {channelTasks.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-3xl border border-slate-100 shadow-2xs">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-slate-800">No Homework Assigned Yet</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto mb-4">
              Create your first homework task for students in your class groups.
            </p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold"
            >
              + Create Homework
            </button>
          </div>
        ) : (
          channelTasks.map(task => {
            const taskGroup = classGroups.find(g => g.id === task.classGroupId);
            const taskSubmissions = submissions.filter(s => s.taskId === task.id);
            const reviewedCount = taskSubmissions.filter(s => s.status === 'reviewed' || s.status === 'completed').length;
            const needsReviewCount = taskSubmissions.filter(s => s.status === 'submitted').length;

            return (
              <div
                key={task.id}
                className="bg-white rounded-2xl border border-slate-100 hover:border-slate-200 shadow-2xs transition p-5 space-y-4"
              >
                {/* Task Header info */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-indigo-50 text-indigo-700">
                        {taskGroup?.name || 'Class Group'}
                      </span>
                      <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-slate-100 text-slate-700">
                        {task.subject}
                      </span>
                      {task.maxMarks && (
                        <span className="px-2 py-0.5 text-[10px] font-semibold text-slate-500 bg-slate-50 rounded-full">
                          Max {task.maxMarks} Marks
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-slate-900">{task.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed max-w-3xl">
                      {task.instructions}
                    </p>

                    {/* Attachments if any */}
                    {task.attachments.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2.5">
                        {task.attachments.map(att => (
                          <div
                            key={att.id}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs rounded-lg border border-slate-200 transition cursor-pointer"
                          >
                            <Paperclip className="w-3.5 h-3.5 text-slate-400" />
                            <span>{att.name}</span>
                            <span className="text-[10px] text-slate-400">({att.size})</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right: Due Date & Submission Counters */}
                  <div className="flex md:flex-col items-center md:items-end justify-between gap-2 shrink-0 border-t md:border-t-0 pt-2 md:pt-0 border-slate-100">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-emerald-50 text-emerald-700">
                        {taskSubmissions.length} Submitted
                      </span>
                      {needsReviewCount > 0 && (
                        <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-amber-50 text-amber-800 animate-pulse">
                          {needsReviewCount} To Review
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submissions Drawer / List under task */}
                <div className="pt-3 border-t border-slate-100">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Student Submissions ({taskSubmissions.length})
                  </div>

                  {taskSubmissions.length === 0 ? (
                    <div className="text-xs text-slate-400 italic py-1">
                      No submissions uploaded yet by students in this group.
                    </div>
                  ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {taskSubmissions.map(sub => (
                        <div
                          key={sub.id}
                          onClick={() => handleOpenReviewModal(sub, task)}
                          className={`p-3.5 rounded-xl border transition cursor-pointer flex flex-col justify-between ${
                            sub.status === 'submitted'
                              ? 'bg-amber-50/50 border-amber-200 hover:border-amber-300'
                              : 'bg-slate-50/80 border-slate-200/80 hover:border-indigo-300'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <div className="flex items-center gap-2">
                                <img
                                  src={sub.studentAvatar}
                                  alt={sub.studentName}
                                  className="w-6 h-6 rounded-full object-cover"
                                />
                                <span className="font-bold text-xs text-slate-800 truncate">
                                  {sub.studentName}
                                </span>
                              </div>
                              <span
                                className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-md ${
                                  sub.status === 'submitted'
                                    ? 'bg-amber-100 text-amber-800'
                                    : sub.status === 'reviewed'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-purple-100 text-purple-800'
                                }`}
                              >
                                {sub.status.replace('_', ' ')}
                              </span>
                            </div>

                            <p className="text-[11px] text-slate-600 line-clamp-2 italic">
                              "{sub.submissionText}"
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-200/60 text-[11px]">
                            <span className="text-slate-400">
                              {new Date(sub.submittedAt).toLocaleDateString()}
                            </span>
                            {sub.marksAwarded !== undefined ? (
                              <span className="font-bold text-emerald-700">
                                {sub.marksAwarded}/{sub.maxMarks || 100}
                              </span>
                            ) : (
                              <span className="font-bold text-amber-700">Review & Grade →</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Review Submission Modal / Drawer */}
      {selectedSubmission && selectedTaskForReview && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedSubmission(null)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <img
                src={selectedSubmission.studentAvatar}
                alt={selectedSubmission.studentName}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-100"
              />
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {selectedSubmission.studentName}
                </h3>
                <p className="text-xs text-slate-500">
                  Task: {selectedTaskForReview.title}
                </p>
              </div>
            </div>

            {/* Student's Written Response */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-4 space-y-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase">
                Student's Answer & Work
              </span>
              <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                {selectedSubmission.submissionText}
              </p>

              {/* Attached Files */}
              {selectedSubmission.files.length > 0 && (
                <div className="pt-2 border-t border-slate-200/60">
                  <span className="text-[11px] font-semibold text-slate-500 block mb-1">
                    Submitted Files:
                  </span>
                  <div className="space-y-1">
                    {selectedSubmission.files.map(f => (
                      <div
                        key={f.id}
                        className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-200 text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <Paperclip className="w-3.5 h-3.5 text-indigo-600" />
                          <span className="font-medium text-slate-800">{f.name}</span>
                          <span className="text-[10px] text-slate-400">({f.size})</span>
                        </div>
                        <span className="text-[11px] font-semibold text-indigo-600 hover:underline cursor-pointer">
                          View
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Teacher Grading Controls */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Marks Awarded (Max {selectedTaskForReview.maxMarks || 100})
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={selectedTaskForReview.maxMarks || 100}
                    value={reviewMarks}
                    onChange={e => setReviewMarks(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Submission Status
                  </label>
                  <select
                    value={reviewStatus}
                    onChange={e => setReviewStatus(e.target.value as SubmissionStatus)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  >
                    <option value="reviewed">Reviewed (Graded)</option>
                    <option value="completed">Completed</option>
                    <option value="needs_correction">Needs Correction</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Teacher Written Feedback
                </label>
                <textarea
                  rows={3}
                  value={reviewFeedback}
                  onChange={e => setReviewFeedback(e.target.value)}
                  placeholder="Type feedback, commendations, or specific correction steps for the student and parent..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedSubmission(null)}
                  className="w-1/3 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveReview}
                  className="w-2/3 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-xs transition"
                >
                  Save & Publish Feedback
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Task Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Assign Homework / Task</h3>
            <p className="text-xs text-slate-500 mb-4">
              Set title, subject, instructions, due date, and attach reference worksheets.
            </p>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Task Title
                </label>
                <input
                  type="text"
                  required
                  value={newTask.title}
                  onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                  placeholder="e.g. Linear Graphs & Systems of Equations Drill"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Target Class Group
                  </label>
                  <select
                    value={newTask.classGroupId}
                    onChange={e => setNewTask({ ...newTask, classGroupId: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  >
                    {channelGroups.map(g => (
                      <option key={g.id} value={g.id}>
                        {g.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={newTask.subject}
                    onChange={e => setNewTask({ ...newTask, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Instructions & Requirements
                </label>
                <textarea
                  rows={3}
                  required
                  value={newTask.instructions}
                  onChange={e => setNewTask({ ...newTask, instructions: e.target.value })}
                  placeholder="Provide step-by-step problem sets, textbook pages, formatting rules, etc."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Due Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={newTask.dueDate}
                    onChange={e => setNewTask({ ...newTask, dueDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Maximum Marks
                  </label>
                  <input
                    type="number"
                    min={10}
                    max={500}
                    value={newTask.maxMarks}
                    onChange={e => setNewTask({ ...newTask, maxMarks: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Attach Worksheet / PDF (Optional)
                </label>
                <input
                  type="text"
                  value={newTask.attachmentName}
                  onChange={e => setNewTask({ ...newTask, attachmentName: e.target.value })}
                  placeholder="e.g. Worksheet_Chapter_5_Problems.pdf"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-xs transition"
                >
                  Publish Homework
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

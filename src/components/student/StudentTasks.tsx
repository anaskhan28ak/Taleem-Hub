import React, { useState } from 'react';
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Paperclip,
  Upload,
  Send,
  MessageSquare,
  Award,
  X,
  Check,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Task, Submission } from '../../types';

export const StudentTasks: React.FC = () => {
  const { currentUser, tasks, submissions, classGroups, activeChannel, submitTask } = useApp();

  // Find class groups student is enrolled in
  const enrolledGroups = classGroups.filter(g => g.studentIds.includes(currentUser.id));
  const enrolledGroupIds = enrolledGroups.map(g => g.id);

  const studentTasks = tasks.filter(t => enrolledGroupIds.includes(t.classGroupId));

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [submissionText, setSubmissionText] = useState('');
  const [attachedFileName, setAttachedFileName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOpenSubmitModal = (task: Task) => {
    setSelectedTask(task);
    const existing = submissions.find(
      s => s.taskId === task.id && s.studentId === currentUser.id
    );
    if (existing) {
      setSubmissionText(existing.submissionText || '');
    } else {
      setSubmissionText('');
    }
  };

  const handleSaveSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTask || !submissionText.trim()) return;

    setIsSubmitting(true);
    const files = attachedFileName
      ? [
          {
            id: `file-${Date.now()}`,
            name: attachedFileName,
            url: '#',
            type: attachedFileName.endsWith('.pdf') ? 'pdf' : 'doc',
            size: '2.4 MB',
          },
        ]
      : [];

    submitTask(selectedTask.id, submissionText, files);

    setTimeout(() => {
      setIsSubmitting(false);
      setSelectedTask(null);
      setSubmissionText('');
      setAttachedFileName('');
    }, 400);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">My Homework & Assignments</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Submit homework solutions, attach files, and view your teacher's marks and feedback
          </p>
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {studentTasks.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-3xl border border-slate-100 shadow-2xs">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-2 opacity-80" />
            <h4 className="font-bold text-sm text-slate-800">All Homework Completed!</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              There are no pending homework assignments for your enrolled class groups right now.
            </p>
          </div>
        ) : (
          studentTasks.map(task => {
            const taskGroup = classGroups.find(g => g.id === task.classGroupId);
            const mySubmission = submissions.find(
              s => s.taskId === task.id && s.studentId === currentUser.id
            );

            const isSubmitted = !!mySubmission;
            const isReviewed = mySubmission?.status === 'reviewed' || mySubmission?.status === 'completed';
            const needsCorrection = mySubmission?.status === 'needs_correction';

            return (
              <div
                key={task.id}
                className="bg-white rounded-3xl border border-slate-100 hover:border-slate-200 shadow-2xs transition p-5 space-y-4"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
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
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed max-w-2xl">
                      {task.instructions}
                    </p>

                    {/* Teacher's reference worksheet files */}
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

                  {/* Submission Status & Action Button */}
                  <div className="flex md:flex-col items-center md:items-end justify-between gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                    </div>

                    {isSubmitted ? (
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-3 py-1 rounded-xl text-xs font-bold capitalize ${
                            needsCorrection
                              ? 'bg-rose-50 text-rose-700 border border-rose-200'
                              : isReviewed
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}
                        >
                          {mySubmission.status.replace('_', ' ')}
                        </span>
                        <button
                          onClick={() => handleOpenSubmitModal(task)}
                          className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
                        >
                          {needsCorrection ? 'Resubmit Work' : 'Edit Submission'}
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleOpenSubmitModal(task)}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition active:scale-95"
                      >
                        Submit Homework
                      </button>
                    )}
                  </div>
                </div>

                {/* Submitted response & Teacher review section */}
                {mySubmission && (
                  <div className="pt-3 border-t border-slate-100 space-y-3">
                    <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 text-xs">
                      <span className="font-bold text-slate-500 uppercase text-[10px] block mb-1">
                        Your Submission ({new Date(mySubmission.submittedAt).toLocaleDateString()}):
                      </span>
                      <p className="text-slate-700 whitespace-pre-wrap">
                        {mySubmission.submissionText}
                      </p>

                      {mySubmission.files.length > 0 && (
                        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-200/60">
                          <Paperclip className="w-3.5 h-3.5 text-indigo-600" />
                          <span className="text-slate-700 font-medium text-xs">
                            {mySubmission.files[0].name}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Teacher Feedback Banner */}
                    {(mySubmission.teacherFeedback || mySubmission.marksAwarded !== undefined) && (
                      <div className="p-4 bg-indigo-50/70 rounded-2xl border border-indigo-100 text-xs space-y-1.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 font-bold text-indigo-950">
                            <MessageSquare className="w-4 h-4 text-indigo-600" />
                            <span>Teacher Feedback & Marks</span>
                          </div>
                          {mySubmission.marksAwarded !== undefined && (
                            <span className="px-2.5 py-0.5 rounded-md bg-indigo-600 text-white font-bold text-xs">
                              {mySubmission.marksAwarded} / {task.maxMarks || 100} Marks
                            </span>
                          )}
                        </div>

                        {mySubmission.teacherFeedback && (
                          <p className="text-indigo-900/90 leading-relaxed italic pt-1">
                            "{mySubmission.teacherFeedback}"
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Submit Homework Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedTask(null)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-slate-900 mb-1">
              Submit Solution: {selectedTask.title}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Type your answers or attach a PDF/photo of your handwritten solution sheet.
            </p>

            <form onSubmit={handleSaveSubmission} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Answer / Notes to Teacher
                </label>
                <textarea
                  rows={4}
                  required
                  value={submissionText}
                  onChange={e => setSubmissionText(e.target.value)}
                  placeholder="Explain your approach, answer steps, or questions for the teacher..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Attach Solution File (PDF or Photo)
                </label>
                <input
                  type="text"
                  value={attachedFileName}
                  onChange={e => setAttachedFileName(e.target.value)}
                  placeholder="e.g. My_Calculus_Homework_Solutions.pdf"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                />
                <div className="flex items-center gap-2 mt-1.5 text-[11px] text-slate-400">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Supports PDF, DOCX, PNG, and JPG scans</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedTask(null)}
                  className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-1/2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-xs transition flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Submitting...' : 'Submit to Teacher'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

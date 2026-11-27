import React from 'react';
import { CalendarCheck, Award, TrendingUp, Check, Clock, X, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const StudentAttendanceMarks: React.FC = () => {
  const { currentUser, attendance, marks, classGroups, activeChannel } = useApp();

  // Filter attendance records for current student
  const studentAttendanceRecords: {
    date: string;
    groupName: string;
    status: string;
    note?: string;
  }[] = [];

  attendance.forEach(att => {
    const rec = att.records.find(r => r.studentId === currentUser.id);
    if (rec) {
      const group = classGroups.find(g => g.id === att.classGroupId);
      studentAttendanceRecords.push({
        date: att.date,
        groupName: group?.name || 'Class Group',
        status: rec.status,
        note: rec.note,
      });
    }
  });

  const presentCount = studentAttendanceRecords.filter(r => r.status === 'present').length;
  const lateCount = studentAttendanceRecords.filter(r => r.status === 'late').length;
  const absentCount = studentAttendanceRecords.filter(r => r.status === 'absent').length;
  const excusedCount = studentAttendanceRecords.filter(r => r.status === 'excused').length;
  const totalDays = studentAttendanceRecords.length;
  const attendanceRate = totalDays > 0 ? Math.round(((presentCount + lateCount) / totalDays) * 100) : 100;

  // Filter marks for this student
  const studentMarksRecords: {
    assessmentName: string;
    subject: string;
    date: string;
    score: number;
    maxMarks: number;
    grade: string;
  }[] = [];

  marks.forEach(m => {
    const sc = m.studentScores.find(s => s.studentId === currentUser.id);
    if (sc) {
      studentMarksRecords.push({
        assessmentName: m.assessmentName,
        subject: m.subject,
        date: m.date,
        score: sc.score,
        maxMarks: m.maxMarks,
        grade: sc.grade || 'A',
      });
    }
  });

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Attendance & Academic Progress</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Track your class attendance records and official test scores published by your teacher
          </p>
        </div>
      </div>

      {/* Attendance Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">
            Attendance Rate
          </span>
          <div className="text-2xl font-bold text-emerald-600 mt-1">{attendanceRate}%</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Overall Presence</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">
            Present Days
          </span>
          <div className="text-2xl font-bold text-slate-900 mt-1">{presentCount}</div>
          <div className="text-[11px] text-emerald-600 font-medium mt-0.5">On time</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">
            Late Arrivals
          </span>
          <div className="text-2xl font-bold text-amber-600 mt-1">{lateCount}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Logged</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">
            Absences
          </span>
          <div className="text-2xl font-bold text-rose-600 mt-1">{absentCount}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Unexcused</div>
        </div>
      </div>

      {/* Grid with 2 columns: Attendance History & Exam Marks */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Attendance Log */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-indigo-600" />
              <span>Recent Attendance Records</span>
            </h3>
            <span className="text-xs text-slate-400">{studentAttendanceRecords.length} entries</span>
          </div>

          <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
            {studentAttendanceRecords.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400">
                No attendance logs found for your profile yet.
              </div>
            ) : (
              studentAttendanceRecords.map((r, i) => (
                <div key={i} className="p-3.5 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-800">{r.date}</span>
                    <span className="text-slate-400 text-[11px] ml-2">{r.groupName}</span>
                    {r.note && (
                      <div className="text-[11px] text-slate-500 italic mt-0.5">
                        Note: {r.note}
                      </div>
                    )}
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                      r.status === 'present'
                        ? 'bg-emerald-50 text-emerald-700'
                        : r.status === 'late'
                        ? 'bg-amber-50 text-amber-700'
                        : r.status === 'absent'
                        ? 'bg-rose-50 text-rose-700'
                        : 'bg-purple-50 text-purple-700'
                    }`}
                  >
                    {r.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Assessment Marks */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-600" />
              <span>Assessment & Exam Results</span>
            </h3>
            <span className="text-xs text-slate-400">{studentMarksRecords.length} tests</span>
          </div>

          <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
            {studentMarksRecords.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400">
                No test marks recorded yet.
              </div>
            ) : (
              studentMarksRecords.map((m, i) => (
                <div key={i} className="p-3.5 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-800">{m.assessmentName}</div>
                    <div className="text-[11px] text-slate-400">
                      {m.subject} • {m.date}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 font-bold rounded-md text-[11px]">
                      {m.grade}
                    </span>
                    <span className="font-bold text-slate-900 text-sm">
                      {m.score} / {m.maxMarks}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

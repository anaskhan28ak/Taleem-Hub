import React, { useState } from 'react';
import { CalendarCheck, Check, Clock, X, AlertCircle, Save, Calendar } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AttendanceStatus } from '../../types';

export const TeacherAttendance: React.FC = () => {
  const { classGroups, activeChannel, allUsers, attendance, recordAttendance } = useApp();

  const channelGroups = classGroups.filter(g => g.channelId === activeChannel?.id);
  const [selectedGroupId, setSelectedGroupId] = useState<string>(channelGroups[0]?.id || '');
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [isSavedNotice, setIsSavedNotice] = useState(false);

  const currentGroup = channelGroups.find(g => g.id === selectedGroupId) || channelGroups[0];
  const groupStudents = allUsers.filter(u => currentGroup?.studentIds.includes(u.id));

  // Find existing record for this group & date
  const existingRecord = attendance.find(
    a => a.classGroupId === currentGroup?.id && a.date === selectedDate
  );

  // Local state for roster statuses
  const [roster, setRoster] = useState<{ [studentId: string]: { status: AttendanceStatus; note: string } }>(() => {
    const initial: { [studentId: string]: { status: AttendanceStatus; note: string } } = {};
    groupStudents.forEach(st => {
      const recorded = existingRecord?.records.find(r => r.studentId === st.id);
      initial[st.id] = {
        status: recorded ? recorded.status : 'present',
        note: recorded?.note || '',
      };
    });
    return initial;
  });

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setRoster(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        status,
      },
    }));
  };

  const handleNoteChange = (studentId: string, note: string) => {
    setRoster(prev => ({
      ...prev,
      [studentId]: {
        ...(prev[studentId] || { status: 'present' }),
        note,
      },
    }));
  };

  const handleMarkAll = (status: AttendanceStatus) => {
    const updated: { [studentId: string]: { status: AttendanceStatus; note: string } } = {};
    groupStudents.forEach(st => {
      updated[st.id] = {
        status,
        note: roster[st.id]?.note || '',
      };
    });
    setRoster(updated);
  };

  const handleSaveAttendance = () => {
    if (!currentGroup) return;
    const formattedRecords = groupStudents.map(st => ({
      studentId: st.id,
      studentName: st.name,
      status: roster[st.id]?.status || 'present',
      note: roster[st.id]?.note || undefined,
    }));

    recordAttendance(currentGroup.id, selectedDate, formattedRecords);
    setIsSavedNotice(true);
    setTimeout(() => setIsSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Class Attendance Register</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Log and verify daily student attendance, late arrivals, and excused leaves
          </p>
        </div>

        {isSavedNotice && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-semibold animate-in fade-in">
            <Check className="w-4 h-4" />
            <span>Attendance saved successfully!</span>
          </div>
        )}
      </div>

      {/* Group & Date Filters */}
      <div className="p-5 bg-white rounded-3xl border border-slate-100 shadow-2xs grid sm:grid-cols-3 gap-4 items-end">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Select Class Group
          </label>
          <select
            value={selectedGroupId}
            onChange={e => setSelectedGroupId(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none"
          >
            {channelGroups.map(g => (
              <option key={g.id} value={g.id}>
                {g.name} ({g.studentIds.length} students)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Attendance Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleMarkAll('present')}
            className="flex-1 py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition"
          >
            Mark All Present
          </button>
          <button
            onClick={handleSaveAttendance}
            className="flex-1 py-2.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-xs transition flex items-center justify-center gap-1.5 active:scale-95"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Register</span>
          </button>
        </div>
      </div>

      {/* Roster Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="font-bold text-sm text-slate-900">
            {currentGroup?.name} • Roster ({groupStudents.length} Students)
          </div>
          <span className="text-xs text-slate-400">Date: {selectedDate}</span>
        </div>

        {groupStudents.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">
            No students enrolled in this group yet.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {groupStudents.map(student => {
              const currentStatus = roster[student.id]?.status || 'present';
              const currentNote = roster[student.id]?.note || '';

              return (
                <div
                  key={student.id}
                  className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/70 transition"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={student.avatar}
                      alt={student.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100"
                    />
                    <div>
                      <div className="font-bold text-xs sm:text-sm text-slate-800">
                        {student.name}
                      </div>
                      <div className="text-[11px] text-slate-400">{student.email}</div>
                    </div>
                  </div>

                  {/* Status Options */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      onClick={() => handleStatusChange(student.id, 'present')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        currentStatus === 'present'
                          ? 'bg-emerald-600 text-white shadow-2xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      Present
                    </button>
                    <button
                      onClick={() => handleStatusChange(student.id, 'late')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        currentStatus === 'late'
                          ? 'bg-amber-500 text-white shadow-2xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      Late
                    </button>
                    <button
                      onClick={() => handleStatusChange(student.id, 'absent')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        currentStatus === 'absent'
                          ? 'bg-rose-600 text-white shadow-2xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      Absent
                    </button>
                    <button
                      onClick={() => handleStatusChange(student.id, 'excused')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        currentStatus === 'excused'
                          ? 'bg-purple-600 text-white shadow-2xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      Excused
                    </button>
                  </div>

                  {/* Optional Note */}
                  <div className="w-full md:w-48">
                    <input
                      type="text"
                      placeholder="Note (e.g. excused medical)"
                      value={currentNote}
                      onChange={e => handleNoteChange(student.id, e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

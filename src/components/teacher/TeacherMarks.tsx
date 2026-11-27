import React, { useState } from 'react';
import { Award, Plus, BarChart2, TrendingUp, Check, Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const TeacherMarks: React.FC = () => {
  const { classGroups, activeChannel, allUsers, marks, recordMarks } = useApp();

  const channelGroups = classGroups.filter(g => g.channelId === activeChannel?.id);
  const [selectedGroupId, setSelectedGroupId] = useState<string>(channelGroups[0]?.id || '');
  const [showAddModal, setShowAddModal] = useState(false);

  // New assessment state
  const [assessmentData, setAssessmentData] = useState({
    title: '',
    subject: 'Mathematics',
    maxMarks: 100,
    date: new Date().toISOString().split('T')[0],
  });

  const [studentScoresInput, setStudentScoresInput] = useState<{ [id: string]: number }>({});

  const currentGroup = channelGroups.find(g => g.id === selectedGroupId) || channelGroups[0];
  const groupStudents = allUsers.filter(u => currentGroup?.studentIds.includes(u.id));
  const groupMarks = marks.filter(m => m.classGroupId === currentGroup?.id);

  const handleOpenAddModal = () => {
    const initialScores: { [id: string]: number } = {};
    groupStudents.forEach(st => {
      initialScores[st.id] = 85;
    });
    setStudentScoresInput(initialScores);
    setShowAddModal(true);
  };

  const handleScoreChange = (studentId: string, val: number) => {
    setStudentScoresInput(prev => ({ ...prev, [studentId]: val }));
  };

  const handleSaveMarks = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assessmentData.title || !currentGroup) return;

    const formattedScores = groupStudents.map(st => {
      const score = studentScoresInput[st.id] || 0;
      const percentage = (score / assessmentData.maxMarks) * 100;
      let grade = 'A';
      if (percentage >= 90) grade = 'A+';
      else if (percentage >= 80) grade = 'A';
      else if (percentage >= 70) grade = 'B';
      else if (percentage >= 60) grade = 'C';
      else grade = 'D';

      return {
        studentId: st.id,
        studentName: st.name,
        score,
        grade,
      };
    });

    recordMarks(
      currentGroup.id,
      assessmentData.title,
      assessmentData.subject,
      assessmentData.date,
      Number(assessmentData.maxMarks),
      formattedScores
    );

    setShowAddModal(false);
    setAssessmentData({
      title: '',
      subject: 'Mathematics',
      maxMarks: 100,
      date: new Date().toISOString().split('T')[0],
    });
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Marks & Results Gradebook</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Publish assessment scores, midterm marks, and grades visible to enrolled students and linked parents
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Record New Assessment</span>
        </button>
      </div>

      {/* Class Group Filter */}
      <div className="flex items-center gap-3">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          Class Group:
        </label>
        <select
          value={selectedGroupId}
          onChange={e => setSelectedGroupId(e.target.value)}
          className="px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 shadow-2xs focus:outline-none"
        >
          {channelGroups.map(g => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      {/* Assessments List */}
      <div className="space-y-4">
        {groupMarks.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-3xl border border-slate-100 shadow-2xs">
            <Award className="w-12 h-12 text-slate-300 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-slate-800">No Assessment Records Yet</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto mb-4">
              Enter quiz, test, or midterm results for this class group.
            </p>
            <button
              onClick={handleOpenAddModal}
              className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold"
            >
              + Record Assessment
            </button>
          </div>
        ) : (
          groupMarks.map(item => {
            const avgScore =
              item.studentScores.reduce((acc, s) => acc + s.score, 0) /
              (item.studentScores.length || 1);

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-slate-100 shadow-2xs overflow-hidden"
              >
                <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-indigo-100 text-indigo-800">
                        {item.subject}
                      </span>
                      <span className="text-xs text-slate-400">Date: {item.date}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{item.assessmentName}</h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-xs font-bold text-slate-800">
                        Avg: {avgScore.toFixed(1)} / {item.maxMarks}
                      </div>
                      <div className="text-[11px] text-emerald-600 font-medium">
                        {((avgScore / item.maxMarks) * 100).toFixed(0)}% Class Average
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scores table */}
                <div className="divide-y divide-slate-100">
                  {item.studentScores.map(scoreItem => (
                    <div
                      key={scoreItem.studentId}
                      className="p-4 flex items-center justify-between hover:bg-slate-50/60 transition text-xs"
                    >
                      <span className="font-semibold text-slate-800">
                        {scoreItem.studentName}
                      </span>

                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-0.5 rounded-md font-bold text-indigo-700 bg-indigo-50 text-[11px]">
                          Grade {scoreItem.grade || 'A'}
                        </span>
                        <span className="font-bold text-slate-900 text-sm">
                          {scoreItem.score} / {item.maxMarks}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Record Assessment Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Record Assessment Marks</h3>
            <p className="text-xs text-slate-500 mb-4">
              Enter assessment details and assign scores for students in {currentGroup?.name}.
            </p>

            <form onSubmit={handleSaveMarks} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Assessment Title
                </label>
                <input
                  type="text"
                  required
                  value={assessmentData.title}
                  onChange={e => setAssessmentData({ ...assessmentData, title: e.target.value })}
                  placeholder="e.g. Chapter 4 Quiz or Term 1 Midterm"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Maximum Marks
                  </label>
                  <input
                    type="number"
                    min={10}
                    max={500}
                    value={assessmentData.maxMarks}
                    onChange={e =>
                      setAssessmentData({ ...assessmentData, maxMarks: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={assessmentData.date}
                    onChange={e => setAssessmentData({ ...assessmentData, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              {/* Student scores roster inputs */}
              <div className="pt-2">
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Enter Student Scores (out of {assessmentData.maxMarks}):
                </label>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {groupStudents.map(st => (
                    <div
                      key={st.id}
                      className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs"
                    >
                      <span className="font-semibold text-slate-800">{st.name}</span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          min={0}
                          max={assessmentData.maxMarks}
                          value={studentScoresInput[st.id] ?? 0}
                          onChange={e => handleScoreChange(st.id, Number(e.target.value))}
                          className="w-16 px-2 py-1 bg-white border border-slate-300 rounded-lg text-center font-bold text-xs"
                        />
                        <span className="text-slate-400">/{assessmentData.maxMarks}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-xs transition"
                >
                  Publish Results
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

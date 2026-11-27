import React from 'react';
import { ShieldCheck, Check, X, Clock, User, Users, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const TeacherJoinRequests: React.FC = () => {
  const { joinRequests, activeChannel, approveJoinRequest, rejectJoinRequest } = useApp();

  const channelRequests = joinRequests.filter(r => r.channelId === activeChannel?.id);
  const pendingRequests = channelRequests.filter(r => r.status === 'pending');
  const pastRequests = channelRequests.filter(r => r.status !== 'pending');

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Join Requests Management</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Review and approve students and parents requesting access to{' '}
            <span className="font-semibold text-slate-700">{activeChannel?.name}</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-full text-xs font-bold">
            {pendingRequests.length} Pending
          </span>
        </div>
      </div>

      {/* Pending Queue */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-500" />
          <span>Pending Approvals ({pendingRequests.length})</span>
        </h3>

        {pendingRequests.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-3xl border border-slate-100 shadow-2xs">
            <ShieldCheck className="w-12 h-12 text-emerald-500 mx-auto mb-2 opacity-80" />
            <h4 className="font-bold text-sm text-slate-800">All caught up!</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              There are no pending join requests for this channel. New requests submitted via
              the channel code will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {pendingRequests.map(req => (
              <div
                key={req.id}
                className="p-5 bg-white rounded-2xl border border-amber-200/80 shadow-xs hover:border-amber-300 transition flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-sm shrink-0">
                    {req.userName.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-slate-900">{req.userName}</span>
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-full ${
                          req.role === 'student'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-purple-50 text-purple-700'
                        }`}
                      >
                        {req.role}
                      </span>
                    </div>

                    <div className="text-xs text-slate-500 mt-0.5">{req.userEmail}</div>

                    {req.childStudentName && (
                      <div className="flex items-center gap-1.5 text-xs text-indigo-700 font-medium mt-1.5 bg-indigo-50/70 px-2.5 py-1 rounded-lg w-fit">
                        <Users className="w-3.5 h-3.5" />
                        <span>Requesting to link child: {req.childStudentName}</span>
                      </div>
                    )}

                    <div className="text-[11px] text-slate-400 mt-1">
                      Code used: <span className="font-mono font-bold text-slate-600">{req.enteredCode}</span> •{' '}
                      {new Date(req.requestedAt).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Approve / Reject Action Buttons */}
                <div className="flex items-center gap-2 self-end md:self-center">
                  <button
                    onClick={() => rejectJoinRequest(req.id)}
                    className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 transition"
                  >
                    <X className="w-4 h-4" />
                    <span>Reject</span>
                  </button>
                  <button
                    onClick={() => approveJoinRequest(req.id)}
                    className="flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 shadow-xs shadow-emerald-200 transition active:scale-95"
                  >
                    <Check className="w-4 h-4" />
                    <span>Approve Access</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* History of Past Decisions */}
      {pastRequests.length > 0 && (
        <div className="pt-4">
          <h3 className="text-sm font-bold text-slate-900 mb-3">Past Decision History</h3>
          <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100 overflow-hidden shadow-2xs">
            {pastRequests.map(r => (
              <div key={r.id} className="p-4 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                      r.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {r.status === 'approved' ? '✓' : '✕'}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800">{r.userName}</span>
                    <span className="text-slate-400 ml-1.5 capitalize">({r.role})</span>
                    <div className="text-[11px] text-slate-400">
                      Code: {r.enteredCode} • {new Date(r.requestedAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${
                    r.status === 'approved'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-rose-50 text-rose-700'
                  }`}
                >
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { Star, Video, ArrowUpRight, Trophy, BookMarked, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LearningResource } from '../../types';

interface RightSidebarProps {
  onSelectResource?: (resource: LearningResource) => void;
  onOpenLiveClass?: () => void;
  onViewAllResources?: () => void;
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
  onSelectResource,
  onOpenLiveClass,
  onViewAllResources,
}) => {
  const { resources, purchaseResource, currentUser, onlineClasses } = useApp();
  const [achievementsUnlocked, setAchievementsUnlocked] = useState(true);

  // Grab the paid / popular resources matching Reference 1
  const bestSales = resources.slice(0, 5);

  const activeLiveClass = onlineClasses.find(c => c.isLive);

  return (
    <aside className="w-80 shrink-0 hidden xl:flex flex-col gap-6 p-6 border-l border-slate-100 bg-white min-h-[calc(100vh-4.5rem)]">
      {/* Live Class Notice if active */}
      {activeLiveClass && (
        <div className="p-4 bg-gradient-to-br from-rose-500 to-red-600 rounded-2xl text-white shadow-md shadow-rose-200 relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-[11px] font-bold">
              <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
              CLASS IN SESSION
            </span>
            <Video className="w-4 h-4 text-white/90" />
          </div>
          <h4 className="font-bold text-sm leading-snug line-clamp-1">{activeLiveClass.title}</h4>
          <p className="text-xs text-white/80 mt-0.5">Platform: {activeLiveClass.platform}</p>
          <a
            href={activeLiveClass.meetingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-3 bg-white text-rose-600 hover:bg-rose-50 text-xs font-bold rounded-xl transition"
          >
            <span>Join Class Now</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Unlock Achievement Widget - Exact replication from Reference Image 1 */}
      <div className="bg-slate-50/70 rounded-2xl p-4 border border-slate-100">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-bold text-slate-900 text-sm">Unlock achievement</h3>
          {/* Toggle switch as shown in Reference 1 */}
          <button
            type="button"
            role="switch"
            aria-checked={achievementsUnlocked}
            onClick={() => setAchievementsUnlocked(!achievementsUnlocked)}
            className={`w-9 h-5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${
              achievementsUnlocked ? 'bg-indigo-600' : 'bg-slate-300'
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                achievementsUnlocked ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
        <p className="text-xs text-slate-500 mb-4">Complete tasks to achieve more!</p>

        {/* Students Progress Bars - Matches Reference 1 */}
        <div className="space-y-3.5">
          {/* Student 1: Irham Muhammad / Arjun Patel (70% done) */}
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
              alt="Irham Muhammad"
              className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-200"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-semibold text-slate-800 text-[11px]">Irham Muhammad</span>
                <span className="text-[10px] font-bold text-indigo-600">70% done</span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 rounded-full w-[70%]"></div>
              </div>
            </div>
          </div>

          {/* Student 2: Jeny James (40% done) */}
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
              alt="Jeny James"
              className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-200"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-semibold text-slate-800 text-[11px]">Jeny James</span>
                <span className="text-[10px] font-bold text-indigo-600">40% done</span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 rounded-full w-[40%]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Best Sales / Resources Widget - Exact replication from Reference Image 1 */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-slate-900 text-sm">Best sales</h3>
          {onViewAllResources && (
            <button
              onClick={onViewAllResources}
              className="text-[11px] font-bold text-slate-400 hover:text-indigo-600 uppercase tracking-wider transition"
            >
              VIEW ALL
            </button>
          )}
        </div>

        {/* List of Resource Items from Reference 1 */}
        <div className="space-y-3">
          {bestSales.map((res, index) => {
            const isPurchased = res.isPurchasedBy?.includes(currentUser.id) || res.access === 'free';
            const bgGradients = [
              'bg-amber-100 text-amber-700',
              'bg-purple-100 text-purple-700',
              'bg-blue-100 text-blue-700',
              'bg-emerald-100 text-emerald-700',
              'bg-rose-100 text-rose-700',
            ];
            const badgeBg = bgGradients[index % bgGradients.length];

            return (
              <div
                key={res.id}
                className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs ${badgeBg}`}
                  >
                    <BookMarked className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-xs text-slate-800 truncate group-hover:text-indigo-600 transition">
                      {res.title}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-amber-500 font-medium mt-0.5">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{res.rating.toFixed(1)}</span>
                      <span className="text-slate-400 ml-1">
                        {res.access === 'free' ? 'Free' : `$${res.price?.toFixed(2)}`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Purple pill Order / View Button - Matches Reference 1 */}
                <button
                  id={`resource-order-btn-${res.id}`}
                  onClick={() => {
                    if (onSelectResource) {
                      onSelectResource(res);
                    } else if (!isPurchased) {
                      purchaseResource(res.id);
                    }
                  }}
                  className={`ml-2 px-3 py-1 rounded-lg text-xs font-semibold shrink-0 transition ${
                    isPurchased
                      ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-2xs shadow-indigo-200'
                  }`}
                >
                  {isPurchased ? 'View' : 'Order'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

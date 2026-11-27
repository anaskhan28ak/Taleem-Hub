import React, { useState } from 'react';
import {
  X,
  Star,
  Download,
  BookOpen,
  Share2,
  CheckCircle,
  FileText,
  DollarSign,
  Lock,
  Unlock,
} from 'lucide-react';
import { LearningResource } from '../../types';

interface ResourceDetailModalProps {
  resource: LearningResource | null;
  onClose: () => void;
}

export const ResourceDetailModal: React.FC<ResourceDetailModalProps> = ({
  resource,
  onClose,
}) => {
  const [isPurchased, setIsPurchased] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!resource) return null;

  const isFree = resource.access === 'free' || isPurchased;

  const handleDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  const handlePurchase = () => {
    setIsPurchased(true);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 relative max-h-[90vh] flex flex-col">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-white/80 hover:bg-white text-slate-700 shadow-sm transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Cover Graphic Header */}
        <div className="h-48 bg-slate-100 relative shrink-0">
          <img
            src={resource.coverImage}
            alt={resource.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex items-end p-5">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-white/20 text-white backdrop-blur-md">
                  {resource.category}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-indigo-500 text-white">
                  {resource.access}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white line-clamp-1">{resource.title}</h3>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-100">
            <div className="flex items-center gap-1.5 text-amber-500 font-bold">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{resource.rating.toFixed(1)} rating</span>
              <span className="text-slate-400 font-normal">
                ({resource.downloadsCount} downloads)
              </span>
            </div>

            <div className="text-slate-500 font-medium">
              Subject: <span className="font-bold text-slate-800">{resource.subject}</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Overview & Topics
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {resource.description}
            </p>
          </div>

          {/* Sample Preview Snippet */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
              Sample Chapter Preview
            </span>
            <div className="text-xs text-slate-700 font-serif leading-relaxed italic">
              "Key Rule 1: Always verify boundary conditions and check for extraneous roots when
              solving algebraic equations involving fractional powers..."
            </div>
          </div>

          {downloadSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Downloaded file: {resource.title}.pdf</span>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-2">
            {isFree ? (
              <div className="flex gap-2">
                <button
                  onClick={handleDownload}
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resource (PDF)</span>
                </button>
                <button
                  onClick={handleDownload}
                  className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Read Online</span>
                </button>
              </div>
            ) : (
              <button
                onClick={handlePurchase}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-200 transition flex items-center justify-center gap-2"
              >
                <Unlock className="w-4 h-4" />
                <span>Purchase & Unlock Digital Copy — ${resource.price?.toFixed(2)}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

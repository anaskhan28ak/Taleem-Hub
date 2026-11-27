import React, { useState } from 'react';
import {
  Bookmark,
  Plus,
  FileText,
  DollarSign,
  Download,
  Star,
  BookOpen,
  Filter,
  Check,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ResourceType, ResourceAccess, LearningResource } from '../../types';

export const TeacherResources: React.FC = () => {
  const { resources, activeChannel, classGroups, uploadResource } = useApp();

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [filterType, setFilterType] = useState<string>('all');

  const [newResource, setNewResource] = useState({
    title: '',
    description: '',
    subject: 'Mathematics',
    category: 'Formula Sheet',
    type: 'pdf' as ResourceType,
    access: 'free' as ResourceAccess,
    price: 9.99,
    coverUrl: '',
  });

  const channelResources = resources.filter(
    r => r.channelId === activeChannel?.id || !r.channelId
  );

  const filtered = channelResources.filter(r => {
    if (filterType === 'all') return true;
    if (filterType === 'free') return r.access === 'free';
    if (filterType === 'paid') return r.access === 'paid';
    return r.type === filterType;
  });

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResource.title) return;

    uploadResource({
      title: newResource.title,
      description: newResource.description,
      subject: newResource.subject,
      category: newResource.category,
      type: newResource.type,
      access: newResource.access,
      price: newResource.access === 'paid' ? Number(newResource.price) : undefined,
      coverImage:
        newResource.coverUrl ||
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80',
    });

    setShowUploadModal(false);
    setNewResource({
      title: '',
      description: '',
      subject: 'Mathematics',
      category: 'Formula Sheet',
      type: 'pdf',
      access: 'free',
      price: 9.99,
      coverUrl: '',
    });
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Notes, Books & Resource Library</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Share free study guides, worksheets, or publish digital course books with optional pricing
          </p>
        </div>

        <button
          onClick={() => setShowUploadModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Upload New Resource</span>
        </button>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 flex-wrap">
        {['all', 'free', 'paid', 'pdf', 'book', 'worksheet'].map(ft => (
          <button
            key={ft}
            onClick={() => setFilterType(ft)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
              filterType === ft
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {ft}
          </button>
        ))}
      </div>

      {/* Grid of Resources - Matching Reference Image 1 card styling */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(res => (
          <div
            key={res.id}
            className="bg-white rounded-3xl border border-slate-100 hover:border-indigo-200 shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
          >
            <div className="h-44 bg-slate-100 relative overflow-hidden">
              <img
                src={res.coverImage}
                alt={res.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span
                className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase backdrop-blur-md shadow-xs ${
                  res.access === 'free'
                    ? 'bg-emerald-500/90 text-white'
                    : 'bg-indigo-600/90 text-white'
                }`}
              >
                {res.access === 'free' ? 'FREE' : `$${res.price?.toFixed(2)}`}
              </span>

              <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-slate-900/70 text-white backdrop-blur-xs">
                {res.category}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[11px] text-indigo-600 font-semibold mb-1">
                  <span>{res.subject}</span>
                  <span>•</span>
                  <span className="uppercase text-[10px]">{res.type}</span>
                </div>

                <h3 className="font-bold text-sm text-slate-900 line-clamp-1 mb-1.5">
                  {res.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
                  {res.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-amber-500 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{res.rating.toFixed(1)}</span>
                  <span className="text-slate-400 font-normal ml-1">
                    ({res.downloadsCount} downloads)
                  </span>
                </div>

                <span className="text-slate-400 text-[11px]">{res.uploadedAt}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Resource Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Upload Learning Resource</h3>
            <p className="text-xs text-slate-500 mb-4">
              Publish a note, worksheet, or digital book to your channel library.
            </p>

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={newResource.title}
                  onChange={e => setNewResource({ ...newResource, title: e.target.value })}
                  placeholder="e.g. Geometry Theorem Proofs & Worked Solutions"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                  <input
                    type="text"
                    value={newResource.subject}
                    onChange={e => setNewResource({ ...newResource, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <input
                    type="text"
                    value={newResource.category}
                    onChange={e => setNewResource({ ...newResource, category: e.target.value })}
                    placeholder="e.g. Formula Sheet or Practice Book"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newResource.description}
                  onChange={e =>
                    setNewResource({ ...newResource, description: e.target.value })
                  }
                  placeholder="Summarize the core topics covered in this resource..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Resource Format
                  </label>
                  <select
                    value={newResource.type}
                    onChange={e =>
                      setNewResource({ ...newResource, type: e.target.value as ResourceType })
                    }
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  >
                    <option value="pdf">PDF Document</option>
                    <option value="book">Digital Book</option>
                    <option value="worksheet">Worksheet</option>
                    <option value="note">Notes Summary</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Access Level
                  </label>
                  <select
                    value={newResource.access}
                    onChange={e =>
                      setNewResource({ ...newResource, access: e.target.value as ResourceAccess })
                    }
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  >
                    <option value="free">Free (All Enrolled)</option>
                    <option value="paid">Paid Digital Purchase</option>
                  </select>
                </div>
              </div>

              {newResource.access === 'paid' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Price (USD)
                  </label>
                  <input
                    type="number"
                    step="0.50"
                    min="1"
                    value={newResource.price}
                    onChange={e =>
                      setNewResource({ ...newResource, price: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  />
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-xs transition"
                >
                  Upload Resource
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

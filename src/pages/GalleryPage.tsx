import React, { useState } from 'react';
import { X, Filter } from 'lucide-react';
import { kidsProjects, KidsProject } from '@/data/gallery';

const categoryFilters = ['All', 'Drawing', 'Coding', 'Craft', 'Science'];
const emojis: Record<string, string> = { Drawing: '🎨', Coding: '💻', Craft: '✂️', Science: '🔬' };

export default function GalleryPage() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<KidsProject | null>(null);

  const filtered = filter === 'All' ? kidsProjects : kidsProjects.filter(p => p.category === filter);

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Kids Project Gallery</h1>
          <p className="text-gray-500">Showcasing the creativity of our young learners</p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <Filter size={16} className="text-gray-400" />
          {categoryFilters.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                filter === cat ? 'bg-vita-red text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat !== 'All' && <span className="mr-1">{emojis[cat]}</span>}
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map(project => (
            <div
              key={project.id}
              onClick={() => setSelected(project)}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group border border-gray-100"
            >
              <div className="h-40 flex items-center justify-center text-white text-5xl" style={{ backgroundColor: project.color }}>
                {emojis[project.category] || '📁'}
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 bg-vita-gold/20 text-amber-700 text-xs font-semibold rounded-full">{project.category}</span>
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">{project.technology}</span>
                </div>
                <h3 className="font-bold text-gray-800 group-hover:text-vita-red transition-colors">{project.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{project.studentName} · Age {project.age} · {project.grade} Grade</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-fade-in overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="h-48 flex items-center justify-center text-white text-7xl relative" style={{ backgroundColor: selected.color }}>
              {emojis[selected.category] || '📁'}
              <button onClick={() => setSelected(null)} className="absolute top-3 right-3 bg-black/30 hover:bg-black/50 text-white rounded-full p-1.5 transition-colors">
                <X size={18} />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 bg-vita-gold/20 text-amber-700 text-xs font-semibold rounded-full">{selected.category}</span>
                <span className="px-2.5 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">{selected.technology}</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{selected.title}</h2>
              <p className="text-gray-600 mb-4">{selected.description}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>👤 {selected.studentName}</span>
                <span>🎂 Age {selected.age}</span>
                <span>📚 {selected.grade} Grade</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

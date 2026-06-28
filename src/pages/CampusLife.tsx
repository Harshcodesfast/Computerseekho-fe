import React, { useState } from 'react';
import { Filter } from 'lucide-react';
import { campusPhotos } from '@/data/campusPhotos';

const categoryFilters = ['All', 'Events', 'Lab Sessions', 'Guest Lectures', 'Celebrations'];

export default function CampusLife() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? campusPhotos : campusPhotos.filter(p => p.category === filter);

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Campus Life</h1>
          <p className="text-gray-500">A glimpse into the vibrant life at SMVITA</p>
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
              {cat}
            </button>
          ))}
        </div>

        {/* Photo Grid - masonry style */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((photo, i) => {
            const heights = ['h-48', 'h-64', 'h-56', 'h-72'];
            const height = heights[i % heights.length];
            return (
              <div
                key={photo.id}
                className={`${height} rounded-xl overflow-hidden relative group cursor-pointer break-inside-avoid`}
              >
                <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg p-6 text-center" style={{ backgroundColor: photo.color }}>
                  {photo.caption}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end">
                  <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                    <span className="text-white text-xs bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">{photo.category}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg">No photos found for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

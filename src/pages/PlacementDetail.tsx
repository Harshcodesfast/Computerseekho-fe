import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, User, Building2 } from 'lucide-react';
import { batches } from '@/data/batches';

export default function PlacementDetail() {
  const { batchId } = useParams();
  const batch = batches.find(b => b.id === batchId);

  if (!batch) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Batch Not Found</h2>
        <Link to="/placement" className="text-vita-red font-semibold hover:underline">← Back to Placements</Link>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="max-w-6xl mx-auto px-4">
        <Link to="/placement" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-vita-red mb-6 transition-colors">
          <ArrowLeft size={16} /> Back to All Placements
        </Link>

        {/* Header */}
        <div className="rounded-2xl p-8 text-white mb-8" style={{ backgroundColor: batch.color }}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-white/70 text-sm font-medium mb-1">{batch.courseType}</div>
              <h1 className="text-3xl font-black">{batch.name}</h1>
              <p className="text-white/80 mt-1">{batch.students.length} students placed</p>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-2">
                <Star size={24} className="text-yellow-300 fill-yellow-300" />
                <span className="text-5xl font-black">{batch.placementPercentage}%</span>
              </div>
              <div className="text-white/70 text-sm mt-1">Placement Rate</div>
            </div>
          </div>
        </div>

        {/* Student Grid */}
        <h2 className="text-xl font-bold text-gray-800 mb-4">Placed Students</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {batch.students.map((student, i) => (
            <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: batch.color + '99' }}>
                  {student.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-sm">{student.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                    <Building2 size={12} />
                    {student.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

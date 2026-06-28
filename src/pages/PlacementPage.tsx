import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight, Users } from 'lucide-react';
import { batches } from '@/data/batches';

export default function PlacementPage() {
  const dacBatches = batches.filter(b => b.courseType === 'PG-DAC');
  const dbdaBatches = batches.filter(b => b.courseType === 'PG-DBDA');

  const BatchSection = ({ title, items }: { title: string; items: typeof batches }) => (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <div className="w-1.5 h-8 bg-vita-red rounded-full" />
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(batch => (
          <Link
            key={batch.id}
            to={`/placement/${batch.id}`}
            className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 group"
          >
            <div className="h-32 flex items-center justify-center relative" style={{ backgroundColor: batch.color }}>
              <Users size={48} className="text-white/30 absolute" />
              <div className="relative text-center">
                <div className="text-white font-bold text-lg">{batch.name}</div>
                <div className="flex items-center gap-1 justify-center mt-2">
                  <Star size={16} className="text-yellow-300 fill-yellow-300" />
                  <span className="text-white text-2xl font-black">{batch.placementPercentage}%</span>
                </div>
                <div className="text-white/70 text-xs mt-0.5">Placement</div>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-gray-800">{batch.students.length} Students Placed</div>
                <div className="text-xs text-gray-400">{batch.courseType}</div>
              </div>
              <ArrowRight size={18} className="text-gray-300 group-hover:text-vita-red group-hover:translate-x-1 transition-all" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Batchwise Placement</h1>
          <p className="text-gray-500">Consistent placement records across all batches</p>
        </div>

        <div className="text-center mb-8">
          <Link to="/placement/recruiters" className="inline-flex items-center gap-2 bg-vita-gold hover:bg-vita-gold-light text-vita-dark font-semibold px-6 py-2.5 rounded-lg transition-colors">
            View Our Recruiters <ArrowRight size={16} />
          </Link>
        </div>

        <BatchSection title="PG-DAC Placement" items={dacBatches} />
        <BatchSection title="PG-DBDA Placement" items={dbdaBatches} />
      </div>
    </div>
  );
}

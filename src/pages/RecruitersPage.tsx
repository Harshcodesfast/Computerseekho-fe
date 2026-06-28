import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Building } from 'lucide-react';
import { recruiters } from '@/data/recruiters';

export default function RecruitersPage() {
  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <Link to="/placement" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-vita-red mb-6 transition-colors">
          <ArrowLeft size={16} /> Back to Placements
        </Link>

        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Major Recruiters</h1>
          <p className="text-gray-500">Trusted by leading companies across India</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-4">
          {recruiters.map(r => (
            <div
              key={r.id}
              className="aspect-square rounded-xl flex flex-col items-center justify-center p-4 text-center hover:scale-105 transition-transform cursor-default shadow-sm"
              style={{ backgroundColor: r.color + '15', border: `2px solid ${r.color}30` }}
            >
              <Building size={28} style={{ color: r.color }} className="mb-2 opacity-60" />
              <span className="text-xs font-bold leading-tight" style={{ color: r.color }}>
                {r.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

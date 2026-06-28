import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, ChevronRight, Clock, BookOpen } from 'lucide-react';
import { courses, ageGroups, categories } from '@/data/courses';
import EnquiryModal from '@/components/EnquiryModal';

export default function CoursesPage() {
  const [ageFilter, setAgeFilter] = useState('All');
  const [catFilter, setCatFilter] = useState('All');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryCourse, setEnquiryCourse] = useState('');

  const filtered = courses.filter(c => {
    const ageMatch = ageFilter === 'All' || c.ageGroup.toLowerCase().includes(ageFilter.toLowerCase());
    const catMatch = catFilter === 'All' || c.category === catFilter;
    return ageMatch && catMatch;
  });

  const ageOptions = ['All', 'Kids', 'School', 'College', 'Professional', 'Senior'];

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">All Courses</h1>
          <p className="text-gray-500">Explore our comprehensive range of IT courses for every age and skill level</p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-8 border border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <Filter size={18} className="text-vita-red" />
            <span className="font-semibold text-gray-700 text-sm">Filter Courses</span>
          </div>
          <div className="flex flex-wrap gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Age Group</label>
              <div className="flex flex-wrap gap-1.5">
                {ageOptions.map(opt => (
                  <button
                    key={opt}
                    onClick={() => setAgeFilter(opt)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      ageFilter === opt ? 'bg-vita-red text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Category</label>
              <div className="flex flex-wrap gap-1.5">
                {['All', ...categories].map(opt => (
                  <button
                    key={opt}
                    onClick={() => setCatFilter(opt)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      catFilter === opt ? 'bg-vita-gold text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-500 mb-4">{filtered.length} course{filtered.length !== 1 ? 's' : ''} found</p>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(course => (
            <div key={course.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 group">
              <div className="h-2 bg-gradient-to-r from-vita-red to-vita-gold" />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 bg-vita-red/10 text-vita-red text-xs font-semibold rounded-full">{course.ageGroup}</span>
                  <span className="px-2.5 py-0.5 bg-vita-gold/20 text-amber-700 text-xs font-semibold rounded-full">{course.category}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-vita-red transition-colors">{course.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{course.shortDescription}</p>
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1"><Clock size={14} /> {course.duration}</span>
                  <span className="flex items-center gap-1"><BookOpen size={14} /> {course.syllabus.length} modules</span>
                </div>
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => { setEnquiryCourse(course.name); setEnquiryOpen(true); }}
                    className="bg-vita-red hover:bg-vita-red-dark text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                  >
                    Enquire Now
                  </button>
                  <Link to={`/courses/${course.id}`} className="text-sm font-semibold text-vita-red hover:text-vita-red-dark flex items-center gap-1 transition-colors">
                    Details <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <BookOpen size={48} className="mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">No courses found for the selected filters.</p>
            <button onClick={() => { setAgeFilter('All'); setCatFilter('All'); }} className="text-vita-red font-semibold mt-2 hover:underline">
              Clear Filters
            </button>
          </div>
        )}
      </div>
      <EnquiryModal isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} prefilledCourse={enquiryCourse} />
    </div>
  );
}

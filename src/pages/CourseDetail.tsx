import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, BookOpen, Award, ChevronDown, ChevronUp, ArrowLeft, CheckCircle } from 'lucide-react';
import { courses } from '@/data/courses';
import EnquiryModal from '@/components/EnquiryModal';

export default function CourseDetail() {
  const { courseId } = useParams();
  const course = courses.find(c => c.id === courseId);
  const [openModule, setOpenModule] = useState<number | null>(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  if (!course) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Not Found</h2>
        <Link to="/courses" className="text-vita-red font-semibold hover:underline">← Back to Courses</Link>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Breadcrumb */}
        <Link to="/courses" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-vita-red mb-6 transition-colors">
          <ArrowLeft size={16} /> Back to All Courses
        </Link>

        {/* Header */}
        <div className="bg-gradient-to-r from-vita-red to-vita-red-dark rounded-2xl p-8 text-white mb-8">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">{course.ageGroup}</span>
            <span className="px-3 py-1 bg-vita-gold/30 text-vita-gold-light rounded-full text-sm font-medium">{course.category}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black mb-3">{course.name}</h1>
          <p className="text-white/80 text-lg max-w-3xl">{course.fullDescription}</p>
          <div className="flex flex-wrap gap-6 mt-6 text-sm">
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-vita-gold" />
              <span><strong>Duration:</strong> {course.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen size={18} className="text-vita-gold" />
              <span><strong>Modules:</strong> {course.syllabus.length}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Eligibility */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-3">Eligibility</h2>
              <p className="text-gray-600">{course.eligibility}</p>
            </div>

            {/* Batch Schedule */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-3">Batch Schedule</h2>
              <p className="text-gray-600">{course.batchSchedule}</p>
            </div>

            {/* Syllabus Accordion */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 pb-3">
                <h2 className="text-xl font-bold text-gray-800">Syllabus</h2>
              </div>
              <div className="px-6 pb-6">
                {course.syllabus.map((module, i) => (
                  <div key={i} className="border border-gray-100 rounded-lg mb-2 overflow-hidden">
                    <button
                      onClick={() => setOpenModule(openModule === i ? null : i)}
                      className="w-full flex items-center justify-between px-4 py-3 bg-vita-gray hover:bg-gray-200 transition-colors"
                    >
                      <span className="font-semibold text-gray-700 text-sm flex items-center gap-2">
                        <span className="w-6 h-6 bg-vita-red text-white rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</span>
                        {module.topic}
                      </span>
                      {openModule === i ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
                    </button>
                    {openModule === i && (
                      <div className="px-4 py-3 bg-white animate-fade-in">
                        <ul className="space-y-1.5">
                          {module.subtopics.map((sub, j) => (
                            <li key={j} className="flex items-center gap-2 text-sm text-gray-600">
                              <CheckCircle size={14} className="text-green-500 shrink-0" />
                              {sub}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Career Prospects */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Career Prospects</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.careerProspects.map((cp, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                    <Award size={16} className="text-green-600 shrink-0" />
                    <span className="text-sm font-medium text-gray-700">{cp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 sticky top-20">
              <h3 className="font-bold text-gray-800 mb-4">Interested in this course?</h3>
              <button
                onClick={() => setEnquiryOpen(true)}
                className="w-full bg-vita-red hover:bg-vita-red-dark text-white font-bold py-3 rounded-lg transition-colors mb-3"
              >
                Enquire Now
              </button>
              <Link to="/contact" className="block w-full text-center border-2 border-vita-red text-vita-red hover:bg-vita-red hover:text-white font-bold py-3 rounded-lg transition-colors">
                Contact Us
              </Link>
              <div className="mt-6 pt-4 border-t border-gray-100">
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Course Highlights</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li className="flex items-center gap-2">✅ {course.duration} program</li>
                  <li className="flex items-center gap-2">✅ {course.syllabus.length} comprehensive modules</li>
                  <li className="flex items-center gap-2">✅ Industry-ready curriculum</li>
                  <li className="flex items-center gap-2">✅ Placement assistance</li>
                  <li className="flex items-center gap-2">✅ Expert faculty</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EnquiryModal isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} prefilledCourse={course.name} />
    </div>
  );
}

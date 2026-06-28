import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Lightbulb, Code, Users, Award, BookOpen, Monitor,
  MessageSquare, TrendingUp, Star, ArrowRight, Baby,
  GraduationCap, Briefcase, Heart, ChevronRight
} from 'lucide-react';
import { courses } from '@/data/courses';
import { faculty } from '@/data/faculty';
import { batches } from '@/data/batches';
import { kidsProjects } from '@/data/gallery';
import { campusPhotos } from '@/data/campusPhotos';
import EnquiryModal from '@/components/EnquiryModal';

const ageGroupItems = [
  { label: 'Kids (3+)', icon: Baby, color: 'from-pink-500 to-rose-500', filter: 'Kids' },
  { label: 'School Students', icon: BookOpen, color: 'from-blue-500 to-cyan-500', filter: 'School' },
  { label: 'College Students', icon: GraduationCap, color: 'from-purple-500 to-violet-500', filter: 'College' },
  { label: 'Working Professionals', icon: Briefcase, color: 'from-amber-500 to-orange-500', filter: 'Working' },
  { label: 'Senior Citizens', icon: Heart, color: 'from-green-500 to-emerald-500', filter: 'Senior' },
];

const whySmvita = [
  { icon: Briefcase, title: 'Corporate Trainers', desc: 'Industry experts with 10+ years of experience deliver real-world insights.' },
  { icon: Monitor, title: 'Hands-on Lab Sessions', desc: 'State-of-the-art computer labs with latest software and hardware.' },
  { icon: MessageSquare, title: 'Guest Lectures', desc: 'Regular sessions by IT industry leaders and domain experts.' },
  { icon: Users, title: 'Mock Interviews', desc: 'Rigorous placement preparation with HR and technical rounds.' },
  { icon: TrendingUp, title: '100% Placement Support', desc: 'Dedicated placement cell ensuring career opportunities for every student.' },
];

export default function Home() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [ageFilter, setAgeFilter] = useState('');
  const activeFaculty = faculty.filter(f => f.active);
  const filteredCourses = ageFilter
    ? courses.filter(c => c.ageGroup.toLowerCase().includes(ageFilter.toLowerCase()))
    : courses;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-vita-dark via-[#2c1810] to-vita-red overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-vita-gold rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-vita-red rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              Empowering Careers Through
              <br />
              <span className="text-vita-gold">IT Excellence</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
              C-DAC ACTS authorized training center in Mumbai — courses for all age groups from 3+ to senior citizens
            </p>

            {/* Three Pillars */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-10">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-6 py-4 border border-white/20">
                <Lightbulb size={28} className="text-vita-gold" />
                <div className="text-left">
                  <div className="text-white font-bold text-lg">Aptitude</div>
                  <div className="text-gray-400 text-xs">Logical & Analytical</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-6 py-4 border border-white/20">
                <Code size={28} className="text-vita-gold" />
                <div className="text-left">
                  <div className="text-white font-bold text-lg">Technical</div>
                  <div className="text-gray-400 text-xs">Industry-Ready Skills</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-6 py-4 border border-white/20">
                <Users size={28} className="text-vita-gold" />
                <div className="text-left">
                  <div className="text-white font-bold text-lg">Soft Skills</div>
                  <div className="text-gray-400 text-xs">Communication & Leadership</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/courses" className="bg-vita-gold hover:bg-vita-gold-light text-vita-dark font-bold px-8 py-3 rounded-lg transition-colors flex items-center gap-2">
                Explore Courses <ArrowRight size={18} />
              </Link>
              <button onClick={() => setEnquiryOpen(true)} className="bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-3 rounded-lg border border-white/30 transition-colors">
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Age Group Banner */}
      <section className="bg-white py-6 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {ageGroupItems.map(item => (
              <button
                key={item.label}
                onClick={() => setAgeFilter(ageFilter === item.filter ? '' : item.filter)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  ageFilter === item.filter
                    ? `bg-gradient-to-r ${item.color} text-white shadow-lg scale-105`
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-16 bg-vita-gray" id="courses">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Courses Offered</h2>
            <p className="text-gray-500">Comprehensive IT training for every age and skill level</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCourses.map(course => (
              <div key={course.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group border border-gray-100">
                <div className="h-2 bg-gradient-to-r from-vita-red to-vita-gold" />
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 bg-vita-red/10 text-vita-red text-xs font-semibold rounded-full">{course.ageGroup}</span>
                    <span className="px-2 py-0.5 bg-vita-gold/20 text-amber-700 text-xs font-semibold rounded-full">{course.category}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-vita-red transition-colors">{course.name}</h3>
                  <p className="text-sm text-gray-500 mb-3 line-clamp-2">{course.shortDescription}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-400">⏱ {course.duration}</span>
                    <Link to={`/courses/${course.id}`} className="text-sm font-semibold text-vita-red hover:text-vita-red-dark flex items-center gap-1 transition-colors">
                      Know More <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/courses" className="inline-flex items-center gap-2 bg-vita-red hover:bg-vita-red-dark text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
              View All Courses <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why SMVITA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Why SMVITA?</h2>
            <p className="text-gray-500">What sets us apart from the rest</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {whySmvita.map((item, i) => (
              <div key={i} className="text-center p-6 rounded-xl bg-vita-gray hover:bg-vita-red hover:text-white group transition-all duration-300 cursor-default">
                <div className="w-14 h-14 bg-vita-red/10 group-hover:bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4 transition-colors">
                  <item.icon size={28} className="text-vita-red group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-gray-800 group-hover:text-white mb-2 transition-colors">{item.title}</h3>
                <p className="text-sm text-gray-500 group-hover:text-white/80 transition-colors">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Life Preview */}
      <section className="py-16 bg-vita-gray">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Campus Life</h2>
            <p className="text-gray-500">Experience the vibrant SMVITA campus</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {campusPhotos.slice(0, 4).map(photo => (
              <div key={photo.id} className="relative rounded-xl overflow-hidden aspect-square group cursor-pointer">
                <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg p-4 text-center" style={{ backgroundColor: photo.color }}>
                  {photo.caption}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 text-white text-xs bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm transition-opacity">
                    {photo.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link to="/campus-life" className="text-vita-red font-semibold hover:text-vita-red-dark flex items-center gap-1 justify-center transition-colors">
              View Full Gallery <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Kids Project Gallery Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Kids Project Gallery</h2>
            <p className="text-gray-500">Creative projects by our young learners</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {kidsProjects.slice(0, 4).map(project => (
              <div key={project.id} className="bg-vita-gray rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group">
                <div className="h-32 flex items-center justify-center text-white font-bold text-3xl" style={{ backgroundColor: project.color }}>
                  {project.category === 'Drawing' ? '🎨' : project.category === 'Coding' ? '💻' : project.category === 'Craft' ? '✂️' : '🔬'}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 mb-1 group-hover:text-vita-red transition-colors">{project.title}</h3>
                  <p className="text-sm text-gray-500">{project.studentName}, Age {project.age}</p>
                  <span className="inline-block mt-2 px-2 py-0.5 bg-vita-gold/20 text-amber-700 text-xs font-semibold rounded-full">{project.category}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/gallery" className="inline-flex items-center gap-2 text-vita-red font-semibold hover:text-vita-red-dark transition-colors">
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-16 bg-vita-gray">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Our Faculty</h2>
            <p className="text-gray-500">Learn from the best in the industry</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {activeFaculty.map(f => (
              <div key={f.id} className="bg-white rounded-xl p-5 text-center hover:shadow-lg transition-all duration-300">
                <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold" style={{ backgroundColor: f.color }}>
                  {f.name.split(' ').slice(1, 3).map(n => n[0]).join('')}
                </div>
                <h3 className="font-bold text-gray-800 text-sm">{f.name}</h3>
                <p className="text-xs text-vita-red font-medium mt-1">{f.designation}</p>
                <p className="text-xs text-gray-400 mt-1">{f.specialization}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Placement Highlight Strip */}
      <section className="bg-gradient-to-r from-vita-dark to-vita-red py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-white">Placement Highlights</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {batches.slice(0, 4).map(batch => (
              <Link
                key={batch.id}
                to={`/placement/${batch.id}`}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-6 py-4 text-center hover:bg-white/20 transition-colors"
              >
                <div className="text-white font-bold">{batch.name}</div>
                <div className="flex items-center gap-1 justify-center mt-1">
                  <Star size={14} className="text-vita-gold fill-vita-gold" />
                  <span className="text-vita-gold font-bold text-xl">{batch.placementPercentage}%</span>
                </div>
                <div className="text-white/60 text-xs mt-1">Placement</div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link to="/placement" className="text-vita-gold hover:text-vita-gold-light font-semibold flex items-center justify-center gap-1 transition-colors">
              View All Placements <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Award size={48} className="text-vita-gold mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Ready to Start Your IT Journey?</h2>
          <p className="text-gray-500 mb-6">Join thousands of successful students who have transformed their careers at SMVITA</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => setEnquiryOpen(true)} className="bg-vita-red hover:bg-vita-red-dark text-white font-bold px-8 py-3 rounded-lg transition-colors">
              Enquire Now
            </button>
            <Link to="/contact" className="border-2 border-vita-red text-vita-red hover:bg-vita-red hover:text-white font-bold px-8 py-3 rounded-lg transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <EnquiryModal isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
}

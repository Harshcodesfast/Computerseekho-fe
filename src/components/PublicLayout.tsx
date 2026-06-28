import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, GraduationCap, Phone, Mail, MapPin, Globe, MessageCircle, Briefcase, Camera, Shield } from 'lucide-react';
import { courses } from '@/data/courses';
import { announcements } from '@/data/announcements';

function Marquee() {
  const activeAnnouncements = announcements.filter(a => a.active);
  const text = activeAnnouncements.map(a => a.text).join('   •   ');

  return (
    <div className="bg-vita-dark text-vita-gold py-1.5 overflow-hidden relative">
      <div className="animate-marquee whitespace-nowrap text-sm font-medium">
        {text}   •   {text}
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="bg-white border-b border-gray-200 py-3 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* VITA Logo */}
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 bg-vita-red rounded-lg flex items-center justify-center">
            <GraduationCap size={32} className="text-white" />
          </div>
          <div className="hidden sm:block">
            <div className="text-xs font-semibold text-vita-red tracking-wide">USM's</div>
            <div className="text-sm font-bold text-gray-800">VITA</div>
          </div>
        </div>

        {/* Center: Institute Name */}
        <div className="text-center flex-1 px-4">
          <h1 className="text-base sm:text-lg md:text-xl font-bold text-vita-red leading-tight">
            Shriram Mantri Vidyanidhi Info Tech Academy
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">Your Gateway to IT Excellence</p>
        </div>

        {/* C-DAC Logo */}
        <div className="flex items-center gap-2">
          <div className="w-14 h-14 bg-blue-700 rounded-lg flex items-center justify-center">
            <Shield size={28} className="text-white" />
          </div>
          <div className="hidden sm:block">
            <div className="text-xs font-bold text-blue-700">C-DAC</div>
            <div className="text-xs text-gray-500">ACTS Authorized</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [placementOpen, setPlacementOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinkClass = (path: string) =>
    `px-3 py-2 text-sm font-semibold transition-colors rounded-md ${isActive(path) ? 'bg-vita-red text-white' : 'text-white/90 hover:bg-white/20'}`;

  return (
    <nav className="bg-vita-red sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-12">
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            <Link to="/" className={navLinkClass('/')}>Home</Link>

            {/* Placement Dropdown */}
            <div className="relative" onMouseEnter={() => setPlacementOpen(true)} onMouseLeave={() => setPlacementOpen(false)}>
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-white/90 hover:bg-white/20 rounded-md">
                Placement <ChevronDown size={14} />
              </button>
              {placementOpen && (
                <div className="absolute top-full left-0 bg-white shadow-xl rounded-lg py-2 w-52 z-50 animate-fade-in">
                  <Link to="/placement" className="block px-4 py-2 text-sm text-gray-700 hover:bg-vita-red hover:text-white" onClick={() => setPlacementOpen(false)}>Batchwise Placement</Link>
                  <Link to="/placement/recruiters" className="block px-4 py-2 text-sm text-gray-700 hover:bg-vita-red hover:text-white" onClick={() => setPlacementOpen(false)}>Our Recruiters</Link>
                </div>
              )}
            </div>

            {/* Courses Dropdown */}
            <div className="relative" onMouseEnter={() => setCoursesOpen(true)} onMouseLeave={() => setCoursesOpen(false)}>
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-white/90 hover:bg-white/20 rounded-md">
                Courses <ChevronDown size={14} />
              </button>
              {coursesOpen && (
                <div className="absolute top-full left-0 bg-white shadow-xl rounded-lg py-2 w-64 z-50 animate-fade-in">
                  <Link to="/courses" className="block px-4 py-2 text-sm font-semibold text-vita-red hover:bg-vita-red hover:text-white border-b border-gray-100" onClick={() => setCoursesOpen(false)}>All Courses</Link>
                  {courses.map(c => (
                    <Link key={c.id} to={`/courses/${c.id}`} className="block px-4 py-2 text-sm text-gray-700 hover:bg-vita-red hover:text-white" onClick={() => setCoursesOpen(false)}>{c.name}</Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/campus-life" className={navLinkClass('/campus-life')}>Campus Life</Link>
            <Link to="/gallery" className={navLinkClass('/gallery')}>Gallery</Link>
            <Link to="/contact" className={navLinkClass('/contact')}>Get In Touch</Link>
          </div>

          {/* Admin Link (desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <Link to="/student" className="text-xs text-white/60 hover:text-white transition-colors">User Login</Link>
            <Link to="/admin" className="text-xs text-white/60 hover:text-white transition-colors">Staff Login</Link>
          </div>

          {/* Mobile menu button */}
          <button className="lg:hidden text-white p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <span className="lg:hidden text-white font-bold text-sm">SMVITA</span>
          <div className="lg:hidden w-8" />
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-vita-red-dark border-t border-white/20 animate-fade-in">
          <div className="px-4 py-3 space-y-1">
            <Link to="/" className="block px-3 py-2 text-white/90 hover:bg-white/20 rounded-md text-sm font-semibold" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/placement" className="block px-3 py-2 text-white/90 hover:bg-white/20 rounded-md text-sm font-semibold" onClick={() => setMobileOpen(false)}>Placement</Link>
            <Link to="/placement/recruiters" className="block px-3 py-2 text-white/70 hover:bg-white/20 rounded-md text-sm pl-6" onClick={() => setMobileOpen(false)}>Our Recruiters</Link>
            <Link to="/courses" className="block px-3 py-2 text-white/90 hover:bg-white/20 rounded-md text-sm font-semibold" onClick={() => setMobileOpen(false)}>All Courses</Link>
            {courses.map(c => (
              <Link key={c.id} to={`/courses/${c.id}`} className="block px-3 py-2 text-white/70 hover:bg-white/20 rounded-md text-sm pl-6" onClick={() => setMobileOpen(false)}>{c.name}</Link>
            ))}
            <Link to="/campus-life" className="block px-3 py-2 text-white/90 hover:bg-white/20 rounded-md text-sm font-semibold" onClick={() => setMobileOpen(false)}>Campus Life</Link>
            <Link to="/gallery" className="block px-3 py-2 text-white/90 hover:bg-white/20 rounded-md text-sm font-semibold" onClick={() => setMobileOpen(false)}>Gallery</Link>
            <Link to="/contact" className="block px-3 py-2 text-white/90 hover:bg-white/20 rounded-md text-sm font-semibold" onClick={() => setMobileOpen(false)}>Get In Touch</Link>
            <div className="border-t border-white/20 pt-2 mt-2">
              <Link to="/admin" className="block px-3 py-2 text-white/60 hover:text-white text-xs" onClick={() => setMobileOpen(false)}>Staff Login</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-vita-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-vita-red rounded-lg flex items-center justify-center">
                <GraduationCap size={24} className="text-white" />
              </div>
              <span className="font-bold text-white text-lg">SMVITA</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Shriram Mantri Vidyanidhi Info Tech Academy — C-DAC ACTS authorized training center providing quality IT education for all age groups.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-vita-gold transition-colors">Home</Link></li>
              <li><Link to="/courses" className="hover:text-vita-gold transition-colors">Courses</Link></li>
              <li><Link to="/placement" className="hover:text-vita-gold transition-colors">Placements</Link></li>
              <li><Link to="/gallery" className="hover:text-vita-gold transition-colors">Kids Gallery</Link></li>
              <li><Link to="/campus-life" className="hover:text-vita-gold transition-colors">Campus Life</Link></li>
              <li><Link to="/contact" className="hover:text-vita-gold transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-vita-gold mt-0.5 shrink-0" />
                <span>Plot No. 15, Sector 3, Vidyanidhi Marg, Charkop, Kandivali (W), Mumbai - 400067</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-vita-gold shrink-0" />
                <span>+91 22 2867 5678</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-vita-gold shrink-0" />
                <span>info@smvita.ac.in</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-vita-dark-light rounded-lg flex items-center justify-center hover:bg-vita-red transition-colors">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-vita-dark-light rounded-lg flex items-center justify-center hover:bg-vita-red transition-colors">
                <MessageCircle size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-vita-dark-light rounded-lg flex items-center justify-center hover:bg-vita-red transition-colors">
                <Briefcase size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-vita-dark-light rounded-lg flex items-center justify-center hover:bg-vita-red transition-colors">
                <Camera size={18} />
              </a>
            </div>
            <p className="mt-4 text-xs text-gray-500">© 2025 SMVITA. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Marquee />
      <Header />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

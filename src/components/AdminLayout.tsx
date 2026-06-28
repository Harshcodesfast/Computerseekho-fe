import React, { useState } from 'react';
import { Link, Outlet, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import {
  GraduationCap, PhoneCall, UserPlus, ClipboardList,
  Table2, Upload, LogOut, Menu, X, ChevronRight
} from 'lucide-react';

const sidebarLinks = [
  { path: '/admin/followup', label: 'Follow-up', icon: PhoneCall },
  { path: '/admin/enquiry', label: 'Add Enquiry', icon: UserPlus },
  { path: '/admin/registration', label: 'Student Registration', icon: ClipboardList },
  { path: '/admin/tables', label: 'Table Maintenance', icon: Table2 },
  { path: '/admin/upload', label: 'Excel Upload', icon: Upload },
];

export default function AdminLayout() {
  const { auth, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!auth.isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar overlay (mobile) */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40 w-64 bg-vita-dark text-white
        transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Sidebar header */}
        <div className="h-16 flex items-center gap-3 px-4 border-b border-white/10">
          <div className="w-10 h-10 bg-vita-red rounded-lg flex items-center justify-center">
            <GraduationCap size={24} className="text-white" />
          </div>
          <div>
            <div className="font-bold text-sm">SMVITA</div>
            <div className="text-xs text-gray-400">Admin Panel</div>
          </div>
          <button className="lg:hidden ml-auto p-1 hover:bg-white/10 rounded" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* Nav links */}
        <nav className="py-4 px-3 space-y-1 flex-1">
          {sidebarLinks.map(link => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-vita-red text-white'
                    : 'text-gray-300 hover:bg-vita-dark-light hover:text-white'
                }`}
              >
                <link.icon size={18} />
                {link.label}
                {isActive && <ChevronRight size={14} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-white/10">
          <Link
            to="/admin"
            onClick={() => { logout(); setSidebarOpen(false); }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:bg-red-900/50 hover:text-red-300 transition-colors"
          >
            <LogOut size={18} />
            Logout
          </Link>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 hover:bg-gray-100 rounded-lg" onClick={() => setSidebarOpen(true)}>
              <Menu size={20} />
            </button>
            <h2 className="text-sm font-semibold text-gray-800">
              Welcome, <span className="text-vita-red">{auth.staffName}</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="text-xs text-gray-500 hover:text-vita-red transition-colors">← Public Site</Link>
            <button
              onClick={logout}
              className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-vita-red transition-colors"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

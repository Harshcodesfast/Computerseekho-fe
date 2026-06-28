import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { DataProvider } from '@/context/DataContext';

// Layouts
import PublicLayout from '@/components/PublicLayout';
import AdminLayout from '@/components/AdminLayout';

// Public Pages
import Home from '@/pages/Home';
import CoursesPage from '@/pages/CoursesPage';
import CourseDetail from '@/pages/CourseDetail';
import PlacementPage from '@/pages/PlacementPage';
import PlacementDetail from '@/pages/PlacementDetail';
import RecruitersPage from '@/pages/RecruitersPage';
import GalleryPage from '@/pages/GalleryPage';
import CampusLife from '@/pages/CampusLife';
import Contact from '@/pages/Contact';
import NotFound from '@/pages/NotFound';

// Admin Pages
import AdminLogin from '@/pages/admin/AdminLogin';
import FollowUp from '@/pages/admin/FollowUp';
import AddEnquiry from '@/pages/admin/AddEnquiry';
import Registration from '@/pages/admin/Registration';
import TableMaintenance from '@/pages/admin/TableMaintenance';
import ExcelUpload from '@/pages/admin/ExcelUpload';

//user Pages
import UserLogin from '@/pages/student/StudentLogin'

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <Routes>
            {/* Public Website */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/courses/:courseId" element={<CourseDetail />} />
              <Route path="/placement" element={<PlacementPage />} />
              <Route path="/placement/recruiters" element={<RecruitersPage />} />
              <Route path="/placement/:batchId" element={<PlacementDetail />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/campus-life" element={<CampusLife />} />
              <Route path="/contact" element={<Contact />} />
            </Route>

            {/* Admin Login (separate layout) */}
            <Route path="/admin" element={<AdminLogin />} />

            {/* Admin Panel (protected) */}
            <Route element={<AdminLayout />}>
              <Route path="/admin/followup" element={<FollowUp />} />
              <Route path="/admin/enquiry" element={<AddEnquiry />} />
              <Route path="/admin/registration" element={<Registration />} />
              <Route path="/admin/tables" element={<TableMaintenance />} />
              <Route path="/admin/upload" element={<ExcelUpload />} />
            </Route>

            <Route path='/student' element={<UserLogin/>} />

            {/* 404 Not Found */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

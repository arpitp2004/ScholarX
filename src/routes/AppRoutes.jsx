import { Routes, Route } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import StudentLayout from '../layouts/student/StudentLayout';
import AdminLayout from '../layouts/admin/AdminLayout';

import Home from '../pages/Home';
import Login from '../pages/Login';

// Student Pages
import Dashboard from '../pages/student/Dashboard';
import Forum from '../pages/student/Forum';
import SPIAnalytics from '../pages/student/SPIAnalytics';
import UploadRecord from '../pages/student/UploadRecord';
import Settings from '../pages/student/Settings';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminVerification from '../pages/admin/AdminVerification';
import AdminRecords from '../pages/admin/AdminRecords';
import AdminUsers from '../pages/admin/AdminUsers';
import AdminAnalytics from '../pages/admin/AdminAnalytics';
import AdminDiscussion from '../pages/admin/AdminDiscussion';
import AdminSettings from '../pages/admin/AdminSettings';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
      </Route>

      {/* Standalone (no layout) */}
      <Route path="/login" element={<Login />} />

      {/* Student Dashboard Routes */}
      <Route path="/student" element={<StudentLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="forum" element={<Forum />} />
        <Route path="spi" element={<SPIAnalytics />} />
        <Route path="upload" element={<UploadRecord />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Admin Dashboard Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="verification" element={<AdminVerification />} />
        <Route path="records" element={<AdminRecords />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="discussion" element={<AdminDiscussion />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  );
}

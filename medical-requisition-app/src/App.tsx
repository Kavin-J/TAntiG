import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout from './layouts/AuthLayout';
import MainLayout from './layouts/MainLayout';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './features/auth/ProtectedRoute';
import StaffDashboard from './pages/staff/StaffDashboard';
import RequisitionFormPage from './pages/staff/RequisitionFormPage';
import RequisitionHistoryPage from './pages/staff/RequisitionHistory';
import ApproverDashboard from './pages/approver/ApproverDashboard';
import RequestDetailPage from './pages/approver/RequestDetailPage';
import ApproverHistory from './pages/approver/ApproverHistory';
import AdminDashboard from './pages/admin/AdminDashboard';
import EquipmentManagementPage from './pages/admin/EquipmentManagement';
import UserManagementPage from './pages/admin/UserManagement';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        {/* Protected Routes */}
        <Route element={<MainLayout />}>

          {/* Staff Routes */}
          <Route element={<ProtectedRoute allowedRoles={['STAFF']} />}>
            <Route path="/staff" element={<StaffDashboard />} />
            <Route path="/staff/requisition" element={<RequisitionFormPage />} />
            <Route path="/staff/history" element={<RequisitionHistoryPage />} />
            {/* Add more staff routes here */}
          </Route>

          {/* Approver Routes */}
          <Route element={<ProtectedRoute allowedRoles={['APPROVER']} />}>
            <Route path="/approver" element={<ApproverDashboard />} />
            <Route path="/approver/equipment" element={<EquipmentManagementPage />} />
            <Route path="/approver/users" element={<UserManagementPage />} />
            <Route path="/approver/request/:id" element={<RequestDetailPage />} />
            <Route path="/approver/history" element={<ApproverHistory />} />
          </Route>

          {/* Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/equipment" element={<EquipmentManagementPage />} />
            <Route path="/admin/users" element={<UserManagementPage />} />
          </Route>

        </Route>

        {/* Default Redirect */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

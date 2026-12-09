
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'

import App from './App.jsx'
import Auth from './pages/Auth.jsx'
import UserDashboard from './pages/UserDashboard.jsx'
import NgoDashboard from './pages/NgoDashboard.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import DonationForm from './pages/DonationForm.jsx'
import NgoVerification from './pages/NgoVerification.jsx'
import NgoInventory from './pages/NgoInventory.jsx'
import NgoRequests from './pages/NgoRequests.jsx'
import NgoShipments from './pages/NgoShipments.jsx'
import EquipmentMarketplace from './pages/EquipmentMarketplace.jsx'
import RequestEquipment from './pages/RequestEquipment.jsx'
import MyRequests from './pages/MyRequests.jsx'
import Notifications from './pages/Notifications.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/ngo/login" element={<Auth />} />

        <Route path="/dashboard" element={
          <ProtectedRoute role="user">
            <UserDashboard />
          </ProtectedRoute>
        } />

        <Route path="/ngo/dashboard" element={
          <ProtectedRoute role="ngo">
            <NgoDashboard />
          </ProtectedRoute>
        } />
        <Route path="/donate" element={
  <ProtectedRoute role="user">
    <DonationForm />
  </ProtectedRoute>
} />
<Route path="/ngo/verification" element={
  <ProtectedRoute role="ngo">
    <NgoVerification />
  </ProtectedRoute>
} />
<Route path="/ngo/inventory" element={
  <ProtectedRoute role="ngo">
    <NgoInventory />
  </ProtectedRoute>
} />
<Route path="/ngo/requests" element={
  <ProtectedRoute role="ngo">
    <NgoRequests />
  </ProtectedRoute>
} />
<Route path="/ngo/shipments" element={
  <ProtectedRoute role="ngo">
    <NgoShipments />
  </ProtectedRoute>
} />
<Route path="/equipment" element={
  <ProtectedRoute role="user">
    <EquipmentMarketplace />
  </ProtectedRoute>
} />
<Route path="/request-equipment" element={
  <ProtectedRoute role="user">
    <RequestEquipment />
  </ProtectedRoute>
} />
<Route path="/my-requests" element={
  <ProtectedRoute role="user">
    <MyRequests />
  </ProtectedRoute>
} />
<Route path="/notifications" element={
  <ProtectedRoute role="user">
    <Notifications />
  </ProtectedRoute>
} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)

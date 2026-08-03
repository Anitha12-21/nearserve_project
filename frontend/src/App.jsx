import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Landing from "./pages/Landing";

import CustomerRegister from "./pages/customer/CustomerRegister";
import CustomerLogin from "./pages/customer/CustomerLogin";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import ViewCategories from "./pages/customer/ViewCategories";
import SearchProviders from "./pages/customer/SearchProviders";
import BookingForm from "./pages/customer/BookingForm";
import MyBookings from "./pages/customer/MyBookings";
import ReviewForm from "./pages/customer/ReviewForm";

import ProviderRegister from "./pages/provider/ProviderRegister";
import ProviderLogin from "./pages/provider/ProviderLogin";
import ProviderDashboard from "./pages/provider/ProviderDashboard";
import ProviderBookings from "./pages/provider/ProviderBookings";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageCategories from "./pages/admin/ManageCategories";
import ManageProviders from "./pages/admin/ManageProviders";
import ManageCustomers from "./pages/admin/ManageCustomers";
import ManageBookings from "./pages/admin/ManageBookings";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />

        {/* Customer */}
        <Route path="/customer/register" element={<CustomerRegister />} />
        <Route path="/customer/login" element={<CustomerLogin />} />
        <Route
          path="/customer/dashboard"
          element={
            <ProtectedRoute role="customer" redirectTo="/customer/login">
              <CustomerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer/categories"
          element={
            <ProtectedRoute role="customer" redirectTo="/customer/login">
              <ViewCategories />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer/providers"
          element={
            <ProtectedRoute role="customer" redirectTo="/customer/login">
              <SearchProviders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer/book/:providerId"
          element={
            <ProtectedRoute role="customer" redirectTo="/customer/login">
              <BookingForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer/my-bookings"
          element={
            <ProtectedRoute role="customer" redirectTo="/customer/login">
              <MyBookings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer/review/:bookingId"
          element={
            <ProtectedRoute role="customer" redirectTo="/customer/login">
              <ReviewForm />
            </ProtectedRoute>
          }
        />

        {/* Provider */}
        <Route path="/provider/register" element={<ProviderRegister />} />
        <Route path="/provider/login" element={<ProviderLogin />} />
        <Route
          path="/provider/dashboard"
          element={
            <ProtectedRoute role="provider" redirectTo="/provider/login">
              <ProviderDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/provider/bookings"
          element={
            <ProtectedRoute role="provider" redirectTo="/provider/login">
              <ProviderBookings />
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin" redirectTo="/admin/login">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/categories"
          element={
            <ProtectedRoute role="admin" redirectTo="/admin/login">
              <ManageCategories />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/providers"
          element={
            <ProtectedRoute role="admin" redirectTo="/admin/login">
              <ManageProviders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/customers"
          element={
            <ProtectedRoute role="admin" redirectTo="/admin/login">
              <ManageCustomers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/bookings"
          element={
            <ProtectedRoute role="admin" redirectTo="/admin/login">
              <ManageBookings />
            </ProtectedRoute>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}

export default App;

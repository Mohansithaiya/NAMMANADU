import "./App.css";
import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Dashboard from "./pages/Dashboard";
import Complaints from "./pages/Complaints";
import Schemes from "./pages/Schemes";
import Assistant from "./pages/Assistant";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";

import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/DashboardLayout";

function App() {
  return (

    <Routes>

      <Route path="/" element={<LandingPage />} />

      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      {/* PROTECTED DASHBOARD */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >

        <Route index element={<Dashboard />} />

        <Route path="complaints" element={<Complaints />} />

        <Route path="schemes" element={<Schemes />} />

        <Route path="assistant" element={<Assistant />} />

        <Route path="profile" element={<Profile />} />

      </Route>

      <Route
  path="/admin"
  element={
    <ProtectedRoute>
      <Admin />
    </ProtectedRoute>
  }
/>

    </Routes>

  );
}

export default App;
// src/App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import ChatFloatingButton from "./components/ChatFloatingButton";

// Pages
import Home from "./pages/Home";
import GroupSync from "./pages/GroupSync";
import Moodboard from "./pages/Moodboard";
import Contextual from "./pages/Contextual";
import WhyThis from "./pages/WhyThis";
import Settings from "./pages/Settings";
import Preferences from "./pages/preferences";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import Recommendations from "./pages/Recommendations";
import Feedback from "./pages/Feedback";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import ChatbotPage from "./pages/ChatbotPage";

import "./styles/App.css";

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Hide chatbot on specific pages
  const hideChatbotButton =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/chat";

  return (
    <div className="app">
      {/* 🎥 Background video */}
      <video autoPlay loop muted playsInline className="background-video">
        <source src="/bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="video-overlay"></div>

      <Navbar />
      <main className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} /> {/* ✅ Added route alias */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* User Dashboard & Preferences */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/preferences"
            element={
              <ProtectedRoute>
                <Preferences />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recommendations"
            element={
              <ProtectedRoute>
                <Recommendations />
              </ProtectedRoute>
            }
          />

          {/* Shared (for logged-in users) */}
          <Route
            path="/feedback"
            element={
              <ProtectedRoute>
                <Feedback />
              </ProtectedRoute>
            }
          />
          <Route
            path="/groupsync"
            element={
              <ProtectedRoute>
                <GroupSync />
              </ProtectedRoute>
            }
          />
          <Route
            path="/moodboard"
            element={
              <ProtectedRoute>
                <Moodboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/contextual"
            element={
              <ProtectedRoute>
                <Contextual />
              </ProtectedRoute>
            }
          />
          <Route
            path="/whythis"
            element={
              <ProtectedRoute>
                <WhyThis />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />

          {/* Chatbot (user only) */}
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <ChatbotPage />
              </ProtectedRoute>
            }
          />

          {/* Admin-only */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      {/* 💬 Floating Chat Button */}
      {!hideChatbotButton && <ChatFloatingButton />}
    </div>
  );
}

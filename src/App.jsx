import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Services from "./components/Services";
import Doctors from "./components/Doctors";
import Blogs from "./components/Blogs";
import Footer from "./components/Footer";

// Auth Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// Dashboard Pages
import Dashboard from "./pages/Dashboard";
import ProfileSetup from "./pages/ProfileSetup";
import SymptomPredict from "./pages/SymptomPredict";
import DiseaseInfo from "./pages/DiseaseInfo";
import RiskAssessment from "./pages/RiskAssessment";
import SymptomTimeline from "./pages/SymptomTimeline";
import PreventivePlanner from "./pages/PreventivePlanner";
import ReportAnalyzer from "./pages/ReportAnalyzer";
import EmergencyGuide from "./pages/EmergencyGuide";
import Chatbot from "./pages/Chatbot";
import AdminPanel from "./pages/AdminPanel";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      <Routes>
        {/* Landing Page */}
        <Route
          path="/"
          element={
            <main>
              <div id="home"><Home /></div>
              <div id="about"><About /></div>
              <div id="services"><Services /></div>
              <div id="doctors"><Doctors /></div>
              <div id="blog"><Blogs /></div>
              <Footer />
            </main>
          }
        />

        {/* Auth */}
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboard & Pages */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<ProfileSetup />} />
        <Route path="/predict" element={<SymptomPredict />} />
        <Route path="/info" element={<DiseaseInfo />} />
        <Route path="/risk" element={<RiskAssessment />} />
        <Route path="/timeline" element={<SymptomTimeline />} />
        <Route path="/planner" element={<PreventivePlanner />} />
        <Route path="/report" element={<ReportAnalyzer />} />
        <Route path="/emergency" element={<EmergencyGuide />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </Router>
  );
};

export default App;

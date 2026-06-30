import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar.jsx";
import Footer from "./Components/Footer.jsx";
import ScrollToTop from "./Components/ScrollToTop.jsx";
import StoryGenerator from "./Pages/StoryGenerator.jsx";
import MyStories from "./Pages/MyStories.jsx";
import StoryDetail from "./Pages/StoryDetail.jsx";
import Voicesettings from "./Pages/Voicesettings.jsx";
import ForgotPassword from "./Pages/ForgotPassword.jsx";
import Home from "./Pages/Home.jsx";
import Login from "./Pages/Login.jsx";
import Signup from "./Pages/Signup.jsx";

function App() {
  return (
    <Router>
      <div className="App">
        <ScrollToTop />
        <Navbar>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/story-generator" element={<StoryGenerator />} />
            <Route path="/voice-settings" element={<Voicesettings />} />
            <Route path="/my-stories" element={<MyStories />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/story/:id" element={<StoryDetail />} />
          </Routes>
          <Footer />
        </Navbar>
      </div>
    </Router>
  );
}

export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Chatbot from "./components/Chatbot";
import AdminDashboard from "./components/AdminDashboard";
import ContactInfo from "./components/ContactInfo";
import "./App.css";

// ✅ Home Component
function Home() {
  return (
    <div className="App">
      {/* Header / Hero Section */}
      <header className="App-header" role="banner">
        <div className="hero-section">
          <div className="container">
            <h1>Welcome to Our Banking Portal</h1>
            <p>Experience seamless banking with our comprehensive services</p>

            <div className="features-grid">
              <div className="feature-card">
                <h3>Account Management</h3>
                <p>Manage your accounts with ease and security</p>
              </div>
              <div className="feature-card">
                <h3>Quick Transfers</h3>
                <p>Transfer money instantly to any account</p>
              </div>
              <div className="feature-card">
                <h3>24/7 Support</h3>
                <p>Get help anytime with our AI-powered chatbot</p>
              </div>
              <div className="feature-card">
                <h3>Mobile Banking</h3>
                <p>Bank on the go with our mobile-friendly platform</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main role="main">
        <Chatbot />
      </main>

      {/* Footer */}
      <footer className="App-footer" role="contentinfo">
        <div className="container">
          <p>© 2024 Banking Portal. All rights reserved.</p>
          <p>Secure • Reliable • Always Available</p>
        </div>
      </footer>
    </div>
  );
}

// ✅ App Component
function App() {
  return (
    <Router>
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <Link to="/">Home</Link>
          <Link to="/admin">Admin</Link>
          <Link to="/contact">Contact</Link> 
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/contact" element={<ContactInfo />} />
      </Routes>
    </Router>
  );
}

export default App;

// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// ===== Main Website (Public) =====
import Main from './Public/Main';

// ===== Maker Dashboard =====
import MakerApp from './Maker/UseCase4';

// ===== Checker Dashboard =====
import Checker from './Checker/Checker';

// ===== Customer Dashboard =====
import Customer from './Customer/Customer';

// ===== Global Styles =====
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* ===== Main website (home, about, login, signup, etc.) ===== */}
        <Route path="/*" element={<Main />} />

        {/* ===== Maker dashboard ===== */}
        <Route path="/maker-dashboard/*" element={<MakerApp />} />

        {/* ===== Checker dashboard ===== */}
        <Route path="/checker-dashboard/*" element={<Checker />} />

        {/* ✅ FIXED: Added leading slash here */}
        <Route path="/customer-dashboard/*" element={<Customer />} />
      </Routes>
    </Router>
  );
}

export default App;

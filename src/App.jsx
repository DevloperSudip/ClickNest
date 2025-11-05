import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar"; // import Sidebar
import LoginForm from "./Components/LoginForm";
import RegisterForm from "./Components/RegisterForm";
import HomePage from "./Components/HomePage";

import "./App.css"; // make sure it has flex layout styles
import LoginHome from "./Components/LoginHome";

function App() {
  return (
    <Router>
      <div className="page-container d-flex flex-column min-vh-100">
        <Header />

        <div className="d-flex flex-grow-1">
          {/* Sidebar on the left */}
          <Sidebar />

          {/* Main content */}
          <div className="main-content flex-grow-1 container mt-4">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/register" element={<RegisterForm />} />
              <Route path="/login-home" element={<LoginHome />} /> 
            </Routes>
          </div>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;

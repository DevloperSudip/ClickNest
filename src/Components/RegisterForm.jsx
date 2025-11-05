import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { FaEnvelope, FaUser, FaLock } from "react-icons/fa";
import "./RegisterForm.component.css"; // create similar CSS to LoginForm

const RegisterForm = () => {
  const [user, setUser] = useState({ email: "", name: "", password: "" });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8082/register", user);

      Swal.fire({
        icon: "success",
        title: "Registered!",
        text: "User registered successfully!",
        showConfirmButton: false,
        timer: 2000,
      });

      setUser({ email: "", name: "", password: "" });
    } catch (error) {
      console.error("Registration failed:", error);

      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Registration failed! Please try again.",
      });
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2 className="register-title">Create Your Account ✨</h2>

        <div className="input-group">
          <FaEnvelope className="input-icon" />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={user.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <FaUser className="input-icon" />
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={user.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <FaLock className="input-icon" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn-submit">
          Register
        </button>

        <p className="login-text">
          Already have an account? <a href="/login">Sign In</a>
        </p>
      </form>
    </div>
  );
};

export default RegisterForm;

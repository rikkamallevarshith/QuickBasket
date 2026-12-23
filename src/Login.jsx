import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import "./Login.css";

// Login component receives login and registration functions from App.jsx
function Login({ onLogin, onGoToRegister }) {

  // Initialize React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  // Handle login form submission
  const loginLogics = (loginData) => {

    // Create an empty array to store registered users
    let users = [];

    // Get registered users from localStorage
    try {
      users = JSON.parse(localStorage.getItem("users")) || [];
    } catch {
      // Use an empty array if stored data is invalid
      users = [];
    }

    // Check whether email and password match a registered user
    const validUser = users.find(
      (user) =>
        user.email.toLowerCase() === loginData.email.toLowerCase() &&
        user.password === loginData.password
    );

    // If valid user is found, call the login function
    if (validUser) {
      onLogin(validUser);
    } else {
      // Display an error notification for invalid credentials
      toast.error("Invalid email or password!");
    }
  };

  return (
    <div className="login-container">

      {/* Login card container */}
      <div className="login-card">

        {/* QuickBasket logo and brand name */}
        <div className="login-logo">
          <span className="brand-mark">Q</span>
          <h2>Quick<span>Basket</span></h2>
        </div>

        {/* Login welcome message */}
        <h2>Welcome Back!</h2>
        <p>Login to continue shopping with us.</p>

        {/* Login form */}
        <form onSubmit={handleSubmit(loginLogics)}>

          {/* Email input field */}
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            {...register("email", {
              required: "Email is required"
            })}
          />

          {/* Display email validation error */}
          {errors.email && (
            <small>{errors.email.message}</small>
          )}

          {/* Password input field */}
          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            {...register("password", {
              required: "Password is required"
            })}
          />

          {/* Display password validation error */}
          {errors.password && (
            <small>{errors.password.message}</small>
          )}

          {/* Submit login form */}
          <button type="submit" className="login-btn">
            Login
          </button>

        </form>

        {/* Navigate to registration page */}
        <div className="login-footer">

          Don't have an account?{" "}

          <button
            type="button"
            onClick={onGoToRegister}
          >
            Register
          </button>

        </div>

      </div>

    </div>
  );
}

// Export Login component for use in App.jsx
export default Login;
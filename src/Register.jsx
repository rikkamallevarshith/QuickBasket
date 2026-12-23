import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import "./Register.css";

// Register component receives navigation functions from App.jsx
function Register({ onRegisterSuccess, onGoToLogin }) {

  // Initialize React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors }
  } = useForm();

  // Handle registration form submission
  const registerLogics = (userdata) => {

    // Create an empty array for registered users
    let users = [];

    // Retrieve existing users from localStorage
    try {
      users = JSON.parse(localStorage.getItem("users")) || [];
    } catch {
      // Use an empty array if stored data is invalid
      users = [];
    }

    // Check whether the email is already registered
    const existingUser = users.find(
      (user) =>
        user.email.toLowerCase() === userdata.email.toLowerCase()
    );

    // Stop registration if the email already exists
    if (existingUser) {
      toast.error("Email already registered! Please login.");
      return;
    }

    // Remove confirm password before saving user details
    const { confirmPassword, ...newUser } = userdata;

    // Add the new user to the users array
    users.push(newUser);

    // Save registered users in localStorage
    localStorage.setItem("users", JSON.stringify(users));

    // Display successful registration notification
    toast.success("Registration successful! Please login.");

    // Clear all registration form fields
    reset();

    // Navigate to login page after successful registration
    if (onRegisterSuccess) {
      onRegisterSuccess();
    }
  };

  return (
    <div className="register-container">

      {/* Registration card container */}
      <div className="register-card">

        {/* QuickBasket logo and brand name */}
        <div className="register-logo">
          <span className="brand-mark">Q</span>
          <h2>Quick<span>Basket</span></h2>
        </div>

        {/* Registration heading */}
        <h2>Create Account</h2>

        <p>Join QuickBasket and enjoy fresh shopping!</p>

        {/* Registration form */}
        <form onSubmit={handleSubmit(registerLogics)}>

          {/* Full name input field */}
          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            {...register("name", {
              required: "Name is required"
            })}
          />

          {/* Display name validation error */}
          {errors.name && (
            <small>{errors.name.message}</small>
          )}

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

          {/* Phone number input field */}
          <label>Phone Number</label>

          <input
            type="tel"
            placeholder="Enter phone number"
            {...register("phone", {
              required: "Phone number is required",
              pattern: {
                value: /^[0-9]{10}$/,
                message: "Enter a valid 10-digit phone number"
              }
            })}
          />

          {/* Display phone number validation error */}
          {errors.phone && (
            <small>{errors.phone.message}</small>
          )}

          {/* Password input field */}
          <label>Password</label>

          <input
            type="password"
            placeholder="Create password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must contain at least 6 characters"
              }
            })}
          />

          {/* Display password validation error */}
          {errors.password && (
            <small>{errors.password.message}</small>
          )}

          {/* Confirm password input field */}
          <label>Confirm Password</label>

          <input
            type="password"
            placeholder="Confirm password"
            {...register("confirmPassword", {
              required: "Please confirm your password",

              // Check whether both passwords match
              validate: (value) =>
                value === getValues("password") ||
                "Passwords do not match"
            })}
          />

          {/* Display confirm password validation error */}
          {errors.confirmPassword && (
            <small>{errors.confirmPassword.message}</small>
          )}

          {/* Submit registration form */}
          <button type="submit" className="register-btn">
            Create Account
          </button>

        </form>

        {/* Navigate to login page for existing users */}
        <div className="register-footer">

          Already have an account?{" "}

          <button
            type="button"
            onClick={onGoToLogin}
          >
            Login
          </button>

        </div>

      </div>

    </div>
  );
}

// Export Register component for use in App.jsx
export default Register;
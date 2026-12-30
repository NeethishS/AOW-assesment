"use client";

import type React from "react";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import { toast } from "sonner";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
  initialMode?: "login" | "signup";
}

export default function LoginForm({
  onLogin,
  initialMode = "login",
}: LoginFormProps) {
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "signup" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    onLogin(userType);
  };

  return (
    <div className="text-white">
      {/* Login / Sign Up Switcher */}
      <div className="grid grid-cols-2 rounded-lg bg-black/25 p-1 mb-6">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setError("");
          }}
          className={`py-2 rounded-md text-sm font-medium transition-all ${
            mode === "login"
              ? "bg-white text-[#00418d] shadow"
              : "text-white/80 hover:text-white"
          }`}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setError("");
          }}
          className={`py-2 rounded-md text-sm font-medium transition-all ${
            mode === "signup"
              ? "bg-white text-[#00418d] shadow"
              : "text-white/80 hover:text-white"
          }`}
        >
          Sign Up
        </button>
      </div>

      <h1 className="text-3xl font-semibold text-center mb-2">
        {mode === "login" ? "Login" : "Create Account"}
      </h1>
      <p className="text-center text-gray-200 mb-6 text-sm">
        {mode === "login"
          ? "Sign in to access your account"
          : "Sign up to start your skill assessment journey"}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-4 mb-2">
          <button
            type="button"
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center py-2.5 px-4 rounded-md text-white transition-all ${
              userType === "employee"
                ? "bg-gradient-to-r from-blue-500 to-blue-600 shadow"
                : "bg-gradient-to-r from-gray-500/80 to-gray-600/80"
            }`}
          >
            <span className="mr-2">👤</span> Employee
          </button>
          <button
            type="button"
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center py-2.5 px-4 rounded-md text-white transition-all ${
              userType === "employer"
                ? "bg-gradient-to-r from-blue-500 to-blue-600 shadow"
                : "bg-gradient-to-r from-gray-500/80 to-gray-600/80"
            }`}
          >
            <span className="mr-2">👤</span> Employer
          </button>
        </div>

        {/* Full Name (Sign Up only) */}
        {mode === "signup" && (
          <div>
            <label htmlFor="fullName" className="block mb-1.5 text-sm">
              Full Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <User className="w-5 h-5 text-gray-400" />
              </div>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full bg-[#333333] rounded pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
                required
              />
            </div>
          </div>
        )}

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block mb-1.5 text-sm">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#333333] rounded pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block mb-1.5 text-sm">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Lock className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-[#333333] rounded pl-10 pr-10 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              required
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 flex items-center pr-3"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-gray-400" />
              ) : (
                <Eye className="w-5 h-5 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* Confirm Password (Sign Up only) */}
        {mode === "signup" && (
          <div>
            <label htmlFor="confirmPassword" className="block mb-1.5 text-sm">
              Confirm Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Lock className="w-5 h-5 text-gray-400" />
              </div>
              <input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full bg-[#333333] rounded pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
                required
              />
            </div>
          </div>
        )}

        {error && (
          <p className="text-red-300 text-sm text-center" role="alert">
            {error}
          </p>
        )}

        {/* Forgot Password (Login only) */}
        {mode === "login" && (
          <div className="text-right">
            <a
              href="/sample-report.pdf"
              download="SkillKwiz-Sample-Report.pdf"
              onClick={() =>
                toast.success("Downloaded SkillKwiz-Sample-Report.pdf")
              }
              className="text-blue-200 hover:text-white underline text-sm"
            >
              Forgot Password?
            </a>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium transition-opacity"
        >
          {mode === "login" ? "Login" : "Sign Up"}
        </button>

        {/* Toggle Link */}
        <div className="text-center pt-2">
          {mode === "login" ? (
            <p className="text-gray-200 text-sm">
              Don&apos;t have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setError("");
                }}
                className="text-blue-200 hover:text-white underline font-medium"
              >
                Sign Up
              </button>
            </p>
          ) : (
            <p className="text-gray-200 text-sm">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
                className="text-blue-200 hover:text-white underline font-medium"
              >
                Login
              </button>
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

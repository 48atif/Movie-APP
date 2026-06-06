/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, AtSign, Eye, EyeOff, Film, HelpCircle } from 'lucide-react';

interface AuthViewProps {
  onSuccess: (email: string, displayName: string) => void;
}

export default function AuthView({ onSuccess }: AuthViewProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('tricksylover@gmail.com');
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('Dilhara Sannasgala');
  const [username, setUsername] = useState('dilhans24');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password should be at least 6 characters.');
      return;
    }

    if (isSignUp) {
      if (!name || !username) {
        setErrorMsg('Please fill in all details.');
        return;
      }
      setSuccessMsg('Account registered successfully!');
      setTimeout(() => onSuccess(email, name), 1000);
    } else {
      // Direct login simulation
      setSuccessMsg(`Welcome, ${name}! Logging in...`);
      setTimeout(() => onSuccess(email, name), 1000);
    }
  };

  const handleForgotPassword = () => {
    if (!email) {
      setErrorMsg('Please enter your email above to receive a reset link.');
      return;
    }
    setSuccessMsg(`Password reset link dispatched to ${email}!`);
  };

  return (
    <div className="absolute inset-0 bg-[#050505] overflow-y-auto px-6 py-8 flex flex-col justify-between">
      <div className="w-full flex-grow flex flex-col justify-center">
        {/* Decorative App Icon */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-[#f27d26] rounded-full flex items-center justify-center shadow-lg shadow-[#000]/60">
            <Film className="w-8 h-8 text-[#050505]" />
          </div>
          <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-xl font-bold tracking-tight text-white mt-3 italic flex items-center gap-1.5">
            <span className="bg-[#f27d26] text-black px-1 rounded-sm not-italic font-sans font-extrabold text-sm">C</span> CINEPHILER
          </h2>
        </div>

        {/* Header Text */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-white tracking-tight">
            {isSignUp ? 'Create Account' : 'Welcome back'}
          </h3>
          <p className="text-xs text-white/60 mt-1.5 leading-relaxed">
            {isSignUp ? 'Sign up to log films, reviews & custom lists' : 'Please sign in to continue'}
          </p>
        </div>

        {/* Notifications and errors */}
        {errorMsg && (
          <div className="bg-[#E57373]/10 border border-[#E57373]/20 rounded-lg p-3 text-xs text-[#E57373] mb-4 text-center">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="bg-[#81C784]/10 border border-[#81C784]/20 rounded-lg p-3 text-xs text-[#81C784] mb-4 text-center">
            {successMsg}
          </div>
        )}

        {/* Input Forms */}
        <form onSubmit={handleAuth} className="space-y-4">
          {isSignUp && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="space-y-4 overflow-hidden"
            >
              <div>
                <label className="block text-[10px] font-bold text-white/40 mb-1.5 uppercase tracking-wider">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-white/5 border border-white/10 focus:border-[#f27d26]/50 focus:outline-none text-white rounded-lg pl-11 pr-4 py-3 text-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-white/40 mb-1.5 uppercase tracking-wider">Username</label>
                <div className="relative">
                  <AtSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="username"
                    className="w-full bg-white/5 border border-white/10 focus:border-[#f27d26]/50 focus:outline-none text-white rounded-lg pl-11 pr-4 py-3 text-sm transition-colors"
                  />
                </div>
              </div>
            </motion.div>
          )}

          <div>
            <label className="block text-[10px] font-bold text-white/40 mb-1.5 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-white/5 border border-white/10 focus:border-[#f27d26]/50 focus:outline-none text-white rounded-lg pl-11 pr-4 py-3 text-sm transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Password</label>
              {!isSignUp && (
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-xs text-[#f27d26] hover:underline"
                >
                  Forgot Password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 focus:border-[#f27d26]/50 focus:outline-none text-white rounded-lg pl-11 pr-11 py-3 text-sm transition-colors"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-[#f27d26]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#f27d26] hover:bg-[#ff9a52] text-black font-bold py-3.5 rounded-lg text-sm mt-4 shadow-lg active:scale-[0.98] transition-transform"
          >
            {isSignUp ? 'Sign Up' : 'Login'}
          </button>
        </form>

        <button
          onClick={() => setIsSignUp(!isSignUp)}
          className="text-xs text-[#f27d26] hover:underline text-center mt-6 block w-full"
        >
          {isSignUp ? 'Already have an account? Login here' : "Don't have an account? Create one"}
        </button>
      </div>

      {/* Guest Mode and Testing Note */}
      <div className="text-center mt-6 pt-4 border-t border-white/5">
        <div className="flex items-center justify-center gap-2 text-xs text-white/40 mb-3">
          <HelpCircle className="w-3.5 h-3.5 text-[#f27d26]" />
          <span>Note: Client sandbox simulation active</span>
        </div>
        <button
          onClick={() => onSuccess('guest@gmail.com', 'Dilhara Sannasgala')}
          className="text-xs font-semibold border border-[#f27d26]/30 text-[#f27d26] hover:bg-[#f27d26]/5 px-3 py-2 rounded-md transition-colors"
        >
          Skip Authentication / Guest Mode
        </button>
      </div>
    </div>
  );
}

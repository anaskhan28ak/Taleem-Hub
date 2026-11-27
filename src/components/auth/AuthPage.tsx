import React, { useState } from 'react';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Phone,
  Mail,
  Linkedin,
  Instagram,
  Facebook,
  Twitter,
  Pin,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { RibbonEmblem } from '../common/RibbonEmblem';
import teacherPortrait from '../../assets/images/teacher_portrait_1789575247256.jpg';

interface AuthPageProps {
  initialMode?: 'signin' | 'signup';
  onBackToWelcome: () => void;
  onAuthSuccess: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  initialMode = 'signup',
  onBackToWelcome,
  onAuthSuccess,
}) => {
  const { loginUser, registerUser, switchRole } = useApp();

  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [role, setRole] = useState<UserRole>('student');
  const [fullName, setFullName] = useState('Aldrego');
  const [email, setEmail] = useState('Aldrego@email.com');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Quick 1-click test credential fill
  const handleQuickRoleFill = (targetRole: UserRole) => {
    setRole(targetRole);
    if (targetRole === 'teacher') {
      setEmail('irham@taleemhub.edu');
      setFullName('Professor Irham');
    } else if (targetRole === 'student') {
      setEmail('arjun@student.edu');
      setFullName('Arjun Sharma');
    } else {
      setEmail('farhan.parent@gmail.com');
      setFullName('Farhan Qureshi');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (mode === 'signup') {
      if (!fullName.trim() || !email.trim()) {
        setStatusMessage('Please fill in your name and email.');
        return;
      }
      registerUser(fullName, email, role);
      onAuthSuccess();
    } else {
      // Sign in
      const success = loginUser(email, role);
      if (success) {
        onAuthSuccess();
      } else {
        // Automatically sign in with chosen role
        switchRole(role);
        onAuthSuccess();
      }
    }
  };

  return (
    <div
      id="auth-page-container"
      className="min-h-screen w-full bg-[#1e223d] relative overflow-hidden flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans antialiased text-slate-800 selection:bg-rose-500 selection:text-white"
    >
      {/* Background Graphic: Organic Vibrant Pink Curve on Right/Bottom matching Reference Image 1 */}
      <div className="absolute -right-32 -bottom-32 sm:-right-24 sm:-bottom-24 w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] rounded-full bg-gradient-to-tr from-[#ff3864] via-[#ff537b] to-[#ff7597] opacity-90 blur-xs pointer-events-none" />

      {/* Decorative Dot Matrix in Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      {/* Floating Bottom-Left Emblem matching Reference Image 1 */}
      <div className="absolute bottom-6 left-8 hidden lg:block opacity-90 hover:scale-110 transition duration-300 pointer-events-none">
        <RibbonEmblem size={52} />
      </div>

      {/* Main Centered Card Container matching Reference Image 1 */}
      <div
        id="auth-modal-card"
        className="w-full max-w-4xl bg-white rounded-[32px] sm:rounded-[36px] shadow-[0_25px_70px_rgba(0,0,0,0.4)] overflow-hidden flex flex-col md:flex-row relative z-10"
      >
        {/* Top-Right Back to Overview button */}
        <button
          onClick={onBackToWelcome}
          className="absolute top-3 right-3 sm:top-4 sm:right-5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition flex items-center gap-1 z-30 cursor-pointer bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-full border border-slate-200 shadow-xs min-h-[36px]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Overview</span>
        </button>

        {/* LEFT COLUMN: Sky-Blue Section matching Reference Image 1 */}
        <div className="md:w-1/2 bg-gradient-to-b from-[#38bdf8] via-[#3b82f6] to-[#2563eb] p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden text-white min-h-[280px] sm:min-h-[360px] md:min-h-[560px]">
          {/* Top-Left Brand Logo & Name */}
          <div className="flex items-center gap-2.5 z-10">
            <RibbonEmblem size={32} />
            <div className="flex flex-col">
              <span className="font-bold text-base sm:text-lg tracking-tight leading-none text-white drop-shadow-xs">
                Taleem Hub
              </span>
              <span className="text-[10px] text-white/80 font-medium tracking-wide">
                My Discounted Labs
              </span>
            </div>
          </div>

          {/* Center Visual: Educator Portrait with Overlaid Ribbon Emblem */}
          <div className="flex flex-col items-center justify-center my-auto py-4 sm:py-6 z-10 relative">
            <div className="relative w-40 h-40 sm:w-52 sm:h-52 flex items-center justify-center">
              {/* Circular vignette / photo frame */}
              <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-full overflow-hidden border-4 border-white/90 shadow-2xl shadow-blue-900/30 bg-blue-400">
                <img
                  src={teacherPortrait}
                  alt="Teacher"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Iconic Folded Ribbons Chevron Heart Badge Overlaid on bottom-left of the portrait */}
              <div className="absolute -bottom-3 -left-1 sm:-bottom-5 sm:-left-3 filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.25)] scale-85 sm:scale-100 origin-bottom-left">
                <RibbonEmblem size={105} />
              </div>
            </div>
          </div>

          {/* Bottom Copyright Text matching Reference Image 1 */}
          <div className="z-10 text-center md:text-left">
            <p className="text-[11px] text-white/75 font-normal">
              Copyright © 2026, Taleem Hub. All rights reserved
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: White Section with Floating Form Card matching Reference Image 1 */}
        <div className="md:w-1/2 p-4 sm:p-8 md:p-10 flex flex-col justify-between bg-[#fbfcfe] relative">
          <div className="w-full max-w-sm mx-auto my-auto">
            {/* Elevated Floating Form Card */}
            <div className="bg-white rounded-2xl shadow-[0_10px_35px_rgba(15,23,42,0.08)] border border-slate-100 p-5 sm:p-8">
              {/* Top Tab Headers: Sign Up | Sign In */}
              <div className="flex items-center gap-6 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setStatusMessage(null);
                  }}
                  className={`text-sm sm:text-base transition cursor-pointer relative pb-1.5 ${
                    mode === 'signup'
                      ? 'font-bold text-slate-900 border-b-2 border-indigo-600'
                      : 'font-medium text-slate-400 hover:text-slate-600'
                  }`}
                >
                  Sign Up
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setStatusMessage(null);
                  }}
                  className={`text-sm sm:text-base transition cursor-pointer relative pb-1.5 ${
                    mode === 'signin'
                      ? 'font-bold text-slate-900 border-b-2 border-indigo-600'
                      : 'font-medium text-slate-400 hover:text-slate-600'
                  }`}
                >
                  Sign In
                </button>
              </div>

              {/* Status or Error notice */}
              {statusMessage && (
                <div className="mb-4 p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-600 text-xs font-medium">
                  {statusMessage}
                </div>
              )}

              {/* Role Selection Chips */}
              <div className="mb-5">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
                  Select Role
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['student', 'teacher', 'parent'] as UserRole[]).map(r => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => handleQuickRoleFill(r)}
                      className={`py-1.5 px-2 rounded-lg text-xs font-semibold capitalize transition cursor-pointer text-center ${
                        role === r
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Form matching the clean underline style in Reference Image 1 */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name (for Sign Up) */}
                {mode === 'signup' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-0.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      placeholder="Aldrego"
                      className="w-full text-sm text-slate-800 placeholder-slate-400 border-b border-slate-300 focus:border-blue-600 py-1.5 outline-none transition bg-transparent"
                      required
                    />
                  </div>
                )}

                {/* Email */}
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-0.5">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Aldrego@email.com"
                    className="w-full text-sm text-slate-800 placeholder-slate-400 border-b border-slate-300 focus:border-blue-600 py-1.5 outline-none transition bg-transparent"
                    required
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-0.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full text-sm text-slate-800 placeholder-slate-400 border-b border-slate-300 focus:border-blue-600 py-1.5 pr-8 outline-none transition bg-transparent"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-1 top-1.5 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Blue Pill Submit Button matching Reference Image 1 */}
                <div className="pt-3">
                  <button
                    type="submit"
                    id="auth-submit-btn"
                    className="w-full bg-[#4361ee] hover:bg-[#3b52d9] active:scale-[0.98] text-white font-semibold text-sm py-2.5 rounded-full shadow-md shadow-blue-500/30 transition cursor-pointer"
                  >
                    {mode === 'signup' ? 'Sign Up' : 'Sign In'}
                  </button>
                </div>

                {/* Bottom Switcher Link matching Reference Image 1 */}
                <div className="text-center pt-2">
                  {mode === 'signup' ? (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('signin');
                        setStatusMessage(null);
                      }}
                      className="text-xs font-medium text-[#f43f5e] hover:text-[#e11d48] transition cursor-pointer"
                    >
                      I have an Account ?
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('signup');
                        setStatusMessage(null);
                      }}
                      className="text-xs font-medium text-[#f43f5e] hover:text-[#e11d48] transition cursor-pointer"
                    >
                      Don't have an Account ? Sign Up
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Social Icons & Contact Footer matching Reference Image 1 */}
            <div className="mt-6 flex flex-col items-center gap-3">
              {/* Social icons row */}
              <div className="flex items-center gap-4 text-slate-400">
                <button
                  type="button"
                  className="hover:text-blue-600 transition"
                  title="LinkedIn"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  className="hover:text-pink-600 transition"
                  title="Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  className="hover:text-blue-700 transition"
                  title="Facebook"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  className="hover:text-sky-500 transition"
                  title="Twitter"
                >
                  <Twitter className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  className="hover:text-red-600 transition"
                  title="Pinterest"
                >
                  <Pin className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Contact phone and email strip */}
              <div className="flex flex-wrap items-center justify-center gap-4 text-[10px] text-slate-400 font-mono">
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3 text-slate-400" />
                  959912**67
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3 h-3 text-slate-400" />
                  info@mydiscountedlabs.in
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

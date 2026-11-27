import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  Video,
  Download,
  Award,
  KeyRound,
  CheckCircle2,
  BookOpen,
  ArrowLeft,
  Menu,
  MoreHorizontal,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Users,
  ShieldCheck,
  Building,
  HelpCircle,
  MessageSquare,
} from 'lucide-react';
import hero3dImage from '../../assets/images/welcome_hero_3d_1789574655123.jpg';

interface WelcomePageProps {
  onGoToAuth: (mode?: 'signin' | 'signup') => void;
  onEnterPlatform: () => void;
  onOpenCodeModal: () => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({
  onGoToAuth,
  onEnterPlatform,
  onOpenCodeModal,
}) => {
  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactRole, setContactRole] = useState('student');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setContactName('');
      setContactEmail('');
      setContactSubject('');
      setContactMessage('');
    }, 1500);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      id="welcome-page-container"
      className="min-h-screen w-full bg-gradient-to-br from-[#77edd5] via-[#a8b8f8] to-[#e0e7ff] p-2 sm:p-5 lg:p-8 flex items-center justify-center font-sans antialiased text-slate-800 selection:bg-purple-500 selection:text-white overflow-x-hidden"
    >
      {/* Outer Centered Canvas matching Reference Image 2 */}
      <div
        id="welcome-canvas-card"
        className="w-full max-w-6xl bg-gradient-to-b from-[#b5f4e5]/90 via-[#dbeafe]/70 to-[#ffffff] rounded-2xl sm:rounded-3xl lg:rounded-[44px] shadow-[0_30px_90px_-20px_rgba(99,102,241,0.25)] border border-white/70 overflow-hidden backdrop-blur-md flex flex-col relative"
      >
        {/* Top Header Navigation matching Reference Image 2 */}
        <header className="w-full px-4 sm:px-8 lg:px-10 pt-4 sm:pt-7 pb-3 flex items-center justify-between gap-2 sm:gap-4 z-20 flex-wrap sm:flex-nowrap">
          {/* Left Brand Badge: Circle icon + "Featured" / "Taleem Hub" */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-400 flex items-center justify-center text-white shadow-md shadow-purple-500/30">
              <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base lg:text-lg font-bold text-slate-900 tracking-tight leading-none">
                Featured
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold text-indigo-700 uppercase tracking-wider">
                Taleem Hub
              </span>
            </div>
          </div>

          {/* Right Navigation Links & Action Button */}
          <nav className="flex items-center gap-2 sm:gap-4 lg:gap-6 flex-wrap justify-end">
            <button
              onClick={() => scrollToSection('about-section')}
              className="text-xs sm:text-sm font-medium text-slate-700 hover:text-slate-950 transition cursor-pointer px-1 py-1"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact-section')}
              className="text-xs sm:text-sm font-medium text-slate-700 hover:text-slate-950 transition cursor-pointer px-1 py-1"
            >
              Contact
            </button>
            <button
              onClick={() => onEnterPlatform()}
              className="text-xs sm:text-sm font-medium text-slate-700 hover:text-slate-950 transition hidden md:inline-block cursor-pointer px-1 py-1"
            >
              Ponags (Batches)
            </button>
            <button
              onClick={() => onOpenCodeModal()}
              className="text-xs sm:text-sm font-medium text-slate-700 hover:text-slate-950 transition hidden sm:inline-block cursor-pointer px-1 py-1"
            >
              Soiver (Join Code)
            </button>

            {/* Pill Action Button matching the "Collao" purple button in reference */}
            <button
              id="welcome-signin-nav-btn"
              onClick={() => onGoToAuth('signin')}
              className="bg-[#7c3aed] hover:bg-[#6d28d9] active:scale-95 text-white text-xs sm:text-sm font-semibold px-3.5 sm:px-6 py-1.5 sm:py-2.5 rounded-full shadow-md sm:shadow-lg shadow-purple-500/30 transition-all duration-200 cursor-pointer flex items-center gap-1.5 shrink-0"
            >
              <span>Collao</span>
              <span className="text-purple-200 text-xs hidden sm:inline">• Sign In</span>
            </button>
          </nav>
        </header>

        {/* Hero Section (Upper Half) */}
        <div className="px-4 sm:px-8 lg:px-12 pt-4 sm:pt-8 pb-6 sm:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
          {/* Left Hero Content */}
          <div className="lg:col-span-6 flex flex-col items-start text-center sm:text-left w-full">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight w-full">
              E-Learning
            </h1>
            <p className="mt-2 sm:mt-4 text-sm sm:text-xl font-medium text-slate-700 max-w-md mx-auto sm:mx-0">
              Beginner-to-Advanced Pathways
            </p>

            {/* CTA Buttons Row */}
            <div className="mt-5 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3.5 w-full sm:w-auto">
              {/* Primary "Conmerts" / "Get Started" Pill Button matching Reference 2 */}
              <button
                id="welcome-get-started-btn"
                onClick={() => onGoToAuth('signup')}
                className="bg-[#7c3aed] hover:bg-[#6d28d9] active:scale-95 text-white font-semibold text-xs sm:text-base px-6 sm:px-10 py-3 sm:py-3.5 rounded-full shadow-lg sm:shadow-xl shadow-purple-500/35 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
              >
                <span>Conmerts</span>
                <span className="text-purple-200 font-normal text-xs sm:text-sm">(Get Started)</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              {/* Enter Channel Code Modal Trigger */}
              <button
                id="welcome-channel-code-btn"
                onClick={onOpenCodeModal}
                className="bg-white/85 hover:bg-white text-indigo-700 font-semibold text-xs sm:text-sm px-5 sm:px-6 py-3 sm:py-3.5 rounded-full border border-indigo-200 shadow-xs transition hover:shadow-md cursor-pointer flex items-center justify-center gap-2 min-h-[44px]"
              >
                <KeyRound className="w-4 h-4 text-indigo-600" />
                <span>Enter Channel Code</span>
              </button>

              {/* Direct Demo Exploration */}
              <button
                id="welcome-explore-demo-btn"
                onClick={onEnterPlatform}
                className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-indigo-600 underline underline-offset-4 py-2 px-2 transition cursor-pointer text-center sm:text-left"
              >
                Explore Live Classroom Preview →
              </button>
            </div>
          </div>

          {/* Right 3D Visual Hero Composition matching Reference Image 2 */}
          <div className="lg:col-span-6 flex justify-center items-center relative py-4 sm:py-6 overflow-visible w-full">
            {/* Ambient Background Glow */}
            <div className="absolute w-56 h-56 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-tr from-[#93c5fd]/50 via-[#c084fc]/40 to-[#6ee7b7]/50 blur-2xl -z-10" />

            {/* 3D Circular Orbit Ring */}
            <div className="relative w-56 h-56 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center max-w-full">
              {/* Outer thin decorative orbital circle */}
              <div className="absolute inset-0 rounded-full border border-white/60 shadow-[0_0_20px_rgba(255,255,255,0.8)] pointer-events-none" />

              {/* Circular Student Portrait Orb */}
              <div className="w-48 h-48 sm:w-68 sm:h-68 md:w-72 md:h-72 rounded-full overflow-hidden shadow-2xl border-4 border-white/90 bg-gradient-to-b from-indigo-200 to-purple-300 relative group">
                <img
                  src={hero3dImage}
                  alt="Taleem Hub E-Learning Student"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating 3D Checkmark Pill (Top-Left) */}
              <div className="absolute top-1 sm:top-2 left-2 sm:left-10 bg-gradient-to-br from-[#c084fc] to-[#7c3aed] text-white p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl shadow-lg shadow-purple-500/40 transform -rotate-12 hover:rotate-0 transition duration-300 scale-90 sm:scale-100">
                <CheckCircle2 className="w-5 h-5 sm:w-7 sm:h-7 drop-shadow-xs" />
              </div>

              {/* Floating 3D Speech Bubble Chip (Bottom-Left) */}
              <div className="absolute bottom-4 sm:bottom-6 left-1 sm:left-6 bg-gradient-to-br from-[#fdba74] to-[#f97316] text-white p-2.5 sm:p-3 rounded-xl sm:rounded-2xl shadow-lg shadow-orange-500/30 transform rotate-12 hover:rotate-0 transition duration-300 scale-90 sm:scale-100">
                <Sparkles className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>

              {/* Floating 3D Lock/Key Chip (Top-Right) */}
              <div className="absolute top-3 sm:top-6 right-2 sm:right-8 bg-gradient-to-br from-[#6ee7b7] to-[#10b981] text-white p-2.5 sm:p-3 rounded-xl sm:rounded-2xl shadow-lg shadow-emerald-500/30 transform rotate-6 hover:rotate-0 transition duration-300 scale-90 sm:scale-100">
                <KeyRound className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>

              {/* Floating 3D Mini Profile Chip (Bottom-Right) */}
              <div className="absolute bottom-10 sm:bottom-14 -right-1 sm:right-2 bg-gradient-to-br from-[#f472b6] to-[#ec4899] text-white p-2 sm:p-2.5 rounded-full shadow-lg shadow-pink-500/30 scale-90 sm:scale-100">
                <Award className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>

              {/* Floating 3D Course Card ("Completed to advanced course") matching Reference Image 2 */}
              <div className="absolute -bottom-4 sm:-bottom-6 right-0 sm:right-6 bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-xl shadow-slate-900/10 border border-slate-100 max-w-[190px] sm:max-w-[210px] transform rotate-3 hover:rotate-0 transition duration-300 hidden sm:block">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 mb-1">
                  <span className="text-indigo-600">←</span>
                  <span className="line-clamp-1">Continued to course</span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full my-2 overflow-hidden">
                  <div className="bg-indigo-600 h-full w-3/4 rounded-full" />
                </div>
                <button
                  onClick={() => onGoToAuth('signin')}
                  className="w-full bg-[#7c3aed] text-white text-[11px] font-bold py-1.5 px-3 rounded-lg hover:bg-[#6d28d9] transition shadow-2xs"
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Organic Wave Divider Transition into Crisp White Section */}
        <div className="w-full overflow-hidden leading-none z-10 -mb-1">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="w-full h-10 sm:h-16 text-white fill-current"
          >
            <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,50 L1200,120 L0,120 Z" />
          </svg>
        </div>

        {/* Lower Section (Matching "Featured Teperitiss" & Cards in Reference 2) */}
        <div className="bg-white px-4 sm:px-8 lg:px-12 pt-4 pb-8 sm:pb-12 z-20">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-4 sm:mb-8 flex-wrap gap-2">
            <h2 className="text-lg sm:text-2xl font-bold text-slate-900 tracking-tight">
              Featured Teperitiss
            </h2>
            <button
              onClick={() => onEnterPlatform()}
              className="text-xs sm:text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition cursor-pointer py-1"
            >
              <span>View All Batches</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Feature Grid & Visual Cards Container */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
            {/* Left Photo Card: Smiling Students in Purple Border Frame */}
            <div className="lg:col-span-4 flex justify-center lg:justify-start w-full">
              <div className="w-full max-w-sm rounded-[24px] sm:rounded-[28px] p-2 bg-gradient-to-br from-indigo-200 via-purple-100 to-indigo-300 shadow-md">
                <div className="rounded-[18px] sm:rounded-[22px] overflow-hidden aspect-4/3 bg-slate-100 relative group">
                  <img
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&auto=format&fit=crop&q=80"
                    alt="Students Learning at Taleem Hub"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent flex items-end p-3 sm:p-4">
                    <span className="text-white text-xs font-semibold">
                      Private Academy & Tuition Hub
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Center 4 Feature Cards matching Reference Image 2 */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5 w-full">
              {/* Card 1: Beginner & Course */}
              <div className="bg-slate-50/80 hover:bg-indigo-50/50 p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-2xs transition hover:shadow-sm cursor-pointer group">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
                    Beginner & Course
                  </h3>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed pl-10.5">
                  Structured curriculum & syllabus for every class grade.
                </p>
              </div>

              {/* Card 2: Live Support */}
              <div className="bg-slate-50/80 hover:bg-purple-50/50 p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-2xs transition hover:shadow-sm cursor-pointer group">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 group-hover:bg-purple-600 group-hover:text-white transition">
                    <Video className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
                    Live Support
                  </h3>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed pl-10.5">
                  Real-time interactive classes and Google Meet sessions.
                </p>
              </div>

              {/* Card 3: Downloadable */}
              <div className="bg-slate-50/80 hover:bg-emerald-50/50 p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-2xs transition hover:shadow-sm cursor-pointer group">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition">
                    <Download className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
                    Downloadable
                  </h3>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed pl-10.5">
                  Downloadable course notes, PDF worksheets & guides.
                </p>
              </div>

              {/* Card 4: Wahrsos / Results */}
              <div className="bg-slate-50/80 hover:bg-rose-50/50 p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-2xs transition hover:shadow-sm cursor-pointer group">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 group-hover:bg-rose-600 group-hover:text-white transition">
                    <Award className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
                    Wahrsos
                  </h3>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed pl-10.5">
                  Attendance logs, test results, and gradebook tracking.
                </p>
              </div>
            </div>

            {/* Right Mobile Phone App Mockups matching Reference Image 2 */}
            <div className="lg:col-span-3 flex justify-center relative pt-2 sm:pt-0 w-full overflow-hidden sm:overflow-visible">
              {/* Turquoise Floating App Mockup (Gouvich / Course Conte) */}
              <div className="w-44 sm:w-48 bg-[#6ee7b7] text-slate-900 p-4 rounded-2xl shadow-xl border border-emerald-300/60 transform rotate-1 sm:rotate-2 hover:rotate-0 transition duration-300 z-10">
                <div className="flex items-center justify-between text-slate-800 mb-3">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <Menu className="w-3.5 h-3.5" />
                </div>
                <h4 className="font-bold text-xs sm:text-sm leading-tight text-slate-900">
                  Gouvich
                </h4>
                <p className="text-[10px] text-slate-700 leading-snug mt-0.5">
                  Legislism Course Conte
                </p>
                <div className="mt-4">
                  <button
                    onClick={() => onGoToAuth('signin')}
                    className="w-full bg-[#7c3aed] text-white text-[10px] font-bold py-1.5 rounded-lg shadow-2xs cursor-pointer active:scale-95"
                  >
                    Continue
                  </button>
                </div>
                <div className="flex justify-center gap-1 mt-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800/60" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800/30" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800/30" />
                </div>
              </div>

              {/* White Back Phone Mockup */}
              <div className="w-40 sm:w-44 bg-white p-3 rounded-2xl shadow-lg border border-slate-200 absolute right-2 -bottom-2 -rotate-6 hidden sm:block">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] font-bold text-slate-400">9:41</span>
                  <div className="w-3 h-1.5 bg-slate-300 rounded-xs" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-[10px] font-bold">
                    TH
                  </div>
                  <span className="text-[10px] font-bold text-slate-800">Taleem Hub</span>
                </div>
                <div className="bg-slate-100 p-2 rounded-xl text-[9px] text-slate-600 mb-1.5">
                  Interactive Batch 01
                </div>
                <div className="w-full bg-purple-600 text-white text-[9px] font-semibold py-1 rounded text-center">
                  Live Meeting
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            ABOUT SECTION
            ======================================================== */}
        <section
          id="about-section"
          className="w-full px-4 sm:px-8 lg:px-12 py-10 sm:py-16 bg-gradient-to-b from-white via-slate-50/70 to-indigo-50/40 border-t border-slate-100 relative z-10"
        >
          <div className="max-w-5xl mx-auto">
            {/* Section Eyebrow & Title */}
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-14">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700 border border-purple-200/70">
                <Sparkles className="w-3.5 h-3.5" />
                <span>About Taleem Hub</span>
              </span>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
                Modernizing Tuition, Academies & Collaborative Learning
              </h2>
              <p className="text-xs sm:text-base text-slate-600 mt-2.5 sm:mt-3 leading-relaxed">
                Taleem Hub is an all-in-one digital academic ecosystem designed specifically for private tutors, coaching centers, and schools. We connect educators, learners, and parents into a single, structured learning space.
              </p>
            </div>

            {/* 3 Core Pillars: Teacher, Student, Parent */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-8 sm:mb-12">
              {/* Pillar 1: Teachers */}
              <div className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-md transition group">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition">
                  <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                  For Teachers & Academies
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Publish class notices, organize curriculum resources, assign homework with deadlines, and grade student submissions with personalized feedback.
                </p>
                <div className="space-y-1.5 text-xs text-slate-700 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                    <span>Private batch channel codes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                    <span>Instant homework grading & marks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                    <span>Daily attendance registry</span>
                  </div>
                </div>
              </div>

              {/* Pillar 2: Students */}
              <div className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-md transition group">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition">
                  <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                  For Students
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Access chapter worksheets, submit assignments before deadlines, check test results, and stay notified on class schedule shifts.
                </p>
                <div className="space-y-1.5 text-xs text-slate-700 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Digital homework submission</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Interactive test results & rank</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Curated downloadable notes</span>
                  </div>
                </div>
              </div>

              {/* Pillar 3: Parents */}
              <div className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-md transition group">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                  For Parents
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Enjoy 100% transparency with real-time notifications on daily attendance, test scorecard releases, and teacher remarks.
                </p>
                <div className="space-y-1.5 text-xs text-slate-700 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0" />
                    <span>Attendance alert updates</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0" />
                    <span>Parent-teacher transparency</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0" />
                    <span>Comprehensive performance timeline</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Impact Metric Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-purple-900 to-indigo-900 text-white shadow-lg">
              <div className="text-center p-2">
                <p className="text-2xl sm:text-3xl font-extrabold text-purple-300">450+</p>
                <p className="text-[11px] sm:text-xs text-slate-200 font-medium mt-1">Active Batches</p>
              </div>
              <div className="text-center p-2">
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-300">15,000+</p>
                <p className="text-[11px] sm:text-xs text-slate-200 font-medium mt-1">Graded Assignments</p>
              </div>
              <div className="text-center p-2">
                <p className="text-2xl sm:text-3xl font-extrabold text-sky-300">99.4%</p>
                <p className="text-[11px] sm:text-xs text-slate-200 font-medium mt-1">Attendance Accuracy</p>
              </div>
              <div className="text-center p-2">
                <p className="text-2xl sm:text-3xl font-extrabold text-amber-300">100%</p>
                <p className="text-[11px] sm:text-xs text-slate-200 font-medium mt-1">Secure & Private</p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            CONTACT SECTION
            ======================================================== */}
        <section
          id="contact-section"
          className="w-full px-4 sm:px-8 lg:px-12 py-10 sm:py-16 bg-white border-t border-slate-100 relative z-10"
        >
          <div className="max-w-5xl mx-auto">
            {/* Section Eyebrow & Title */}
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700 border border-indigo-200/70">
                <Mail className="w-3.5 h-3.5" />
                <span>Get In Touch</span>
              </span>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
                We're Here to Support Your Academy Journey
              </h2>
              <p className="text-xs sm:text-base text-slate-600 mt-2">
                Need help onboarding your tuition center, joining a private channel, or setting up accounts? Send us a note or call directly.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              {/* Left Column: Contact Information Cards */}
              <div className="lg:col-span-5 space-y-3.5 sm:space-y-4 w-full">
                {/* Phone Card */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">Phone & WhatsApp</h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">Mon–Sat: 8:00 AM – 8:00 PM</p>
                    <a
                      href="tel:+923001234567"
                      className="inline-block text-xs font-semibold text-indigo-600 hover:text-indigo-800 mt-1"
                    >
                      +92 (300) 123-4567
                    </a>
                  </div>
                </div>

                {/* Email Card */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">Email Inquiries</h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">Responses within 24 hours</p>
                    <a
                      href="mailto:support@taleemhub.edu"
                      className="inline-block text-xs font-semibold text-indigo-600 hover:text-indigo-800 mt-1"
                    >
                      support@taleemhub.edu
                    </a>
                  </div>
                </div>

                {/* Campus Address Card */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">Campus Headquarters</h4>
                    <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-relaxed">
                      42 Education Boulevard, Academic Center Phase II, Lahore / Islamabad
                    </p>
                  </div>
                </div>

                {/* Direct Action Chips */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 border border-indigo-100">
                  <h4 className="text-xs font-bold text-indigo-900 mb-2 uppercase tracking-wide">
                    Quick Actions
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => onOpenCodeModal()}
                      className="text-xs bg-white hover:bg-indigo-600 hover:text-white text-slate-700 px-3 py-2 rounded-xl border border-slate-200 shadow-2xs font-medium transition cursor-pointer min-h-[40px] flex items-center"
                    >
                      Enter Join Code
                    </button>
                    <button
                      onClick={() => onGoToAuth('signin')}
                      className="text-xs bg-white hover:bg-purple-600 hover:text-white text-slate-700 px-3 py-2 rounded-xl border border-slate-200 shadow-2xs font-medium transition cursor-pointer min-h-[40px] flex items-center"
                    >
                      Sign In to Batch
                    </button>
                    <button
                      onClick={() => onEnterPlatform()}
                      className="text-xs bg-white hover:bg-emerald-600 hover:text-white text-slate-700 px-3 py-2 rounded-xl border border-slate-200 shadow-2xs font-medium transition cursor-pointer min-h-[40px] flex items-center"
                    >
                      Explore Live Demo
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Contact Message Form */}
              <div className="lg:col-span-7 bg-slate-50/70 p-4 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200 w-full">
                <h3 className="text-sm sm:text-lg font-bold text-slate-900 mb-1">
                  Send Us a Direct Message
                </h3>
                <p className="text-xs text-slate-500 mb-5 sm:mb-6">
                  Fill in your details below and our academic support team will follow up promptly.
                </p>

                {isSubmitted ? (
                  <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-sm font-bold text-emerald-900">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-xs text-emerald-700 max-w-sm mx-auto">
                      Thank you for contacting Taleem Hub. Our coordinators have received your inquiry and will reach out via email shortly.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-3 inline-block text-xs font-semibold text-emerald-800 underline cursor-pointer py-1"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-3.5 sm:space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Your Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={e => setContactName(e.target.value)}
                          placeholder="e.g. Ayesha Khan"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[44px]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Email Address <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={contactEmail}
                          onChange={e => setContactEmail(e.target.value)}
                          placeholder="ayesha@example.com"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[44px]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          I am a:
                        </label>
                        <select
                          value={contactRole}
                          onChange={e => setContactRole(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[44px]"
                        >
                          <option value="student">Student / Learner</option>
                          <option value="teacher">Teacher / Private Tutor</option>
                          <option value="parent">Parent / Guardian</option>
                          <option value="admin">Academy Owner / Administrator</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Subject
                        </label>
                        <input
                          type="text"
                          value={contactSubject}
                          onChange={e => setContactSubject(e.target.value)}
                          placeholder="e.g. Setting up a new Physics batch"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[44px]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Message <span className="text-rose-500">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={contactMessage}
                        onChange={e => setContactMessage(e.target.value)}
                        placeholder="How can we help your tuition center or classroom?"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none min-h-[100px]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-7 py-3 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 active:scale-95 text-white text-xs font-bold shadow-md shadow-indigo-200 transition flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Footer Section */}
        <footer className="w-full px-4 sm:px-8 lg:px-12 py-6 sm:py-8 bg-slate-900 text-slate-400 text-xs border-t border-slate-800 relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-xs">
              TH
            </div>
            <div>
              <p className="font-bold text-slate-200 text-sm">Taleem Hub Academy</p>
              <p className="text-[11px] text-slate-400">Collaborative Education Platform</p>
            </div>
          </div>

          <div className="flex items-center flex-wrap justify-center gap-4 sm:gap-6 text-slate-400 text-xs">
            <button
              onClick={() => scrollToSection('about-section')}
              className="hover:text-white transition cursor-pointer py-1"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact-section')}
              className="hover:text-white transition cursor-pointer py-1"
            >
              Contact
            </button>
            <button
              onClick={() => onOpenCodeModal()}
              className="hover:text-white transition cursor-pointer py-1"
            >
              Join Code
            </button>
            <button
              onClick={() => onGoToAuth('signin')}
              className="hover:text-purple-400 font-semibold transition cursor-pointer py-1"
            >
              Sign In
            </button>
          </div>

          <div className="text-[11px] text-slate-500">
            © {new Date().getFullYear()} Taleem Hub. All rights reserved.
          </div>
        </footer>

        {/* Bottom Corner Tag: "1033" from reference image */}
        <div className="absolute bottom-2 right-4 text-[11px] font-mono text-slate-400 font-bold tracking-wider z-20">
          1033
        </div>
      </div>
    </div>
  );
};

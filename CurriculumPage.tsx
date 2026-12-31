import React, { useState, useEffect } from 'react';
import { ArrowLeft, ChevronDown, BookOpen, Target, X, CheckCircle2, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { PORTAL_ENDPOINTS } from './config/endpoints';

const curriculumData = [
  {
    number: "Module 1",
    title: "Foundations: Speaking the Language of Value",
    focus: "Translating raw IT activity into decision-grade KPIs using proven frameworks, clear ownership, and business outcomes."
  },
  {
    number: "Module 2",
    title: "Statistics Fundamentals: Beyond the Average",
    focus: "Exposing hidden SLA risk by replacing misleading averages with medians, percentiles, spread, skew, and complexity-aware MTTR."
  },
  {
    number: "Module 3",
    title: "Probability & Statistical Interpretation",
    focus: "Separating random operational noise from systemic risk using probability distributions, confidence intervals, and AI alert calibration."
  },
  {
    number: "Module 4",
    title: "Service Operations Metrics: Frontline Flow & Experience",
    focus: "Closing the gap between green technical SLAs and lived customer experience across incident flow, backlogs, churn, and unit costs."
  },
  {
    number: "Module 5",
    title: "Stability, Change & Proactivity",
    focus: "Balancing deployment speed with operational resilience through DORA metrics, error budgets, root-cause elimination, and AI safety guardrails."
  },
  {
    number: "Module 6",
    title: "Financial Alignment & ROI",
    focus: "Translating downtime, TCO icebergs, profitability metrics, and cloud unit economics into CFO-grade business cases and payback models."
  },
  {
    number: "Module 7",
    title: "Team Performance & Governance",
    focus: "Building sustainable utilization, Goodhart-proof scorecards, clean escalation packets, and safe human-in-the-loop AI decision rights."
  },
  {
    number: "Module 8",
    title: "Dashboards & Data Storytelling",
    focus: "Replacing cluttered activity walls with honest, role-based executive views powered by one clean data model and grounded AI summaries."
  },
  {
    number: "Module 9",
    title: "Implementation: 90-Day Roadmap & Capstone",
    focus: "Executing a phased Crawl, Walk, Run rollout backed by a single KPI registry, responsible forecasting, and a winning data culture."
  }
];

export const CurriculumPage = ({ onBack, onEnroll }: { onBack: () => void, onEnroll?: () => void }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Newsletter Modal State
  const [showNewsletterModal, setShowNewsletterModal] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterRole, setNewsletterRole] = useState('practitioner');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowNewsletterModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#ff4d4d] selection:text-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 h-20">
        <div className="max-w-4xl mx-auto px-6 h-full flex items-center justify-between">
          <button 
            onClick={onBack}
            className="group flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-[#ff4d4d] transition-colors"
          >
            <div className="p-2 bg-slate-100 rounded-full group-hover:bg-[#ff4d4d]/10 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            Back to Main Page
          </button>
          <div className="flex items-center gap-2.5 font-black text-lg tracking-tight hidden sm:flex">
            <BrandLogo className="w-5 h-5 text-[#ff3b4e]" glow={false} />
            <span className="text-slate-900"><span className="text-[#ff3b4e]">IT</span> OUTCOMES</span>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-16 text-center">
          <div className="inline-block px-3 py-1 bg-[#ff4d4d]/10 text-[#ff4d4d] rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            COMING SOON!
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
            ITSM Metrics & KPIs:<br/>Training Module Curriculum
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
             A rigorous, step-by-step framework designed to transform how you measure, report, and improve IT service delivery.
          </p>
        </div>

        <div className="space-y-4">
          {curriculumData.map((module, index) => (
            <div 
              key={index}
              className={`bg-white rounded-xl border transition-all duration-300 overflow-hidden ${
                openIndex === index 
                  ? 'border-[#ff4d4d] shadow-lg shadow-[#ff4d4d]/5 ring-1 ring-[#ff4d4d]' 
                  : 'border-slate-200 hover:border-[#ff4d4d]/50'
              }`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    openIndex === index ? 'bg-[#ff4d4d] text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`font-bold text-lg ${openIndex === index ? 'text-[#ff4d4d]' : 'text-slate-900'}`}>
                      {module.number}
                    </h3>
                    <p className="text-slate-500 text-sm font-medium">
                      {module.title}
                    </p>
                  </div>
                </div>
                <div className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                   <ChevronDown className="w-5 h-5 text-slate-400" />
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-8 pt-2 ml-14 border-t border-slate-50">
                       <div className="flex gap-3">
                         <Target className="w-5 h-5 text-[#ff4d4d] shrink-0 mt-1" />
                         <div>
                           <span className="font-bold text-slate-900 block mb-2">Module Focus</span>
                           <p className="text-slate-600 leading-relaxed">
                             {module.focus}
                           </p>
                         </div>
                       </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-slate-900 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#ff4d4d]/20 via-transparent to-transparent"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-4">Ready to master these metrics?</h3>
            <p className="text-slate-400 mb-8 max-w-lg mx-auto">
              Sign up for the Output to Outcomes weekly newsletter and be the first to know when the course becomes available for enrollment
            </p>
            <button 
              id="curriculum-enroll-now-btn"
              onClick={() => setShowNewsletterModal(true)}
              data-endpoint={PORTAL_ENDPOINTS.buyCourse(61)}
              className="bg-[#ff4d4d] hover:bg-[#ff3333] text-white px-8 py-3.5 rounded-lg font-bold transition-all shadow-lg shadow-[#ff4d4d]/25 uppercase font-mono tracking-wider text-sm inline-flex items-center gap-2"
            >
              SIGN UP!
            </button>
          </div>
        </div>
      </main>

      {/* Modal: Weekly 'Outcomes over Output' Newsletter Signup */}
      <AnimatePresence>
        {showNewsletterModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNewsletterModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
            />
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="relative w-full max-w-lg bg-[#0f172a] border border-[#ff4d4d]/50 rounded-xl p-8 z-10 shadow-2xl font-mono text-xs text-white"
            >
              <button 
                id="close-curriculum-newsletter-modal-btn"
                onClick={() => setShowNewsletterModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-1"
                aria-label="Close Newsletter Modal"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-[#ff4d4d] font-bold uppercase tracking-wider block mb-1">
                WEEKLY EXECUTIVE BRIEFING
              </span>
              <h3 className="text-xl font-bold text-white mb-2 font-sans">
                Outcomes over Output
              </h3>
              <p className="text-slate-400 text-xs mb-6 font-light font-sans">
                Join IT leaders and senior service delivery practitioners. Delivered every Tuesday morning by Pavel Guarisma: practical statistical models, debunking KPI theater, and board-ready metric frameworks.
              </p>

              {newsletterSubmitted ? (
                <div className="p-6 bg-emerald-500/10 border border-emerald-500/30 rounded text-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <h4 className="text-sm font-bold text-white mb-1">You're Subscribed!</h4>
                  <p className="text-slate-300 text-[11px] mb-4">
                    Confirmation sent to <span className="text-white font-bold">{newsletterEmail}</span>. You will be the first to know when the course becomes available for enrollment.
                  </p>
                  <button
                    onClick={() => setShowNewsletterModal(false)}
                    className="px-5 py-2 bg-[#ff4d4d] hover:bg-[#ff3333] text-white font-bold rounded text-xs transition-colors"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                  <div>
                    <label className="block text-slate-300 mb-1 text-[11px]">Work Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="w-full bg-[#162033] border border-slate-700 rounded px-3.5 py-2.5 text-white placeholder:text-slate-500 focus:border-[#ff4d4d] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-1 text-[11px]">Your Role Category *</label>
                    <select
                      value={newsletterRole}
                      onChange={(e) => setNewsletterRole(e.target.value)}
                      className="w-full bg-[#162033] border border-slate-700 rounded px-3.5 py-2.5 text-slate-200 focus:border-[#ff4d4d] focus:outline-none"
                    >
                      <option value="practitioner">Senior Practitioner / Desk Lead</option>
                      <option value="manager">Service Delivery Manager / Director</option>
                      <option value="executive">CIO / VP / IT Executive</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#ff4d4d] hover:bg-[#ff3333] text-white font-bold uppercase tracking-wider rounded transition-colors shadow-lg shadow-[#ff4d4d]/20 mt-2 flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Subscribe to 'Outcomes over Output' -&gt;
                  </button>

                  <div className="text-[10px] text-slate-500 text-center">
                    Instant delivery via Brevo. Zero spam. 1-click unsubscribe.
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
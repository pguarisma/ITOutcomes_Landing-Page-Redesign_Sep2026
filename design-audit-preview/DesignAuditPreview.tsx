import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Loader2,
  Mail,
  Play,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from '../BrandLogo';
import { PORTAL_ENDPOINTS } from '../config/endpoints';
import { subscribeToNewsletter } from '../services/newsletterService';
import { CurriculumPage } from '../CurriculumPage';
import { BusinessKPIsPage } from '../BusinessKPIsPage';
import { ContactPage } from '../ContactPage';
import { InlineCeiCalculator } from './InlineCeiCalculator';
import './preview.css';

type PreviewSubView = 'preview' | 'curriculum' | 'business-kpis' | 'contact';
type RoleTab = 'practitioner' | 'manager' | 'executive';

const FEATURED_VIDEOS = [
  { id: '7cwSOIGMvac', title: 'Stop Using Fixed Averages for Dynamic Data' },
  { id: 'mb6u9aHpOG0', title: 'False Resolution Rates of AI Agents' },
  { id: '0nP4tn0JsQc', title: 'XLA: Customer Effort Index' },
];

const DIAGNOSIS_CARDS = [
  {
    title: 'Data-Rich, Insight-Poor',
    pain: "You export thousands of rows into Excel or PowerBI every month. But when your VP asks 'What should we change on Monday morning?', the room goes silent. Dashboards track volume, but cannot expose true operational bottlenecks.",
    fix: 'Shift from counting tickets to analyzing cycle-time flow and arrival distributions.',
  },
  {
    title: 'KPI Theater',
    pain: 'Monthly service reviews are ceremonial. The SLA dashboard shows 98% green compliance, but users complain directly to the CIO about system instability. Everyone nods, reports are filed, and nothing gets fixed.',
    fix: 'Implement Experience Level Agreements (XLAs) that measure business impact instead of ticket closure timestamps.',
  },
  {
    title: 'Two Languages, Zero Alignment',
    pain: 'Engineers speak in exceptions, sub-tasks, and server thresholds. Executives speak in operational risk, headcount capacity, and budget ROI. When you request headcount with ticket volume, leadership sees overhead.',
    fix: 'Build role-based dashboards that translate MTTR directly into lost business hours and dollar impacts.',
  },
  {
    title: 'Forgetting Customer/User Experience',
    pain: 'An SLA is a contract; an XLA is a commitment. Measuring binary SLA attainment fails because it does not take into account the true user experience. The ticket journey includes many points of friction: reassignments, false AI deflection rates, and ticket reopenings that increase the effort the customer has to put in resolving their issue and decrease overall satisfaction.',
    fix: 'Adopt XLAs and metrics that incorporate a quantifiable measure of customer satisfaction and desired outcome goals.',
  },
];

const OPERATING_PILLARS = [
  {
    title: 'Bedrock — The Analytical Foundation',
    accentColor: 'text-emerald-400',
    accentRule: 'bg-emerald-400',
    summary:
      'The math that keeps your reporting honest. If your baseline numbers are flawed, every dashboard and SLA report is just wishful thinking.',
    skills:
      'Ditch misleading averages for realistic percentiles (like P80/P95), measure genuine business outcomes instead of vanity metrics, and catch the chronic issues hiding in your numbers.',
    outcome:
      'Clean, trustworthy data that easily holds up when leadership starts asking tough questions.',
  },
  {
    title: 'Engine — Frontline Execution',
    accentColor: 'text-[#ff4d4d]',
    accentRule: 'bg-[#ff4d4d]',
    summary:
      'Practical metrics for the daily grind. Giving team leads and frontline staff a clear look at ticket flow, queue health, and real operational costs.',
    skills:
      'Clear queue burn-down pacing, tracking for AI agent deflection, smart change-risk checks, and true cost calculations for every ticket type.',
    outcome:
      'Relevant business KPIs that avoid vanity metrics, predictable backlogs, and hard proof to justify your staffing levels.',
  },
  {
    title: 'Flywheel — Strategic Optimization',
    accentColor: 'text-indigo-400',
    accentRule: 'bg-indigo-400',
    summary:
      'Connecting everyday operations to leadership decisions. Turning daily ticket data into great user experiences, protected teams, and secured funding.',
    skills:
      'Experience Level Agreements (XLAs) that measure user happiness, workload metrics that keep your team from burning out, and one-page executive dashboards that answer "so what?"',
    outcome:
      'Clear executive buy-in, approved budgets, and a team that stays supported.',
  },
];

const ROLE_BENEFITS: Record<
  RoleTab,
  {
    label: string;
    headline: string;
    items: { title: string; detail: string }[];
  }
> = {
  practitioner: {
    label: 'Practitioners & Leads',
    headline: "Stop manual spreadsheet cleanup and defend your team's capacity.",
    items: [
      {
        title: 'Filter Out Alarm Fatigue',
        detail:
          'Eliminate low-value tickets from your daily triage so engineers focus on critical defects.',
      },
      {
        title: 'Ditch Excel Manual Labor',
        detail:
          'Save 8 to 15 hours every month with pre-built formulas that ingest raw CSV exports in seconds.',
      },
      {
        title: 'Defend Queuing Limits',
        detail:
          'Show leadership mathematically why sudden incident bursts cause multi-day ticket backlog spikes.',
      },
    ],
  },
  manager: {
    label: 'IT Managers & Directors',
    headline: 'Turn green SLA dashboards into boardroom-credible business cases.',
    items: [
      {
        title: 'Fix Customer Disconnects',
        detail:
          'Replace defensive SLA reviews with sentiment and availability metrics business leaders care about.',
      },
      {
        title: 'Defensible Capacity Modeling',
        detail:
          'Present queuing curves that demonstrate the exact business cost of operating under-staffed.',
      },
      {
        title: 'Stop KPI Theater',
        detail:
          'Transform monthly meetings into actionable planning sessions focused on continuous improvement.',
      },
    ],
  },
  executive: {
    label: 'CIOs & VPs',
    headline: 'Achieve operational predictability and eliminate vanity metric noise.',
    items: [
      {
        title: 'Quantify Downtime Cost',
        detail:
          'Tie application outages directly to payroll drag and customer transaction loss.',
      },
      {
        title: 'Identify Chronic Fragility',
        detail:
          'Spot recurring defects hidden behind passing monthly SLA reports before they escalate.',
      },
      {
        title: 'Clear Capital Allocation',
        detail:
          'Make confident technology investment decisions grounded in clean operational statistics.',
      },
    ],
  },
};

export function DesignAuditPreview() {
  const isMobileFrame =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('mobile') === '1';

  const [subView, setSubView] = useState<PreviewSubView>('preview');
  const [scrolled, setScrolled] = useState(false);

  // Hero dashboard view toggle: Executive vs. Practitioner
  const [dashboardView, setDashboardView] = useState<'executive' | 'practitioner'>('executive');

  // Role tab state
  const [activeRoleTab, setActiveRoleTab] = useState<RoleTab>('manager');

  // Video Lightbox State
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState('eUp-xynIdLk');
  const [activeVideoTitle, setActiveVideoTitle] = useState('IT Outcomes QuickStart Course');

  // Inline Newsletter State
  const [inlineEmail, setInlineEmail] = useState('');
  const [inlineLoading, setInlineLoading] = useState(false);
  const [inlineError, setInlineError] = useState<string | null>(null);
  const [inlineSubmitted, setInlineSubmitted] = useState(false);

  // Newsletter Modal State
  const [showNewsletterModal, setShowNewsletterModal] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterRole, setNewsletterRole] = useState('manager');
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  // Enforce noindex, nofollow meta tag and isolated title
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'IT Outcomes | Design Audit Preview';

    let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const existed = Boolean(robotsMeta);
    const previousContent = robotsMeta?.getAttribute('content') ?? null;

    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, nofollow');

    return () => {
      document.title = previousTitle;
      if (robotsMeta) {
        if (!existed) {
          robotsMeta.remove();
        } else if (previousContent !== null) {
          robotsMeta.setAttribute('content', previousContent);
        }
      }
    };
  }, []);

  // Scroll listener for clean header surface separation
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape key closes open modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowVideoModal(false);
        handleCloseNewsletterModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openVideoModal = (
    videoId: string = 'eUp-xynIdLk',
    title: string = 'IT Outcomes 1-Hour QuickStart Course'
  ) => {
    setActiveVideoId(videoId);
    setActiveVideoTitle(title);
    setShowVideoModal(true);
  };

  const handleCloseNewsletterModal = () => {
    setShowNewsletterModal(false);
    setNewsletterSubmitted(false);
    setNewsletterLoading(false);
    setNewsletterEmail('');
    setNewsletterError(null);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNewsletterNavClick = () => {
    const el = document.getElementById('dap-newsletter-band');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const input = document.getElementById('dap-inline-email');
      if (input) {
        setTimeout(() => {
          try {
            input.focus({ preventScroll: true });
          } catch {
            input.focus();
          }
        }, 500);
      }
    } else {
      setShowNewsletterModal(true);
    }
  };

  const handleInlineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlineEmail || inlineLoading) return;
    setInlineLoading(true);
    setInlineError(null);
    try {
      await subscribeToNewsletter({
        email: inlineEmail.trim(),
        source: 'inline_callout',
      });
      setInlineSubmitted(true);
    } catch (err: any) {
      setInlineError(
        err?.message || 'Subscription failed. Please check your email and try again.'
      );
    } finally {
      setInlineLoading(false);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || newsletterLoading) return;
    setNewsletterLoading(true);
    setNewsletterError(null);
    try {
      await subscribeToNewsletter({
        email: newsletterEmail.trim(),
        role: newsletterRole,
        source: 'modal',
      });
      setNewsletterSubmitted(true);
    } catch (err: any) {
      setNewsletterError(
        err?.message || 'Subscription failed. Please check your email and try again.'
      );
    } finally {
      setNewsletterLoading(false);
    }
  };

  const goToEnroll = () => {
    window.location.href = PORTAL_ENDPOINTS.buyCourse(61);
  };

  if (isMobileFrame) {
    return (
      <div className="dap-root min-h-screen bg-[#060a12] flex flex-col items-center justify-center p-4 sm:p-6 gap-4">
        <div className="flex items-center justify-between w-full max-w-[410px]">
          <span className="dap-sm font-semibold text-slate-200 dap-tabular">
            Mobile Preview (390 × 844)
          </span>
          <a
            href="/design-audit-preview"
            className="dap-sm font-medium text-[#ff4d4d] hover:text-white transition-colors"
          >
            Back to desktop view
          </a>
        </div>

        <div className="w-[410px] max-w-full rounded-[40px] border-[10px] border-slate-800 bg-[#0f172a] shadow-2xl shadow-black/70 overflow-hidden">
          <iframe
            src="/design-audit-preview"
            title="IT Outcomes Mobile Preview (390x844)"
            className="w-[390px] h-[844px] max-h-[calc(100vh-110px)] border-0 block mx-auto"
          />
        </div>
      </div>
    );
  }

  if (subView === 'curriculum') {
    return <CurriculumPage onBack={() => setSubView('preview')} onEnroll={goToEnroll} />;
  }

  if (subView === 'business-kpis') {
    return <BusinessKPIsPage onBack={() => setSubView('preview')} onEnroll={goToEnroll} />;
  }

  if (subView === 'contact') {
    return <ContactPage onBack={() => setSubView('preview')} />;
  }

  const currentRole = ROLE_BENEFITS[activeRoleTab];

  return (
    <div className="dap-root min-h-screen antialiased selection:bg-[#ff4d4d] selection:text-white">
      {/* =================================================================== */}
      {/* HEADER: Single-line compact nav, borderless at y=0, clean on scroll */}
      {/* =================================================================== */}
      <header
        className={`sticky top-0 z-40 transition-[background-color,border-color] duration-200 ${
          scrolled
            ? 'bg-[#0f172a]/95 backdrop-blur-md border-b border-slate-800'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer text-left shrink-0"
          >
            <BrandLogo className="w-7 h-7 sm:w-9 sm:h-9 text-[#ff3b4e]" glow={true} />
            <span className="font-black text-lg sm:text-2xl tracking-tight leading-none whitespace-nowrap">
              <span className="text-[#ff3b4e]">IT</span>{' '}
              <span className="text-white">OUTCOMES</span>
            </span>
          </button>

          <nav className="flex items-center gap-3.5 sm:gap-7 shrink-0" aria-label="Primary navigation">
            <button
              type="button"
              onClick={handleNewsletterNavClick}
              className="dap-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Newsletter
            </button>
            <button
              type="button"
              onClick={() => scrollTo('dap-cei-calculator')}
              className="hidden sm:inline-block dap-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              CEI Calculator
            </button>
            <button
              type="button"
              onClick={() => scrollTo('dap-offer-suite')}
              className="px-3 py-1.5 sm:px-4 sm:py-2 bg-[#ff4d4d] hover:bg-[#ff3333] text-white rounded-lg dap-sm font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              Courses
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </nav>
        </div>
      </header>

      <main>
        {/* ================================================================= */}
        {/* SECTION 1: HERO & STATIC EXECUTIVE DASHBOARD PREVIEW              */}
        {/* ================================================================= */}
        <section className="relative pt-10 pb-20 sm:pt-16 sm:pb-24 border-b border-slate-800 overflow-hidden">
          {/* Subtle architectural grid backdrop bleeding from top */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(#ff4d4d 1px, transparent 1px), linear-gradient(90deg, #ff4d4d 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[340px] bg-[#ff4d4d]/10 blur-[140px] rounded-full pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            {/* Monumental Centered Opening Copy */}
            <div className="max-w-4xl mx-auto text-center">
              <h1
                className="font-black text-white tracking-tight leading-[1.04]"
                style={{ fontSize: 'clamp(2.5rem, 5.4vw, 4.5rem)' }}
              >
                You are measuring everything.{' '}
                <span className="text-[#ff4d4d] block mt-1">
                  But improving nothing.
                </span>
              </h1>

              {/* 22 words (<= 25 words) */}
              <p className="dap-body text-slate-300 max-w-2xl mx-auto mt-6">
                Stop performing <strong className="font-semibold text-white">KPI theater</strong>.
                Turn raw ticket telemetry into defensible, executive-ready insights that justify
                investments, remove operational friction, and protect customer experience.
              </p>

              {/* Single Primary CTA + Subtle Secondary Text Link */}
              <div className="mt-8 flex flex-col items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openVideoModal()}
                  className="px-7 py-3.5 bg-[#ff4d4d] hover:bg-[#ff3333] text-white rounded-lg dap-body font-semibold shadow-lg shadow-[#ff4d4d]/20 transition-colors inline-flex items-center gap-2.5 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Watch 1-Hr QuickStart
                </button>

                <button
                  type="button"
                  onClick={() => setShowNewsletterModal(true)}
                  className="dap-sm font-medium text-slate-300 hover:text-white underline underline-offset-4 decoration-slate-600 hover:decoration-white transition-colors cursor-pointer"
                >
                  Sign Up for the Weekly Newsletter
                </button>
              </div>
            </div>

            {/* Wide Interactive Executive / Ops Dashboard Stage (Flat container + 1px hairline grid) */}
            <div className="mt-14 max-w-5xl mx-auto bg-[#111827] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
              {/* Top Header Bar with Connected Segmented Toggle */}
              <div className="px-6 sm:px-8 py-4 sm:py-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <BrandLogo className="w-5 h-5 text-[#ff3b4e]" glow={false} />
                  <h2 className="dap-body font-bold text-white">
                    {dashboardView === 'executive'
                      ? 'The Executive Dashboard'
                      : 'The Ops Dashboard'}
                  </h2>
                </div>

                <div
                  className="inline-flex items-center p-1 rounded-lg bg-[#0b1220] border border-slate-800"
                  role="tablist"
                  aria-label="Hero dashboard perspective"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={dashboardView === 'executive'}
                    onClick={() => setDashboardView('executive')}
                    className={`px-3.5 py-1.5 rounded-md dap-sm font-semibold transition-colors cursor-pointer ${
                      dashboardView === 'executive'
                        ? 'bg-[#ff4d4d] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Executive
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={dashboardView === 'practitioner'}
                    onClick={() => setDashboardView('practitioner')}
                    className={`px-3.5 py-1.5 rounded-md dap-sm font-semibold transition-colors cursor-pointer ${
                      dashboardView === 'practitioner'
                        ? 'bg-[#ff4d4d] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Practitioner
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {dashboardView === 'executive' ? (
                  <motion.div
                    key="dap-hero-executive"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    role="tabpanel"
                  >
                    {/* Row 1: 4 Governance & Stability Metrics (hairline separated) */}
                    <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 divide-x divide-slate-800 border-b border-slate-800">
                      <div className="p-6 sm:p-7">
                        <div className="dap-kpi-value text-[#ff4d4d]">97.8%</div>
                        <div className="dap-sm font-medium text-slate-200 mt-2">
                          Change success
                        </div>
                      </div>
                      <div className="p-6 sm:p-7">
                        <div className="dap-kpi-value text-[#ff4d4d]">3.4%</div>
                        <div className="dap-sm font-medium text-slate-200 mt-2">
                          Emergency rate
                        </div>
                      </div>
                      <div className="p-6 sm:p-7">
                        <div className="dap-kpi-value text-[#ff4d4d]">12</div>
                        <div className="dap-sm font-medium text-slate-200 mt-2">
                          Active problems
                        </div>
                      </div>
                      <div className="p-6 sm:p-7">
                        <div className="dap-kpi-value text-[#ff4d4d]">85%</div>
                        <div className="dap-sm font-medium text-slate-200 mt-2">
                          KEDB health
                        </div>
                      </div>
                    </div>

                    {/* Row 2: 3 AI Modernization & XLA Metrics (hairline separated) */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-800 border-b border-slate-800">
                      <div className="p-6 sm:p-7">
                        <div className="dap-kpi-value text-indigo-300">35%</div>
                        <div className="dap-sm font-semibold text-slate-200 mt-2">
                          AI deflection rate
                        </div>
                        <div className="dap-sm text-slate-400 mt-0.5">
                          Autonomous Tier-1
                        </div>
                      </div>
                      <div className="p-6 sm:p-7">
                        <div className="dap-kpi-value text-emerald-400">
                          5.7 <span className="dap-body font-normal text-slate-400">/ 7</span>
                        </div>
                        <div className="dap-sm font-semibold text-slate-200 mt-2">
                          Average CSAT (XLA)
                        </div>
                        <div className="dap-sm text-emerald-400 mt-0.5">
                          Higher is better
                        </div>
                      </div>
                      <div className="p-6 sm:p-7">
                        <div className="dap-kpi-value text-amber-300">2.4</div>
                        <div className="dap-sm font-semibold text-slate-200 mt-2">
                          Effort index (CEI)
                        </div>
                        <div className="dap-sm text-amber-300 mt-0.5">
                          Lower is better
                        </div>
                      </div>
                    </div>

                    {/* Bottom Interpretive Takeaway (flat hairline bar, no nested box) */}
                    <div className="px-6 sm:px-8 py-5 bg-[#0d1424]">
                      <p className="dap-sm text-slate-300 max-w-3xl">
                        <strong className="text-white font-semibold">
                          This is the view that gets you budget for tools:
                        </strong>{' '}
                        it shows whether technical debt is managed, AI deflection works, and user
                        experience is protected without drowning leadership in ticket counts.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="dap-hero-practitioner"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    role="tabpanel"
                  >
                    {/* Row 1: 5 Frontline Queue Metrics (hairline separated) */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y lg:divide-y-0 divide-x divide-slate-800 border-b border-slate-800">
                      <div className="p-6">
                        <div className="dap-kpi-value text-white">42</div>
                        <div className="dap-sm font-medium text-slate-200 mt-2">
                          Open incidents
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="dap-kpi-value text-[#ff4d4d]">1</div>
                        <div className="dap-sm font-medium text-slate-200 mt-2">
                          P1 / P2 status
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="dap-kpi-value text-sky-400">25</div>
                        <div className="dap-sm font-medium text-slate-200 mt-2">
                          Open requests
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="dap-kpi-value text-amber-300">−14%</div>
                        <div className="dap-sm font-medium text-slate-200 mt-2">
                          Backlog trend
                        </div>
                      </div>
                      <div className="p-6 col-span-2 sm:col-span-1">
                        <div className="dap-kpi-value text-emerald-400">78%</div>
                        <div className="dap-sm font-medium text-slate-200 mt-2">
                          FCR today
                        </div>
                      </div>
                    </div>

                    {/* Row 2: Cloud Infrastructure Health (flat hairline separated, no pulsing chrome) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-800 border-b border-slate-800">
                      <div className="p-6 sm:px-8 flex items-center justify-between gap-4">
                        <div>
                          <div className="dap-body font-semibold text-white">
                            Azure health status
                          </div>
                          <div className="dap-sm text-slate-400 mt-0.5">
                            All regions online
                          </div>
                        </div>
                        <span className="dap-sm font-semibold text-emerald-400">
                          Operational
                        </span>
                      </div>

                      <div className="p-6 sm:px-8 flex items-center justify-between gap-4">
                        <div>
                          <div className="dap-body font-semibold text-white">
                            AWS health status
                          </div>
                          <div className="dap-sm text-slate-400 mt-0.5">
                            Global services normal
                          </div>
                        </div>
                        <span className="dap-sm font-semibold text-emerald-400">
                          Operational
                        </span>
                      </div>
                    </div>

                    {/* Bottom Interpretive Takeaway */}
                    <div className="px-6 sm:px-8 py-5 bg-[#0d1424]">
                      <p className="dap-sm text-slate-300 max-w-3xl">
                        <strong className="text-white font-semibold">
                          Focus on the current open pile:
                        </strong>{' '}
                        for the morning huddle, you only need frontline workload, backlog trend,
                        critical blockers, and cloud infrastructure uptime.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* SECTION 2: ROOT CAUSE DIAGNOSIS (4-CARD GRID)                     */}
        {/* ================================================================= */}
        <section id="dap-diagnosis" className="py-20 sm:py-24 bg-[#0b1220] border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-14">
              <h2 className="dap-h2 text-white">
                Why your ITSM metrics fail to drive action.
              </h2>
              <p className="dap-body text-slate-300 mt-4 max-w-2xl">
                Most IT teams do not have a data collection problem. You have gigabytes of ticket
                logs, resolution timestamps, and survey ratings. What is missing is the translation
                layer between operational activity and business outcomes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {DIAGNOSIS_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="bg-[#111827] border border-slate-800 hover:border-slate-700 rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <h3 className="dap-body font-bold text-white mb-3">
                      {card.title}
                    </h3>
                    <p className="dap-body text-slate-300">
                      {card.pain}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-800">
                    <p className="dap-sm text-slate-300">
                      <strong className="font-semibold text-emerald-400">
                        Operational cure:
                      </strong>{' '}
                      {card.fix}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* SECTION 3: NEWSLETTER BANNER (FLAT FULL-WIDTH HORIZONTAL BAND)    */}
        {/* ================================================================= */}
        <section
          id="dap-newsletter-band"
          className="scroll-mt-24 py-12 sm:py-14 bg-[#0f172a] border-b border-slate-800"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <h2 className="dap-body font-bold text-white">
                  Stop KPI theater in your Monday meetings.
                </h2>
                <p className="dap-sm text-slate-300 mt-1.5">
                  Get Digital Information Products like calculation guides, dashboard templates,
                  survey templates, AI skills and others every week.
                </p>
              </div>

              <div className="w-full lg:max-w-lg">
                {inlineSubmitted ? (
                  <div className="flex items-center gap-2.5 text-emerald-400 dap-sm font-semibold py-2">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>
                      You are subscribed. Watch your inbox for weekly Digital Information Products.
                    </span>
                  </div>
                ) : (
                  <form onSubmit={handleInlineSubmit} className="space-y-2.5">
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <label htmlFor="dap-inline-email" className="sr-only">
                        Work email address
                      </label>
                      <input
                        id="dap-inline-email"
                        type="email"
                        required
                        disabled={inlineLoading}
                        value={inlineEmail}
                        onChange={(e) => {
                          setInlineEmail(e.target.value);
                          if (inlineError) setInlineError(null);
                        }}
                        placeholder="Enter your work email"
                        className="flex-1 min-w-0 bg-[#111827] border border-slate-700 text-white placeholder:text-slate-400 dap-sm rounded-lg px-4 py-3 focus:outline-none focus:border-[#ff4d4d] transition-colors disabled:opacity-60"
                      />
                      <button
                        type="submit"
                        disabled={inlineLoading}
                        className="px-6 py-3 bg-[#ff4d4d] hover:bg-[#ff3333] text-white dap-sm font-semibold rounded-lg transition-colors shrink-0 inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                      >
                        {inlineLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                        {inlineLoading ? 'Subscribing...' : 'Subscribe'}
                      </button>
                    </div>
                    {inlineError && (
                      <div className="flex items-center gap-2 text-[#ff4d4d] dap-sm">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{inlineError}</span>
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* SECTION 4: THE OPERATING MODEL (BEDROCK + FLYWHEEL FRAMEWORK)     */}
        {/* ================================================================= */}
        <section id="dap-solution" className="py-20 sm:py-24 bg-[#0b1220] border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-14">
              <h2 className="dap-h2 text-white">
                The Bedrock + Flywheel Framework
              </h2>
              <p className="dap-body text-slate-300 mt-4 max-w-2xl">
                Every concept is grounded in a unified three-part system:{' '}
                <strong className="text-white font-semibold">Foundation</strong>,{' '}
                <strong className="text-white font-semibold">Execution</strong>, and{' '}
                <strong className="text-white font-semibold">Optimization</strong>. Move directly
                from vanity metrics to board-level leverage.
              </p>
            </div>

            {/* Subgrid guarantees horizontal alignment of Skills and Outcome across all 3 columns on desktop */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {OPERATING_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-[#111827] border border-slate-800 rounded-2xl p-7 sm:p-8 flex flex-col md:grid md:grid-rows-subgrid md:row-span-4 gap-0 relative overflow-hidden"
                >
                  <div className={`absolute top-0 left-0 right-0 h-1 ${pillar.accentRule}`} />

                  {/* Row 1: Pillar Title */}
                  <h3 className="dap-body font-bold text-white pb-3">
                    {pillar.title}
                  </h3>

                  {/* Row 2: Pillar Summary */}
                  <p className="dap-sm text-slate-300 pb-6">
                    {pillar.summary}
                  </p>

                  {/* Row 3: Aligned Skills Block */}
                  <div className="py-5 border-t border-slate-800">
                    <div className="dap-sm font-semibold text-white mb-2">
                      Skills I Help Build
                    </div>
                    <p className="dap-sm text-slate-300">
                      {pillar.skills}
                    </p>
                  </div>

                  {/* Row 4: Aligned Tangible Outcome Block */}
                  <div className="pt-5 border-t border-slate-800">
                    <div className="dap-sm font-semibold text-white mb-2">
                      Tangible Outcome
                    </div>
                    <p className={`dap-sm font-medium ${pillar.accentColor}`}>
                      {pillar.outcome}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* SECTION 5: INSTRUCTOR DOSSIER (PAVEL GUARISMA)                    */}
        {/* ================================================================= */}
        <section id="dap-dossier" className="py-20 sm:py-24 bg-[#0f172a] border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Portrait + Single Clean Caption Below */}
              <figure className="lg:col-span-4">
                <div className="aspect-square rounded-2xl overflow-hidden border border-slate-800 bg-[#111827]">
                  <img
                    src="/Instructor.png"
                    alt="Pavel Guarisma, Senior Service Delivery Director"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                  <div className="w-full h-full hidden flex-col items-center justify-center p-6 text-center bg-[#111827]">
                    <Users className="w-14 h-14 text-slate-500 mb-3" />
                    <span className="dap-body font-bold text-white">Pavel Guarisma</span>
                  </div>
                </div>
                <figcaption className="dap-sm text-slate-300 font-medium mt-3.5">
                  Pavel Guarisma — Senior Service Delivery Director
                </figcaption>
              </figure>

              {/* Narrative + Borderless Typographic 4-Stat Strip */}
              <div className="lg:col-span-8 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <h2 className="dap-h2 text-white">
                    Not an analyst&apos;s theory.{' '}
                    <span className="text-[#ff4d4d]">
                      25+ years in enterprise service delivery.
                    </span>
                  </h2>
                  <p className="dap-body text-slate-300 max-w-2xl">
                    Pavel Guarisma is a Senior Service Delivery Manager with 25+ years of
                    experience as an ITSM practitioner and customer service advocate. Complementing
                    his professional IT career with a Master of Science in Operations Research
                    specializing in statistics and mathematical optimization, he bridges frontline
                    ITSM realities with genuine quantitative models. No vendor sponsorships, zero
                    slide fluff.
                  </p>
                </div>

                {/* Borderless Typographic Stat Bar */}
                <div className="pt-8 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
                  <div>
                    <div className="dap-kpi-value text-white">25+</div>
                    <div className="dap-sm text-slate-400 mt-1.5">Years frontline</div>
                  </div>
                  <div>
                    <div className="dap-kpi-value text-[#ff4d4d]">M.Sc.</div>
                    <div className="dap-sm text-slate-400 mt-1.5">Operations Research</div>
                  </div>
                  <div>
                    <div className="dap-kpi-value text-white">100%</div>
                    <div className="dap-sm text-slate-400 mt-1.5">Framework agnostic</div>
                  </div>
                  <div>
                    <div className="dap-kpi-value text-emerald-400">0%</div>
                    <div className="dap-sm text-slate-400 mt-1.5">Vendor slideware</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* SECTION 6: AUDIENCE BENEFIT MATRIX (UNDERLINED SEGMENTED TABS)    */}
        {/* ================================================================= */}
        <section id="dap-benefits" className="py-20 sm:py-24 bg-[#0b1220] border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-10">
              <h2 className="dap-h2 text-white">
                What changes on Monday morning.
              </h2>
              <p className="dap-body text-slate-300 mt-3 max-w-2xl">
                Different stakeholders face different pressures. Select your role to see the
                concrete operational shift.
              </p>
            </div>

            {/* Clean Underlined Segmented Control Bar */}
            <div
              className="flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-slate-800 mb-10"
              role="tablist"
              aria-label="Audience roles"
            >
              {(['practitioner', 'manager', 'executive'] as RoleTab[]).map((tabKey) => {
                const isActive = activeRoleTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveRoleTab(tabKey)}
                    className={`relative pb-4 dap-body font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {ROLE_BENEFITS[tabKey].label}
                    {isActive && (
                      <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#ff4d4d]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Flat Tab Panel with 1px Hairline Dividers */}
            <div
              role="tabpanel"
              className="bg-[#111827] border border-slate-800 rounded-2xl overflow-hidden"
            >
              <div className="px-7 sm:px-8 py-6 border-b border-slate-800">
                <h3 className="dap-body font-bold text-white">
                  {currentRole.headline}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-800">
                {currentRole.items.map((item) => (
                  <div key={item.title} className="p-7 sm:p-8">
                    <h4 className="dap-body font-bold text-white mb-2.5">
                      {item.title}
                    </h4>
                    <p className="dap-sm text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* SECTION 7: THE LEARNING & TOOLKIT SUITE (3-TIER CARDS)            */}
        {/* ================================================================= */}
        <section id="dap-offer-suite" className="py-20 sm:py-24 bg-[#0f172a] border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-14">
              <h2 className="dap-h2 text-white">
                Tools, training, and operational frameworks.
              </h2>
              <p className="dap-body text-slate-300 mt-4 max-w-2xl">
                From free YouTube video teardowns to our focused foundation training and
                comprehensive flagship masterclass.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {/* TIER 1: Free YouTube Mini-Courses (Static 3-item featured list) */}
              <div className="bg-[#111827] border border-slate-800 rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="pb-5 border-b border-slate-800">
                    <h3 className="dap-body font-bold text-white">
                      Free YouTube Mini-Courses
                    </h3>
                    <p className="dap-sm font-medium text-emerald-400 mt-1">
                      Free · Open access
                    </p>
                  </div>

                  <p className="dap-sm text-slate-300 mt-5">
                    Short, practical video teardowns breaking down specific metric calculation
                    traps, XLAs, and KPIs. Selected videos also include downloadable templates,
                    survey matrices, and calculation guides.
                  </p>

                  {/* Static 3-Item Featured List (No nested scroll trap) */}
                  <ul className="mt-6 divide-y divide-slate-800 border-t border-b border-slate-800">
                    {FEATURED_VIDEOS.map((video) => (
                      <li key={video.id}>
                        <button
                          type="button"
                          onClick={() => openVideoModal(video.id, video.title)}
                          className="w-full py-3.5 text-left flex items-center justify-between gap-3 group cursor-pointer"
                        >
                          <span className="dap-sm text-slate-200 group-hover:text-white transition-colors">
                            {video.title}
                          </span>
                          <Play className="w-4 h-4 text-[#ff4d4d] fill-current shrink-0 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-800">
                  <a
                    href="https://www.youtube.com/@ITOutcomes-CA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 bg-[#162033] hover:bg-slate-800 border border-slate-700 text-white dap-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2"
                  >
                    Browse All on YouTube
                    <ArrowUpRight className="w-4 h-4 text-slate-300" />
                  </a>
                </div>
              </div>

              {/* TIER 2: 1-Hour QuickStart Course */}
              <div className="bg-[#111827] border border-slate-800 rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="pb-5 border-b border-slate-800">
                    <h3 className="dap-body font-bold text-white">
                      1-Hour QuickStart Course
                    </h3>
                    <p className="dap-sm font-medium text-emerald-400 mt-1">
                      Free · 60-minute foundation training
                    </p>
                  </div>

                  <p className="dap-sm text-slate-300 mt-5">
                    A focused foundation masterclass breaking down the core principles of metric
                    design. Learn how to differentiate between busy-work (outputs) and actual
                    value (outcomes) right in your browser.
                  </p>

                  <ul className="mt-6 pt-5 border-t border-slate-800 space-y-3.5">
                    <li className="flex items-start gap-2.5 dap-sm text-slate-300">
                      <Check className="w-4 h-4 text-[#ff4d4d] shrink-0 mt-0.5" />
                      <span>Hosted on YouTube and delivered in-page with no account required.</span>
                    </li>
                    <li className="flex items-start gap-2.5 dap-sm text-slate-300">
                      <Check className="w-4 h-4 text-[#ff4d4d] shrink-0 mt-0.5" />
                      <span>Clear roadmap from reactive firefighting to strategic service leadership.</span>
                    </li>
                    <li className="flex items-start gap-2.5 dap-sm text-slate-300">
                      <Check className="w-4 h-4 text-[#ff4d4d] shrink-0 mt-0.5" />
                      <span>Immediate framework for auditing your current monthly SLA deck.</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => openVideoModal()}
                    className="w-full py-3 px-4 bg-[#ff4d4d] hover:bg-[#ff3333] text-white dap-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Play 1-Hour QuickStart Course
                  </button>
                </div>
              </div>

              {/* TIER 3: Flagship Deep-Dive Masterclass */}
              <div className="bg-[#111827] border border-[#ff4d4d]/60 rounded-2xl p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#ff4d4d]" />

                <div>
                  <div className="pb-5 border-b border-slate-800">
                    <h3 className="dap-body font-bold text-white">
                      Flagship Deep-Dive Masterclass
                    </h3>
                    <p className="dap-sm font-medium text-[#ff4d4d] mt-1">
                      Coming soon · 8 modules (4 to 5 hours)
                    </p>
                  </div>

                  <p className="dap-sm text-slate-300 mt-5">
                    Mastering ITSM Metrics: 8 comprehensive modules with end-to-end spreadsheet
                    automation models, real-world case audits, and bi-weekly coaching clinics
                    with Pavel.
                  </p>

                  <div className="mt-6 pt-5 border-t border-slate-800">
                    <button
                      type="button"
                      onClick={() => setSubView('curriculum')}
                      className="inline-flex items-center gap-2 dap-sm font-semibold text-white hover:text-[#ff4d4d] transition-colors cursor-pointer"
                    >
                      View complete 8-module syllabus
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-800">
                  <div
                    data-endpoint={PORTAL_ENDPOINTS.buyCourse(61)}
                    className="w-full py-3 px-4 bg-[#162033] border border-slate-700 text-slate-300 dap-sm font-semibold rounded-lg text-center"
                  >
                    Coming soon
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* SECTION 8: LIVE INTERACTIVE CEI CALCULATOR                        */}
        {/* ================================================================= */}
        <section id="dap-cei-calculator" className="scroll-mt-24 py-20 sm:py-24 bg-[#0b1220] border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-12">
              <h2 className="dap-h2 text-white">
                Interactive Customer Effort Index (CEI) Calculator
              </h2>
              <p className="dap-body text-slate-300 mt-4 max-w-2xl">
                High SLA attainment can mask hidden operational friction when tickets bounce
                between tiers or reopen after premature closure. Adjust the inputs below to model
                your true Experience Level Agreement (XLA) score in real time.
              </p>
            </div>

            <InlineCeiCalculator />
          </div>
        </section>
      </main>

      {/* =================================================================== */}
      {/* FOOTER                                                              */}
      {/* =================================================================== */}
      <footer className="py-12 bg-[#060a12] text-slate-400">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-3">
            <BrandLogo className="w-7 h-7 text-[#ff3b4e]" glow={false} />
            <div>
              <div className="font-black text-lg tracking-tight leading-none">
                <span className="text-[#ff3b4e]">IT</span>{' '}
                <span className="text-white">OUTCOMES</span>
              </div>
              <div className="dap-sm text-slate-400 mt-0.5">
                Advanced ITSM Metrics &amp; KPI Training
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 dap-sm font-medium text-slate-300">
            <button
              type="button"
              onClick={() => setShowNewsletterModal(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Newsletter
            </button>
            <button
              type="button"
              onClick={() => setSubView('curriculum')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Curriculum
            </button>
            <button
              type="button"
              onClick={() => setSubView('business-kpis')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Digital Products
            </button>
            <button
              type="button"
              onClick={() => setSubView('contact')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Contact
            </button>
            <a
              href="https://www.youtube.com/@ITOutcomes-CA"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors inline-flex items-center gap-1"
            >
              YouTube
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>

          <div className="dap-sm text-slate-500">
            © 2026 IT Outcomes. Framework-agnostic training led by Pavel Guarisma.
          </div>
        </div>
      </footer>

      {/* =================================================================== */}
      {/* MODAL: YOUTUBE VIDEO LIGHTBOX                                       */}
      {/* =================================================================== */}
      <AnimatePresence>
        {showVideoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowVideoModal(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="relative w-full max-w-4xl bg-black rounded-xl overflow-hidden shadow-2xl border border-slate-800 z-10 aspect-video"
            >
              <button
                type="button"
                onClick={() => setShowVideoModal(false)}
                className="absolute top-4 right-4 z-30 p-2 bg-black/75 hover:bg-black text-white rounded-full border border-white/20 transition-colors cursor-pointer"
                aria-label="Close video"
              >
                <X className="w-5 h-5" />
              </button>
              <iframe
                src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1&rel=0&modestbranding=1`}
                title={activeVideoTitle}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =================================================================== */}
      {/* MODAL: NEWSLETTER SUBSCRIPTION                                      */}
      {/* =================================================================== */}
      <AnimatePresence>
        {showNewsletterModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseNewsletterModal}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.18 }}
              className="relative w-full max-w-lg bg-[#111827] border border-slate-700 rounded-2xl p-7 sm:p-8 z-10 shadow-2xl"
            >
              <button
                type="button"
                onClick={handleCloseNewsletterModal}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-1.5 cursor-pointer"
                aria-label="Close newsletter modal"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="dap-body font-bold text-white">
                Outcomes over Output
              </h3>
              <p className="dap-sm text-slate-300 mt-2 mb-6">
                Delivered every Tuesday morning by Pavel Guarisma: practical statistical models,
                debunking KPI theater, and board-ready metric frameworks.
              </p>

              {newsletterSubmitted ? (
                <div className="py-5 border-t border-slate-800 space-y-4">
                  <div className="flex items-center gap-2.5 text-emerald-400 dap-body font-semibold">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>You are subscribed.</span>
                  </div>
                  <p className="dap-sm text-slate-300">
                    Confirmation sent to{' '}
                    <strong className="text-white font-semibold">{newsletterEmail}</strong>. Watch
                    for the next Tuesday briefing.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        handleCloseNewsletterModal();
                        openVideoModal();
                      }}
                      className="px-4 py-2.5 bg-[#ff4d4d] hover:bg-[#ff3333] text-white dap-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      Watch 1-Hr QuickStart
                    </button>
                    <button
                      type="button"
                      onClick={handleCloseNewsletterModal}
                      className="px-4 py-2.5 bg-[#162033] hover:bg-slate-800 text-slate-200 dap-sm font-semibold rounded-lg border border-slate-700 transition-colors cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                  {newsletterError && (
                    <div className="flex items-center gap-2 text-[#ff4d4d] dap-sm">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{newsletterError}</span>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="dap-modal-email"
                      className="block dap-sm font-medium text-slate-200 mb-1.5"
                    >
                      Work email address
                    </label>
                    <input
                      id="dap-modal-email"
                      type="email"
                      required
                      disabled={newsletterLoading}
                      placeholder="alex@company.com"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterError) setNewsletterError(null);
                      }}
                      className="w-full bg-[#0f172a] border border-slate-700 rounded-lg px-3.5 py-2.5 dap-sm text-white placeholder:text-slate-500 focus:border-[#ff4d4d] focus:outline-none disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dap-modal-role"
                      className="block dap-sm font-medium text-slate-200 mb-1.5"
                    >
                      Your role
                    </label>
                    <select
                      id="dap-modal-role"
                      disabled={newsletterLoading}
                      value={newsletterRole}
                      onChange={(e) => setNewsletterRole(e.target.value)}
                      className="w-full bg-[#0f172a] border border-slate-700 rounded-lg px-3.5 py-2.5 dap-sm text-slate-200 focus:border-[#ff4d4d] focus:outline-none disabled:opacity-60"
                    >
                      <option value="practitioner">Senior Practitioner / Desk Lead</option>
                      <option value="manager">Service Delivery Manager / Director</option>
                      <option value="executive">CIO / VP / IT Executive</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={newsletterLoading}
                    className="w-full py-3 bg-[#ff4d4d] hover:bg-[#ff3333] text-white dap-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {newsletterLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Subscribing...
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4" />
                        Subscribe to Outcomes over Output
                      </>
                    )}
                  </button>

                  <p className="dap-sm text-slate-400 text-center">
                    Zero spam. No sponsor ads. Unsubscribe anytime in one click.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

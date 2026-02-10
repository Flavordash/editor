import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Menu,
  X,
  QrCode,
  Palette,
  Smartphone,
  ArrowRight,
  Sparkles,
  Layers,
  MousePointerClick,
  Eye,
  ChevronRight,
  Instagram,
  Twitter,
  Github,
} from "lucide-react";

// ─── Animations ──────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.15,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

// ─── Navbar ──────────────────────────────────────────────────
function Navbar() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Product", href: "#product" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
  ];

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-sm border-b border-slate-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-orange to-brand-sinopia rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <span className="text-xl font-bold text-brand-cosmos">MenuBar</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium text-slate-600 hover:text-brand-cosmos transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="text-sm font-medium text-slate-600 hover:text-brand-cosmos transition-colors px-4 py-2"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/dashboard")}
              className="text-sm font-medium text-white bg-brand-cosmos hover:bg-brand-lime hover:text-brand-cosmos px-5 py-2.5 rounded-full transition-colors"
            >
              Get Started
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-slate-600"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t border-slate-100 px-6 py-4 space-y-1"
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="block w-full text-left py-3 text-sm font-medium text-slate-600 hover:text-brand-cosmos"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 border-t border-slate-100">
            <button
              onClick={() => navigate("/dashboard")}
              className="w-full text-sm font-medium text-white bg-brand-cosmos px-5 py-2.5 rounded-full"
            >
              Get Started
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

// ─── Hero Section ────────────────────────────────────────────
function HeroSection() {
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-almond/30 via-white to-white" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-brand-almond/50 to-brand-orange/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} custom={0}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-almond/50 border border-brand-almond text-brand-sinopia text-sm font-medium">
              <Sparkles size={14} className="text-brand-lime" />
              The modern way to present your menu
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            custom={1}
            className="mt-8 text-5xl sm:text-6xl lg:text-7xl font-bold text-brand-cosmos tracking-tight leading-[1.1]"
          >
            Design menus that
            <br />
            <span className="bg-gradient-to-r from-brand-orange to-brand-sinopia bg-clip-text text-transparent">
              fully visual. Every dish at a{" "}
            </span>
            <span className="text-brand-lime">glance</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-6 text-lg lg:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
          >
            Create stunning digital menus with photos, descriptions, and your
            brand's style. Help guests see exactly what they're ordering.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            custom={3}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => navigate("/dashboard")}
              className="group flex items-center gap-2 px-8 py-4 bg-brand-orange text-white rounded-full font-medium text-base hover:bg-brand-sinopia transition-all hover:shadow-xl hover:shadow-brand-orange/25"
            >
              Start Building — Free
              <ArrowRight
                size={18}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </button>
            <button
              onClick={() => {
                document
                  .querySelector("#product")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center gap-2 px-8 py-4 text-brand-cosmos/70 font-medium text-base hover:text-brand-cosmos transition-colors"
            >
              See how it works
              <ChevronRight size={18} />
            </button>
          </motion.div>
        </motion.div>

        {/* Hero visual — Editor mockup */}
        <motion.div style={{ y }} className="mt-20 relative max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.5,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            {/* Browser frame */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/50 overflow-hidden">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 border-b border-slate-100">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-4 py-1 bg-white rounded-md border border-slate-200 text-xs text-slate-400">
                    menubar.app/editor
                  </div>
                </div>
              </div>
              {/* Content mockup */}
              <div className="flex h-[400px] lg:h-[500px]">
                {/* Sidebar mock */}
                <div className="w-64 bg-slate-50 border-r border-slate-100 p-4 hidden sm:block">
                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Menu Data
                    </div>
                    <div className="space-y-1.5">
                      {["Appetizers", "Main Course", "Desserts", "Drinks"].map(
                        (cat, i) => (
                          <div
                            key={cat}
                            className={`px-3 py-2 rounded-lg text-sm ${
                              i === 1
                                ? "bg-brand-almond/50 text-brand-sinopia font-medium"
                                : "text-slate-600 hover:bg-slate-100"
                            }`}
                          >
                            {cat}
                          </div>
                        ),
                      )}
                    </div>
                    <div className="mt-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Items
                    </div>
                    <div className="space-y-1.5">
                      {[
                        "Grilled Salmon",
                        "Filet Mignon",
                        "Pasta Carbonara",
                      ].map((item, i) => (
                        <div
                          key={item}
                          className={`px-3 py-2 rounded-lg text-sm ${
                            i === 0
                              ? "bg-white border border-slate-200 text-slate-800 font-medium shadow-sm"
                              : "text-slate-500"
                          }`}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Preview mock */}
                <div className="flex-1 bg-slate-100/50 flex items-center justify-center p-8">
                  <div className="w-full max-w-xs bg-white rounded-2xl shadow-lg p-6 space-y-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-slate-800">
                        The Kitchen
                      </div>
                      <div className="text-xs text-slate-400 mt-1">
                        Fine Dining Restaurant
                      </div>
                    </div>
                    <div className="space-y-3">
                      {[
                        {
                          name: "Grilled Salmon",
                          price: "$24",
                          tag: "Chef's Pick",
                        },
                        { name: "Filet Mignon", price: "$38", tag: "Popular" },
                        { name: "Pasta Carbonara", price: "$18", tag: null },
                      ].map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center gap-3 p-3 rounded-xl bg-slate-50"
                        >
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-100 to-amber-50 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-slate-700">
                              {item.name}
                            </div>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs font-medium text-brand-orange">
                                {item.price}
                              </span>
                              {item.tag && (
                                <span className="text-[10px] px-1.5 py-0.5 bg-brand-lime/20 text-brand-lime rounded-full font-medium">
                                  {item.tag}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Properties mock */}
                <div className="w-56 bg-white border-l border-slate-100 p-4 hidden lg:block">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    Properties
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-slate-500">Name</label>
                      <div className="mt-1 px-3 py-2 bg-slate-50 rounded-lg text-sm text-slate-700">
                        Grilled Salmon
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-slate-500">Price</label>
                      <div className="mt-1 px-3 py-2 bg-slate-50 rounded-lg text-sm text-slate-700">
                        $24
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-slate-500">
                        Description
                      </label>
                      <div className="mt-1 px-3 py-2 bg-slate-50 rounded-lg text-sm text-slate-400 leading-relaxed">
                        Fresh Atlantic salmon, grilled to perfection...
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Product Features ────────────────────────────────────────
function ProductSection() {
  const features = [
    {
      icon: <Palette size={24} />,
      title: "Beautiful Templates",
      description:
        "Start with professionally designed templates — Classic, Modern, or Elegant. Customize colors, fonts, and layouts to match your brand.",
      accent:
        "text-brand-orange group-hover:bg-brand-orange group-hover:border-brand-orange",
    },
    {
      icon: <QrCode size={24} />,
      title: "Instant QR Sharing",
      description:
        "Generate a unique QR code for your menu. Print it on table tents, receipts, or your window — guests scan and browse instantly.",
      accent:
        "text-brand-lime group-hover:bg-brand-lime group-hover:border-brand-lime",
    },
    {
      icon: <Smartphone size={24} />,
      title: "Mobile-First Design",
      description:
        "Every menu is optimized for phones and tablets. Your guests get a smooth, app-like browsing experience — no download required.",
      accent:
        "text-brand-sinopia group-hover:bg-brand-sinopia group-hover:border-brand-sinopia",
    },
    {
      icon: <Sparkles size={24} />,
      title: "Rich Menu Items",
      description:
        "Add photos, detailed descriptions, dietary badges, and pricing in multiple currencies. Show guests exactly what they're ordering.",
      accent:
        "text-brand-lime group-hover:bg-brand-lime group-hover:border-brand-lime",
    },
  ];

  return (
    <section id="product" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center max-w-3xl mx-auto"
        >
          <motion.p
            variants={fadeUp}
            custom={0}
            className="text-sm font-semibold text-brand-orange uppercase tracking-wider"
          >
            Product
          </motion.p>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="mt-3 text-3xl lg:text-5xl font-bold text-slate-900 tracking-tight"
          >
            Everything you need to
            <br />
            create the perfect menu
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-5 text-lg text-slate-500"
          >
            A powerful editor that lets any restaurant owner design menus that
            look like they were made by a professional.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              custom={i}
              className="group p-6 rounded-2xl bg-brand-almond/15 hover:bg-gradient-to-b hover:from-brand-almond/40 hover:to-white border border-transparent hover:border-brand-almond transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center ${feature.accent} group-hover:text-white transition-all duration-300 shadow-sm`}
              >
                {feature.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── How It Works ────────────────────────────────────────────
function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      icon: <MousePointerClick size={28} />,
      title: "Pick a template",
      description:
        "Choose from our collection of beautifully designed templates. Each one is fully customizable.",
      color: "text-brand-orange",
    },
    {
      step: "02",
      icon: <Layers size={28} />,
      title: "Add your menu",
      description:
        "Add categories, items, prices, photos, and descriptions using our intuitive drag-and-drop editor.",
      color: "text-brand-lime",
    },
    {
      step: "03",
      icon: <Palette size={28} />,
      title: "Customize the design",
      description:
        "Match your restaurant's brand with custom colors, fonts, card styles, and layout options.",
      color: "text-brand-sinopia",
    },
    {
      step: "04",
      icon: <Eye size={28} />,
      title: "Publish & share",
      description:
        "Hit publish to generate a QR code. Print it and place it on your tables — done!",
      color: "text-brand-lime",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-brand-almond/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center max-w-3xl mx-auto"
        >
          <motion.p
            variants={fadeUp}
            custom={0}
            className="text-sm font-semibold text-brand-lime uppercase tracking-wider"
          >
            How It Works
          </motion.p>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="mt-3 text-3xl lg:text-5xl font-bold text-slate-900 tracking-tight"
          >
            Up and running in minutes
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              variants={fadeUp}
              custom={i}
              className="relative"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-full h-px bg-gradient-to-r from-brand-almond to-transparent" />
              )}
              <div className="relative">
                <div className="text-5xl font-bold text-brand-almond">
                  {step.step}
                </div>
                <div
                  className={`mt-4 w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center ${step.color} shadow-sm`}
                >
                  {step.icon}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Pricing ─────────────────────────────────────────────────
function PricingSection() {
  const navigate = useNavigate();

  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect to get started",
      features: [
        "1 menu",
        "3 templates",
        "QR code generation",
        "Mobile-optimized viewer",
      ],
      cta: "Start Free",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$19",
      period: "/month",
      description: "For growing restaurants",
      features: [
        "Unlimited menus",
        "All templates + custom themes",
        "Custom domain",
        "Remove MenuBar branding",
        "Analytics dashboard",
        "Priority support",
      ],
      cta: "Start Free Trial",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For restaurant chains",
      features: [
        "Everything in Pro",
        "Multi-location management",
        "Team collaboration",
        "API access",
        "Dedicated account manager",
        "Custom integrations",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center max-w-3xl mx-auto"
        >
          <motion.p
            variants={fadeUp}
            custom={0}
            className="text-sm font-semibold text-brand-sinopia uppercase tracking-wider"
          >
            Pricing
          </motion.p>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="mt-3 text-3xl lg:text-5xl font-bold text-slate-900 tracking-tight"
          >
            Simple, transparent pricing
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-5 text-lg text-slate-500"
          >
            Start free. Upgrade when you're ready.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              variants={fadeUp}
              custom={i}
              className={`relative rounded-2xl p-8 ${
                plan.highlighted
                  ? "bg-brand-cosmos text-white ring-2 ring-brand-cosmos scale-[1.02]"
                  : "bg-white border border-slate-200"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-orange text-white text-xs font-semibold rounded-full">
                  Most Popular
                </div>
              )}
              <div>
                <h3
                  className={`text-lg font-semibold ${plan.highlighted ? "text-white" : "text-slate-900"}`}
                >
                  {plan.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span
                    className={`text-4xl font-bold ${plan.highlighted ? "text-white" : "text-slate-900"}`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ${plan.highlighted ? "text-slate-400" : "text-slate-500"}`}
                  >
                    {plan.period}
                  </span>
                </div>
                <p
                  className={`mt-2 text-sm ${plan.highlighted ? "text-slate-400" : "text-slate-500"}`}
                >
                  {plan.description}
                </p>
              </div>
              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <svg
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlighted ? "text-brand-lime" : "text-brand-orange"}`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span
                      className={`text-sm ${plan.highlighted ? "text-slate-300" : "text-slate-600"}`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate("/dashboard")}
                className={`mt-8 w-full py-3 rounded-full text-sm font-semibold transition-colors ${
                  plan.highlighted
                    ? "bg-brand-orange text-white hover:bg-brand-sinopia"
                    : "bg-brand-cosmos text-white hover:bg-brand-sinopia"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── CTA Section ─────────────────────────────────────────────
function CtaSection() {
  const navigate = useNavigate();

  return (
    <section className="py-24 lg:py-32 bg-brand-almond/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-cosmos to-brand-sinopia px-8 py-16 lg:px-16 lg:py-24 text-center"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.08),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,103,14,0.1),transparent_50%)]" />

          <div className="relative">
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl lg:text-5xl font-bold text-white tracking-tight"
            >
              Ready to upgrade your menu?
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              className="mt-5 text-lg text-brand-almond/70 max-w-2xl mx-auto"
            >
              Join thousands of restaurants already using MenuBar to delight
              their guests with beautiful, interactive menus.
            </motion.p>
            <motion.div variants={fadeUp} custom={2} className="mt-10">
              <button
                onClick={() => navigate("/dashboard")}
                className="group inline-flex items-center gap-2 px-8 py-4 bg-brand-lime text-brand-cosmos rounded-full font-semibold text-base hover:bg-brand-lime/80 transition-colors"
              >
                Get Started for Free
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────
function Footer() {
  const columns = [
    {
      title: "Product",
      links: [
        { label: "Features", href: "#product" },
        { label: "Pricing", href: "#pricing" },
        { label: "Templates", href: "#product" },
        { label: "Changelog", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Contact", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Documentation", href: "#" },
        { label: "Help Center", href: "#" },
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-orange to-brand-sinopia rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="text-xl font-bold text-brand-cosmos">
                MenuBar
              </span>
            </div>
            <p className="mt-4 text-sm text-slate-500 leading-relaxed max-w-xs">
              The easiest way for restaurants to create beautiful digital menus
              and share them with guests via QR code.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-brand-almond/30 flex items-center justify-center text-slate-400 hover:text-brand-orange hover:bg-brand-almond/60 transition-colors"
              >
                <Twitter size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-brand-almond/30 flex items-center justify-center text-slate-400 hover:text-brand-orange hover:bg-brand-almond/60 transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-brand-almond/30 flex items-center justify-center text-slate-400 hover:text-brand-orange hover:bg-brand-almond/60 transition-colors"
              >
                <Github size={16} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-slate-900">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-500 hover:text-brand-orange transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} MenuBar. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-sm text-slate-400 hover:text-brand-orange transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-sm text-slate-400 hover:text-brand-orange transition-colors"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Landing Page (composed) ─────────────────────────────────
export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <ProductSection />
      <HowItWorksSection />
      <PricingSection />
      <CtaSection />
      <Footer />
    </div>
  );
}

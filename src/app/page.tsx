import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Crown,
  FileCheck2,
  FileText,
  FolderKanban,
  Headphones,
  HelpCircle,
  MessageCircle,
  Phone,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
  Users,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { JANTA_CONTACT } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fdfaf0] text-[#2b1d04]">
      <Navbar />

      <main className="flex-1">
        {/* FIRST VIEWPORT FOLD — Navbar + Hero + Charges Bar fill 100vh cleanly */}
        <div className="lg:min-h-[calc(100vh-61px)] flex flex-col bg-[#fdfaf0]">
        {/* HERO SECTION — Seamless full-height couple framing + zero vertical seam */}
        <section className="relative flex-1 flex items-center overflow-hidden bg-white border-b border-amber-100">
          {/* Mobile / Tablet background framing — Couple visible behind hero copy with soft readability veil */}
          <div className="lg:hidden absolute inset-0 pointer-events-none">
            <Image
              src="/images/hero-couple-gold.jpg"
              alt="Happy Indian couple holding Marriage Certificate"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[55%_15%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/92 via-white/70 to-white/30" />
            <div className="absolute inset-0 bg-gradient-to-b from-white/55 via-white/30 to-white/70" />
          </div>

          {/* Right-anchored couple hero container with soft left-edge dissolve */}
          <div className="hidden lg:flex absolute inset-0 pointer-events-none justify-end">
            <div
              className="relative h-full lg:w-[68%] xl:w-[65%] shrink-0"
              style={{
                maskImage: "linear-gradient(to right, transparent 0%, black 24%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 24%)",
              }}
            >
              <Image
                src="/images/hero-couple-gold.jpg"
                alt="Happy Indian couple holding Marriage Certificate"
                fill
                priority
                sizes="(min-width: 1024px) 1000px, 100vw"
                className="object-cover object-[64%_18%]"
              />
            </div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10 lg:min-h-[455px] flex items-center">
            <div className="grid w-full gap-5 sm:gap-6 lg:grid-cols-12 items-center">
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-3.5 sm:space-y-4">
                <div className="inline-flex items-center rounded-full border border-amber-200 bg-white/95 px-4 py-1 text-xs font-bold text-[#3d2907] shadow-2xs">
                  Official Documentation Services
                </div>

                <div>
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-[#2b1d04] leading-[1.04]">
                    Marriage
                    <br />
                    Certificate
                  </h1>
                  <p className="mt-2 text-lg sm:text-xl font-bold italic text-[#9a6507]">
                    Make Your Relationship Official
                  </p>
                </div>

                <p className="text-base sm:text-[15.5px] text-[#3d2907] lg:text-slate-700 leading-relaxed max-w-sm font-medium">
                  Get your Marriage Certificate easily with DocMaker. We help
                  you with complete guidance and smooth processing.
                </p>

                {/* Primary Reference CTAs */}
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                  <a
                    href={`https://wa.me/${JANTA_CONTACT.primaryWhatsapp}?text=${encodeURIComponent(
                      "Hello DocMaker, I need assistance with Marriage Certificate / Documentation Services."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex justify-center items-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-[#c98b12] to-[#855704] px-3.5 sm:px-6 py-2.5 text-sm font-bold text-white shadow-md hover:brightness-110 transition whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    Chat on WhatsApp
                  </a>
                  <a
                    href={`tel:${JANTA_CONTACT.phones[0]}`}
                    className="inline-flex justify-center items-center gap-1.5 sm:gap-2 rounded-full border-2 border-[#9a6507] bg-white/95 px-3.5 sm:px-6 py-2 text-sm font-bold text-[#9a6507] hover:bg-amber-50 transition whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    Call Now
                  </a>
                </div>

                {/* 4 Trust Icons Row — Compact 2x2 pill cards on mobile, classic 4-col icons on sm+ */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1.5 max-w-md">
                  {[
                    { icon: ShieldCheck, line1: "Fast & Reliable", line2: "Service" },
                    { icon: Users, line1: "Experienced", line2: "Team" },
                    { icon: ClipboardCheck, line1: "Complete", line2: "Guidance" },
                    { icon: Star, line1: "Trusted by", line2: "Thousands" },
                  ].map((t) => (
                    <div
                      key={t.line1}
                      className="flex sm:flex-col items-center gap-2 sm:gap-0 rounded-xl border border-amber-200/80 bg-white/92 backdrop-blur-xs px-2.5 py-2 text-left sm:border-0 sm:bg-transparent sm:backdrop-blur-none sm:p-0 sm:text-center shadow-2xs sm:shadow-none"
                    >
                      <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-amber-200 bg-amber-50/70 sm:bg-white/95 text-[#9a6507] shadow-2xs">
                        <t.icon className="h-4 w-4" />
                      </div>
                      <div className="sm:mt-1.5 text-xs sm:text-[11px] font-bold text-[#3d2907] leading-tight">
                        {t.line1} <span className="hidden sm:inline"><br /></span>
                        {t.line2}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column — Clean spacer over couple background */}
              <div className="hidden lg:block lg:col-span-7 h-[410px] pointer-events-none select-none" />
            </div>
          </div>
        </section>
        </div>

        {/* 3-COLUMN INFO GRID: Required Documents | Our Process | Serving Mumbai with Trust */}
        <section
          id="documents"
          className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
        >
          <div id="process" className="grid gap-5 lg:grid-cols-12 items-stretch">
            {/* Required Documents */}
            <div className="lg:col-span-4 rounded-2xl border border-amber-200/80 bg-white shadow-xs overflow-hidden flex flex-col">
              <div className="flex items-center gap-2.5 bg-gradient-to-r from-[#f9e9be] to-[#fbf1d6] px-5 py-3 border-b border-amber-100">
                <FileText className="h-5 w-5 text-[#9a6507]" />
                <h2 className="text-base font-black text-[#2b1d04]">
                  Required Documents
                </h2>
              </div>
              <div className="p-5 space-y-4 text-sm flex-1">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#9a6507]">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-extrabold text-[#2b1d04]">
                      Husband &amp; Wife
                    </div>
                    <ul className="mt-1 space-y-1 text-slate-700 text-sm">
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#9a6507] shrink-0" />
                        Aadhaar Card
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#9a6507] shrink-0" />
                        PAN Card
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#9a6507] shrink-0" />
                        School Leaving Certificate
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-amber-100 pt-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#9a6507]">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-extrabold text-[#2b1d04]">4 Witnesses</div>
                    <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-700">
                      <Check className="h-3.5 w-3.5 text-[#9a6507] shrink-0" />
                      Aadhaar Card copy of all 4 witnesses
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-amber-100 pt-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#9a6507]">
                    <FileCheck2 className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-extrabold text-[#2b1d04]">
                      Additional Documents
                    </div>
                    <ul className="mt-1 space-y-1 text-slate-700 text-sm">
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#9a6507] shrink-0" />
                        Nikah Nama
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#9a6507] shrink-0" />
                        Wedding Card
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Our Process */}
            <div className="lg:col-span-4 rounded-2xl border border-amber-200/80 bg-white shadow-xs overflow-hidden flex flex-col">
              <div className="flex items-center gap-2.5 bg-gradient-to-r from-[#f9e9be] to-[#fbf1d6] px-5 py-3 border-b border-amber-100">
                <Settings className="h-5 w-5 text-[#9a6507]" />
                <h2 className="text-base font-black text-[#2b1d04]">Our Process</h2>
              </div>
              <div className="p-5 space-y-4 text-sm flex-1 flex flex-col justify-between">
                {[
                  "Share your documents at our office (we will check & verify).",
                  "We will guide you about the process and next steps.",
                  "Documents will be submitted for registration.",
                  "After completion, you will get your Marriage Certificate.",
                ].map((text, idx) => (
                  <div key={text} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9a6507] text-xs font-black text-white">
                      {idx + 1}
                    </span>
                    <p className="text-slate-700 font-medium leading-snug pt-0.5">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Serving Mumbai with Trust — Gateway of India */}
            <div className="lg:col-span-4 relative rounded-2xl border border-amber-200/80 bg-white shadow-xs overflow-hidden min-h-[260px]">
              <Image
                src="/images/gateway-mumbai.jpg"
                alt="Gateway of India - Serving Mumbai with Trust"
                fill
                className="object-cover object-bottom"
              />
              <div className="absolute inset-x-0 top-4 text-center px-4">
                <div className="inline-block rounded-2xl bg-white/75 backdrop-blur-xs px-4 py-1.5">
                  <div className="text-sm font-bold text-[#3d2907]">Serving</div>
                  <div className="text-xl sm:text-2xl font-black italic text-[#784f07] leading-none">
                    Mumbai
                  </div>
                  <div className="text-xs font-bold text-[#9a6507] mt-0.5">
                    with Trust
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OUR OTHER DOCUMENTATION SERVICES — Exact 4 Cards */}
        <section id="services" className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-amber-200" />
            <h2 className="text-lg sm:text-xl font-black text-[#2b1d04] text-center">
              Our Other Documentation Services
            </h2>
            <div className="h-px flex-1 bg-amber-200" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              {
                title: "Marriage\nCertificate",
                icon: Sparkles,
                href: "#documents",
              },
              {
                title: "Marriage\nRegistration Support",
                icon: ClipboardCheck,
                href: "#process",
              },
              {
                title: "Document\nVerification",
                icon: ShieldCheck,
                href: "#faq",
              },
              {
                title: "Other\nDocumentation Services",
                icon: FolderKanban,
                href: "/services",
              },
            ].map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="group rounded-2xl border border-amber-200/70 bg-gradient-to-b from-[#f9e9be] to-[#fdfaf0] p-3.5 sm:p-5 text-center shadow-2xs hover:shadow-md hover:border-[#9a6507] transition"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#9a6507] shadow-2xs group-hover:scale-105 transition-transform">
                  <item.icon className="h-6 w-6" />
                </div>
                <div className="mt-3 text-sm font-extrabold text-[#2b1d04] whitespace-pre-line leading-snug">
                  {item.title}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* WHY CHOOSE DOCMAKER BANNER — Exact Dark Green + Gold Ribbon Badge */}
        <section id="about" className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-[#6b4506] via-[#9a6507] to-[#855704] p-5 sm:px-7 sm:py-5 text-white shadow-md">
            <div className="grid gap-5 lg:grid-cols-12 items-center">
              <div className="lg:col-span-4 flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-400 text-[#784f07] shadow-xs">
                  <Award className="h-7 w-7" />
                </div>
                <div className="text-lg sm:text-xl font-extrabold leading-tight">
                  Why Choose
                  <br />
                  DocMaker?
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-5 gap-3 sm:divide-x sm:divide-white/20 text-center">
                {[
                  { icon: Zap, label: "Quick\nProcessing" },
                  { icon: ShieldCheck, label: "Verified\nProcess" },
                  { icon: Headphones, label: "Expert\nAssistance" },
                  { icon: UserCheck, label: "End-to-End\nSupport" },
                  { icon: Crown, label: "Trusted\nService" },
                ].map((item, idx) => (
                  <div
                    key={item.label}
                    className={`flex flex-col items-center justify-center rounded-xl bg-white/10 px-3 py-3 sm:rounded-none sm:bg-transparent sm:px-2 sm:py-0 ${
                      idx === 4 ? "col-span-2 sm:col-span-1" : ""
                    }`}
                  >
                    <item.icon className="h-6 w-6 text-amber-300" />
                    <div className="mt-1.5 text-sm sm:text-xs font-bold whitespace-pre-line leading-tight">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EDITORIAL SHOWCASE — Images & Texts between Why Choose & Testimonials */}
        <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-amber-200" />
            <h2 className="text-lg sm:text-xl font-black text-[#2b1d04] text-center">
              Trusted Guidance at Every Step
            </h2>
            <div className="h-px flex-1 bg-amber-200" />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                image: "/images/marriage-desk.jpg",
                alt: "Couple consulting with DocMaker documentation advisor",
                badge: "In-Office Guidance",
                title: "Dedicated Marriage Registration Desk",
                description:
                  "Visit our Wadala Station office for step-by-step form preparation, witness verification, and Sub-Registrar appointment scheduling for all marriage years.",
                href: "/process",
                cta: "Explore Process",
              },
              {
                image: "/images/doc-verification.jpg",
                alt: "Organized legal folders and verified documentation",
                badge: "Zero-Error Check",
                title: "Complete Document Pre-Verification",
                description:
                  "We carefully verify your Aadhaar Card, PAN Card, School Leaving Certificate, Nikah Nama, Wedding Card, and 4 witness IDs before submission.",
                href: "/process#documents",
                cta: "View Checklist",
              },
              {
                image: "/images/pan-digital-service.jpg",
                alt: "Online PAN Card application and digital citizen portal",
                badge: "Online Portal",
                title: "Online PAN & Citizen Documentation",
                description:
                  "Apply online for New PAN Card or PAN Correction with instant Order ID, live tracking, WhatsApp slip alerts, and PDF download from your account.",
                href: "/apply/pan",
                cta: "Open PAN Portal",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="group rounded-2xl border border-amber-200/80 bg-white overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
              >
                <div className="relative h-48 w-full overflow-hidden bg-amber-50">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 border border-amber-200 px-3 py-1 text-xs font-extrabold text-[#784f07] shadow-2xs">
                    {card.badge}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-base font-extrabold text-[#2b1d04]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                  <div className="pt-1">
                    <Link
                      href={card.href}
                      className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-4 py-1.5 text-sm sm:text-xs font-bold text-[#784f07] hover:bg-[#9a6507] hover:text-white hover:border-[#9a6507] transition"
                    >
                      {card.cta}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WHAT OUR CLIENTS SAY — Single-Line Auto-Swiping Carousel (11 Reviews) */}
        <section id="testimonials" className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-amber-200" />
            <h2 className="text-lg sm:text-xl font-black text-[#2b1d04] text-center">
              What Our Clients Say
            </h2>
            <div className="h-px flex-1 bg-amber-200" />
          </div>

          <TestimonialsCarousel />
        </section>

        {/* HOW IT WORKS? — 4 Arrow-Connected Cards + Signing Photo */}
        <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-amber-200" />
            <h2 className="text-lg sm:text-xl font-black text-[#2b1d04]">
              How It Works?
            </h2>
            <div className="h-px flex-1 bg-amber-200" />
          </div>

          <div className="grid gap-5 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3 items-center">
              {[
                { icon: FileText, label: "Submit\nDocuments" },
                { icon: Search, label: "Verification\n& Guidance" },
                { icon: ClipboardCheck, label: "Registration\nSubmission" },
                { icon: Award, label: "Receive\nMarriage Certificate" },
              ].map((step) => (
                <div key={step.label} className="relative flex items-center">
                  <div className="w-full rounded-2xl border border-amber-200/80 bg-gradient-to-b from-[#fbf1d6] to-white p-4 text-center shadow-2xs">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white border border-amber-200 text-[#9a6507]">
                      <step.icon className="h-5 w-5" />
                    </div>
                    <div className="mt-2.5 text-sm sm:text-xs font-extrabold text-[#2b1d04] whitespace-pre-line leading-snug">
                      {step.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl overflow-hidden border border-amber-200 shadow-xs bg-white">
                <Image
                  src="/images/signing-hands.jpg"
                  alt="Signing Marriage Registration Certificate"
                  width={900}
                  height={500}
                  className="w-full h-44 object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* WHO CAN APPLY? & KEY BENEFITS — 3-Column Strip */}
        <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-5 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-3 relative rounded-2xl overflow-hidden border border-amber-200 bg-white shadow-xs min-h-[190px]">
              <Image
                src="/images/couple-hands.jpg"
                alt="Married couple holding hands"
                fill
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-amber-200/80 bg-white p-6 shadow-xs flex flex-col justify-center">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-[#9a6507]">
                  <Users className="h-4 w-4" />
                </div>
                <h2 className="text-lg font-black text-[#2b1d04]">
                  Who Can Apply?
                </h2>
              </div>
              <ul className="space-y-2 text-sm font-semibold text-slate-700">
                {[
                  "Married Couple (Husband & Wife)",
                  "Both Indian Citizens",
                  "Valid Proof of Marriage",
                  "As per Government Rules (Maharashtra)",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#9a6507] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-amber-200/80 bg-gradient-to-br from-[#fbf1d6] to-[#fef9e7] p-6 shadow-xs flex flex-col justify-center">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#9a6507] border border-amber-200">
                  <FileCheck2 className="h-4 w-4" />
                </div>
                <h2 className="text-lg font-black text-[#2b1d04]">Key Benefits</h2>
              </div>
              <ul className="space-y-2 text-sm font-semibold text-slate-700">
                {[
                  "Hassle-Free Process",
                  "Transparent Charges",
                  "Step-by-Step Guidance",
                  "Time-Saving Service",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#9a6507] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS + MUMBAI WATERFRONT */}
        <section id="faq" className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <HelpCircle className="h-6 w-6 text-[#9a6507]" />
                <h2 className="text-xl sm:text-2xl font-black text-[#2b1d04]">
                  Frequently Asked Questions
                </h2>
              </div>
              <FaqAccordion />
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-amber-200 bg-white shadow-xs">
                <Image
                  src="/images/mumbai-waterfront.jpg"
                  alt="Mumbai Skyline Waterfront"
                  width={1000}
                  height={560}
                  className="w-full h-56 sm:h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM EMERALD CTA PILL BANNER */}
        <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-[#6b4506] via-[#9a6507] to-[#855704] p-6 sm:px-8 sm:py-6 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 border border-amber-300/40 text-amber-300">
                <FileCheck2 className="h-7 w-7" />
              </div>
              <div>
                <h2 className="text-lg sm:text-2xl font-black">
                  Get Your Marriage Certificate Today!
                </h2>
                <p className="text-sm text-amber-100 mt-0.5">
                  Contact DocMaker for complete support and quick processing.
                </p>
              </div>
            </div>

            <a
              href={`https://wa.me/${JANTA_CONTACT.primaryWhatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-[#784f07] shadow-sm hover:bg-amber-50 transition shrink-0"
            >
              <MessageCircle className="h-4 w-4 text-[#9a6507]" />
              Call / WhatsApp Now
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

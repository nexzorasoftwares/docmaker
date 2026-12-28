import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { CheckCircle2, FileCheck2, MessageCircle, QrCode, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GenericServiceWizard } from "@/components/GenericServiceWizard";
import { JANTA_CONTACT } from "@/lib/constants";
import { listBranches, listServiceCatalog } from "@/lib/db";
import { getDigitalModuleBySlug } from "@/lib/modules";

export const dynamic = "force-dynamic";

export default async function ApplyModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "pan-card" || slug === "pan") {
    redirect("/apply/pan");
  }

  const mod = getDigitalModuleBySlug(slug);
  if (!mod) {
    notFound();
  }

  const allCatalog = listServiceCatalog(false);
  const subServices = allCatalog.filter((c) => c.moduleSlug === mod.slug);
  const branches = listBranches();

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfaf0] text-[#2b1d04]">
      <Navbar />

      <main className="flex-1 space-y-10 pb-14">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#fbf1d6] via-white to-[#fef8e2] border-b border-amber-100">
          <div className="mx-auto w-full max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-white px-4 py-1 text-xs font-extrabold text-[#784f07]">
              <ShieldCheck className="h-4 w-4 text-[#9a6507]" />
              {mod.category} • Online Application
            </span>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-black text-[#2b1d04]">
              {mod.title}
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-2xl">
              {mod.tagline}
            </p>
            {mod.complianceNote && (
              <div className="mt-3 inline-block rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-950">
                {mod.complianceNote}
              </div>
            )}
          </div>
        </section>

        {/* Form + Sidebar */}
        <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 lg:grid-cols-12 items-start">
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-3xl border border-amber-200 bg-white p-10 text-center text-sm text-slate-500">
                    Loading application form...
                  </div>
                }
              >
                <GenericServiceWizard
                  mod={mod}
                  subServices={subServices}
                  branches={branches}
                />
              </Suspense>
            </div>

            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <div className="rounded-3xl border border-amber-200 bg-white p-5 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-sm font-black text-[#784f07]">
                  <FileCheck2 className="h-4 w-4 text-[#9a6507]" />
                  Required Documents
                </div>
                <ul className="space-y-2 text-sm text-slate-700 font-medium">
                  {mod.requiredDocs.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#9a6507] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-amber-200 bg-white p-5 shadow-xs space-y-2.5 text-sm sm:text-xs">
                <div className="font-black text-sm text-[#784f07]">
                  Quick Portals
                </div>
                {mod.supportsQrVerification && (
                  <Link
                    href="/verify/JT-QR-NN-2026001"
                    className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 font-bold text-amber-950 hover:bg-amber-100"
                  >
                    <QrCode className="h-4 w-4 shrink-0" />
                    Preview QR Verification
                  </Link>
                )}
                <Link
                  href={`/services/${mod.slug}`}
                  className="block rounded-xl border border-amber-200 bg-white px-4 py-2.5 font-bold text-[#784f07] hover:bg-amber-50"
                >
                  View Fees &amp; Service Details
                </Link>
                <Link
                  href="/track"
                  className="block rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-2.5 font-bold text-[#784f07]"
                >
                  Track Application Status
                </Link>
                <Link
                  href="/services"
                  className="block rounded-xl border border-amber-200 bg-white px-4 py-2.5 font-bold text-slate-800 hover:bg-amber-50"
                >
                  All 14 Digital Services
                </Link>
              </div>

              <div className="rounded-3xl bg-gradient-to-br from-[#6b4506] to-[#9a6507] p-6 text-white shadow-md space-y-3">
                <div className="font-black text-base">Need Help?</div>
                <p className="text-xs text-amber-100">
                  Prefer WhatsApp assistance for {mod.shortTitle}? Message our
                  team anytime.
                </p>
                <a
                  href={`https://wa.me/${JANTA_CONTACT.primaryWhatsapp}?text=${encodeURIComponent(
                    `Hello DocMaker, I need assistance with ${mod.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-black text-[#784f07]"
                >
                  <MessageCircle className="h-4 w-4 text-[#9a6507]" />
                  WhatsApp Enquiry
                </a>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

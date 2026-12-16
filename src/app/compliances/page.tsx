import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";
import { csrMeta } from "@/data/compliances";

export const metadata: Metadata = {
  title: "Compliances | Indus Appliances",
  description:
    "Statutory disclosures, Annual Returns, and Corporate Social Responsibility (CSR) Policy of Indus Appliances Private Limited.",
};

export default function CompliancesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-night text-white">
          <div className="shell pb-14 pt-32 sm:pb-20 sm:pt-40">
            <p className="text-sm text-white/70">Compliances</p>
            <h1 className="mt-3 max-w-[18ch] font-display text-[clamp(2.5rem,5.2vw,4.75rem)] font-semibold leading-[1] tracking-[-0.04em]">
              Statutory disclosures &amp; policies.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              Public statutory filings, corporate governance documents, and Board-approved policies for Indus Appliances Private Limited in accordance with the Companies Act, 2013.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="shell py-16 sm:py-24">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="flex flex-col justify-between rounded-2xl border border-line bg-soft p-8 sm:p-10">
                <div>
                  <p className="anno text-muted">01 · Statutory Filings</p>
                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
                    Annual Returns
                  </h2>
                  <p className="mt-4 leading-relaxed text-body">
                    Annual Return disclosures (Form MGT-7) filed under Section 92 of the Companies Act, 2013. Documents will be uploaded here as shared.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <span
                    aria-disabled="true"
                    className="btn btn-ghost cursor-not-allowed opacity-55"
                  >
                    Pending upload
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-line bg-soft p-8 sm:p-10">
                <div>
                  <p className="anno text-muted">02 · Approved on {csrMeta.approvedDate}</p>
                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
                    CSR Policy
                  </h2>
                  <p className="mt-4 leading-relaxed text-body">
                    Corporate Social Responsibility (“CSR”) Policy adopted under Section 135 of the Companies Act, 2013, including Committee composition, Annual Action Plan, and monitoring framework.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/compliances/csr-policy" className="btn btn-primary">
                    Read CSR Policy
                  </Link>
                  <a
                    href={csrMeta.pdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    Download PDF
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
    </>
  );
}

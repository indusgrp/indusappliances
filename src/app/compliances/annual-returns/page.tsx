import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";

export const metadata: Metadata = {
  title: "Annual Returns | Compliances | Indus Appliances",
  description:
    "Annual Return filings (Form MGT-7) under Section 92 of the Companies Act, 2013 for Indus Appliances Private Limited.",
};

export default function AnnualReturnsPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-night text-white">
          <div className="shell pb-14 pt-32 sm:pb-20 sm:pt-40">
            <p className="text-sm text-white/70">
              <Link href="/compliances" className="transition-colors hover:text-white">
                Compliances
              </Link>{" "}
              / Annual Returns
            </p>
            <h1 className="mt-3 max-w-[18ch] font-display text-[clamp(2.25rem,4.6vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              Annual Returns
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              Statutory Annual Return disclosures (Form MGT-7) for Indus Appliances Private Limited pursuant to Section 92(3) of the Companies Act, 2013.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="shell py-16 sm:py-24">
            <div className="max-w-3xl rounded-2xl border border-line bg-soft p-8 sm:p-10">
              <p className="anno text-muted">Status</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                Annual Return filings will be published here shortly.
              </h2>
              <p className="mt-3 leading-relaxed text-body">
                The Annual Return documents (Form MGT-7) are pending upload and will appear on this page for public download once received from our Secretarial &amp; Compliance team.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/compliances/csr-policy" className="btn btn-primary">
                  View CSR Policy
                </Link>
                <Link href="/compliances" className="btn btn-ghost">
                  Back to Compliances
                </Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";
import { csrMeta, csrSections } from "@/data/compliances";

export const metadata: Metadata = {
  title: "CSR Policy | Compliances | Indus Appliances",
  description:
    "Corporate Social Responsibility (CSR) Policy of Indus Appliances Private Limited, approved on 10th April, 2024 under Section 135 of the Companies Act, 2013.",
};

export default function CsrPolicyPage() {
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
              / CSR Policy
            </p>
            <h1 className="mt-3 max-w-[20ch] font-display text-[clamp(2.25rem,4.6vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              Corporate Social Responsibility Policy
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {csrMeta.company} — Approved on {csrMeta.approvedDate} in pursuance of Section 135 of the Companies Act, 2013 and the CSR Policy Rules, 2014.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={csrMeta.pdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Download Policy (PDF)
              </a>
              <a href={csrMeta.docxHref} download className="btn btn-ghost-dark">
                Download Original (.docx)
              </a>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="shell grid gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
            <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-line bg-soft p-6">
                <p className="anno text-muted">Document Details</p>
                <dl className="mt-4 space-y-4 text-sm">
                  <div className="border-t border-line pt-3">
                    <dt className="text-muted">Entity</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{csrMeta.company}</dd>
                  </div>
                  <div className="border-t border-line pt-3">
                    <dt className="text-muted">Approved Date</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{csrMeta.approvedDate}</dd>
                  </div>
                  <div className="border-t border-line pt-3">
                    <dt className="text-muted">Statute</dt>
                    <dd className="mt-0.5 font-semibold text-ink">
                      Section 135, Companies Act, 2013
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-line bg-soft p-6">
                <p className="anno text-muted">CSR Committee</p>
                <ul className="mt-4 space-y-3 text-sm">
                  {csrMeta.committee.map((member) => (
                    <li key={member.name} className="border-t border-line pt-3">
                      <p className="font-semibold text-ink">{member.name}</p>
                      <p className="text-body">{member.role}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <article className="space-y-10">
              {csrSections.map((sec) => (
                <section key={sec.heading} className="border-t border-line pt-6 first:border-t-0 first:pt-0">
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                    {sec.heading}
                  </h2>

                  {sec.paragraphs?.map((p, idx) => (
                    <p key={idx} className="mt-3 max-w-[70ch] leading-relaxed text-body">
                      {p}
                    </p>
                  ))}

                  {sec.bullets && (
                    <ul className="mt-4 max-w-[70ch] list-disc space-y-2.5 pl-5 text-body">
                      {sec.bullets.map((b, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.subsections?.map((sub) => (
                    <div key={sub.subheading} className="mt-5">
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {sub.subheading}
                      </h3>
                      {sub.paragraphs.map((p, idx) => (
                        <p key={idx} className="mt-2 max-w-[70ch] leading-relaxed text-body">
                          {p}
                        </p>
                      ))}
                    </div>
                  ))}
                </section>
              ))}

              <div className="border-t border-line pt-6">
                <p className="font-semibold text-ink">Approved on {csrMeta.approvedDate}.</p>
              </div>
            </article>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
    </>
  );
}

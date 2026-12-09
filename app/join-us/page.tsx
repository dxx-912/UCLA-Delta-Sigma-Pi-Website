import type { Metadata } from "next";
import { INTEREST_FORM_URL } from "@/components/siteConfig";

export const metadata: Metadata = {
  title: "Recruitment Information — UCLA Delta Sigma Pi",
};

export default function JoinUsPage() {
  return (
    <div className="flex flex-1 flex-col bg-white">
      <div className="mx-auto max-w-[1100px] px-6 py-20">
        <header className="text-center">
          <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">
            Join Us
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-neutral-600">
            We are looking forward to hosting you for our upcoming Winter
            2027 recruitment cycle, which runs January 11 – 15. Thank you for your interest in joining UCLA&rsquo;s
            premiere co-ed business fraternity.
          </p>
          <a
            href={INTEREST_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block w-48 bg-navy px-8 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
          >
            Interest Form
          </a>
        </header>
      </div>

      <section className="flex flex-1 flex-col justify-center bg-charcoal py-24 text-center text-white">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">
          More Info Soon
        </h2>
      </section>
    </div>
  );
}

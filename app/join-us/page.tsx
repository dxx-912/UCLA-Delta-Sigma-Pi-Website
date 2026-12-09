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
            2027 recruitment cycle. Thank you for your interest in joining UCLA&rsquo;s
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

      {/* Recruitment timeline band. The flyer and timeline cards are
          placeholders until the Winter 2027 schedule is final — swap in the
          flyer image and <RecruitmentTimeline /> (data/recruitment.ts) then.
          flex-1 stretches the band down to the footer on tall screens. */}
      <section className="flex-1 bg-charcoal py-20 text-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="text-center font-display text-2xl font-bold sm:text-3xl">
            Recruitment Timeline
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-white/70">
            Winter 2027 recruitment runs January 11 – 15
          </p>
          <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:items-stretch">
            <div className="flex min-h-[360px] items-center justify-center rounded-md border border-white/15 bg-white/5 p-8">
              <p className="text-sm italic text-white/60">Flyer coming soon</p>
            </div>
            <div className="flex min-h-[360px] items-center justify-center rounded-md border border-white/15 bg-white/5 p-8">
              <p className="text-sm italic text-white/60">Timeline coming soon</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

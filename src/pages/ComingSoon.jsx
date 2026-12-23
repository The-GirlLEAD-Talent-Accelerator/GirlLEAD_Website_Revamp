import { Link, useSearchParams } from "react-router-dom";

export default function ComingSoon() {
  const [params] = useSearchParams();
  const program = params.get("program") || "This program";

  return (
    <main className="min-h-screen flex items-center justify-center bg-bg-soft px-6 pt-24 pb-16">
      <div className="max-w-lg w-full text-center bg-bg-white border border-border-soft rounded-2xl p-8 sm:p-12 shadow-md">
        <img src="/girl-lead-logo.png" alt="GirlLEAD" className="h-12 w-auto mx-auto mb-6" />

        <p className="text-brand-primary font-semibold uppercase tracking-widest text-xs mb-3">
          Coming Soon
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-text-main mb-4">
          {program}
        </h1>
        <p className="text-text-muted leading-relaxed mb-8">
          Applications aren't open yet. We're getting things ready to equip more
          young women in STEM, Social Entrepreneurship and Leadership. Please
          check back soon!
        </p>

        <Link
          to="/programs"
          className="inline-block bg-brand-primary text-text-onBrand font-semibold rounded-lg px-6 py-3 hover:opacity-90 transition-opacity"
        >
          Explore Programs
        </Link>
      </div>
    </main>
  );
}
 
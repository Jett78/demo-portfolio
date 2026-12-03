import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";

export default function CtaBand() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-primarymain via-primarymain to-secondarymain px-8 py-16 text-center sm:px-16">
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1.5px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="relative">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to work abroad?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85">
              Browse verified, government-approved job demands and apply in
              minutes — or talk to our team and we will guide you step by step.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/jobs"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-primarymain shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.03]"
              >
                Browse Jobs
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/50 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10"
              >
                <PhoneCall className="h-4 w-4" />
                Talk to Our Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

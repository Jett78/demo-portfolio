import { getPageSeoForMetadata } from "@/actions/page-seo-action";
import type { Metadata } from "next";
import { Users } from "lucide-react";
import { LICENCE_TEXT } from "@/lib/site";
import StatsSection from "@/components/sections/about/stats-section";
import StorySection from "@/components/sections/about/story-section";
import FeaturesSection from "@/components/sections/about/features-section";
import WhyChooseSection from "@/components/sections/about/why-choose-section";
import TeamSection from "@/components/sections/about/team-section";
import CTASection from "@/components/sections/about/cta-section";
import Certificates from "@/components/sections/certificates";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeoForMetadata("/about");

  return {
    title: seo?.metaTitle ?? "About Us",
    description: seo?.metaDescription ?? "",
    openGraph: {
      title: seo?.ogTitle ?? seo?.metaTitle ?? "About Us",
      description: seo?.ogDescription ?? seo?.metaDescription ?? "",
      images: seo?.ogImageKey ? [{ url: seo.ogImageKey }] : [],
    },
  };
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primarymain pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-secondarymain/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondarymain/10 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80 ring-1 ring-inset ring-white/10">
              <Users className="h-3.5 w-3.5" />
              About Us
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              A licensed manpower agency
              <span className="block text-white/80">you can trust.</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-white/75">
              {LICENCE_TEXT} — connecting Nepal&apos;s skilled and hardworking
              people with verified employers across the Gulf, Europe and Asia,
              ethically and transparently.
            </p>
          </div>
        </div>
      </section>

      <StorySection />
      <StatsSection />
      <FeaturesSection />
      <TeamSection />
      <WhyChooseSection />
      <Certificates />
      <CTASection />
    </div>
  );
}

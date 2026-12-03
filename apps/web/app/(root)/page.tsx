import { Hero } from "@/components/sections/hero";
import StatsBand from "@/components/sections/stats-band";
import FeaturedJobs from "@/components/sections/featured-jobs";
import HowWeHelp from "@/components/sections/how-we-help";
import Benefits from "@/components/sections/benefits";
import ServicesSection from "@/components/sections/services/services-section";
import ProcessSection from "@/components/sections/process-section";
import CountriesSection from "@/components/sections/countries-section";
import WhyHire from "@/components/sections/why-hire";
import Partners from "@/components/sections/partners";
import Certificates from "@/components/sections/certificates";
import { Testimonials } from "@/components/sections/testimonials";
import BlogSection from "@/components/sections/blog-section";
import { FaqSection } from "@/components/sections/faq-section";
import CtaBand from "@/components/sections/cta-band";
import { getBlogs } from "@/actions/blog-action";
import { getJobCountries } from "@/actions/job-country-action";
import { getJobCategories } from "@/actions/job-category-action";

export default async function Home() {
  const [posts, countries, categories] = await Promise.all([
    getBlogs({ take: 3, isActive: true }),
    getJobCountries(),
    getJobCategories(),
  ]);

  return (
    <>
      <Hero countries={countries} categories={categories} />
      <StatsBand />
      <FeaturedJobs />
      <HowWeHelp />
      <Benefits />
      <ServicesSection />
      <ProcessSection />
      <CountriesSection />
      <WhyHire />
      <Partners />
      <Certificates />
      <Testimonials />
      <BlogSection posts={posts} />
      <FaqSection />
      <CtaBand />
    </>
  );
}

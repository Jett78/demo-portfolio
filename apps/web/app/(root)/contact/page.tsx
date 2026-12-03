import { getPageSeoForMetadata } from "@/actions/page-seo-action";
import type { Metadata } from "next";
import { Mail } from "lucide-react";
import ContactInfo from "./contact-info";
import ContactForm from "./contact-form";
import { getCompanyProfile } from "@/actions/company-profile-action";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeoForMetadata("/contact");

  return {
    title: seo?.metaTitle ?? "Contact Us",
    description: seo?.metaDescription ?? "",
    openGraph: {
      title: seo?.ogTitle ?? seo?.metaTitle ?? "Contact Us",
      description: seo?.ogDescription ?? seo?.metaDescription ?? "",
      images: seo?.ogImageKey ? [{ url: seo.ogImageKey }] : [],
    },
  };
}

const ContactPage = async () => {
  let companyInfo = null;

  try {
    const data = await getCompanyProfile();
    if (data) {
      companyInfo = {
        ...data,
        createdAt: data.createdAt?.toString() || "",
        updatedAt: data.updatedAt?.toString() || "",
      };
    }
  } catch (error) {
    console.error("Error fetching company profile:", error);
    companyInfo = null;
  }

  return (
    <div className="bg-linear-to-b from-gray-50 to-white">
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
              <Mail className="h-3.5 w-3.5" />
              Contact
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              We&apos;d love to
              <span className="block text-white/80">hear from you.</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-white/75">
              Questions about a job, a demand, or hiring Nepali workers? Send
              us a message — we typically respond within 1–2 business days.
              For urgent matters, please call us directly.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white border-slate-200 rounded-2xl p-4 md:p-6  border">
              <h3 className="text-xl font-bold text-textforeground mb-8">
                Send us a Message
              </h3>
              <ContactForm />
            </div>
          </div>
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-primarymain rounded-2xl p-6 text-white shadow-xl">
              <ContactInfo companyInfo={companyInfo} />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      {companyInfo?.googleMap && (
        <section className="w-full">
          <iframe
            src={
              companyInfo.googleMap.includes("src=")
                ? companyInfo.googleMap.match(/src="([^"]+)"/)?.[1]
                : companyInfo.googleMap
            }
            loading="lazy"
            className="w-full h-[500px] border-t border-gray-200"
          ></iframe>
        </section>
      )}
    </div>
  );
};

export default ContactPage;

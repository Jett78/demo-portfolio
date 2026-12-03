import { Award, BadgeCheck, Building2, ShieldCheck } from "lucide-react";
import { LICENCE_TEXT } from "@/lib/site";

const certificates = [
  {
    icon: ShieldCheck,
    title: "DoFE Licensed",
    description: LICENCE_TEXT.replace("Govt. ", ""),
  },
  {
    icon: BadgeCheck,
    title: "ISO 9001:2015",
    description: "Certified quality management",
  },
  {
    icon: Award,
    title: "NAFEA Member",
    description: "Nepal Association of Foreign Employment Agencies",
  },
  {
    icon: Building2,
    title: "Registered Company",
    description: "Office of the Company Registrar, Nepal",
  },
];

export default function Certificates() {
  return (
    <section className="border-y border-primarymain/10 bg-primarymain/5 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((cert) => (
            <div
              key={cert.title}
              className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-950/5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primarymain to-secondarymain shadow-lg shadow-primarymain/20">
                <cert.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-textforeground">{cert.title}</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-gray-500">
                  {cert.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

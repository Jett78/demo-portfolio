import { getBrands } from "@/actions/brand-action";
import PartnerCard from "../cards/partner-card";
import PartnersSlider from "./partners-slider";

export default async function Partners() {
  const brands = await getBrands();
  const active = brands.filter((b) => b.isActive);

  if (active.length === 0) return null;

  const showSlider = active.length > 5;

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primarymain">
            Our Affiliations
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-textforeground sm:text-4xl">
            Companies We Are Affiliated With
          </h2>
        </div>

        <div className="mt-12">
          {showSlider ? (
            <PartnersSlider brands={active} />
          ) : (
            <div className="flex flex-wrap items-stretch justify-center gap-5">
              {active.map((brand) => (
                <div key={brand.id} className="w-full max-w-56 sm:w-56">
                  <PartnerCard brand={brand} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

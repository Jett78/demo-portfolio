import Image from "next/image";
import { getBrands } from "@/actions/brand-action";

export default async function Partners() {
  const brands = await getBrands();
  const active = brands.filter((b) => b.isActive);

  if (active.length === 0) return null;

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primarymain">
            Our Clients & Partners
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-textforeground sm:text-4xl">
            Trusted by employers worldwide
          </h2>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
          {active.map((brand) =>
            brand.imageKey ? (
              <Image
                key={brand.id}
                src={brand.imageKey}
                alt={brand.name}
                width={140}
                height={56}
                className="h-12 w-auto object-contain opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              />
            ) : (
              <span
                key={brand.id}
                className="text-lg font-extrabold tracking-tight text-gray-400 transition-colors hover:text-gray-700"
              >
                {brand.name}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}

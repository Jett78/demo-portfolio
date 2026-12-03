import Image from "next/image";
import type { Brand } from "@/types/brand";

export default function PartnerCard({ brand }: { brand: Brand }) {
  return (
    <div className="flex h-28 items-center justify-center rounded-2xl bg-white px-6 shadow-xs ring-1 ring-gray-950/5">
      {brand.imageKey ? (
        <Image
          src={brand.imageKey}
          alt={brand.name}
          width={140}
          height={56}
          className="max-h-12 w-auto object-contain"
        />
      ) : (
        <span className="text-center text-base font-semibold tracking-tight text-slate-700">
          {brand.name}
        </span>
      )}
    </div>
  );
}

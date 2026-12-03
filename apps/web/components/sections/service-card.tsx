"use client";

import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import { ArrowRight, Sparkles, Check } from "lucide-react";

interface ServiceCardProps {
  service: any;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const isFeatured = index === 0;

  return (
    <Link
      href={`/services/${service.slug}`}
      className={`group block h-full ${isFeatured ? "sm:col-span-2" : ""}`}
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-xs ring-1 ring-gray-950/5 transition-all duration-300 hover:shadow-xs hover:ring-primarymain/20">
        {/* Image */}
        <div
          className={`relative shrink-0 ${
            isFeatured ? "aspect-[16/10] sm:aspect-[2/1]" : "aspect-[16/10]"
          }`}
        >
          <div className="absolute inset-0 overflow-hidden">
            {service.imageKey ? (
              <Image
                src={service.imageKey}
                alt={service.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-primarymain/10">
                <Sparkles className="h-16 w-16 text-primarymain/50" />
              </div>
            )}
          </div>

          {isFeatured && (
            <div className="absolute top-4 left-4">
              <div className="flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 shadow-xs backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-primarymain" />
                <span className="text-xs font-semibold text-primarymain">
                  Featured
                </span>
              </div>
            </div>
          )}

          {(service.price || service.offerPrice) && (
            <div className="absolute top-4 right-4">
              <div className="rounded-xl bg-white/95 px-3 py-1.5 shadow-xs backdrop-blur-sm">
                {service.offerPrice ? (
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs text-slate-400 line-through">
                      {formatPrice(service.price)}
                    </span>
                    <span className="text-sm font-bold text-primarymain">
                      {formatPrice(service.offerPrice)}
                    </span>
                  </div>
                ) : (
                  <span className="text-sm font-bold text-primarymain">
                    {formatPrice(service.price)}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Icon chip overlapping the image bottom-left */}
          <div className="absolute bottom-0 left-6 z-10 flex h-11 w-11 translate-y-1/2 items-center justify-center rounded-xl bg-primarymain text-white shadow-xs ring-4 ring-white">
            <Sparkles className="h-5 w-5" />
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6 pt-9">
          <h3
            className={`font-bold text-textforeground transition-colors group-hover:text-primarymain ${
              isFeatured ? "text-2xl" : "text-xl"
            }`}
          >
            {service.name}
          </h3>

          {(service.shortDescription || service.description) && (
            <p className="mt-2 text-sm leading-relaxed text-slate-500 line-clamp-2">
              {service.shortDescription || service.description}
            </p>
          )}

          {service.features && service.features.length > 0 && (
            <ul className="mt-5 space-y-2.5">
              {service.features
                .slice(0, 3)
                .map((feature: string, i: number) => (
                  <li
                    key={i}
                    className="flex items-center gap-2.5 text-sm text-slate-600"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primarymain/10">
                      <Check className="h-3 w-3 text-primarymain" />
                    </span>
                    <span className="line-clamp-1">{feature}</span>
                  </li>
                ))}
            </ul>
          )}

          <div className="mt-auto pt-6">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primarymain">
              Learn more
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

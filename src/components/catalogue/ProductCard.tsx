"use client";

import Image from "next/image";
import type { Product } from "@/lib/catalogue";
import { enquiry, useEnquiryList } from "@/lib/enquiryList";
import { rupees } from "@/lib/money";

/**
 * One piece. The photograph is the card. Everything you can do is one round
 * button in its corner: on a mouse it opens into "Ask about this product" when you
 * hover the card; on a phone it is simply there. Added, it turns marigold with a
 * tick, and the same button takes it back out.
 */
export default function ProductCard({
  product,
  tone,
  tall = false,
  fill = false,
  priority = false,
}: {
  product: Product;
  tone: "dark" | "light";
  /** A portrait frame, for photographs that are taller than wide. */
  tall?: boolean;
  /** Crop to fill the frame (photographs that are already framed) instead of fitting inside it. */
  fill?: boolean;
  priority?: boolean;
}) {
  const list = useEnquiryList();
  const added = Boolean(list[product.id]);
  const img = product.images[0];
  const dark = tone === "dark";

  return (
    <article className="cat-card group flex flex-col">
      <div
        className={`relative overflow-hidden ${tall ? "aspect-[7/10]" : "aspect-square"}`}
        style={{ background: img.bg }}
      >
        <Image
          src={img.src}
          alt={product.name}
          width={img.w}
          height={img.h}
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw"
          priority={priority}
          className={`h-full w-full ${
            fill ? "object-cover" : "object-contain"
          }`}
        />

        {/* Round button, with its label as a separate pill that fades in beside it.
            Nothing is clipped or resized, only opacity and transform change, so it
            never passes through a half-drawn shape. */}
        <div className="absolute right-3 bottom-3 flex items-center gap-2">
          <span
            aria-hidden="true"
            className="label bg-cream text-maroon pointer-events-none translate-x-2 px-4 py-3 whitespace-nowrap opacity-0 shadow-[0_6px_22px_rgba(36,26,29,0.28)] transition-[opacity,transform] duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100 max-md:hidden"
          >
            {added ? "In your enquiry · Remove" : "Ask about this product"}
          </span>
          <button
            type="button"
            onClick={() =>
              added ? enquiry.remove(product.id) : enquiry.add(product.id)
            }
            aria-pressed={added}
            aria-label={
              added
                ? `Remove ${product.name} from your enquiry`
                : `Ask about ${product.name}`
            }
            className={`grid size-11 place-items-center shadow-[0_6px_22px_rgba(36,26,29,0.28)] transition-colors duration-200 ${
              added
                ? "bg-marigold text-maroon-deep"
                : "bg-cream text-maroon hover:bg-marigold"
            }`}
          >
            <svg
              viewBox="0 0 16 16"
              className="size-[1.1rem]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {added ? (
                <path d="M3 8.5l3.2 3.2L13 4.8" />
              ) : (
                <path d="M8 3v10M3 8h10" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3
          className={`display text-[clamp(1.15rem,1.7vw,1.5rem)] leading-[1.1] ${
            dark ? "text-cream" : "text-maroon"
          }`}
        >
          {product.name}
        </h3>
        <p
          className={`display tnum shrink-0 text-[clamp(1.05rem,1.4vw,1.25rem)] ${
            dark ? "text-marigold" : "text-maroon"
          }`}
        >
          {rupees(product.price)}
        </p>
      </div>

      <p className={`label mt-2 ${dark ? "text-cream/50" : "text-ink/45"}`}>
        {product.code ? product.code : "Quilted"}
        {product.colours ? ` · ${product.colours.join(", ")}` : ""}
      </p>

      {product.description && (
        <p
          className={`mt-3 max-w-[40ch] text-[0.9rem] leading-relaxed font-light ${
            dark ? "text-cream/65" : "text-ink/60"
          }`}
        >
          {product.description}
        </p>
      )}
    </article>
  );
}

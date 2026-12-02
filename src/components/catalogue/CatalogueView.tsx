"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Cursor from "@/components/Cursor";
import { Wordmark } from "@/components/Logo";
import ScrollLink from "@/components/ScrollLink";
import SmoothScroll from "@/components/SmoothScroll";
import {
  COLLECTIONS,
  PRODUCTS,
  type CollectionId,
  type Product,
} from "@/lib/catalogue";
import { useEnquiryList } from "@/lib/enquiryList";
import { reveal } from "@/lib/motion";
import { site } from "@/lib/site";
import EnquirySheet from "./EnquirySheet";
import ProductCard from "./ProductCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Each collection's ground: the jewellery sits on maroon, where its photographs were taken. */
const GROUND: Record<CollectionId, { bg: string; tone: "dark" | "light" }> = {
  jewellery: { bg: "bg-maroon", tone: "dark" },
  ranisa: { bg: "bg-cream", tone: "light" },
  kala: { bg: "bg-paper", tone: "light" },
  urban: { bg: "bg-cream", tone: "light" },
  bags: { bg: "bg-paper", tone: "light" },
};

/** Splits a collection into runs of the same photo shape, so every row of cards lines up. */
function groupByShape(items: Product[]) {
  const groups: { tall: boolean; items: Product[] }[] = [];
  for (const p of items) {
    const tall = p.images[0].w / p.images[0].h < 0.85;
    const last = groups[groups.length - 1];
    if (last && last.tall === tall) last.items.push(p);
    else groups.push({ tall, items: [p] });
  }
  return groups;
}

export default function CatalogueView() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<CollectionId | null>(null);
  const list = useEnquiryList();
  const count = Object.values(list).reduce((n, q) => n + q, 0);

  // Which collection is on screen, for the bar.
  useEffect(() => {
    const els = COLLECTIONS.map((c) => document.getElementById(c.id)).filter(
      (e): e is HTMLElement => Boolean(e),
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) setActive(e.target.id as CollectionId);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The title, one line at a time out of its own mask.
        gsap.from(".cat-line", {
          yPercent: 110,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.1,
          delay: 0.15,
        });
        gsap.from(".cat-hero-rise", {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.07,
          delay: 0.5,
        });
        gsap.utils
          .toArray<HTMLElement>(".cat-head")
          .forEach((el) =>
            reveal(el, { exit: false, duration: 0.9, from: { y: 32 } }),
          );
        gsap.utils.toArray<HTMLElement>(".cat-rule").forEach((el) =>
          gsap.fromTo(
            el,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 92%",
                end: "top 55%",
                scrub: true,
              },
            },
          ),
        );
        // Products arrive in the order they are met, a beat apart.
        gsap.set(".cat-card", { opacity: 0, y: 28 });
        ScrollTrigger.batch(".cat-card", {
          start: "top 94%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.05,
              overwrite: true,
            }),
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const enquiryButton = (cls: string) => (
    <button type="button" onClick={() => setOpen(true)} className={cls}>
      Your enquiry
      <span
        className={`tnum grid min-w-6 place-items-center px-1.5 py-0.5 text-[0.7rem] leading-none ${
          count > 0 ? "bg-marigold text-maroon-deep" : "bg-current/15"
        }`}
      >
        {count}
      </span>
    </button>
  );

  return (
    <main ref={root} className="bg-cream text-ink">
      <SmoothScroll />
      <Cursor />

      {/* The way in: maroon, the title large, the five collections as an index. */}
      <section
        data-cursor-invert
        className="cat-hero u-grain u-grain-dark bg-maroon text-cream relative flex min-h-[100svh] flex-col overflow-hidden"
      >
        <header className="relative z-10 mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-[var(--gutter)] pt-[max(1rem,env(safe-area-inset-top))]">
          <Link
            href="/"
            aria-label={`${site.name}, home`}
            className="flex min-h-12 items-center"
          >
            <Wordmark className="text-marigold h-[1rem] w-auto" />
          </Link>
          {enquiryButton(
            "label hover:text-marigold inline-flex min-h-11 items-center gap-3 border-b border-current/40 transition-colors",
          )}
        </header>

        <div className="cat-hero-inner relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-end gap-[var(--space-4)] px-[var(--gutter)] pt-[var(--space-3)] pb-[max(var(--gutter),env(safe-area-inset-bottom))]">
          <h1 className="display text-[clamp(3.4rem,13vw,13rem)] leading-[0.92] tracking-[-0.03em]">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="cat-line block">Products</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="cat-line block">
                from the <span className="text-marigold">trunk.</span>
              </span>
            </span>
          </h1>

          <div className="grid gap-x-[2vw] gap-y-[var(--space-3)] md:grid-cols-12">
            <p className="cat-hero-rise text-cream/75 max-w-[38ch] text-[clamp(1rem,1.4vw,1.2rem)] leading-relaxed font-light md:col-span-5">
              Tap <span className="text-marigold">Ask about this product</span>{" "}
              on anything you like, then send us your list. Nothing is paid for
              here: we reply by email to sort out what&apos;s in stock and how
              to get it.
            </p>

            <ul className="md:col-span-7">
              {COLLECTIONS.map((c) => {
                const items = PRODUCTS.filter((p) => p.collection === c.id);
                const thumb = items[0].images[0];
                return (
                  <li key={c.id} className="cat-hero-rise">
                    <ScrollLink
                      href={`/catalogue#${c.id}`}
                      className="group border-cream/20 hover:border-marigold flex min-h-14 items-center justify-between gap-4 border-t py-3 transition-colors"
                    >
                      <span className="display group-hover:text-marigold text-[clamp(1.2rem,2.2vw,1.9rem)] transition-[color,transform] duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2">
                        {c.title}
                      </span>
                      <span className="flex items-center gap-4">
                        <span className="label text-cream/55">
                          {items.length} products
                        </span>
                        <span className="relative hidden size-12 overflow-hidden sm:block">
                          <Image
                            src={thumb.src}
                            alt=""
                            width={96}
                            height={96}
                            className="h-full w-full scale-90 object-cover opacity-70 transition-[transform,opacity] duration-700 ease-[var(--ease-expo)] group-hover:scale-110 group-hover:opacity-100"
                          />
                        </span>
                      </span>
                    </ScrollLink>
                  </li>
                );
              })}
              <li className="border-cream/20 border-t" aria-hidden="true" />
            </ul>
          </div>
        </div>
      </section>

      {/* The bar: where you are in the catalogue, and your list, once you've left the hero. */}
      <nav
        aria-label="Collections"
        className="bg-cream text-maroon border-maroon/15 sticky top-0 z-40 border-b pt-[env(safe-area-inset-top)]"
      >
        <div className="mx-auto flex w-full max-w-[1600px] items-center gap-6 px-[var(--gutter)]">
          <Link
            href="/"
            aria-label={`${site.name}, home`}
            className="hidden min-h-12 items-center md:flex"
          >
            <Wordmark className="h-[0.85rem] w-auto" />
          </Link>
          <ul className="no-scrollbar -mx-1 flex flex-1 gap-1 overflow-x-auto">
            {COLLECTIONS.map((c) => (
              <li key={c.id} className="shrink-0">
                <ScrollLink
                  href={`/catalogue#${c.id}`}
                  aria-current={active === c.id ? "true" : undefined}
                  className={`label relative inline-flex min-h-12 items-center px-3 transition-colors ${
                    active === c.id
                      ? "text-maroon"
                      : "text-maroon/55 hover:text-maroon"
                  }`}
                >
                  {c.title}
                  <span
                    aria-hidden="true"
                    className={`bg-marigold absolute inset-x-3 bottom-0 h-0.5 origin-left transition-transform duration-500 ease-[var(--ease-expo)] ${
                      active === c.id ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </ScrollLink>
              </li>
            ))}
          </ul>
          {enquiryButton(
            "label text-maroon hover:text-maroon-deep inline-flex min-h-12 shrink-0 items-center gap-3 transition-colors",
          )}
        </div>
      </nav>

      {COLLECTIONS.map((c, ci) => {
        const items = PRODUCTS.filter((p) => p.collection === c.id);
        const g = GROUND[c.id];
        const dark = g.tone === "dark";
        return (
          <section
            key={c.id}
            id={c.id}
            {...(dark ? { "data-cursor-invert": true } : {})}
            className={`${g.bg} ${dark ? "text-cream" : "text-ink"} relative scroll-mt-12 py-[var(--space-section)]`}
          >
            <div className="relative mx-auto w-full max-w-[1600px] px-[var(--gutter)]">
              <div className="cat-head grid items-end gap-x-[2vw] gap-y-[var(--space-1)] md:grid-cols-12">
                <h2
                  className={`display text-[clamp(2.4rem,7.4vw,7rem)] leading-[0.98] tracking-[-0.02em] md:col-span-8 ${
                    dark ? "text-cream" : "text-maroon"
                  }`}
                >
                  {c.title}
                </h2>
                <p
                  className={`max-w-[34ch] text-[clamp(0.95rem,1.2vw,1.1rem)] leading-relaxed font-light md:col-span-4 md:justify-self-end ${
                    dark ? "text-cream/70" : "text-ink/65"
                  }`}
                >
                  {c.blurb}{" "}
                  <span className="label opacity-60">
                    {items.length} products
                  </span>
                </p>
              </div>
              <div
                className={`cat-rule mt-[var(--space-3)] h-px origin-left ${
                  dark ? "bg-cream/30" : "bg-maroon/25"
                }`}
              />

              {groupByShape(items).map((group, gi) => (
                <div
                  key={gi}
                  className="mt-[var(--space-3)] grid grid-cols-2 gap-x-[clamp(0.75rem,2vw,2rem)] gap-y-[var(--space-4)] sm:grid-cols-3 lg:grid-cols-4"
                >
                  {group.items.map((p, i) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      tone={g.tone}
                      tall={group.tall}
                      fill={c.id === "jewellery"}
                      priority={ci === 0 && gi === 0 && i < 4}
                    />
                  ))}
                </div>
              ))}
            </div>
          </section>
        );
      })}

      <footer
        data-cursor-invert
        className="u-grain u-grain-dark bg-maroon text-cream relative flex min-h-[70svh] flex-col justify-between overflow-hidden pt-[var(--space-4)] pb-[max(var(--gutter),env(safe-area-inset-bottom))]"
      >
        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-baseline justify-between gap-x-8 gap-y-2 px-[var(--gutter)]">
          <p className="text-cream/70 max-w-[46ch] text-[0.95rem] leading-relaxed font-light">
            Prices are per product. Stock changes as the trunk is unpacked, so
            we&apos;ll confirm what&apos;s available when we reply.
          </p>
          <Link
            href="/"
            className="label hover:text-marigold min-h-11 inline-flex items-center border-b border-current/40 transition-colors"
          >
            Back to the trunk
          </Link>
        </div>
        <div className="mx-auto w-full max-w-[1600px] px-[var(--gutter)]">
          <Wordmark className="text-marigold block h-auto w-full" />
        </div>
        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-end justify-between gap-x-8 gap-y-2 px-[var(--gutter)]">
          <p className="display text-cream/80 text-[clamp(1.05rem,1.4vw,1.3rem)]">
            Rather talk?{" "}
            <a
              className="text-cream hover:text-marigold border-b border-current/40 transition-colors"
              href={`tel:${site.phone.tel}`}
            >
              {site.phone.display}
            </a>
          </p>
          <a
            className="label hover:text-marigold min-h-11 inline-flex items-center border-b border-current/40 transition-colors"
            href={`mailto:${site.social.email}`}
          >
            {site.social.email}
          </a>
        </div>
      </footer>

      {count > 0 && !open && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-[var(--gutter)] pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="bg-cream text-maroon pointer-events-auto mx-auto flex w-full max-w-[34rem] items-center justify-between gap-4 py-2 pr-2 pl-5 shadow-[0_14px_44px_rgba(36,26,29,0.4)]">
            <p className="flex items-center gap-3">
              <span className="bg-marigold text-maroon-deep tnum grid min-w-7 place-items-center px-2 py-1 text-[0.8rem] leading-none font-medium">
                {count}
              </span>
              <span className="label">
                {count === 1 ? "product" : "products"} in your enquiry
              </span>
            </p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="bg-maroon text-cream hover:bg-maroon-deep label inline-flex min-h-11 items-center gap-2 px-5 transition-colors"
            >
              Review and send
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}

      {open && <EnquirySheet onClose={() => setOpen(false)} />}
    </main>
  );
}

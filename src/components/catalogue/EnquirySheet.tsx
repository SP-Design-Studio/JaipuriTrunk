"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/Logo";
import { PRODUCTS } from "@/lib/catalogue";
import { MAX_QTY, enquiry, useEnquiryList } from "@/lib/enquiryList";
import { rupees } from "@/lib/money";
import { site } from "@/lib/site";

/** One question at a time, in this order. */
const STEPS = ["products", "name", "note", "send"] as const;
type Step = (typeof STEPS)[number];

/** The big answer field: display type on the maroon, a line that turns marigold when you're in it. */
const answer =
  "display w-full border-b-2 border-cream/30 bg-transparent pb-3 text-[clamp(1.9rem,5.4vw,4.4rem)] leading-[1.1] text-cream outline-none transition-colors placeholder:text-cream/25 focus:border-marigold";
const question =
  "display text-[clamp(2.2rem,6vw,5.6rem)] leading-[1] tracking-[-0.02em] outline-none";
const hint =
  "text-cream/55 mt-4 max-w-[46ch] text-[clamp(0.95rem,1.3vw,1.1rem)] font-light";
const primary =
  "bg-marigold text-maroon-deep hover:bg-cream label inline-flex min-h-14 items-center gap-3 px-8 transition-colors disabled:opacity-60";
/** A small, repeatable lean per print, so the rail never reads as a row of upright boxes. */
const LEAN = [-2.2, 1.6, -1.2, 2.2, -1.8, 1.2];
const quiet =
  "label text-cream/70 hover:text-marigold min-h-11 inline-flex items-center border-b border-current/40 transition-colors disabled:opacity-40";

/**
 * The enquiry, as a conversation: one question fills the screen, you answer it
 * and press Enter, the next arrives. Which products, your name, a note, and then
 * the enquiry opens in WhatsApp, written out and ready to send. The message comes
 * from the visitor's own number, which is the check that they are a person.
 */
/** The enquiry as a WhatsApp message: who, what, how many, and what it comes to. */
function message(
  name: string,
  note: string,
  lines: { p: (typeof PRODUCTS)[number]; qty: number }[],
  total: number,
) {
  const rows = lines.map(
    ({ p, qty }) =>
      `• ${p.name}${p.code ? ` (${p.code})` : ""} × ${qty} · ${rupees(p.price * qty)}`,
  );
  const text = [
    "Hi JaipuriTrunk, I'd like to ask about these products:",
    "",
    ...rows,
    "",
    `Total: about ${rupees(total)}`,
  ];
  if (note.trim()) text.push(`Note: ${note.trim()}`);
  text.push("", `Name: ${name.trim()}`);
  return text.join("\n");
}

export default function EnquirySheet({ onClose }: { onClose: () => void }) {
  const list = useEnquiryList();
  const lines = PRODUCTS.filter((p) => list[p.id]).map((p) => ({
    p,
    qty: list[p.id],
  }));
  const total = lines.reduce((n, l) => n + l.p.price * l.qty, 0);
  const totalQty = lines.reduce((n, l) => n + l.qty, 0);

  const [step, setStep] = useState<Step>("products");
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const field = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const rail = useRef<HTMLUListElement>(null);
  const at = STEPS.indexOf(step);

  // Escape closes; the page behind stays still.
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    return () => {
      window.__lenis?.start();
      window.removeEventListener("keydown", key);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  // Each question puts the cursor in its field.
  useEffect(() => {
    field.current?.focus({ preventScroll: true });
  }, [step]);

  const go = (to: Step) => {
    setError("");
    setStep(to);
  };

  /** Enter on a step: check the answer, then move on. */
  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    if (step === "products") {
      if (lines.length === 0) return setError("Add a product first.");
      return go("name");
    }
    if (step === "name") {
      if (name.trim().length < 2) return setError("Tell us your name.");
      return go("note");
    }
    if (step === "note") return go("send");
  }

  const link = `https://wa.me/${site.phone.tel.replace(/\D/g, "")}?text=${encodeURIComponent(
    message(name, note, lines, total),
  )}`;

  const back: Partial<Record<Step, Step>> = {
    name: "products",
    note: "name",
    send: "note",
  };

  const err = error && (
    <p role="alert" className="text-marigold mt-4 text-[0.95rem]">
      {error}
    </p>
  );
  const enter = (
    <p className="text-cream/40 mt-3 hidden text-[0.85rem] font-light sm:block">
      Press <span className="text-cream/70">Enter ↵</span>
    </p>
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your enquiry"
      data-cursor-invert
      data-lenis-prevent
      className="sheet-in bg-maroon text-cream fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain"
    >
      <header className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-[var(--gutter)] pt-[max(1rem,env(safe-area-inset-top))]">
        <Wordmark className="text-marigold h-[1rem] w-auto" />
        <button
          type="button"
          onClick={onClose}
          className="label hover:text-marigold inline-flex min-h-11 items-center gap-3 border-b border-current/40 transition-colors"
        >
          Close
          <span aria-hidden="true">×</span>
        </button>
      </header>

      {/* How far along: a hairline that fills with marigold. */}
      <div className="bg-cream/15 mx-auto mt-3 h-px w-[calc(100%-2*var(--gutter))] max-w-[1400px]">
        <div
          className="bg-marigold h-full origin-left transition-transform duration-700 ease-[var(--ease-expo)]"
          style={{ transform: `scaleX(${at / (STEPS.length - 1)})` }}
        />
      </div>

      <form
        onSubmit={submit}
        noValidate
        className={`mx-auto flex w-full flex-1 flex-col justify-center py-[var(--space-3)] ${
          step === "products" ? "" : "max-w-[1100px] px-[var(--gutter)]"
        }`}
      >
        <div key={step} className="step-in">
          {step === "products" && (
            <>
              <div className="mx-auto w-full max-w-[1400px] px-[var(--gutter)]">
                <h2 className={question}>
                  Your <span className="text-marigold">products.</span>
                </h2>
                <p className={hint}>
                  Not a bill. You pay nothing here; we confirm stock and price
                  when we reply on WhatsApp.
                </p>
              </div>

              {lines.length === 0 ? (
                <p
                  className={`${hint} mx-auto w-full max-w-[1400px] px-[var(--gutter)]`}
                >
                  Nothing here yet. Close this and tap the + on anything you
                  like.
                </p>
              ) : (
                <>
                  {/* The products, laid out like prints on a table: a rail you move
                      along, each one a little askew, straightening when you reach
                      for it. */}
                  <ul
                    ref={rail}
                    className="no-scrollbar mt-[var(--space-3)] flex snap-x [&>li:first-child]:ml-auto [&>li:last-child]:mr-auto snap-mandatory gap-[clamp(1rem,2.4vw,2.2rem)] overflow-x-auto px-[var(--gutter)] py-6"
                  >
                    {lines.map(({ p, qty }, i) => (
                      <li
                        key={p.id}
                        className="paper-card group relative w-[clamp(11rem,19vw,15rem)] shrink-0 snap-center p-2.5 pb-3 text-maroon shadow-[0_18px_40px_-14px_rgba(20,6,10,0.55)] transition-transform duration-500 ease-[var(--ease-expo)] rotate-[var(--r)] hover:-translate-y-2 hover:rotate-0"
                        style={{
                          transform: `rotate(${LEAN[i % LEAN.length]}deg)`,
                        }}
                      >
                        <Image
                          src={p.images[0].src}
                          alt={p.name}
                          width={360}
                          height={360}
                          className="aspect-square w-full object-cover"
                          style={{ background: p.images[0].bg }}
                        />
                        <button
                          type="button"
                          aria-label={`Remove ${p.name}`}
                          onClick={() => enquiry.remove(p.id)}
                          className="bg-cream text-maroon hover:bg-marigold absolute top-4 right-4 grid size-8 place-items-center transition-colors"
                        >
                          <svg
                            viewBox="0 0 16 16"
                            className="size-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            aria-hidden="true"
                          >
                            <path d="M4 4l8 8M12 4l-8 8" />
                          </svg>
                        </button>
                        <p className="display mt-3 text-[1.1rem] leading-[1.1]">
                          {p.name}
                        </p>
                        <p className="label text-ink/45 mt-1.5">
                          {p.code ? `${p.code} · ` : ""}
                          {rupees(p.price)}
                        </p>
                        <div className="border-maroon/25 mt-3 flex items-center justify-between border">
                          <button
                            type="button"
                            aria-label={`One fewer ${p.name}`}
                            onClick={() => enquiry.setQty(p.id, qty - 1)}
                            className="hover:text-marigold grid size-10 place-items-center text-lg transition-colors"
                          >
                            −
                          </button>
                          <span className="tnum text-sm" aria-live="polite">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`One more ${p.name}`}
                            disabled={qty >= MAX_QTY}
                            onClick={() => enquiry.setQty(p.id, qty + 1)}
                            className="hover:text-marigold grid size-10 place-items-center text-lg transition-colors disabled:opacity-30"
                          >
                            +
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mx-auto mt-[var(--space-2)] flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-x-8 gap-y-[var(--space-2)] px-[var(--gutter)]">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        aria-label="Scroll the products left"
                        onClick={() =>
                          rail.current?.scrollBy({
                            left: -320,
                            behavior: "smooth",
                          })
                        }
                        className="border-cream/30 hover:border-marigold hover:text-marigold grid size-12 place-items-center border transition-colors"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        aria-label="Scroll the products right"
                        onClick={() =>
                          rail.current?.scrollBy({
                            left: 320,
                            behavior: "smooth",
                          })
                        }
                        className="border-cream/30 hover:border-marigold hover:text-marigold grid size-12 place-items-center border transition-colors"
                      >
                        →
                      </button>
                    </div>
                    <p className="flex items-baseline gap-4">
                      <span className="label text-cream/60">
                        {totalQty} in all · worth about
                      </span>
                      <span className="display tnum text-marigold text-[clamp(1.6rem,3vw,2.4rem)]">
                        {rupees(total)}
                      </span>
                    </p>
                  </div>
                </>
              )}
              <div className="mx-auto w-full max-w-[1400px] px-[var(--gutter)]">
                {err}
                <button
                  type="submit"
                  disabled={lines.length === 0}
                  className={`${primary} mt-[var(--space-2)]`}
                >
                  Looks right <span aria-hidden="true">→</span>
                </button>
              </div>
            </>
          )}

          {step === "name" && (
            <>
              <label htmlFor="q-name" className={question}>
                What should we call you?
              </label>
              <input
                ref={field}
                id="q-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                maxLength={80}
                placeholder="Your name"
                className={`${answer} mt-[var(--space-2)]`}
              />
              {err}
              <div className="mt-[var(--space-2)] flex flex-wrap items-center gap-x-8 gap-y-3">
                <button type="submit" className={primary}>
                  OK <span aria-hidden="true">→</span>
                </button>
                {enter}
              </div>
            </>
          )}

          {step === "note" && (
            <>
              <label
                htmlFor="q-note"
                className="display block text-[clamp(1.6rem,3.2vw,2.6rem)] leading-[1.1] tracking-[-0.01em]"
              >
                Want to add <span className="text-marigold">a line?</span>
              </label>
              <input
                ref={field}
                id="q-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={200}
                placeholder="Optional"
                className="display border-cream/30 text-cream placeholder:text-cream/25 focus:border-marigold mt-[var(--space-2)] w-full max-w-[34rem] border-b-2 bg-transparent pb-2 text-[clamp(1.1rem,2vw,1.5rem)] outline-none transition-colors"
              />
              <ul className="mt-4 flex flex-wrap gap-2">
                {[
                  "Is this in stock?",
                  "Can I get it in another colour?",
                  "I'd like to see it in person",
                ].map((t) => (
                  <li key={t}>
                    <button
                      type="button"
                      onClick={() => {
                        setNote(t);
                        field.current?.focus();
                      }}
                      className="border-cream/30 text-cream/70 hover:border-marigold hover:text-marigold label min-h-10 border px-3 normal-case tracking-normal transition-colors"
                    >
                      {t}
                    </button>
                  </li>
                ))}
              </ul>
              {err}
              <div className="mt-[var(--space-2)] flex flex-wrap items-center gap-x-8 gap-y-3">
                <button type="submit" className={primary}>
                  {note.trim() ? "OK" : "Skip"}
                  <span aria-hidden="true">→</span>
                </button>
                {enter}
              </div>
            </>
          )}

          {step === "send" && (
            <>
              <h2 className={question}>
                Send it on <span className="text-marigold">WhatsApp.</span>
              </h2>
              <p className={hint}>
                {totalQty} {totalQty === 1 ? "product" : "products"}, worth
                about {rupees(total)}. WhatsApp opens with your list already
                written; just press send. We&apos;ll reply there with
                what&apos;s available and how to get it. Nothing is charged.
              </p>
              <div className="mt-[var(--space-2)] flex flex-wrap items-center gap-x-8 gap-y-3">
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={primary}
                  onClick={() => {
                    enquiry.clear();
                    onClose();
                  }}
                >
                  Open WhatsApp <span aria-hidden="true">→</span>
                </a>
                <span className="text-cream/50 text-[0.9rem] font-light">
                  or call {site.phone.display}
                </span>
              </div>
            </>
          )}
        </div>
      </form>

      {back[step] && (
        <footer className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-[var(--gutter)] pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            className={quiet}
            onClick={() => go(back[step]!)}
          >
            ← Back
          </button>
          <p className="label text-cream/45">
            {lines.length} {lines.length === 1 ? "product" : "products"} ·{" "}
            {rupees(total)}
          </p>
        </footer>
      )}
    </div>
  );
}

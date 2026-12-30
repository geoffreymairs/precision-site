"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { jobTypes, PHONE_DISPLAY, PHONE_TEL, type JobType } from "@/lib/site";

const ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "ac6dd25a-6e5a-4f49-87ed-223a9dc4158e";

type Status = "idle" | "loading" | "error";

interface QuoteFormProps {
  defaultJobType?: JobType;
  heading?: string;
  idPrefix?: string;
}

const fieldClass =
  "w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-stone-900 placeholder-stone-400 hover:border-stone-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-400/40 text-sm transition";

const labelClass = "block text-xs font-bold uppercase tracking-wide text-stone-600 mb-1.5";

export default function QuoteForm({
  defaultJobType = "Not sure / something else",
  heading = "Get a free quote",
  idPrefix = "q",
}: QuoteFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New quote request: ${data.job_type}`,
          from_name: "Precision Digger Worx website",
          ...data,
        }),
      });
      const json = await res.json();
      if (json.success) {
        form.reset();
        router.push("/thank-you");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div
      id="quote"
      className="scroll-mt-28 relative bg-white border-2 border-stone-950 shadow-[10px_10px_0_0_var(--color-stone-950)]"
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-3 mb-5">
          <div>
            <h2 className="text-2xl sm:text-[1.7rem] font-black uppercase text-stone-950 text-balance">{heading}</h2>
            <p className="text-sm text-stone-500 mt-1">No obligation. Usually same-day reply.</p>
          </div>
          <span className="flex-shrink-0 bg-stone-950 text-amber-400 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-none">
            Free
          </span>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor={`${idPrefix}-name`} className={labelClass}>
                Name <span className="text-stone-400">*</span>
              </label>
              <input id={`${idPrefix}-name`} name="name" type="text" required autoComplete="name" className={fieldClass} />
            </div>
            <div>
              <label htmlFor={`${idPrefix}-phone`} className={labelClass}>
                Phone <span className="text-stone-400">*</span>
              </label>
              <input id={`${idPrefix}-phone`} name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={fieldClass} />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor={`${idPrefix}-address`} className={labelClass}>
                Address
              </label>
              <input id={`${idPrefix}-address`} name="address" type="text" autoComplete="street-address" placeholder="e.g. 12 Gloucester St, Taradale" className={fieldClass} />
            </div>
            <div>
              <label htmlFor={`${idPrefix}-job`} className={labelClass}>
                Job type
              </label>
              <select id={`${idPrefix}-job`} name="job_type" defaultValue={defaultJobType} className={fieldClass}>
                {((jobTypes as readonly JobType[]).includes(defaultJobType)
                  ? jobTypes
                  : [defaultJobType, ...jobTypes]
                ).map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor={`${idPrefix}-message`} className={labelClass}>
              Message
            </label>
            <textarea
              id={`${idPrefix}-message`}
              name="message"
              rows={3}
              placeholder="Tell us a bit about the job, size, access and timing"
              className={`${fieldClass} resize-none`}
            />
          </div>

          {status === "error" && (
            <p role="alert" className="text-red-600 text-sm text-center">
              Something went wrong, please try again or call Billy directly.
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="group w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-stone-950 font-extrabold uppercase tracking-wide py-4 text-base sm:text-lg shadow-[5px_5px_0_0_var(--color-stone-950)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
          >
            {status === "loading" ? "Sending..." : "Get My Free Quote"}
            {status !== "loading" && (
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            )}
          </button>
          <p className="text-sm text-stone-500 text-center">
            Prefer to talk? Call Billy on{" "}
            <a href={PHONE_TEL} className="text-stone-950 font-bold underline decoration-amber-500 decoration-2 underline-offset-4 hover:underline hover:decoration-amber-500 hover:decoration-2 hover:underline-offset-4 whitespace-nowrap">
              {PHONE_DISPLAY}
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}

"use client";

import { ArrowUpRight, Check, Copy } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { captureFunnelEvent } from "@/lib/analytics";
import { site } from "@/lib/site";

const SUBJECT = "STOREFRONT - Closer or Setter";

const TEMPLATE_BODY = [
  "Role: [Closer or Setter]",
  "Highest closed B2B deal size: $",
  "Vertical:",
  "",
  "60-second voice note link (Loom/Vocaroo) OR 4-sentence written answer:",
  "\"A COO burning $30K/month on manual support and data entry tells you they've been burned by AI agencies before. How do you pitch our credited audit and 100%-owned custom storefront to get them to check fit?\"",
  "",
  "[Paste link or write 4 sentences here]",
].join("\n");

const CLIPBOARD_PROMPT = `To: ${site.email}\nSubject: ${SUBJECT}\n\n${TEMPLATE_BODY}`;

const MAILTO_HREF = `mailto:${site.email}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(TEMPLATE_BODY)}`;

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export function AsyncApplyCard() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [liveMessage, setLiveMessage] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastAnnouncementRef = useRef("");

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const announce = (msg: string) => {
    const next = msg === lastAnnouncementRef.current ? `${msg}\u00A0` : msg;
    lastAnnouncementRef.current = next;
    setLiveMessage("");
    requestAnimationFrame(() => setLiveMessage(next));
  };

  const handleCopy = async () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    let ok = false;
    try {
      await navigator.clipboard.writeText(CLIPBOARD_PROMPT);
      ok = true;
    } catch {
      ok = legacyCopy(CLIPBOARD_PROMPT);
    }

    if (ok) {
      captureFunnelEvent("careers_prompt_copied");
      setCopyState("copied");
      announce("Copied");
    } else {
      setCopyState("failed");
      announce("Copy failed");
    }

    timerRef.current = setTimeout(() => {
      setCopyState("idle");
      setLiveMessage("");
    }, 2400);
  };

  return (
    <div className="overflow-hidden rounded-[10px] border border-line-strong bg-ink-2 shadow-[0_40px_120px_-40px_rgb(0_0_0/0.8)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-ink px-5 py-3.5 md:px-8">
        <p className="annot text-survey">No resumes. No intro calls. Strictly async email screening.</p>
        <span className="font-mono text-[0.78rem] text-moss">{site.email}</span>
      </div>

      <div className="grid gap-10 p-6 md:p-9 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <h3 className="h3 text-bone">How to apply in under 5 minutes.</h3>
          <ol className="mt-6 divide-y divide-line border-y border-line">
            <li className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr] sm:gap-5">
              <span className="annot pt-1 text-survey">01</span>
              <div className="text-bone-dim">
                <p className="text-bone">
                  Email{" "}
                  <a href={MAILTO_HREF} className="underline decoration-survey underline-offset-4 hover:text-survey">
                    {site.email}
                  </a>{" "}
                  with the exact subject line:
                </p>
                <p className="mt-2.5 inline-block rounded-[var(--radius-surface)] border border-line bg-ink px-3 py-1.5 font-mono text-[0.86rem] text-bone">
                  STOREFRONT - [Closer or Setter]
                </p>
              </div>
            </li>
            <li className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr] sm:gap-5">
              <span className="annot pt-1 text-survey">02</span>
              <p className="text-bone-dim">
                Include your <strong className="font-medium text-bone">highest closed B2B deal size</strong> and{" "}
                <strong className="font-medium text-bone">vertical</strong>.
              </p>
            </li>
            <li className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr] sm:gap-5">
              <span className="annot pt-1 text-survey">03</span>
              <div>
                <p className="text-bone-dim">
                  Include a <strong className="font-medium text-bone">60-second voice note link</strong> (Loom/Vocaroo)
                  or a <strong className="font-medium text-bone">4-sentence written answer</strong> to:
                </p>
                <blockquote className="mt-3 border-l-2 border-survey pl-4 text-[0.95rem] italic text-bone">
                  &ldquo;A COO burning $30K/month on manual support and data entry tells you they&rsquo;ve been burned by
                  AI agencies before. How do you pitch our credited audit and 100%-owned custom storefront to get them
                  to check fit?&rdquo;
                </blockquote>
              </div>
            </li>
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={MAILTO_HREF}
              onClick={() => captureFunnelEvent("careers_mailto_clicked")}
              className="group inline-flex min-h-12 items-center gap-3 whitespace-nowrap rounded-full bg-survey py-2 pl-5 pr-2 text-[0.95rem] font-medium text-survey-ink transition-[transform,background-color] duration-300 ease-[var(--ease-out-expo)] hover:bg-survey-soft active:scale-[0.97]"
            >
              <span>Launch Pre-Filled Email</span>
              <span className="grid size-8 place-items-center rounded-full bg-survey-ink/10 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:scale-105">
                <ArrowUpRight weight="bold" className="size-3.5" aria-hidden />
              </span>
            </a>

            <div className="inline-flex items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                data-copied={copyState === "copied" ? "" : undefined}
                data-failed={copyState === "failed" ? "" : undefined}
                className={`inline-flex min-h-12 items-center gap-2.5 whitespace-nowrap rounded-full border px-5 py-2.5 text-[0.95rem] font-medium transition-[border-color,background-color,color,transform] duration-200 active:scale-[0.97] ${
                  copyState === "copied"
                    ? "border-survey bg-survey/12 text-survey"
                    : "border-line-strong bg-ink text-bone hover:border-bone-dim"
                }`}
              >
                {copyState === "copied" ? (
                  <Check weight="bold" className="size-4 text-survey" aria-hidden />
                ) : (
                  <Copy weight="light" className="size-4" aria-hidden />
                )}
                <span>
                  {copyState === "copied"
                    ? "Copied"
                    : copyState === "failed"
                      ? "Copy failed"
                      : "Copy Application Prompt"}
                </span>
              </button>
              <span role="status" aria-live="polite" className="sr-only">
                {liveMessage}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col rounded-[var(--radius-surface)] border border-line bg-ink">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <span className="annot text-moss">Email prompt template</span>
            <span className="font-mono text-[0.75rem] text-moss">Plain text</span>
          </div>
          <pre className="flex-1 overflow-x-auto whitespace-pre-wrap p-5 font-mono text-[0.82rem] leading-relaxed text-bone-dim">
            <code id="careers-application-template">{CLIPBOARD_PROMPT}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { captureFunnelEvent } from "@/lib/analytics";

type RoleKey = "closer" | "setter";

const ROLES: Record<
  RoleKey,
  {
    label: string;
    shortRate: string;
    minRate: number;
    maxRate: number;
    attributionNote: string;
  }
> = {
  closer: {
    label: "Closer (15%-20%)",
    shortRate: "15%-20%",
    minRate: 0.15,
    maxRate: 0.2,
    attributionNote: "On collected revenue across credited NDA audits and custom storefront builds.",
  },
  setter: {
    label: "Setter (7%-10%)",
    shortRate: "7%-10%",
    minRate: 0.07,
    maxRate: 0.1,
    attributionNote: "On every originated NDA audit and downstream storefront build.",
  },
};

const MIN_BUILD = 5000;
const MAX_BUILD = 50000;
const BUILD_STEP = 1000;
const MIN_MONTHLY_BUILDS = 1;
const MAX_MONTHLY_BUILDS = 6;

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

export function CommissionCalculator() {
  const uid = useId();
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const reduce = mounted && !!prefersReduced;

  const [role, setRole] = useState<RoleKey>("closer");
  const [avgBuild, setAvgBuild] = useState<number>(30000);
  const [buildsPerMonth, setBuildsPerMonth] = useState<number>(3);
  const trackedRef = useRef(false);

  const trackInteraction = (nextRole: RoleKey) => {
    if (trackedRef.current) return;
    trackedRef.current = true;
    captureFunnelEvent("careers_calculator_interacted", { role: nextRole });
  };

  const active = ROLES[role];
  const monthlyCollected = avgBuild * buildsPerMonth;
  const perBuildMin = avgBuild * active.minRate;
  const perBuildMax = avgBuild * active.maxRate;
  const monthlyMin = monthlyCollected * active.minRate;
  const monthlyMax = monthlyCollected * active.maxRate;
  const annualMin = monthlyMin * 12;
  const annualMax = monthlyMax * 12;

  const buildProgress = ((avgBuild - MIN_BUILD) / (MAX_BUILD - MIN_BUILD)) * 100;
  const countProgress = ((buildsPerMonth - MIN_MONTHLY_BUILDS) / (MAX_MONTHLY_BUILDS - MIN_MONTHLY_BUILDS)) * 100;

  return (
    <div className="overflow-hidden rounded-[10px] border border-line-strong bg-ink-2 shadow-[0_40px_120px_-40px_rgb(0_0_0/0.8)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-ink px-5 py-3.5 md:px-7">
        <div className="flex items-center gap-3">
          <span className="size-2 rounded-full bg-survey" aria-hidden />
          <span className="font-mono text-[0.78rem] text-moss">Commission model / 1099 uncapped</span>
        </div>
        <span className="rounded-full border border-survey/50 px-3 py-1 font-mono text-[0.72rem] text-survey">
          Illustrative earnings model
        </span>
      </div>

      <div className="grid gap-10 p-6 md:p-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div className="flex flex-col gap-8">
          <fieldset>
            <legend className="annot text-moss">Seat & commission tier</legend>
            <div
              role="radiogroup"
              aria-label="Select seat type"
              className="relative mt-3 grid grid-cols-1 gap-1.5 rounded-[var(--radius-surface)] border border-line bg-ink p-1.5 sm:grid-cols-2 sm:rounded-full"
            >
              {(Object.keys(ROLES) as RoleKey[]).map((key) => {
                const selected = role === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => {
                      setRole(key);
                      trackInteraction(key);
                    }}
                    className={`relative z-10 min-h-11 rounded-[4px] px-4 py-2 text-[0.9rem] font-medium transition-colors duration-300 sm:rounded-full ${
                      selected ? "text-survey-ink" : "text-bone-dim hover:text-bone"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="careers-calc-role"
                        className="absolute inset-0 -z-10 rounded-[4px] bg-survey sm:rounded-full"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                    {ROLES[key].label}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[0.9rem] text-bone-dim">{active.attributionNote}</p>
          </fieldset>

          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label htmlFor={`${uid}-build`} className="text-[0.95rem] text-bone">
                Average Storefront Build
              </label>
              <output htmlFor={`${uid}-build`} className="tabular font-mono text-[1.25rem] text-survey">
                {usd(avgBuild)}
              </output>
            </div>
            <input
              id={`${uid}-build`}
              type="range"
              min={MIN_BUILD}
              max={MAX_BUILD}
              step={BUILD_STEP}
              value={avgBuild}
              aria-valuetext={usd(avgBuild)}
              onChange={(e) => {
                setAvgBuild(Number(e.target.value));
                trackInteraction(role);
              }}
              style={{ "--slider-progress": `${buildProgress}%` } as CSSProperties}
              className="eden-range mt-2"
            />
            <div className="flex justify-between font-mono text-[0.75rem] text-moss" aria-hidden="true">
              <span>$5,000</span>
              <span>$25,000</span>
              <span>$50,000</span>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label htmlFor={`${uid}-builds-count`} className="text-[0.95rem] text-bone">
                Closed Builds / Month
              </label>
              <output htmlFor={`${uid}-builds-count`} className="tabular font-mono text-[1.25rem] text-survey">
                {buildsPerMonth} {buildsPerMonth === 1 ? "build" : "builds"}
              </output>
            </div>
            <input
              id={`${uid}-builds-count`}
              type="range"
              min={MIN_MONTHLY_BUILDS}
              max={MAX_MONTHLY_BUILDS}
              step={1}
              value={buildsPerMonth}
              aria-valuetext={`${buildsPerMonth} ${buildsPerMonth === 1 ? "build" : "builds"} per month`}
              onChange={(e) => {
                setBuildsPerMonth(Number(e.target.value));
                trackInteraction(role);
              }}
              style={{ "--slider-progress": `${countProgress}%` } as CSSProperties}
              className="eden-range mt-2"
            />
            <div className="flex justify-between px-0.5 font-mono text-[0.75rem] text-moss" aria-hidden="true">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <span key={n} className={buildsPerMonth === n ? "text-bone" : undefined}>
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[var(--radius-surface)] border border-line bg-ink p-6 md:p-8">
          <div aria-live="polite" className="grid gap-7">
            <div>
              <p className="annot text-moss">Estimated monthly take-home</p>
              <p className="tabular mt-2 font-mono text-[clamp(1.42rem,3vw,2.4rem)] leading-none tracking-[-0.03em] text-survey">
                {usd(monthlyMin)} - {usd(monthlyMax)}
              </p>
              <p className="mt-2 font-mono text-[0.8rem] text-bone-dim">
                {active.shortRate} of {usd(monthlyCollected)} collected monthly build volume
              </p>
            </div>

            <div className="border-t border-line pt-6">
              <p className="annot text-moss">Estimated annual take-home</p>
              <p className="tabular mt-2 font-mono text-[clamp(1.32rem,2.6vw,2.05rem)] leading-none tracking-[-0.03em] text-bone">
                {usd(annualMin)} - {usd(annualMax)}
              </p>
              <p className="mt-2 text-[0.88rem] text-bone-dim">
                Excludes additional 15%-20% / 7%-10% commission collected on standalone $2,000-$5,000 NDA audits.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-4 border-t border-line pt-5 text-[0.88rem]">
              <div>
                <dt className="annot text-moss">Payout per build</dt>
                <dd className="tabular mt-1.5 font-mono text-bone">
                  {usd(perBuildMin)} - {usd(perBuildMax)}
                </dd>
              </div>
              <div>
                <dt className="annot text-moss">Attribution window</dt>
                <dd className="mt-1.5 font-mono text-bone">90 days</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div className="border-t border-line bg-ink px-5 py-4 md:px-7">
        <p className="text-[0.9rem] text-bone-dim">
          1099 commission-only. Zero base, zero cap. Paid via Wise or ACH within 7 business days of cleared, full client
          payment.
        </p>
      </div>
    </div>
  );
}

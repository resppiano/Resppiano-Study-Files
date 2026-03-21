"use client";

import Link from "next/link";
import { BranchLogos } from "@/components/home/BranchLogos";
import { AnimatedStats } from "@/components/home/AnimatedStats";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { RatingCalculator } from "@/components/home/RatingCalculator";
import { AccessibilityBadge } from "@/components/home/AccessibilityBadge";

export default function HomePage() {
  return (
    <div>
      {/* Patriotic Hero */}
      <section className="hero-patriotic py-20 text-center md:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-va-green animate-pulse" />
            <span className="text-sm text-white/80">Trusted by veterans across all 6 branches</span>
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Turn your service history into a{" "}
            <span className="text-va-gold">winning VA statement</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">
            AI co-pilot that triples personal-statement quality &amp; decodes VA
            jargon so you get the rating you earned&mdash;faster, without lawyers.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/statement-generator"
              className="w-full rounded-md bg-va-gold px-8 py-4 text-lg font-bold text-va-blue transition-all hover:bg-yellow-400 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-va-gold focus:ring-offset-2 focus:ring-offset-va-blue sm:w-auto touch-target"
            >
              Write My Statement
            </Link>
            <Link
              href="/decoder"
              className="w-full rounded-md border-2 border-white/30 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 sm:w-auto touch-target"
            >
              Decode a Letter
            </Link>
          </div>
        </div>
      </section>

      {/* Flag stripe accent */}
      <div className="flag-stripe-bar" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 pt-16">
        {/* Branch logos */}
        <BranchLogos />

        {/* Animated Pain points */}
        <AnimatedStats />

        {/* Before / After */}
        <BeforeAfter />

        {/* How it works */}
        <section className="pb-20">
          <h2 className="mb-10 text-center text-3xl font-bold text-va-blue dark:text-blue-300">
            How It Works
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Answer 6 Simple Questions",
                desc: "Our guided wizard walks you through service history, condition, events, symptoms, and nexus.",
              },
              {
                step: "2",
                title: "AI Drafts Your Statement",
                desc: "Claude generates a <750-word personal statement written at an 8th-grade reading level.",
              },
              {
                step: "3",
                title: "Review, Edit & Export",
                desc: "Fine-tune the draft, then download as PDF or copy directly into eBenefits.",
              },
            ].map((item) => (
              <div key={item.step} className="card group transition-all hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-va-blue text-lg font-bold text-white transition-transform group-hover:scale-110">
                  {item.step}
                </div>
                <h3 className="mb-2 text-lg font-semibold dark:text-gray-100">{item.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Rating Calculator */}
        <RatingCalculator />

        {/* Pricing preview */}
        <section className="pb-20">
          <h2 className="mb-10 text-center text-3xl font-bold text-va-blue dark:text-blue-300">
            Simple Pricing
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="card transition-all hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
              <h3 className="mb-1 text-lg font-bold dark:text-gray-100">Free</h3>
              <p className="mb-4 text-3xl font-bold dark:text-gray-100">$0</p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>1 statement per month</li>
                <li>1 letter decode per month</li>
                <li>Watermarked export</li>
              </ul>
            </div>
            <div className="card border-va-blue ring-2 ring-va-blue transition-all hover:shadow-md dark:border-blue-500 dark:bg-gray-800 dark:ring-blue-500">
              <h3 className="mb-1 text-lg font-bold text-va-blue dark:text-blue-400">Pro</h3>
              <p className="mb-4 text-3xl font-bold dark:text-gray-100">
                $29<span className="text-base font-normal text-gray-500 dark:text-gray-400">/mo</span>
              </p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>Unlimited statements</li>
                <li>Unlimited letter decodes</li>
                <li>Buddy-letter generator</li>
                <li>Priority support</li>
              </ul>
            </div>
            <div className="card transition-all hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
              <h3 className="mb-1 text-lg font-bold dark:text-gray-100">Elite</h3>
              <p className="mb-4 text-3xl font-bold dark:text-gray-100">
                $499<span className="text-base font-normal text-gray-500 dark:text-gray-400"> one-time</span>
              </p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>Everything in Pro</li>
                <li>Human expert review</li>
                <li>1-on-1 Zoom call</li>
                <li>Limited to 50/month</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Accessibility badge */}
        <AccessibilityBadge />
      </div>
    </div>
  );
}

"use client";

import AnimatedSection from "./AnimatedSection";

export default function Credibility() {
  return (
    <section className="bg-gray-bg px-6 py-20 md:py-28">
      <div className="mx-auto max-w-3xl">
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Built by Someone Who Gets It
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-8 md:p-10">
            <p className="text-lg leading-relaxed text-gray-700">
              I&apos;m Carson, a CFA charterholder who spent months scrolling
              job boards. I built the Google Sheets cover letter hack in 2021
              (100K+ Medium readers). JobScout is version 10 - AI that actually
              understands what finance professionals need.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://medium.com/@carsonwah"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-purple-primary hover:underline"
              >
                Read the original Medium article
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-purple-primary/10 px-4 py-1.5 text-sm font-semibold text-purple-primary">
                CFA Charterholder
              </span>
              <span className="rounded-full bg-purple-primary/10 px-4 py-1.5 text-sm font-semibold text-purple-primary">
                CAIA Charter
              </span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

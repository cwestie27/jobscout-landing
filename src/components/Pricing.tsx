"use client";

import AnimatedSection from "./AnimatedSection";

export default function Pricing() {
  return (
    <section className="bg-white px-6 py-20 md:py-28">
      <div className="mx-auto max-w-4xl">
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Simple Pricing
          </h2>
        </AnimatedSection>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {/* Free Tier */}
          <AnimatedSection delay={0.1}>
            <div className="flex h-full flex-col rounded-2xl border border-gray-200 p-8">
              <h3 className="text-xl font-bold text-gray-900">
                Free - Weekly Scout
              </h3>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                $0
                <span className="text-base font-normal text-gray-500">
                  /month
                </span>
              </p>

              <ul className="mt-8 flex-1 space-y-4">
                {[
                  "Weekly email digest",
                  "10-15 curated finance/investment jobs",
                  "3 target titles, 2 locations",
                  "Basic filters",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#signup"
                className="mt-8 block rounded-full border-2 border-purple-primary py-3 text-center font-semibold text-purple-primary transition-colors hover:bg-purple-primary hover:text-white"
              >
                Start Free
              </a>
            </div>
          </AnimatedSection>

          {/* Pro Tier */}
          <AnimatedSection delay={0.2}>
            <div className="relative flex h-full flex-col rounded-2xl border-2 border-purple-primary bg-gradient-to-b from-purple-primary/5 to-transparent p-8">
              <span className="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-purple-primary to-purple-secondary px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Most Popular
              </span>

              <h3 className="text-xl font-bold text-gray-900">Pro</h3>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                $29
                <span className="text-base font-normal text-gray-500">
                  /month
                </span>
              </p>
              <p className="mt-1 text-sm text-purple-primary font-medium">
                $19/mo billed annually
              </p>

              <ul className="mt-8 flex-1 space-y-4">
                {[
                  "Daily personalized scans",
                  "Unlimited customization",
                  "AI cover letter generation",
                  "Telegram + Email + Slack delivery",
                  "Application tracking",
                  'Priority "be first" alerts',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#signup"
                className="mt-8 block rounded-full bg-gradient-to-r from-purple-primary to-purple-secondary py-3 text-center font-semibold text-white shadow-lg transition-transform hover:scale-105"
              >
                Start 14-Day Free Trial
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

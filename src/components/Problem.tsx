"use client";

import AnimatedSection from "./AnimatedSection";

const painPoints = [
  {
    stat: "11 hours/week",
    description: "Average time spent searching job boards",
    icon: (
      <svg
        className="h-8 w-8 text-purple-primary"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    stat: "75% filtered out",
    description: "Applications rejected by ATS before a human sees them",
    icon: (
      <svg
        className="h-8 w-8 text-purple-primary"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
        />
      </svg>
    ),
  },
  {
    stat: "2 weeks too late",
    description: "Most people apply after the best window has closed",
    icon: (
      <svg
        className="h-8 w-8 text-purple-primary"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
        />
      </svg>
    ),
  },
];

export default function Problem() {
  return (
    <section className="bg-white px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Job Searching Shouldn&apos;t Be a Full-Time Job
          </h2>
        </AnimatedSection>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {painPoints.map((point, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="rounded-2xl border border-gray-200 bg-gray-bg p-8 text-center transition-shadow hover:shadow-lg">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-purple-primary/10">
                  {point.icon}
                </div>
                <p className="text-3xl font-bold text-gray-900">{point.stat}</p>
                <p className="mt-2 text-gray-600">{point.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3} className="mt-10 text-center">
          <p className="text-lg text-gray-600">
            Sound familiar? You&apos;re not alone. The job search process is
            broken.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}

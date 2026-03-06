"use client";

import AnimatedSection from "./AnimatedSection";

const steps = [
  {
    number: "1",
    title: "Tell Us What You Want",
    description:
      "Describe your ideal role in plain English. Target titles, skills, credentials, salary floor, dealbreakers. Not just keywords.",
    icon: (
      <svg
        className="h-8 w-8 text-white"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
        />
      </svg>
    ),
  },
  {
    number: "2",
    title: "AI Scans & Scores",
    description:
      "Every day, JobScout searches LinkedIn, Indeed, Glassdoor, and ZipRecruiter. Each job gets AI-scored 0-100 against YOUR profile.",
    icon: (
      <svg
        className="h-8 w-8 text-white"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z"
        />
      </svg>
    ),
  },
  {
    number: "3",
    title: "Matches Delivered to You",
    description:
      "Strong matches land in your inbox (or Telegram, or Slack). With AI-generated cover letters ready to customize.",
    icon: (
      <svg
        className="h-8 w-8 text-white"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
        />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="demo" className="bg-gray-bg px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            How JobScout Works
          </h2>
        </AnimatedSection>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map((step, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-primary to-purple-secondary shadow-lg">
                  {step.icon}
                </div>
                <div className="mb-2 text-sm font-semibold uppercase tracking-wider text-purple-primary">
                  Step {step.number}
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  {step.title}
                </h3>
                <p className="mt-3 text-gray-600">{step.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const jobCards = [
  {
    score: 92,
    label: "Strong Match",
    labelColor: "bg-green-100 text-green-800",
    title: "Senior Portfolio Analyst",
    company: "Vanguard",
    salary: "$125K - $155K",
    location: "Philadelphia, PA",
    tags: ["CFA Preferred", "Hybrid", "401k Match"],
    redFlags: [],
  },
  {
    score: 78,
    label: "Worth a Look",
    labelColor: "bg-blue-100 text-blue-800",
    title: "Investment Risk Manager",
    company: "BlackRock",
    salary: "$140K - $180K",
    location: "New York, NY",
    tags: ["Series 7 Required", "On-site", "Bonus Eligible"],
    redFlags: ["Requires 7+ years exp"],
  },
  {
    score: 65,
    label: "Review Carefully",
    labelColor: "bg-yellow-100 text-yellow-800",
    title: "Quantitative Research Associate",
    company: "Citadel",
    salary: "$160K - $220K",
    location: "Chicago, IL",
    tags: ["PhD Preferred", "On-site"],
    redFlags: ["PhD preferred", "Relocation required"],
  },
];

function ScoreRing({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 20;
  const dashOffset = circumference - (score / 100) * circumference;
  const color =
    score >= 85
      ? "text-green-500"
      : score >= 70
        ? "text-blue-500"
        : "text-yellow-500";

  return (
    <div className="relative h-14 w-14 flex-shrink-0">
      <svg className="h-14 w-14 -rotate-90" viewBox="0 0 44 44">
        <circle
          cx="22"
          cy="22"
          r="20"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="3"
        />
        <circle
          cx="22"
          cy="22"
          r="20"
          fill="none"
          className={color}
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-900">
        {score}
      </span>
    </div>
  );
}

export default function Demo() {
  return (
    <section className="bg-gray-bg px-6 py-20 md:py-28">
      <div className="mx-auto max-w-3xl">
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            See Real Results
          </h2>
          <p className="mt-4 text-gray-600">
            Here&apos;s what a typical JobScout scan report looks like.
          </p>
        </AnimatedSection>

        <div className="mt-12 space-y-4">
          {jobCards.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <ScoreRing score={job.score} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-gray-900">{job.title}</h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${job.labelColor}`}
                    >
                      {job.label}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-600">
                    {job.company} &middot; {job.salary} &middot; {job.location}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {job.redFlags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {job.redFlags.map((flag) => (
                        <span
                          key={flag}
                          className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs text-red-600"
                        >
                          {flag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

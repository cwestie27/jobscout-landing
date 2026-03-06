"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="signup"
      className="bg-gradient-to-br from-purple-primary to-purple-secondary px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Get Your Free Weekly Job Digest
          </h2>
          <p className="mt-4 text-lg text-white/80">
            Top finance and investment roles, AI-scored and delivered every
            Monday. No spam, unsubscribe anytime.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <form
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 rounded-full border-0 px-6 py-4 text-gray-900 shadow-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-full bg-white px-8 py-4 font-semibold text-purple-primary shadow-lg transition-transform hover:scale-105 disabled:opacity-70"
            >
              {status === "loading" ? "Subscribing..." : "Subscribe"}
            </button>
          </form>

          {status === "success" && (
            <p className="mt-4 text-sm text-white/90">
              You&apos;re in! Check your inbox Monday.
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 text-sm text-white/90">
              Something went wrong. Please try again.
            </p>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
}

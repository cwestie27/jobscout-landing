# JobScout Landing Page - Build Spec

## Overview
Build a modern, conversion-focused landing page for JobScout - an AI-powered job search tool for finance professionals. This is a Next.js app that will deploy on Vercel.

## Stack
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion for animations
- No UI library needed - custom components
- Same patterns as haveaidoit.com (Carson's other site)

## Design Direction
- **Primary color:** Deep purple (#667eea) with gradient to (#764ba2)
- **Background:** Clean white/light gray (#f8f9fa)
- **Typography:** System font stack (-apple-system, Inter, etc.)
- **Vibe:** Professional but not corporate. Smart, clean, trustworthy.
- **Mobile-first responsive design**

## Page Sections (in order)

### 1. Hero Section
- **Headline:** "Stop Scrolling Job Boards. Let AI Find Your Next Role."
- **Subheadline:** "JobScout scans LinkedIn, Indeed, and Glassdoor daily, scores every job against your profile, and delivers only the matches worth your time."
- **CTA Button:** "Get Your Free Weekly Digest" (links to #signup)
- **Secondary CTA:** "See How It Works" (scrolls to demo section)
- **Social proof bar:** "Built by a CFA charterholder | AI-powered scoring | 4 job boards in one scan"
- Background: subtle gradient or abstract pattern

### 2. Problem Section
- **Headline:** "Job Searching Shouldn't Be a Full-Time Job"
- Three pain point cards:
  1. "11 hours/week" - Average time spent searching job boards
  2. "75% filtered out" - Applications rejected by ATS before a human sees them
  3. "2 weeks too late" - Most people apply after the best window has closed
- Brief copy: "Sound familiar? You're not alone. The job search process is broken."

### 3. How It Works (3-step process)
- **Headline:** "How JobScout Works"
- Step 1: "Tell Us What You Want" - Describe your ideal role in plain English. Target titles, skills, credentials, salary floor, dealbreakers. Not just keywords.
- Step 2: "AI Scans & Scores" - Every day, JobScout searches LinkedIn, Indeed, Glassdoor, and ZipRecruiter. Each job gets AI-scored 0-100 against YOUR profile.
- Step 3: "Matches Delivered to You" - Strong matches land in your inbox (or Telegram, or Slack). With AI-generated cover letters ready to customize.
- Use icons or simple illustrations for each step

### 4. Features Grid
- **Headline:** "Everything You Need, Nothing You Don't"
- 6 feature cards in a 2x3 or 3x2 grid:
  1. **AI Job Scoring** - "Every listing scored 0-100 against your actual profile. Skills, salary, location, credentials - all weighted."
  2. **Credential-Aware** - "Built for professionals with certifications. CFA, CAIA, CPA, Series 7 - your credentials matter here."
  3. **Cover Letters in Seconds** - "AI-generated, tailored to each specific job description. Three tones: professional, conversational, or bold."
  4. **Multi-Board Scanning** - "One scan covers LinkedIn, Indeed, Glassdoor, and ZipRecruiter. No more tab-hopping."
  5. **Deliver Anywhere** - "Email, Telegram, Slack, SMS. Get matches where you already are."
  6. **Be First** - "Daily scans mean you see new listings before the crowd. Apply while it still matters."

### 5. Demo/Screenshot Section
- **Headline:** "See Real Results"
- Show a styled mockup of a scan report with:
  - A few job cards with scores (92/100 Strong Match, 78/100 Worth a Look)
  - Company names, salary ranges, location badges
  - Red flags highlighted
- This should be a designed component, not an actual screenshot
- Maybe a subtle animation showing jobs appearing

### 6. Pricing Section
- **Headline:** "Simple Pricing"
- Two tier cards side by side:

**Free - Weekly Scout**
- Weekly email digest
- 10-15 curated finance/investment jobs
- 3 target titles, 2 locations
- Basic filters
- CTA: "Start Free"

**Pro - $29/mo ($19/mo annual)**
- Daily personalized scans
- Unlimited customization
- AI cover letter generation
- Telegram + Email + Slack delivery
- Application tracking
- Priority "be first" alerts
- CTA: "Start 14-Day Free Trial"
- Badge: "MOST POPULAR"

### 7. Credibility Section
- **Headline:** "Built by Someone Who Gets It"
- Brief story: "I'm Carson, a CFA charterholder who spent months scrolling job boards. I built the Google Sheets cover letter hack in 2021 (100K+ Medium readers). JobScout is version 10 - AI that actually understands what finance professionals need."
- Link to Medium article
- Credential badges: CFA, CAIA

### 8. Newsletter Signup / CTA Section
- **Headline:** "Get Your Free Weekly Job Digest"
- **Subtext:** "Top finance and investment roles, AI-scored and delivered every Monday. No spam, unsubscribe anytime."
- Email input + submit button
- id="signup" for anchor link from hero

### 9. Footer
- Links: About, Pricing, Blog (blog.haveaidoit.com), Contact
- "Part of the Have AI Do It family"
- Cross-links to haveaidoit.com and arborvalue.com (SEO backlinks)
- Copyright 2026

## Technical Notes
- Use `npx create-next-app@latest` with TypeScript and Tailwind
- App Router (src/app/)
- Single page (no routing needed yet)
- Add proper meta tags, OG image placeholder, structured data
- Make the email signup form POST to a placeholder API route for now
- Include robots.txt and sitemap.xml
- Add Umami analytics script (site ID: will be configured later)
- Responsive: mobile, tablet, desktop breakpoints
- Smooth scroll behavior for anchor links
- Subtle entrance animations with Framer Motion (prefers-reduced-motion respected)
- IMPORTANT: Do NOT use em dashes (—) anywhere in copy. Use " - " or restructure.

## Files to Create
- Standard Next.js project structure
- src/app/page.tsx (main landing page)
- src/app/layout.tsx (metadata, fonts)
- src/app/api/signup/route.ts (placeholder signup endpoint)
- src/components/ (reusable components)
- public/robots.txt
- public/sitemap.xml

After building, run `npm run build` to verify it compiles clean.

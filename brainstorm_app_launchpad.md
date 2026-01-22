# 🧠 Brainstorm: App LaunchPad — One-Stop App Publishing Graphics Platform

> **Session Date:** January 22, 2026  
> **Persona:** Product Manager + Founder  
> **Status:** 🔄 Discovery Phase

---

## Problem Statement

### The Pain Point

Publishing apps to Play Console (and App Store) requires:

- **Multiple screenshot sizes** (phone, tablet, 7", 10", Wear OS, TV)
- **Feature graphic** (1024×500)
- **App icon** (512×512)
- **Promo video thumbnail**
- **High TV banner** (1280×720)

**Current Solutions & Their Problems:**

| Solution                                             | Issue                                       |
| ---------------------------------------------------- | ------------------------------------------- |
| **Paid tools** (Previewed, AppLaunchpad, MockUPhone) | $15-49/month, expensive for indie devs      |
| **Free tools** (Canva free tier)                     | Watermarks, limited templates               |
| **Generic mockup sites**                             | Low quality, no Play Console-specific sizes |
| **Manual design** (Figma/Photoshop)                  | Time-consuming, needs design skills         |

### Your Vision

A **free-tier-first SaaS** that is THE one-stop solution for:

1. ✅ App Screenshots with device mockups
2. ✅ App Store feature graphics
3. ✅ App Icons & logo generation
4. ✅ Play Console specific dimensions
5. ✅ Premium templates (no watermarks on free tier)

---

## 🎯 Target Audience

| Persona             | Description                      | Needs                                             |
| ------------------- | -------------------------------- | ------------------------------------------------- |
| **Indie Dev**       | Solo developer, budget-conscious | Free tier, quick results, no design skills needed |
| **Startup Team**    | 2-5 person team, multiple apps   | Team features, brand consistency                  |
| **App Agency**      | Publishes many apps for clients  | Bulk export, white-label, API access              |
| **Content Creator** | App review YouTubers, bloggers   | Quick mockups for thumbnails                      |

**Primary persona for MVP:** Indie Developer

---

## 🔍 Competitive Analysis

### Direct Competitors

| Tool             | Price     | Strengths                  | Weaknesses                  |
| ---------------- | --------- | -------------------------- | --------------------------- |
| **AppLaunchpad** | $19/mo    | Great templates, all sizes | Expensive, no free tier     |
| **Previewed**    | $15/mo    | 3D mockups, animated       | Limited store listing focus |
| **MockUPhone**   | Free tier | Device frames              | Very basic, no templates    |
| **Placeit**      | $15/mo    | Huge library               | Generic, not app-focused    |
| **Canva**        | Freemium  | Accessible                 | Not app-store specific      |

### Gap in Market

**No free tool offers:**

- ✅ All Play Console dimensions in one place
- ✅ Trendy templates without watermarks
- ✅ Logo/icon generation included
- ✅ Modern SaaS experience

---

## 📦 Feature Brainstorm

### Core Features (MVP - MUST)

| Feature                  | Description                                                      | Priority |
| ------------------------ | ---------------------------------------------------------------- | -------- |
| **Screenshot Generator** | Upload screenshot → Select device → Add background/text → Export | P0       |
| **Play Console Sizes**   | Phone, 7" tablet, 10" tablet, Chromebook                         | P0       |
| **Device Library**       | iPhone, Pixel, Samsung, iPad, Android tablets                    | P0       |
| **Template Gallery**     | Pre-designed layouts (gradient bgs, text overlays)               | P0       |
| **Bulk Export**          | Export all sizes in one click (ZIP)                              | P0       |
| **Feature Graphic**      | 1024×500 editor with text/icons                                  | P0       |

### Growth Features (SHOULD)

| Feature               | Description                         | Priority |
| --------------------- | ----------------------------------- | -------- |
| **Icon Generator**    | App icon with adaptive icon preview | P1       |
| **Logo Maker**        | Simple text-based logo generator    | P1       |
| **App Store Support** | iOS screenshot dimensions           | P1       |
| **Custom Branding**   | Save brand colors, fonts            | P1       |
| **History/Drafts**    | Save work for later                 | P1       |

### Premium Features (COULD)

| Feature                | Description                             | Priority |
| ---------------------- | --------------------------------------- | -------- |
| **AI Text Generation** | Generate marketing copy for screenshots | P2       |
| **3D Mockups**         | Floating device, perspective views      | P2       |
| **Animated Promo**     | Video/GIF export for promo              | P2       |
| **API Access**         | Programmatic mockup generation          | P2       |
| **White Label**        | Remove branding for agencies            | P2       |
| **Team Collaboration** | Shared workspaces                       | P2       |

### Monetization Model Options

| Model              | Free Tier                               | Paid Tier                     | Pros                | Cons                     |
| ------------------ | --------------------------------------- | ----------------------------- | ------------------- | ------------------------ |
| **Freemium**       | 5 exports/month, basic templates        | Unlimited + premium templates | Simple, clear value | May limit virality       |
| **Credit-based**   | 10 credits/signup, earn more by sharing | Buy credits                   | Flexible            | Complex UX               |
| **Pay-per-export** | Browse free, pay $1/export              | —                             | Low friction        | Higher per-unit friction |
| **Subscription**   | 7-day trial                             | $9/mo or $49/year             | Predictable revenue | Commitment barrier       |

**Recommendation:** Freemium with generous free tier (encourage virality) + $9/mo Pro

---

## 🏗️ Architecture Options

### Option A: Monolithic Next.js (Recommended for MVP)

```
Frontend + Backend: Next.js 15 App Router
├── /app (Pages + API routes)
├── /components (UI)
├── /lib (Canvas logic, export)
└── Database: Supabase or PlanetScale
```

✅ **Pros:**

- Fastest time-to-market
- Single deployment (Vercel)
- Built-in API routes
- SEO-friendly landing page

❌ **Cons:**

- Server-side image processing can be slow

📊 **Effort:** Low-Medium

---

### Option B: Jamstack + Serverless

```
Frontend: Next.js (Static + Client)
Backend: Cloudflare Workers / Vercel Edge
├── Image processing: Sharp on Edge
├── Storage: Cloudflare R2 / Supabase Storage
└── Database: Turso (SQLite Edge)
```

✅ **Pros:**

- Blazing fast globally
- Cost-effective at scale
- Edge image processing

❌ **Cons:**

- More complexity
- Edge function limits

📊 **Effort:** Medium

---

### Option C: Dedicated Canvas Service

```
Frontend: Next.js (Landing + UI)
Canvas Service: Python + FastAPI + Pillow/Cairo
├── Separate deployment
├── Queue: Redis/Bull for bulk exports
└── Storage: S3/R2
```

✅ **Pros:**

- Better image processing
- Can handle complex operations
- Scalable independently

❌ **Cons:**

- Two services to maintain
- Higher complexity

📊 **Effort:** High

---

## 💡 Recommendation

**Option A: Monolithic Next.js** for MVP because:

1. You already know the stack (based on your project history)
2. Fastest to launch
3. Can refactor later if needed
4. Supabase provides auth + storage + DB in one

---

## 🎨 Template Sources & Strategy

### Where to Get Templates

| Source              | Type           | License            | Cost        |
| ------------------- | -------------- | ------------------ | ----------- |
| **Design yourself** | Custom         | You own it         | Time only   |
| **Freepik/Envato**  | Mockups        | Commercial license | $10-30/pack |
| **UI8/Gumroad**     | Premium packs  | Commercial         | $29-99/pack |
| **Figma Community** | Free resources | Check each         | Free        |
| **Unsplash**        | Backgrounds    | Free               | Free        |
| **AI Generation**   | Backgrounds    | You own it         | API cost    |

### Template Categories for Launch

| Category                 | Examples                             | Priority |
| ------------------------ | ------------------------------------ | -------- |
| **Gradient Backgrounds** | Modern color shifts, mesh (tasteful) | P0       |
| **Solid + Shapes**       | Geometric patterns, minimal          | P0       |
| **Lifestyle/Context**    | Hand holding phone, desk setup       | P1       |
| **Tech/Abstract**        | Neon grids, particles, 3D blobs      | P1       |
| **Seasonal**             | Holiday themes, events               | P2       |

**Strategy for MVP:**

1. Create 10-15 high-quality gradient/solid templates yourself
2. Use Unsplash for background imagery (free, commercial OK)
3. Focus on QUALITY over QUANTITY initially

---

## 🚀 Tech Stack Recommendation

### Core Stack

| Layer          | Technology              | Why                              |
| -------------- | ----------------------- | -------------------------------- |
| **Framework**  | Next.js 15 (App Router) | Full-stack, fast, your expertise |
| **Styling**    | Tailwind CSS v4         | Rapid UI development             |
| **Canvas**     | Fabric.js or Konva.js   | Rich canvas manipulation         |
| **Auth**       | Supabase Auth           | Easy, free tier generous         |
| **Database**   | Supabase (Postgres)     | All-in-one, realtime             |
| **Storage**    | Supabase Storage        | Integrated, cheap                |
| **Deployment** | Vercel                  | Seamless with Next.js            |
| **Analytics**  | PostHog or Plausible    | Privacy-focused                  |

### Additional Libraries

| Purpose              | Library                        |
| -------------------- | ------------------------------ |
| **Animations**       | Framer Motion                  |
| **Icons**            | Lucide React                   |
| **Canvas Export**    | html2canvas, dom-to-image-more |
| **Image Processing** | Sharp (server-side)            |
| **Forms**            | React Hook Form + Zod          |
| **State**            | Zustand (simple) or Jotai      |
| **Payments**         | Stripe or LemonSqueezy         |

---

## 🎭 Landing Page Vision

### SaaS Vibe Requirements

| Element          | Description                                                 |
| ---------------- | ----------------------------------------------------------- |
| **Hero**         | Massive headline, animated device mockups floating/rotating |
| **Parallax**     | Layered scrolling, depth on scroll                          |
| **Animations**   | Staggered reveals, scroll-triggered effects                 |
| **Social Proof** | "Used by X developers", testimonials                        |
| **Pricing**      | Clear comparison, CTA-focused                               |
| **Demo**         | Interactive preview or video                                |

### Inspiration References

- **Linear.app** — Smooth animations, dark theme
- **Raycast.com** — Clean, developer-focused
- **Pitch.com** — Playful, colorful
- **Stripe.com** — Gradient flows, premium feel

---

## ❓ Clarifying Questions Before PRD

Before I generate the detailed PRD, I need clarity on:

### 🎯 **P0: Business Model**

**Question:** What monetization model do you prefer?

| Option                   | Description                           |
| ------------------------ | ------------------------------------- |
| **A. Generous Freemium** | 10 exports/mo free → $9/mo unlimited  |
| **B. Credit System**     | 20 credits signup, buy more as needed |
| **C. Export-based**      | Free to create, $1 per export         |
| **D. Subscription Only** | 7-day trial → $9/mo                   |

**If Not Specified:** I'll go with **Option A** (most common SaaS model)

---

### 🎯 **P1: Scope**

**Question:** Which platforms for MVP?

| Option                   | Scope                |
| ------------------------ | -------------------- |
| **A. Play Console only** | Fastest MVP          |
| **B. Play + App Store**  | Both Android and iOS |
| **C. All marketplaces**  | Amazon, Huawei, etc. |

**If Not Specified:** I'll scope to **Play Console** first (your main pain point)

---

### 🎯 **P2: Canvas Editor Complexity**

**Question:** How advanced should the editor be?

| Option                | Description                                              |
| --------------------- | -------------------------------------------------------- |
| **A. Template-first** | Pick template → Replace screenshot → Export (Canva-like) |
| **B. Full editor**    | Layers, text, shapes, assets (Figma-lite)                |
| **C. Hybrid**         | Start with template, allow customization                 |

**If Not Specified:** I'll go with **Option C** (best balance)

---

### 🎯 **P3: Landing Page Style**

**Question:** What aesthetic for the landing page?

| Option                      | Description                 |
| --------------------------- | --------------------------- |
| **A. Dark + Neon**          | Developer-focused, dramatic |
| **B. Light + Colorful**     | Friendly, approachable      |
| **C. Gradient + Glass**     | Modern SaaS feel            |
| **D. Minimal + Typography** | Editorial, professional     |

**If Not Specified:** Please choose — I'll avoid my AI defaults!

---

## 📋 Next Steps (After Your Answers)

1. ✅ Generate `prd.md` with full requirements
2. ✅ Create `implementation_plan.md` with phased approach
3. ✅ Design landing page with specified aesthetic
4. ✅ Set up project structure

---

> **Waiting for your input on the 4 questions above before proceeding!** 🚀

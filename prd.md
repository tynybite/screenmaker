# 📱 ScreenMaker — Product Requirements Document

> **Version:** 1.0  
> **Created:** January 22, 2026  
> **Status:** 🟡 Planning Phase  
> **Product Type:** SaaS Web Application

---

## 1. Executive Summary

### Product Vision

**ScreenMaker** is a free, ad-supported web platform that enables app developers to create professional app store graphics in minutes — including screenshots, feature graphics, icons, and promotional materials for both **Google Play Console** and **Apple App Store**.

### Problem Statement

Publishing apps requires multiple graphic assets in various dimensions:

- Play Console needs 6+ screenshot sizes (phone, 7", 10", Chromebook, Wear, TV)
- App Store requires iPhone, iPad, and Apple Watch screenshots
- Feature graphics, icons, and promotional banners are mandatory

**Current pain points:**
| Issue | Impact |
|-------|--------|
| Paid tools ($15-49/mo) | Expensive for indie devs |
| Free tools have watermarks | Unprofessional listings |
| Generic mockup sites | Wrong dimensions, low quality |
| Manual design (Figma) | Time-consuming, needs skills |

### Solution

A **free-first platform** with:

- ✅ All store-required dimensions pre-configured
- ✅ Professional templates (no watermarks)
- ✅ Hybrid editor (template-first with customization)
- ✅ Bulk export for all sizes
- ✅ Monetized through non-intrusive ads

---

## 2. Target Audience

### Primary Persona: Indie Developer

| Attribute    | Description                            |
| ------------ | -------------------------------------- |
| **Who**      | Solo developers, hobbyists, students   |
| **Goals**    | Publish app quickly, look professional |
| **Pain**     | No design skills, limited budget       |
| **Behavior** | Uses free tools, values speed          |

### Secondary Personas

| Persona             | Description                    | Key Needs                   |
| ------------------- | ------------------------------ | --------------------------- |
| **Startup Team**    | 2-5 person team, multiple apps | Brand consistency, speed    |
| **App Agency**      | Publishes apps for clients     | Bulk operations, efficiency |
| **Content Creator** | App reviewers, bloggers        | Quick mockups for content   |

---

## 3. Platform Scope (MVP)

### Supported Stores

| Store                   | Dimensions Included                      | Priority |
| ----------------------- | ---------------------------------------- | -------- |
| **Google Play Console** | Phone, 7" tablet, 10" tablet, Chromebook | P0       |
| **Apple App Store**     | iPhone 6.7", iPhone 6.5", iPad 12.9"     | P0       |

### Dimension Specifications

#### Google Play Console

| Asset            | Dimensions                        | Notes                |
| ---------------- | --------------------------------- | -------------------- |
| Phone Screenshot | 1080×1920 (min 320px, max 3840px) | Portrait recommended |
| 7" Tablet        | 1200×1920                         |                      |
| 10" Tablet       | 1600×2560                         |                      |
| Chromebook       | 1920×1080                         | Landscape            |
| Feature Graphic  | 1024×500                          | Required             |
| App Icon         | 512×512                           | High resolution      |
| TV Banner        | 1280×720                          | If TV app            |
| Wear OS          | 384×384                           | If Wear app          |

#### Apple App Store

| Asset          | Dimensions | Notes                |
| -------------- | ---------- | -------------------- |
| iPhone 6.7"    | 1290×2796  | Required for all     |
| iPhone 6.5"    | 1242×2688  | Legacy support       |
| iPhone 5.5"    | 1242×2208  | Optional             |
| iPad Pro 12.9" | 2048×2732  | Required if iPad app |
| iPad Pro 11"   | 1668×2388  | Optional             |
| App Icon       | 1024×1024  | No transparency      |

---

## 4. Feature Requirements

### 4.1 Core Features (MVP — MUST HAVE)

#### F1: Screenshot Generator

> As a developer, I want to create device mockups with my screenshots, so that my app listing looks professional.

**Acceptance Criteria:**

- [ ] Upload screenshot from device (PNG/JPG, max 10MB)
- [ ] Select device frame (iPhone, Pixel, Galaxy, iPad, tablets)
- [ ] Screenshot auto-fits to device screen area
- [ ] Preview in real-time
- [ ] Export as PNG at correct dimensions

#### F2: Template Gallery

> As a developer, I want to browse pre-designed templates, so that I can create professional graphics without design skills.

**Acceptance Criteria:**

- [ ] Minimum 15 templates at launch
- [ ] Categories: Gradient, Solid, Lifestyle, Abstract
- [ ] Preview thumbnail for each template
- [ ] One-click apply to canvas
- [ ] Templates include: background, text placeholder, device position

**Template Categories:**
| Category | Count (MVP) | Examples |
|----------|-------------|----------|
| **Gradient Backgrounds** | 5 | Modern color shifts, mesh |
| **Solid + Shapes** | 4 | Geometric, minimal |
| **Lifestyle** | 3 | Hand holding device |
| **Abstract/Tech** | 3 | Particles, tech grids |

#### F3: Hybrid Editor

> As a developer, I want to customize templates, so that I can match my brand and messaging.

**Acceptance Criteria:**

- [ ] Layer panel showing all elements
- [ ] Click to select any element
- [ ] Move, resize, rotate elements
- [ ] Add/edit text with font selection
- [ ] Change colors (background, text)
- [ ] Add shapes (rectangle, circle, lines)
- [ ] Upload custom assets (logos, badges)
- [ ] Undo/Redo support
- [ ] Keyboard shortcuts (Ctrl+Z, Delete, etc.)

#### F4: Device Library

> As a developer, I want to choose from multiple device frames, so that my mockups match my target devices.

**Device Frames (MVP):**
| Platform | Devices |
|----------|---------|
| **Android** | Pixel 9, Galaxy S24, Generic Android |
| **iOS** | iPhone 16 Pro, iPhone 15, iPhone SE |
| **Tablet** | iPad Pro, iPad Air, Galaxy Tab |
| **Cross-platform** | Generic phone/tablet silhouettes |

**Acceptance Criteria:**

- [ ] Device frames are high-fidelity SVG
- [ ] Color variants where applicable (Black, White, Titanium)
- [ ] Screen area properly masked for screenshot
- [ ] Responsive scaling

#### F5: Multi-Size Export

> As a developer, I want to export my design for all required sizes, so that I can upload to the store quickly.

**Acceptance Criteria:**

- [ ] Select target store (Play Console / App Store)
- [ ] Preview all required sizes
- [ ] Export individual size as PNG
- [ ] Bulk export all sizes as ZIP
- [ ] Correct naming convention (e.g., `phone_1080x1920.png`)

#### F6: Feature Graphic Editor

> As a developer, I want to create Play Store feature graphics, so that my app stands out in the store.

**Acceptance Criteria:**

- [ ] Canvas preset: 1024×500 pixels
- [ ] Templates specifically for feature graphics
- [ ] Add app icon, text, tagline
- [ ] Background customization
- [ ] Export as PNG

#### F7: Basic Icon Maker

> As a developer, I want to create simple app icons, so that I don't need separate design tools.

**Acceptance Criteria:**

- [ ] Canvas preset: 512×512 (Play) and 1024×1024 (iOS)
- [ ] Add text/initials with font selection
- [ ] Add simple shapes (circle, rounded square)
- [ ] Solid and gradient backgrounds
- [ ] Preview in rounded and square formats
- [ ] Export both sizes

---

### 4.2 Growth Features (SHOULD HAVE — Post-MVP)

| Feature                 | Description                 | Priority |
| ----------------------- | --------------------------- | -------- |
| **User Accounts**       | Save projects, history      | P1       |
| **Project Drafts**      | Auto-save work              | P1       |
| **Brand Kit**           | Save colors, fonts, logos   | P1       |
| **More Devices**        | Foldables, watches, laptops | P1       |
| **Animation Preview**   | GIF export for promo        | P2       |
| **AI Text Suggestions** | Generate taglines           | P2       |

---

### 4.3 Monetization: Ad Strategy

#### Ad Placement Guidelines

| Location             | Ad Type                 | Behavior                      |
| -------------------- | ----------------------- | ----------------------------- |
| **Sidebar**          | Static banner (300×250) | Always visible, non-intrusive |
| **Between exports**  | Interstitial            | Show once per 5 exports       |
| **Template gallery** | Native ads              | Blend with templates          |

#### User Experience Rules

- ✅ No ads in the editor canvas area
- ✅ No popups that block workflow
- ✅ Ads must not shift layout
- ✅ Clear "Ad" labels
- ❌ No video ads with sound
- ❌ No fake download buttons

#### Ad Provider

- **Primary:** Google AdSense
- **Alternative:** Carbon Ads (developer-focused, cleaner)

---

## 5. Technical Architecture

### 5.1 Tech Stack

| Layer                | Technology              | Rationale                      |
| -------------------- | ----------------------- | ------------------------------ |
| **Framework**        | Next.js 15 (App Router) | Full-stack, fast, SEO-friendly |
| **Styling**          | Tailwind CSS v4         | Rapid UI, utility-first        |
| **Canvas Engine**    | Fabric.js or Konva.js   | Rich canvas manipulation       |
| **State Management** | Zustand                 | Simple, lightweight            |
| **Database**         | Supabase (Postgres)     | Free tier, auth included       |
| **Storage**          | Supabase Storage        | Asset & export storage         |
| **Auth**             | Supabase Auth           | Optional for saving            |
| **Deployment**       | Vercel                  | Seamless Next.js hosting       |
| **Analytics**        | PostHog                 | Privacy-focused, free tier     |
| **Ads**              | Google AdSense          | Revenue generation             |

### 5.2 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                              │
│  Next.js 15 (App Router)                                    │
│  ├── /app/page.tsx (Landing)                                │
│  ├── /app/editor/page.tsx (Main Editor)                     │
│  ├── /app/templates/page.tsx (Gallery)                      │
│  ├── /app/icon-maker/page.tsx (Icon Tool)                   │
│  └── /components/                                            │
│      ├── Canvas/ (Fabric.js wrapper)                        │
│      ├── Panels/ (Layers, Properties, Templates)            │
│      └── UI/ (Buttons, Modals, etc.)                        │
├─────────────────────────────────────────────────────────────┤
│                        BACKEND (API Routes)                  │
│  ├── /api/export (Server-side rendering for quality)        │
│  ├── /api/templates (Fetch template data)                   │
│  └── /api/upload (Handle asset uploads)                     │
├─────────────────────────────────────────────────────────────┤
│                        DATA LAYER                            │
│  Supabase                                                    │
│  ├── Auth (optional user accounts)                          │
│  ├── Database (templates, user projects)                    │
│  └── Storage (uploaded assets, exports)                     │
└─────────────────────────────────────────────────────────────┘
```

### 5.3 Canvas Architecture

```
CanvasEditor
├── Fabric.js Canvas Instance
│   ├── Background Layer
│   │   ├── Solid Color
│   │   ├── Gradient
│   │   └── Image
│   ├── Device Layer
│   │   ├── Device Frame (SVG)
│   │   └── Screenshot (clipped to screen)
│   ├── Text Layer
│   │   └── Editable Text Objects
│   └── Asset Layer
│       ├── Shapes
│       └── Custom Images
├── History Stack (Undo/Redo)
├── Selection Manager
└── Export Engine
```

---

## 6. User Interface Design

### 6.1 Landing Page (Light + Colorful Theme)

#### Design Direction

| Aspect         | Approach                                           |
| -------------- | -------------------------------------------------- |
| **Theme**      | Light background, vibrant accent colors            |
| **Typography** | Playful yet professional (e.g., Plus Jakarta Sans) |
| **Colors**     | White base, coral/orange/teal accents              |
| **Animations** | Scroll-triggered reveals, parallax layers          |
| **Imagery**    | Floating device mockups, colorful gradients        |

#### Page Sections

1. **Hero**
   - Headline: "App Store Graphics in Minutes"
   - Subhead: "Free screenshot generator for Play Store & App Store"
   - CTA: "Start Creating — It's Free"
   - Visual: Animated device mockups floating

2. **Features Grid**
   - Icon + Title + Description for each feature
   - Animated on scroll

3. **How It Works**
   - 3-step process: Upload → Customize → Export
   - Interactive/animated steps

4. **Template Showcase**
   - Carousel of template previews
   - Category filters

5. **Supported Stores**
   - Play Console + App Store logos
   - List of dimensions supported

6. **FAQ**
   - Accordion style
   - Address "Is it really free?", "Watermarks?", etc.

7. **Footer**
   - Links, social, legal

#### Animation Specs

| Element           | Animation                                     |
| ----------------- | --------------------------------------------- |
| Hero devices      | Floating, subtle rotation, parallax on scroll |
| Feature cards     | Stagger fade-up on scroll                     |
| Template carousel | Smooth slide, auto-play                       |
| CTAs              | Hover scale, color shift                      |
| Background        | Gradient animation or floating shapes         |

### 6.2 Editor Interface

#### Layout

```
┌──────────────────────────────────────────────────────────────┐
│  HEADER: Logo | Project Name | [Export ▼] | [Share]          │
├────────┬───────────────────────────────────────┬─────────────┤
│ LEFT   │                                       │   RIGHT     │
│ PANEL  │                                       │   PANEL     │
│        │                                       │             │
│ • Temp │          CANVAS AREA                  │ • Props     │
│ • Dev  │                                       │ • Layers    │
│ • Elem │      [Device with Screenshot]         │ • History   │
│ • Text │                                       │             │
│ • Upld │                                       │             │
│        │                                       │             │
├────────┴───────────────────────────────────────┴─────────────┤
│  BOTTOM: Store Size Selector | Zoom Controls | Quick Export  │
└──────────────────────────────────────────────────────────────┘
```

#### Panel Details

**Left Panel (Tools)**
| Tab | Contents |
|-----|----------|
| Templates | Template gallery thumbnails |
| Devices | Device frame selector |
| Elements | Shapes, lines, icons |
| Text | Add text, font picker |
| Uploads | User's uploaded assets |

**Right Panel (Properties)**
| Section | Contents |
|---------|----------|
| Properties | Selected object settings (color, size, rotation) |
| Layers | Layer list, reorder, visibility |
| History | Undo/redo list |

---

## 7. User Flows

### 7.1 Primary Flow: Create Screenshot Mockup

```
1. Land on homepage
   └── Click "Start Creating"

2. Enter Editor (blank canvas or template)
   └── Option A: Select template from gallery
   └── Option B: Start with blank + select device

3. Upload Screenshot
   └── Drag & drop or file picker
   └── Screenshot auto-fits to device screen

4. Customize (optional)
   └── Change background
   └── Add/edit text
   └── Reposition elements

5. Select Export Sizes
   └── Choose store (Play Console / App Store)
   └── Check required dimensions

6. Export
   └── Single: Download PNG
   └── Bulk: Download ZIP with all sizes
   └── [Show interstitial ad every 5 exports]

7. Return for more or share
```

### 7.2 Secondary Flow: Create Feature Graphic

```
1. Navigate to Feature Graphic tool
2. Select template or start blank
3. Add app icon, title, tagline
4. Customize colors/background
5. Export 1024×500 PNG
```

### 7.3 Secondary Flow: Create App Icon

```
1. Navigate to Icon Maker
2. Enter text/initials OR upload symbol
3. Choose background (solid/gradient)
4. Adjust padding, corner radius preview
5. Export 512×512 (Play) + 1024×1024 (iOS)
```

---

## 8. Success Metrics

### Launch Metrics (First 3 Months)

| Metric                   | Target  | Measurement     |
| ------------------------ | ------- | --------------- |
| **Monthly Active Users** | 5,000   | PostHog         |
| **Exports/month**        | 20,000  | Event tracking  |
| **Session Duration**     | >5 min  | Analytics       |
| **Return Users**         | 30%     | Cohort analysis |
| **Ad Revenue**           | $500/mo | AdSense         |

### North Star Metric

**Total Exports Created** — measures core value delivery

### User Satisfaction

- NPS survey after first export
- Feedback widget in footer

---

## 9. Launch Plan

### Phase 1: MVP (8 weeks)

| Week | Focus                                       |
| ---- | ------------------------------------------- |
| 1-2  | Project setup, canvas engine, device frames |
| 3-4  | Template system, editor UI                  |
| 5-6  | Export system, multi-size support           |
| 7    | Landing page with animations                |
| 8    | Testing, polish, soft launch                |

### Phase 2: Growth (Post-Launch)

| Priority | Feature                        |
| -------- | ------------------------------ |
| P1       | User accounts & saved projects |
| P1       | More templates (30+)           |
| P1       | Brand kit                      |
| P2       | Animation/GIF export           |
| P2       | AI-powered features            |

---

## 10. Risks & Mitigations

| Risk                               | Impact           | Mitigation                        |
| ---------------------------------- | ---------------- | --------------------------------- |
| Canvas performance on large images | Poor UX          | Client-side resize before load    |
| Ad blockers reducing revenue       | Low income       | Offer premium ad-free tier later  |
| Store dimension changes            | Breaking exports | Monitor store docs, quick updates |
| Competition launches free tier     | User loss        | Focus on UX and speed advantage   |

---

## 11. Out of Scope (V1)

- ❌ Video/animated export
- ❌ Team collaboration
- ❌ API access
- ❌ White-label solution
- ❌ Desktop app
- ❌ Mobile app

---

## 12. Glossary

| Term                | Definition                                            |
| ------------------- | ----------------------------------------------------- |
| **Feature Graphic** | 1024×500 banner image required by Play Console        |
| **Device Frame**    | Visual representation of a phone/tablet housing       |
| **Mockup**          | Screenshot placed inside a device frame               |
| **Adaptive Icon**   | Android icon format with foreground/background layers |

---

## Appendix A: Competitor Pricing (Reference)

| Competitor      | Price      | Free Tier    |
| --------------- | ---------- | ------------ |
| AppLaunchpad    | $19/mo     | No           |
| Previewed       | $15/mo     | 3 exports    |
| Placeit         | $14.95/mo  | Watermarked  |
| Smartmockups    | $14/mo     | Limited      |
| **ScreenMaker** | Free (ads) | ✅ Unlimited |

---

## Approval

| Role          | Name | Date | Status     |
| ------------- | ---- | ---- | ---------- |
| Product Owner | —    | —    | ⏳ Pending |
| Tech Lead     | —    | —    | ⏳ Pending |
| Design Lead   | —    | —    | ⏳ Pending |

---

> **Next Steps:** Create `implementation_plan.md` with detailed technical breakdown

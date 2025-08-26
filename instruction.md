# Social Media Post Automator

A complete blueprint with structure, automation flows, and a visually appealing animated UI.

---

## 1) Product Overview

A web app that lets users compose, schedule, and auto-post content to multiple social platforms (X/Twitter, Facebook Pages/Instagram via Meta Graph, LinkedIn Company/User). Includes media upload, calendar view, content templates, AI-assisted copy tweaks (optional), approval workflows, and analytics.

**Key goals**

* One composer → many networks.
* Reliable scheduling + retries.
* Clean, elegant, animated UI with a beige/neutral aesthetic.
* Mobile-friendly; keyboard-first where possible.

---

## 2) Core Features

1. **Auth & Onboarding**

   * OAuth (NextAuth): Google login to create account; connect social accounts per network.
   * Guided onboarding with progress steps.

2. **Unified Post Composer**

   * Text + media upload (images/video) + platform-specific fields (hashtags, link previews, first comment for IG/X, etc.).
   * Character counters and validation per platform.
   * “Best time” suggestions and hashtag suggestions (optional).

3. **Scheduling & Queue**

   * Post now / schedule later.
   * Calendar + list views for scheduled posts.
   * Recurring schedules (e.g., M/W/F 10:00 AM).
   * Timezone-aware; supports daylight saving differences.

4. **Automation**

   * Auto-crossposting templates (per platform variants).
   * UTM parameter auto-append.
   * Smart retries with exponential backoff.
   * Webhooks to detect token expiry and prompt re-auth.

5. **Approvals & Collaboration** (optional)

   * Roles: Owner, Editor, Viewer.
   * Draft → Review → Approved → Scheduled.
   * Commenting on drafts.

6. **Media & Asset Library**

   * Cloud storage for images/videos.
   * Tagging, folders, quick filters.

7. **Analytics** (phase 2)

   * Impressions, clicks, likes, comments per platform.
   * UTM integration with GA4 for click-through tracking.

---

## 3) Tech Stack

* **Frontend**: Next.js (App Router), React 18, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion.
* **Backend**: Next.js API routes (or /server actions), Node 18+.
* **Auth**: NextAuth (Google sign-in; platform connections via each provider’s OAuth).
* **DB**: PostgreSQL + Prisma ORM.
* **Queue & Scheduling**: Redis + BullMQ **OR** Vercel Cron + Upstash Redis (serverless-friendly).
* **Storage**: Cloudinary (images/video) or S3-compatible.
* **Deploy**: Vercel (frontend/API) + Upstash Redis + Neon/PlanetScale (Postgres).

---

## 4) Project Structure (Next.js App Router)

```
root
├─ app
│  ├─ (marketing)
│  │  ├─ page.tsx
│  │  ├─ pricing/page.tsx
│  │  └─ about/page.tsx
│  ├─ (dashboard)
│  │  ├─ layout.tsx
│  │  ├─ page.tsx                 // Overview: quick stats, next posts
│  │  ├─ composer/page.tsx        // New post, multi-network
│  │  ├─ schedule
│  │  │  ├─ page.tsx              // Calendar view
│  │  │  └─ list/page.tsx
│  │  ├─ assets/page.tsx          // Media library
│  │  ├─ approvals/page.tsx
│  │  ├─ settings
│  │  │  ├─ page.tsx              // Profile, org, timezone
│  │  │  ├─ accounts/page.tsx     // Connect social accounts
│  │  │  └─ billing/page.tsx
│  ├─ api
│  │  ├─ posts
│  │  │  ├─ create/route.ts       // create draft/scheduled
│  │  │  ├─ publish/route.ts      // immediate publish
│  │  │  ├─ update/route.ts
│  │  │  ├─ delete/route.ts
│  │  │  └─ webhook/route.ts      // platform callbacks
│  │  ├─ schedule
│  │  │  └─ due/route.ts          // invoked by cron to enqueue
│  │  ├─ queue
│  │  │  ├─ enqueue/route.ts
│  │  │  └─ status/route.ts
│  │  ├─ media
│  │  │  ├─ upload/route.ts
│  │  │  └─ sign/route.ts         // upload signatures for Cloudinary/S3
│  │  ├─ accounts
│  │  │  ├─ connect/[provider]/route.ts
│  │  │  └─ revoke/route.ts
│  │  └─ analytics
│  │     └─ fetch/route.ts
│  └─ auth
│     └─ [...nextauth]/route.ts
├─ components
│  ├─ ui/* (shadcn generated)
│  ├─ layout
│  │  ├─ AppSidebar.tsx
│  │  ├─ Topbar.tsx
│  │  └─ PageShell.tsx
│  ├─ composer
│  │  ├─ PostComposer.tsx
│  │  ├─ PlatformBadge.tsx
│  │  ├─ MediaUploader.tsx
│  │  ├─ SchedulerPicker.tsx
│  │  └─ ValidationHints.tsx
│  ├─ schedule
│  │  ├─ CalendarBoard.tsx
│  │  └─ PostCard.tsx
│  ├─ assets
│  │  ├─ AssetGrid.tsx
│  │  └─ AssetFilters.tsx
│  └─ animations
│     ├─ FadeIn.tsx
│     ├─ SlideUp.tsx
│     └─ Scale.tsx
├─ lib
│  ├─ prisma.ts
│  ├─ auth.ts
│  ├─ providers
│  │  ├─ twitter.ts
│  │  ├─ meta.ts
│  │  └─ linkedin.ts
│  ├─ posting
│  │  ├─ normalize.ts             // map unified post → per-platform payloads
│  │  ├─ publish-twitter.ts
│  │  ├─ publish-meta.ts
│  │  └─ publish-linkedin.ts
│  ├─ scheduler
│  │  ├─ enqueue.ts
│  │  └─ worker.ts                // BullMQ worker
│  ├─ rate-limit.ts
│  └─ logger.ts
├─ prisma
│  └─ schema.prisma
├─ styles
│  └─ globals.css
└─ .env.example
```

---

## 5) Data Model (Prisma)

```prisma
model User {
  id               String   @id @default(cuid())
  email            String   @unique
  name             String?
  image            String?
  timezone         String   @default("Asia/Manila")
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt
  accounts         Account[]
  organizations    OrganizationMember[]
}

model Organization {
  id          String   @id @default(cuid())
  name        String
  slug        String   @unique
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  members     OrganizationMember[]
  posts       Post[]
  assets      Asset[]
}

model OrganizationMember {
  id              String   @id @default(cuid())
  role            Role     @default(EDITOR)
  userId          String
  organizationId  String
  user            User       @relation(fields: [userId], references: [id])
  organization    Organization @relation(fields: [organizationId], references: [id])
}

enum Role {
  OWNER
  EDITOR
  VIEWER
}

model SocialAccount {
  id              String   @id @default(cuid())
  provider        String   // twitter, meta, linkedin
  providerUserId  String
  accessToken     String
  refreshToken    String?
  expiresAt       DateTime?
  scopes          String[]
  organizationId  String
  organization    Organization @relation(fields: [organizationId], references: [id])
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}

model Post {
  id             String   @id @default(cuid())
  organizationId String
  authorId       String
  state          PostState @default(DRAFT) // DRAFT, REVIEW, APPROVED, SCHEDULED, PUBLISHED, FAILED
  body           String
  media          Json?     // [{url, type, alt}]
  platforms      Platform[]
  scheduledFor   DateTime?
  timezone       String     @default("Asia/Manila")
  createdAt      DateTime   @default(now())
  updatedAt      DateTime   @updatedAt
  error          String?
  lastPublishedAt DateTime?
  organization   Organization @relation(fields: [organizationId], references: [id])
}

enum Platform {
  TWITTER
  META
  LINKEDIN
}

enum PostState {
  DRAFT
  REVIEW
  APPROVED
  SCHEDULED
  PUBLISHED
  FAILED
}

model PublishLog {
  id         String   @id @default(cuid())
  postId     String
  platform   Platform
  status     String   // queued, success, failed, retrying
  response   Json?
  createdAt  DateTime @default(now())
  post       Post     @relation(fields: [postId], references: [id])
}

model Asset {
  id             String   @id @default(cuid())
  organizationId String
  url            String
  type           String   // image, video
  width          Int?
  height         Int?
  bytes          Int?
  tags           String[]
  createdAt      DateTime @default(now())
  organization   Organization @relation(fields: [organizationId], references: [id])
}
```

---

## 6) API Endpoints (examples)

**Create/Update Post**

* `POST /api/posts/create` → body: `{ body, media, platforms, scheduledFor }`
* `POST /api/posts/update` → body: `{ id, ...fields }`
* `POST /api/posts/delete` → body: `{ id }`
* `POST /api/posts/publish` → immediate publish, enqueues per platform jobs

**Scheduling**

* `POST /api/queue/enqueue` → internal route to push job to BullMQ
* `POST /api/schedule/due` → called by Vercel Cron every minute; finds due posts, enqueues

**Media**

* `GET /api/media/sign` → returns signature for direct upload
* `POST /api/media/upload` → optional proxy upload

**Accounts**

* `GET /api/accounts/connect/[provider]` → begins OAuth for Twitter/Meta/LinkedIn
* `POST /api/accounts/revoke` → disconnect account

**Webhooks**

* `/api/posts/webhook` → receives provider events (token revoked, etc.)

---

## 7) Posting Flow (pseudocode)

```ts
// normalize unified post to platform payloads
const payloads = normalize({ body, media, platforms })
for (const p of payloads) {
  await bullmq.add('publish', { postId, platform: p.kind }, {
    attempts: 5,
    backoff: { type: 'exponential', delay: 30_000 }
  })
}
```

**Worker**

```ts
worker.process('publish', async (job) => {
  const { platform, postId } = job.data
  const post = await db.post.findUnique({ where: { id: postId } })
  if (!post) throw new Error('Missing post')

  switch (platform) {
    case 'TWITTER':
      return publishTwitter(post)
    case 'META':
      return publishMeta(post)
    case 'LINKEDIN':
      return publishLinkedIn(post)
  }
})
```

---

## 8) Rate Limiting & Reliability

* **Rate limits** per provider → wrap calls in a limiter (e.g., upstash/ratelimit, or simple Redis tokens).
* **Retries** with backoff + dead-letter queue for manual review.
* **Idempotency keys** per platform publish to avoid duplicate posts.
* **Clock drift** handling: compute schedule in user timezone, store as UTC, always compare in UTC.

---

## 9) Security

* OAuth for login and provider connections; never store client secrets on client.
* Encrypt tokens at rest; rotate periodically.
* Signed upload URLs.
* RBAC on organizations.
* Webhook verification per provider.

---

## 10) Deployment

* **Vercel** for Next.js.
* **Upstash Redis** for BullMQ queues.
* **Neon/Render** for Postgres.
* **Vercel Cron** to call `/api/schedule/due` every minute.

**.env.example**

```
NEXTAUTH_SECRET=
NEXTAUTH_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Provider app creds
TWITTER_CLIENT_ID=
TWITTER_CLIENT_SECRET=
META_APP_ID=
META_APP_SECRET=
LINKEDIN_CLIENT_ID=
LINKEDIN_CLIENT_SECRET=

# Storage
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# DB/Queue
DATABASE_URL=
REDIS_URL=
```

---

## 11) Aesthetic & Animated UI Design System

**Visual theme (beige/neutral):**

* Background: `#F7F3EF` (base), sections `#FBF9F7`.
* Text: `#1F2937` (slate-800), muted `#6B7280`.
* Accents: `#D9C6B0` (warm beige), interactive `#8C6A4E` on hover.
* Shadows: soft, layered (`shadow-md`/`shadow-lg` + `rounded-2xl`).

**Typography**

* Headings: Inter/Manrope, `font-semibold`, tracking-tight.
* Body: Inter `leading-7`.

**Components**

* Cards with **glass-like** subtle translucency: `backdrop-blur` + `bg-white/70`.
* Buttons: large hit area, gentle radii `rounded-2xl`.
* Inputs: border-muted with focus ring `focus:ring-2 focus:ring-[#D9C6B0]`.

**Animations (Framer Motion)**

* **Page transitions**: fade + upward slide (200ms in, 150ms out).
* **Composer**: media thumbnails **scale-in** on upload; character counters **pulse** when near limit.
* **Calendar**: posts **stagger**-fade in; drag-and-drop with spring.
* **Toasts**: slide from bottom, auto-dismiss.

**Interaction polish**

* Hover lifts (`translate-y-[-2px]`), active press (`scale-95`).
* Skeleton loaders for network calls.

---

## 12) Page-by-Page UI Wire (brief)

**Dashboard**

* KPI cards (Next scheduled, Connected accounts, Pending approvals).
* “Create Post” primary CTA.

**Composer**

* Multi-platform toggles (Twitter/Meta/LinkedIn) with badges.
* Textarea with live rules per platform.
* Media uploader grid; reorder via drag.
* Scheduler row: date-time picker, timezone, “best time” suggestions.
* Preview tabs per platform.

**Schedule/Calendar**

* Month/Week/Day views, drag to reschedule.
* Color-coded by platform.

**Assets**

* Masonry/grid, filters by tag/type/date.

**Approvals**

* Kanban: Draft → Review → Approved → Scheduled.

**Settings → Accounts**

* Connect buttons with provider logos; status chips (Active/Expired).

---

## 13) Example Components (Tailwind + Framer Motion)

**Animated Card**

```tsx
import { motion } from 'framer-motion'

export function AnimatedCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="rounded-2xl bg-white/70 backdrop-blur shadow-lg border border-white/40"
    >
      {children}
    </motion.div>
  )
}
```

**PlatformBadge**

```tsx
export function PlatformBadge({ kind }: { kind: 'TWITTER'|'META'|'LINKEDIN' }) {
  const map = {
    TWITTER: 'X/Twitter',
    META: 'Meta',
    LINKEDIN: 'LinkedIn',
  }
  return (
    <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm bg-[#FBF9F7]">
      <span className="h-2 w-2 rounded-full bg-neutral-400" />
      {map[kind]}
    </span>
  )
}
```

**SchedulerPicker**

```tsx
'use client'
import { useState } from 'react'
import { addMinutes } from 'date-fns'

export function SchedulerPicker({ onChange }: { onChange: (d: Date) => void }) {
  const [dt, setDt] = useState(addMinutes(new Date(), 30))
  return (
    <div className="flex items-center gap-3">
      <input
        type="datetime-local"
        value={new Date(dt.getTime()-dt.getTimezoneOffset()*60000).toISOString().slice(0,16)}
        onChange={(e) => {
          const d = new Date(e.target.value)
          setDt(d)
          onChange(d)
        }}
        className="border rounded-xl px-3 py-2 bg-white/80"
      />
      <button
        onClick={() => { const d = addMinutes(new Date(), 60); setDt(d); onChange(d) }}
        className="rounded-xl px-3 py-2 border hover:-translate-y-0.5 active:scale-95 transition"
      >
        +1 hr
      </button>
    </div>
  )
}
```

---

## 14) Validation Hints per Platform (examples)

* **Twitter/X**: 280 chars (treat URLs as 23 chars), images up to 4.
* **LinkedIn**: \~3,000 chars for posts; 9 images in carousel.
* **Instagram via Meta**: media required; caption limit \~2,200 chars.

(Implement as config driven rules so you can update without redeploy.)

---

## 15) Testing Checklist

* Unit: normalize() mappings, character counters.
* Integration: OAuth connect/disconnect; publish success/failure.
* E2E: schedule → cron → enqueue → worker → provider API.
* Visual: Lighthouse (accessibility/contrast), responsive breakpoints.

---

## 16) Build Steps

1. Scaffold Next.js app, add Tailwind, shadcn/ui, Framer Motion.
2. Set up Prisma + Postgres; run `prisma migrate dev`.
3. Configure NextAuth (Google) + session.
4. Build Composer UI with validation + previews.
5. Integrate Cloudinary signed uploads.
6. Implement Redis + BullMQ worker (or serverless queue alternative).
7. Create provider publisher modules (Twitter/Meta/LinkedIn) with sandbox/test calls.
8. Add cron endpoint + enqueue due posts.
9. Polish animations, skeletons, and empty states.
10. Ship to Vercel; configure env vars and cron.

---

## 17) Roadmap (Nice-to-Haves)

* AI caption generator & hashtag suggester.
* Best-time heatmap per audience.
* Content calendar templates.
* CSV import/export.
* Team chat on each post.

---

## 18) Accessibility & Performance

* Prefers-reduced-motion: offer toggle to reduce animations.
* Sufficient color contrast on beige theme.
* Keyboard navigable: tab order, focus rings.
* Optimize media thumbnails; lazy-load lists; edge caching for dashboard data.

---

## 19) Sample Styles (Tailwind)

```css
/* globals.css */
:root{
  --bg: #F7F3EF;
  --panel: #FBF9F7;
  --ink: #1F2937;
  --muted: #6B7280;
  --beige: #D9C6B0;
  --accent: #8C6A4E;
}
body { @apply bg-[var(--bg)] text-[var(--ink)]; }
.card { @apply rounded-2xl bg-white/70 backdrop-blur shadow-lg border border-white/40; }
.btn { @apply inline-flex items-center justify-center rounded-2xl px-4 py-2 border transition hover:-translate-y-0.5 active:scale-95; }
```

---

## 20) Notes on Provider Compliance

* Each platform’s API policies change. Keep scopes minimal, store tokens securely, and provide a reconnect flow when tokens expire.
* Start with posting to **Twitter (v2)**, **LinkedIn** (UGC posts), and **Facebook/Instagram** via **Meta Graph** (requires review for publish permissions).

---

### You’re ready to build ✨

This spec gives you structure, automation logic, and a refined, animated UI plan. Ask me when you want code scaffolding for any specific page or the Prisma schema generated, and I’ll drop it in.

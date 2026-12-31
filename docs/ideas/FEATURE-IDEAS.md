---
title: "MiniMakers — Future Feature Ideas"
subtitle: "A brainstorming guide for what to build next on the website and platform"
date: "Started: 15 December 2026 · Last updated: 31 December 2026"
---

# 1. How to use this document

This is the parking place for ideas. Nothing here is promised or scheduled — it's a menu to choose from when planning the next build.

**The flow for every idea**

1. **Idea** — write it down here (section 7 has a template).
2. **Shape it** — fill in who it's for, how it makes money or saves time, what it needs, effort and risks.
3. **Choose it** — when you decide to build it, add it to the **🧪 Builds** tracker on the test page (`minimakers.me/learn/test.html#builds`) and mark it here as *In the tracker*.
4. **Build → test → approve → go live** — as with every feature: test page first, then live.
5. **Record it** — once live, mark it *Built* here and make sure the Maintainer Guide is updated.

**Status labels used below**

| Label | Meaning |
|---|---|
| 💡 Idea | Not yet decided |
| 🧭 Next up | Recommended to build soon |
| 🧪 In the tracker | Being built or tested |
| ✅ Built | Live (or ready on the test page) |

**Effort guide** — *S*: a day or less · *M*: a few days · *L*: a week or more, or needs outside services (payments, SMS…).

# 2. What already exists (December 2026)

The foundation these ideas build on:

| Feature | Status |
|---|---|
| Play & Learn: STEM lessons (3 tracks), Circuit Lab, STEM Games with age tags | ✅ Live |
| Family accounts: parent login, child profiles, progress saved to the cloud | ✅ Live |
| Account menu, account details, privacy notice, Brevo emails | ✅ Live |
| Paid tracks: per child, per track, one year; premium lessons protected in the database | 🧪 Test page |
| Class codes: classes, teacher roster and progress, picture-password logins, login cards, enroll whole class | 🧪 Test page |
| Admin dashboard + admin-created teacher accounts | 🧪 Test page |
| Activity log (who changed what, when) in the dashboard | 🧪 Test page |
| Mobile money payments (Nylon Pay sandbox, Pay button) | 🧪 Test page |
| ESP32 Lab (virtual ESP32, lessons) | ✅ Live (28 Dec 2026) |
| Online Lessons layout (learner dashboard, lesson page, parent view) | 🧪 Test page |
| All STEM games incl. ⚙️ Chain Reaction Lab, Robot Coder challenges 4–6, 🏆 Monthly Leaderboard, edit-child / avatars | ✅ Live (28 Dec 2026) |
| 📈 Usage tracker (anonymous) + dashboard Usage page | ✅ Live (28 Dec 2026) |
| Kit Shop with daily supplier prices and WhatsApp ordering | ✅ Live |

# 3. Revenue from schools that already run robotics programmes

**The insight:** these schools already have teachers, kits and lessons. What they usually lack is a way to **track progress, show results to parents, and give learners structured practice between sessions**. Class codes are the entry point.

## 3.1 Platform licence for schools — 🧭 Next up

- **What:** the school runs its own robotics classes on MiniMakers: class codes, teacher dashboard, progress tracking, login cards, Play & Learn for every child, paid tracks included.
- **Who pays:** the school.
- **How to charge:** per learner per term/year, or a flat fee per school by size band.
- **Needs:** mostly built (class codes + Enroll whole class). Add a **school admin** role (see 4.1) and a simple contract/invoice process.
- **Effort:** S–M on top of what exists.

## 3.2 Free tier → paid upgrade ("freemium") — 💡 Idea

- **What:** free class codes, games and Level 1 lessons for any school. Paid: Level 2–3 lessons, the teacher progress table, parent reports.
- **Why:** gets schools using it quickly; paid features are the natural upgrade.
- **Needs:** a "free class" flag that hides the progress table / premium content until the school pays.
- **Effort:** S–M. **Risk:** free users who never upgrade still cost hosting — keep the free tier light.

## 3.3 Parent progress reports — 🧭 Next up

- **What:** an automatic termly (or weekly) report per child — stars, lessons, missions, certificates — emailed to parents.
- **Who pays:** sold to schools as an add-on, or schools include it in their club fees (it helps them justify those fees).
- **Needs:** linking class children to a parent email (with consent), a report template, scheduled sending through Brevo (Supabase Edge Function + scheduled job). See 4.2.
- **Effort:** M.
- **Groundwork done (17 Dec 2026):** the per-child progress page and class CSV report in the dashboard already gather everything a parent report needs (quizzes, coding, missions, experiments, games, overall %).

## 3.4 Teacher training bundled with the licence — 💡 Idea

- **What:** a school that buys the licence gets its teachers through the Robotics & STEM Teacher Training Certification; the dashboard shows they're applying it.
- **Who pays:** the school (bundle price) or the teacher.
- **Needs:** a Teacher Training portal (modules, progress, quiz, certificate) — reuse accounts + dashboard. See 5.4.
- **Effort:** M–L.

## 3.5 Inter-school challenges and leagues — 💡 Idea

- **What:** a termly online challenge (e.g. Circuit Lab missions, Robot Coder puzzles, Binary Bots scores) with school leaderboards and certificates; finish with a showcase or competition day.
- **Who pays:** schools pay an entry fee; possible sponsors.
- **Why it matters:** strong marketing — every participating school sees MiniMakers.
- **Needs:** challenge definitions, school leaderboards (nickname-only), certificates. See 4.4.
- **Effort:** M.

## 3.6 Kits and consumables tied to lessons — 💡 Idea

- **What:** each lesson lists the kit it needs, linked to the Kit Shop; school bundles and termly restock included in the subscription.
- **Who pays:** the school.
- **Needs:** a "kit needed" field on lessons, school bundle products in the shop, an order record (see 5.3).
- **Effort:** S–M.

## 3.7 Content packs matched to a school's syllabus — 💡 Idea

- **What:** screen activities that match what the school already teaches: ESP32 Lab, micro:bit LED Designer, Circuit Lab missions, quizzes — optionally branded for the school.
- **Who pays:** the school (per pack or included in the licence).
- **Needs:** more lessons/missions; a way to assign a pack to a class.
- **Effort:** M per pack.

## 3.8 How to start selling (pilot plan)

1. Pick **2–3 schools** you already know.
2. Run a **free pilot term**: set up their classes, print login cards, show teachers the dashboard.
3. At the end of term, send each school a **one-page progress summary** (from the class progress table).
4. Offer the **licence + parent reports** for the next term, priced per learner.
5. Use the pilot results as the sales story for the next schools.

# 4. Features that unlock school revenue

## 4.1 School admin role — 🧭 Next up

- **What:** a head teacher / ICT coordinator account that sees all classes at their school, all teachers, and a school-wide progress summary. Can't see other schools.
- **Needs:** `schools` table, link classes and teachers to a school, a "school admin" view in the dashboard.
- **Effort:** M.

## 4.2 Parent reports — 🧭 Next up

See 3.3. Also useful for family accounts (a weekly "what your child did" email).

## 4.3 Certificates and badges — 💡 Idea

- **What:** printable certificate (PDF) when a child completes a level, track, Circuit Lab, or a challenge; badges on the child's profile.
- **Needs:** completion rules, a certificate template, a "certificates" list per child; teachers can print a whole class's certificates.
- **Effort:** M.

## 4.4 School-wide leaderboards — 🧪 In the tracker

- **Status:** ✅ live since 28 Dec 2026 (built on the test page 26 Dec) as the **🏆 Monthly Leaderboard** (Maintainer Guide 9G): Top 5 per game per month, class board + opt-in public board, age filter. Still to do: school-wide boards (all classes of one school together) and termly challenges (4.1).
- **What:** class and school leaderboards by stars or challenge scores, nickname only, opt-in by the school.
- **Needs:** aggregated scores (database view/function), leaderboard page, privacy setting per class.
- **Effort:** S–M.

## 4.5 Link a class child to a parent account — 💡 Idea

- **What:** a parent enters a link code from the teacher so the child's school progress continues at home (and parent reports can be sent).
- **Needs:** link codes, consent step, merge logic.
- **Effort:** M.

## 4.6 Stronger protection against fake leaderboard scores — 💡 Idea

- **Why:** the Monthly Leaderboard (4.4) trusts the score the child's device sends. ⚠️ Check scores in the dashboard catches and removes fakes, but doesn't stop them being sent.
- **1. Replay Robot Coder solutions:** the page sends the program the child built; the database re-runs it on the same grid (moves, turns, walls, repeats, patrol robot) and only counts it if the robot really reaches the star. Makes faking Robot Coder impossible. Needs the challenge maps kept in the database too, with a check that warns if the page and database copies differ. **Effort:** M.
- **2. Timed game tickets for Robot Catch, Rover Lander, Binary Bots, Robot Launch:** the page asks for a ticket when a round starts (the database notes the time); the score is accepted once per ticket and only if it's possible in the time played (e.g. no more than about 2 Robot Catch points a second). Start the limits generous and send borderline scores to ⚠️ Check scores rather than rejecting them; tighten after a month of real scores. **Effort:** S–M.
- **Not worth doing:** hiding a secret signing code in the page — anyone can read the page's code.
- **When:** once children are really using the leaderboard and fakes show up in ⚠️ Check scores.

# 5. Other platform ideas

## 5.1 Automatic mobile money payments — 🧪 In the tracker

- **What:** parents (or schools) pay on the site; the child is enrolled instantly — no manual step.
- **Needs:** a payment provider that supports mobile money (e.g. Flutterwave or Pesapal); a payment page; a Supabase Edge Function that receives the payment confirmation and creates the enrollment.
- **Effort:** M–L. **Note:** provider fees and paperwork apply.
- **Candidate provider — Nylon Pay** (nylonpay.com, by Nile Squad), found Dec 2026:
  - MTN MoMo + Airtel Money in Uganda (cards and bank too); customer approves a USSD prompt; signed webhooks; sandbox for testing; ready-made **payment links** that need no code.
  - Fees (Uganda): 3% per mobile money collection; payout to MoMo 1,500 UGX below 50K, then 3% / 2% / 1.5% by amount; bank payout 1% (min 5,000 UGX). No monthly fee listed.
  - **Level 1 (no company registration mentioned):** national ID, a phone number in your name, product/business description; approval in about 1–2 business days; **10M UGX/month** limit.
  - **Level 2 (100M UGX/month):** needs a Certificate of Incorporation, trading licence, memorandum, director ID, bank proof and 3 months of statements.
  - To check first: their licensed partner / Bank of Uganda status, written confirmation that an individual can use Level 1, and compare fees with Pesapal / Flutterwave.
  - Fit with our setup: a Supabase Edge Function holds the secret key and starts the payment; the webhook creates the `enrollments` row automatically. Add Nylon Pay to the Privacy Notice's provider list when it goes live.
- **Other options compared (Dec 2026), for starting without a registered business:**

  | Option | Without registration? | Notes |
  |---|---|---|
  | **Manual MoMo + dashboard** | ✅ | Parent pays your MoMo/Airtel number; you enroll the child in the dashboard. Works today, no fees beyond normal MoMo charges; doesn't scale. |
  | **Nylon Pay** | ✅ Level 1 (ID + phone, 10M UGX/month) | Easiest to integrate; check licensing partner. |
  | **Flutterwave — Individual account** | ✅ | Bank of Uganda PSO licence. Needs ID, proof of address, bank reference letter, business address, a website/social page, estimated monthly sales. Fees not listed on the Uganda page — ask. |
  | **MTN MoMo API (direct)** | Sandbox only | Free developer sandbox without registration; going live needs business verification; MTN only (no Airtel). |
  | **Pesapal** | ❌ | Small limit until registration documents and a signed contract are submitted. |
  | **Morzepay** | ❌ | Sole proprietors must add business registration documents. |

  Registering as a sole proprietor (URSB, online) later unlocks Pesapal, Morzepay and business tiers, and helps with school invoices.

## 5.2 Online class sign-ups (term registration) — 💡 Idea

- **What:** parents register a child for a term/hub online, with places available and a waiting list, instead of the contact form.
- **Needs:** terms/sessions table, registration form, admin list, optional payment (5.1).
- **Effort:** M.

## 5.3 Shop order records — 💡 Idea

- **What:** keep a record of each kit order (and its status) alongside the WhatsApp message; school bundle orders.
- **Effort:** S–M.

## 5.4 Teacher Training portal — 💡 Idea

- **What:** the 10-module certification online: module pages, progress, quizzes, final certificate; admin sees who's certified.
- **Effort:** L.

## 5.5 Weekly challenges for families — 💡 Idea

- **What:** a new mini-challenge each week (e.g. "land on Mars with 50% fuel left"), streaks and badges.
- **Effort:** S–M.

## 5.6 Project showcase gallery — 💡 Idea

- **What:** children share photos of their builds; parent consent and admin approval before anything is shown.
- **Risk:** children's photos — needs careful consent, no faces by default, moderation.
- **Effort:** M.

## 5.7 Online Lessons (minimaker hub 1–3) — 🧪 In the tracker

- **What:** the hub lessons delivered online for enrolled families, using the Online Lessons layout already on the test page.
- **Needs:** lesson content from the "MiniMakers Online" folder, connection to enrollments.
- **Effort:** L (mostly content).

## 5.8 More ESP32 Lab lessons — 🧪 In the tracker

Fridge alarm, Wi-Fi, Sound; then move ESP32 Lab into Learn › Labs as a 10+ lab.

## 5.9 Quest mode — 🧪 In the tracker

- **What:** a learner goes on a mission told as a story and completes different tasks, learning about STEM at each stage and in each mission. A quest map links activities that already exist (Circuit Lab, Binary Bots, LED Designer, Robot Launch, Lander, quizzes) instead of leaving them as separate games.
- **How a stage works:** short story → one STEM idea → the task → a quick question that unlocks the next stage. Finishing the quest earns stars and a badge.
- **Suggested first quest — "Rescue on Mars" (Mega-makers, 7–9):**

| Stage | Story | Activity | STEM idea |
|---|---|---|---|
| 1 | Power the base | Circuit Lab: Add a switch | Circuits and switches |
| 2 | Crack the door code | Binary Bots | Binary numbers |
| 3 | Send an SOS | LED Designer | Pixels and coordinates |
| 4 | Launch the rescue rocket | Robot Launch | Forces and gravity |
| 5 | Land safely | Lander: Mars | Gravity and thrust |
| 6 | Build it for real | Practical Guide: Make a flashlight | Hands-on circuit |

- **Who it's for / who pays:** all three tracks, with quests matched to age: short, audio-led quests with fewer stages for 5–6; ESP32 Lab stages for 10–12 once that lab is complete. Suggestion: first quest free, later quests in the paid tracks (4.3 badges and 3.5 school challenges fit in here; a teacher could set a quest for a class).
- **Why it matters:** gives children a reason to come back and to try activities they would skip; every quest ends with a hands-on build.
- **Needs:** a quest map page; each activity reporting "stage complete" back to the quest; quest progress saved to the child's profile; story text and pictures; badge.
- **Effort:** M for the first quest; S for each extra quest that reuses existing activities.
- **Risks / privacy:** no new personal data — only quest progress, saved like the other games. Watch that quests don't become too long; test one with a class before writing more.
- **Status / date:** idea added and put in the tracker 25 December 2026; not started.

## 5.10 Build-your-own robot + ⭐ Parts Shop — 💡 Idea

- **What:** instead of picking one emoji avatar, each child builds their own robot from parts — body, eyes, wheels/legs, antenna, arms, colours and stickers. New parts are bought in a **⭐ Parts Shop** with the stars they earn in games and lessons. Their robot appears wherever their avatar does: the account menu, class pages, the Monthly Leaderboard, certificates.
- **Who it's for / who pays:** every child (family and class logins). Could later include "premium" parts that come with paid tracks, or special parts as class / event rewards (e.g. "Robot Patrol champion antenna").
- **Why it matters:** gives stars a real use, so kids have a reason to play and finish lessons; collecting and showing off "my robot" is one of the strongest pulls that entertainment games use — here it's attached to learning. Pairs well with daily missions and Quest mode (5.9) as part rewards.
- **How it could work:**
  - A robot is drawn by code from layers (no image files), so parts are just data: `{ id, slot, price, unlock }`.
  - Shop with tabs by slot; price in ⭐; some parts unlock by achievement instead of price (e.g. "finish Maze Runner", "Top 5 this month").
  - Spent stars are tracked separately from earned stars, so the leaderboard's Star collector score never goes down.
  - A small preview on the leaderboard and class roster (still no names beyond nickname).
- **Needs:** robot drawing code (SVG layers), parts list, shop page, "owned parts + current robot" saved with the child's progress (synced like other progress), a server check that a child can't spend stars they don't have, Activity log entry for purchases is not needed (too noisy).
- **Effort:** M (robot drawing + shop); S for each new batch of parts.
- **Risks / privacy:** no new personal data. Keep it fair: no real-money purchases for kids; stars only. Avoid "loot box" style random rewards — kids always see what they're buying.
- **Status / date:** idea added 28 December 2026 (owner request); not started.

## 5.11 New puzzle + creativity games (inspired by popular STEM games) — 💡 Idea

Pattern that works: **solve set puzzles first, then build your own and share it with the class.** All are original MiniMakers games (own art and names) inspired by well-loved genres.

| Game | Inspired by | What kids do | STEM idea | Ages | Effort | Status |
|---|---|---|---|---|---|---|
| ⚙️ **Chain Reaction Lab** | The Incredible Machine, Contraption Maker | Place ramps, balls, dominoes, levers, bouncy pads and fans so a chain reaction rings the bell / fills the basket; free-build Sandbox | Simple machines, energy transfer, forces | 7+ | M | ✅ Live 28 Dec 2026 (6 levels + Sandbox; built and tested on the test page first) |
| 🌉 **Bridge Builder** | Poly Bridge, Bridge Constructor | Build a bridge over a river with sticks and rope on a budget; a boda-boda / matatu drives over — it holds or collapses | Structures, triangles, load, budget | 8+ | M | 💡 Idea |
| 💡 **Gate Garden** | Minecraft redstone, Turing Complete | Wire AND / OR / NOT gates so the lamp lights only for the right buttons | Logic gates, digital circuits (leads into Circuit Lab / ESP32) | 10+ | S–M | 💡 Idea |
| 🔵 **Marble Run** | ThinkFun Gravity Maze | Place tiles so the marble rolls to the goal; then design your own run | Spatial reasoning, gravity, planning | 7+ | S–M | 💡 Idea |
| 📜 **Rule Robots** | Baba Is You | Change the rules of the level ("WALL IS STOP" → "WALL IS OPEN") to win | If/then logic, rules as code | 10+ | M | 💡 Idea |

- **Already covered by existing games:** Lightbot-style coding (Robot Coder) and assembly-line programming à la Human Resource Machine (Robot Coder › Sorting Factory).
- **Shared extras for any of them:** a "share with my class" button for kid-made levels (needs a small database table and teacher moderation), stars + Monthly Leaderboard category, Parts Shop rewards (5.10).
- **Status / date:** added 28 December 2026 (owner request); Chain Reaction Lab chosen to build first.

## 5.12 Game ideas list (owner, 31 December 2026) — 🧪 In the tracker (3 prototypes)

The owner shared a list of game ideas. Short list chosen and prototyped on the test page the same day (Maintainer Guide 7.4):

| Idea | Decision | Status |
|---|---|---|
| 🎨 **Sensor Dash** — program a robot that follows colours and avoids obstacles | Build first: reuses Robot Coder; mirrors real micro:bit / ESP32 sensors. *Colour Sort Factory* can become extra Sensor Dash levels | 🧪 In the tracker (prototype, 3 levels) |
| 🐞 **Bug Hunt** — a short program is broken; find and fix it | Build: debugging isn't practised anywhere else yet | 🧪 In the tracker (prototype, 5 levels) |
| 🔩 **Gear Garage** — gears, belts and a motor lift a flag or spin a wheel | Build: nothing teaches gears yet; gears turn by fixed ratios (no physics engine) | 🧪 In the tracker (prototype, 6 levels) |
| ⚡ Circuit Snap | Skip as a new game — the Circuit Simulator already does this; add missing challenges there (alarm, series vs parallel) | 💡 Idea |
| 📦 Colour Sort Factory | Already Robot Coder challenge 6; extra levels → Sensor Dash | 💡 Idea |
| 🪐 Gravity Lab | Mostly covered by Rover Lander + Robot Launch; a gravity slider in Robot Launch instead | 💡 Idea |
| 💡 Maze Lights (Lightbot-style) | Fills a gap (no coding game for 5–6) — as an easy 5+ mode of Robot Coder | 💡 Idea |
| 🌉 Bridge Builder | Already 5.11; big build, after the three above | 💡 Idea |
| 🔊 Sound & Light Mixer | Small add-on to LED Designer (buzzer track under the frames) | 💡 Idea |
| Next wave: Delivery Bot, Balance Beam, Pattern Bot, Weather Station | Later (Bug Hunt is the one from this list that was built) | 💡 Idea |

Design notes from the list already met: short levels, a science tip on a win, hints, age tags, guest play with progress on the device, leaderboard only after sign-in. The missing one — **"why it failed" messages** — was added to Robot Coder and Chain Reaction Lab with the prototypes.

# 6. Suggested order (as of December 2026)

1. Finish testing and approving what's on the test page (paid tracks, class codes, dashboard).
2. **School admin role** (4.1) + **parent reports** (3.3 / 4.2) — what schools will pay for.
3. **Pilot with 2–3 schools** (3.8).
4. **Automatic mobile money payments** (5.1).
5. **Certificates** (4.3) and **inter-school challenge** (3.5).

Revisit this order after the pilot — let real school feedback decide.

# 7. Template for a new idea

Copy this block into the right section:

> **Idea name — 💡 Idea**
>
> - **What:** one or two sentences.
> - **Who it's for / who pays:**
> - **Why it matters:** revenue, time saved, or learning value.
> - **Needs:** what has to be built or set up (pages, database, outside services, content).
> - **Effort:** S / M / L
> - **Risks / privacy:** especially anything involving children's data or photos.
> - **Status / date:**

# 8. Idea log

| Date | Idea | Decision |
|---|---|---|
| 2026-12-31 | Owner's game-ideas list reviewed (5.12): Sensor Dash, Bug Hunt and Gear Garage chosen and prototyped on the test page, plus "why it failed" messages | 🧪 In the tracker |
| 2026-12-28 | All games moved to the live site for live user testing: ⚙️ Chain Reaction Lab, Robot Coder challenges 4–6 (Wait, If/Else, Repeat until), 🏆 Monthly Leaderboard, 📶 ESP32 Lab, and the edit-child box / avatar picker for families. Paid tracks, class codes and payments stay on the test page | ✅ Live |
| 2026-12-28 | ⚙️ Chain Reaction Lab built on the test page: 6 physics levels (ramp, dominoes, lever, bouncy pad, fan, grand machine) + Sandbox; next ideas: share a machine with the class, pulley / conveyor / magnet parts | 🧪 In the tracker |
| 2026-12-28 | Five puzzle + creativity games added (5.11): Chain Reaction Lab, Bridge Builder, Gate Garden, Marble Run, Rule Robots. Chain Reaction Lab chosen and put in the tracker | 🧪 In the tracker (Chain Reaction Lab) |
| 2026-12-28 | Build-your-own robot + ⭐ Parts Shop added (5.10), from a discussion about making Play & Learn more engaging than entertainment games | 💡 Idea |
| 2026-12-27 | Robot Coder conditions built on the test page: Maze Runner (grid + visible sensor) and Sorting Factory (new conveyor-belt world). Not built yet: Smart Crossing (If 🤖 patrol ahead, random start), Colour Path (line-follower tiles), Smart Home / Garden rules world, a 3-colour factory with nested If | 🧪 In the tracker |
| 2026-12-26 | Fake-score protection: ⚠️ Check scores built (dashboard); Robot Coder replay and timed game tickets saved as 4.6 for later | 💡 Idea (4.6) |
| 2026-12-26 | Monthly Leaderboard built on the test page (one board per game, class + opt-in public, age filter, Top 5) — covers most of 4.4 | 🧪 In the tracker |
| 2026-12-26 | Change avatars (parents, kids, teachers) and Robot Coder Wait block + "Robot Patrol" mission (patrolling robot chosen over traffic light, sliding door and charging pad) — built on the test page | 🧪 In the tracker |
| 2026-12-25 | Quest mode in Play & Learn (5.9): story missions that link the existing labs and games; first quest suggested: "Rescue on Mars" | 🧪 In the tracker |
| 2026-12-17 | Learner progress reports in the dashboard (per-child page, class summary, CSV) — groundwork for 3.3 | ✅ Built |
| 2026-12-16 | Nylon Pay KYC approved; staying on sandbox until the owner chooses a price and goes live | 🧪 In the tracker |
| 2026-12-16 | Nylon Pay sandbox dry run passed end to end; next: KYC, live keys, Privacy Notice, then copy to live | 🧪 In the tracker |
| 2026-12-16 | Activity log (who changed what, when) — requested and built straight away; in the dashboard (Maintainer Guide 9F) | ✅ Built (test) |
| 2026-12-16 | Built the Pay with Mobile Money button + nylonpay-start function on the test page (sandbox); end-to-end test next | 🧪 In the tracker |
| 2026-12-16 | Chose Nylon Pay sandbox to start; webhook receiver built (see Maintainer Guide 9E) | 🧪 In the tracker |
| 2026-12-15 | Compared payment options that work without business registration (manual MoMo, Nylon Pay, Flutterwave Individual, MTN API, Pesapal, Morzepay) | — |
| 2026-12-15 | Added Nylon Pay as a candidate for automatic mobile money payments (5.1) — can start without business registration at Level 1 | — |
| 2026-12-15 | Document started with school revenue ideas, enabling features and platform ideas | — |

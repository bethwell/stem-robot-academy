---
title: "MiniMakers Website — Maintainer Guide"
subtitle: "How the site is built, what every part does, and how to change it safely"
date: "Last updated: 31 December 2026"
---

# 1. Read this first

This guide is for anyone who has to look after the MiniMakers website — even if you have never seen it before. It explains what each part of the site is, which file it lives in, and exactly how to change it.

**Keep this guide up to date.** Every time anything on the website changes, update the matching section of this guide and add a line to the Change log (section 15) in the same commit. A guide that is out of date is worse than no guide.

**Where things live**

| What | Where |
|---|---|
| Live website | https://minimakers.me |
| Code (the single source of truth) | GitHub repository `bethwell/stem-robot-academy`, branch `main` |
| This guide (master copy) | `docs/MAINTAINER-GUIDE.md` inside the repository |
| This guide (Word copy for reading) | Google Drive › `minimakers website` folder |
| Owner's local copy of the code | `Documents\GitHub\stem-robot-academy` on the owner's PC |
| Future feature ideas (brainstorming guide) | `docs/ideas/FEATURE-IDEAS.md` (Word copy in Drive › `minimakers website\ideas`) |

If the Word copy in Drive and the copy in the repository ever disagree, **the repository copy wins**.

## 1.1 The three golden rules

1. **Test first.** New features go on the test page (`learn/test.html`) before the live page. Only copy them to the live page once they have been checked on a phone and a PC.
2. **One change, one commit, with a clear message.** For example "Add Fridge Alarm lesson to ESP32 Lab". If something breaks, you can then find and undo exactly that change.
3. **Update this guide in the same commit.**

# 2. How the website works (the big picture)

The site is a **static website**: it is only HTML, CSS and JavaScript files, and there is no server of our own to look after. Parent logins and cloud-saved progress use **Supabase**, a hosted database service (section 9A).

- **Hosting:** GitHub Pages serves the files in the `main` branch directly. The file `CNAME` tells GitHub the site's domain is `minimakers.me`.
- **Publishing:** whenever a commit is pushed to `main`, GitHub Pages rebuilds the site automatically. Changes appear on minimakers.me within about 1–2 minutes. There is no separate "deploy" button.
- **Kids' progress (stars, completed missions, etc.)** is saved in the visitor's own browser (`localStorage`). For guests nothing is sent anywhere, so a guest who changes device or clears their browser loses their progress. When a parent is signed in, the active child's progress is also copied to Supabase (section 9A).
- **Contact form** messages are sent by a free service called Web3Forms (see 4.4).
- **Shop orders** are not paid online: the cart builds a WhatsApp message to the MiniMakers number (see section 5).
- **Shop prices for supplier products** are refreshed every day by an automatic GitHub Action (see 5.3).

The site has three parts:

| Part | Address | File |
|---|---|---|
| Main website (marketing page) | minimakers.me | `index.html` + `style.css` + `script.js` |
| Kit Shop | minimakers.me/store | `store/index.html` + `products.js` |
| Play & Learn (games and lessons for kids) | minimakers.me/learn | `learn/index.html` |

# 3. Getting set up

## 3.1 What you need

- A **GitHub account** that the owner has added as a collaborator on `bethwell/stem-robot-academy` (GitHub › repository › Settings › Collaborators).
- One of these ways to edit:
  - **Easiest (no install):** edit files directly on github.com. Open a file, click the pencil ✏️, make the change, then "Commit changes".
  - **Recommended for bigger work:** GitHub Desktop + a code editor such as VS Code. Clone the repository, edit, then "Commit to main" and "Push origin".
- A browser for checking your work. Chrome is best because its developer tools (F12) show errors.

## 3.2 Checking your work before it goes live

- Open the file straight from your PC by double-clicking it (for example `learn/test.html`). Most of the site works this way.
- The shop needs the site root to load `products.js`, so to test the shop locally run a tiny web server from the repository folder: `python -m http.server 8000`, then open http://localhost:8000/store/.
- On the live site, add `?v=2` (any number) to the address or use a private/incognito window if you can't see your change — browsers cache old copies.

## 3.3 Undoing a mistake

On GitHub: repository › Commits › open the bad commit › "Revert". In GitHub Desktop: History › right-click the commit › "Revert changes in commit". Push, and the site goes back within 1–2 minutes.

# 4. Main website — `index.html`

This is the one-page marketing site parents and schools see first. It is plain HTML; styling is in `style.css` and behaviour in `script.js`.

## 4.1 Sections (top to bottom)

Each section is an HTML `<section>` with an `id`. The `id` is what the menu links jump to (for example `#contact`).

| `id` | Heading on page | What it is |
|---|---|---|
| `hero` | Building the Innovators of Tomorrow | Big banner with main call to action |
| `about` | Who We Are | About MiniMakers |
| `why-us` | Why Parents & Schools Choose Us | Selling points |
| `programs` | Our Programs | Mini-makers, Mega-makers, Sumo-makers |
| `journey` | The MiniMakers Journey | How a child progresses |
| `stats` | (numbers) | Animated counters. Each number is a `<span class="counter" data-target="…">`; change `data-target` to change the number it counts up to |
| `gallery` | Moments of Discovery | Photos from classes |
| `testimonials` | What Parents Say | Rotating quotes |
| `schools` | School Programs & Clubs | Offer for schools |
| `csr` | Corporate Social Responsibility (CSR) | Offer for companies |
| `faq` | Frequently Asked Questions | Questions and answers |
| `contact` | Get in Touch | Contact form and details |

**To change text:** search `index.html` for the words you see on the page (Ctrl+F) and edit them. Keep the HTML tags (`<p>`, `<h2>`…) around the text.

## 4.2 Menu (navigation bar)

The links are in the `nav-links` list near the top of `index.html`: Home, About, Programs, Play & Learn (`/learn`), Shop (`/store`), Gallery, Schools. To add a link, copy an existing `<li><a href="…">…</a></li>` line. On phones the menu opens with the ☰ button (code: "MOBILE MENU" in `script.js`).

## 4.3 Photos

- All photos are in the `images/` folder. `logo.png` is the logo; `hero.jpg` is the banner; `minimakers.jpg`, `megamakers.jpg`, `sumomakers.jpg` are the programme photos; `gallery-*.jpg` and `IMG_2026….jpg` are class photos.
- `images/original copies/` holds full-size originals. **Don't link to these from the page** — they are large and slow.
- **To replace a photo:** keep the same file name and upload the new file over the old one, or upload a new file and change the `src="images/…"` in `index.html`.
- Before uploading, shrink photos to about 1600 px wide and under ~400 KB (any phone photo editor or squoosh.app can do this). Big photos make the site slow on mobile data.
- Avoid spaces and brackets in new file names (`hero-2.jpg`, not `hero (2).jpg`).
- Only use photos of children whose parents have agreed.

## 4.4 Contact form

- The form in `#contact` posts to **Web3Forms** (`https://api.web3forms.com/submit`). `script.js` (block "PRODUCTION WEB3FORMS CONTACT PROCESSOR") sends it in the background and shows a thank-you pop-up.
- The hidden field `access_key` in `index.html` links the form to the MiniMakers Web3Forms account. Messages arrive in the email inbox registered with that key. **To change which inbox receives messages,** create a new key at web3forms.com with the new email and replace the `access_key` value.

## 4.5 Testimonials

Each quote is a `<div class="testimonial">` inside `#testimonials`. Copy one to add a quote; delete one to remove it. `script.js` (function `showTestimonials`) rotates through them automatically — no other change is needed.

## 4.6 Colours, fonts and layout

`style.css` controls the look of the main website. The brand orange is `#ff8c00` and the dark blue is around `#0a4a8f`/`#123a6b`. Fonts come from Google Fonts (linked at the top of `index.html`). Change colours by search-and-replace of the colour code.

## 4.7 Other files at the root

| File | Purpose | Edit? |
|---|---|---|
| `CNAME` | Tells GitHub Pages the domain (`minimakers.me`) | Only if the domain changes |
| `robots.txt` | Lets search engines crawl the site | Rarely |
| `sitemap.xml` | List of pages for Google | When you add a new public page |
| `academy.html` | Old address — redirects to `/learn/` | No |
| `shop.html` | Old address — redirects to `/store/` | No |
| `index_cleaned.html` | Older alternate copy of the home page; **not linked or used** | No (safe to delete later) |
| `.github/workflows/scrape.yml` | Daily shop price update (5.3) | Rarely |

# 5. Kit Shop — `store/index.html` and `products.js`

The shop lists kits and parts. Visitors add items to a cart (saved in their browser as `mmCart`) and tap **Order on WhatsApp**, which opens WhatsApp with the order already typed out.

All the settings are in the block marked `EDIT ME` near line 120 of `store/index.html`.

## 5.1 Your own products (`MANUAL_PRODUCTS`)

Each product is one line:

```js
{ id:"kit-mini", cat:"starter", emoji:"🧰", name:"Mini-makers Starter Kit", price:85000,
  desc:"First robotics kit for ages 5–6…", bestseller:true },
```

| Field | Meaning |
|---|---|
| `id` | Unique short name, no spaces. Never reuse one. |
| `cat` | Category id from `CATS` (5.2) |
| `emoji` | Picture shown on the card |
| `name` | Product name |
| `price` | Price in UGX, numbers only, no commas |
| `desc` | One-sentence description |
| `bestseller:true` / `new:true` | Optional badges |

- **Change a price:** edit the `price` number.
- **Add a product:** copy a line, give it a new `id`, change the rest. Mind the comma at the end of each line except the last.
- **Remove a product:** delete its line.

## 5.2 Categories (`CATS`)

The filter buttons at the top of the shop. Each has an `id` (used by products' `cat`) and a `label`. Keep `all` first.

## 5.3 Supplier products (`products.js`) — automatic

- `products.js` is **written by a robot — don't edit it by hand.** Your changes would be overwritten the next morning.
- `scraper/scrape.py` reads the price lists of two Ugandan suppliers (Neriko Electronics and Bbiri Centre), adds a markup, rounds the price, and writes `products.js`.
- Settings at the top of `scrape.py`: `MARKUP = 5000` (UGX added to each supplier price) and `ROUND_TO = 500`.
- The GitHub Action `.github/workflows/scrape.yml` runs it **every day at 09:00 Kampala time** and commits the new `products.js` if anything changed. You can also run it by hand: GitHub › Actions › "Scrape supplier products" › "Run workflow".
- If a supplier changes their website, the scraper may find 0 products for them; the run log in GitHub Actions will say so. The fix is in the matching `scrape_…` function in `scrape.py`.
- Supplier products appear after your own products.

## 5.4 WhatsApp number

`var WHATSAPP = "256755051101";` — international format, no `+`, no spaces. Change it here and every order goes to the new number.

# 6. Play & Learn — `learn/index.html`

The kids' area: lessons, labs and STEM games. It is a **single-page app in one big file** (about 3,000 lines):

1. `<style>` — all the CSS (top of the file)
2. A small HTML shell — the header (logo, stars counter, tab bar) and an empty `<div id="app">`
3. `<script>` — all the JavaScript. Each feature has its own block that starts with a banner comment like `/* ================= BINARY BOTS ================= */`. Search for these banners to jump around.

Every "page" (Learn, a game, Circuit Lab…) is drawn into `#app` by a `render…()` function. Nothing reloads; the browser just swaps the content.

## 6.1 Navigation: tabs, sub-pages and links

| Thing | Where in the code | What it does |
|---|---|---|
| `TABS` | DATA block | The buttons in the top bar. Live page: **📚 Learn** and **🎮 Games** only. |
| `LEARN_SUB` | NAV block | Pages that belong under Learn (currently `lab`). The Learn tab stays highlighted on them. |
| `GAMES_SUB` | STEM GAMES HUB block | Pages that belong under Games (`coder`, `game`, `lander`, `binary`, `launch`, `leds`). |
| `render()` | ROUTER block (end of file) | Looks at `S.tab` and calls the matching `render…()` function. |
| Hash links | `ROUTES`, `routeFromHash()`, `routeSync()` just after `render()` | Lets you link straight to a page, e.g. `minimakers.me/learn/#games`, `#learn`, `#lab` (also `#circuit`), `#sim`, `#guide`, `#game` (also `#catch`), `#coder`, `#lander`, `#binary`, `#launch`, `#leds`, `#esp32`; test page also `#leaderboard`, `#machines`, `#builds`. The link works on load **and** when pasted into a page that is already open (`hashchange`), and `routeSync()` (called by `render()`) keeps the address bar showing the page you are on, so refreshing or copying the address keeps your place. `#join-CODE` links are left alone for the class-join code. To add a page, add one line to `ROUTES` (key = the # word, value = the `S.tab` id). |
| Logo | `id="logo-home"` | Clicking "MiniMakers Play & Learn" goes back to the home screen. |

**Page ids** used in `S.tab`: `home`, `learn`, `games`, `lab` (Circuit Lab), `coder` (Robot Coder), `game` (Robot Catch), `lander`, `binary`, `launch`, `leds`.

**To add a new game:** (1) write its `renderMyGame()` function in its own block; (2) add `else if (S.tab==="mygame") renderMyGame();` to `render()`; (3) add its id to `GAMES_SUB`; (4) add a card to `GAME_CARDS` (6.5); (5) add `mygame:"mygame"` to `ROUTES` so `#mygame` links work. Do it on the test page first.

## 6.2 Home screen

`renderHome()` draws the welcome banner, two big cards (**STEM Lessons** → Learn, **STEM Games** → Games) and the note for parents. The cards are in the `cards` list at the top of `renderHome()`. The "Book a class" link goes to `/#contact` on the main site.

The orange **"Coming soon"** banner at the very top is `id="devBanner"` in the HTML shell. Delete that `<div>` when the platform is no longer "under development".

## 6.3 Learn tab — tracks and lessons

**Tracks (`TRACKS`)** — the three age groups shown first on the Learn page:

| id | Name | Ages |
|---|---|---|
| `mini` | Mini-makers | 5–6 |
| `mega` | Mega-makers | 7–9 |
| `sumo` | Sumo-makers | 10–12 |

**Lessons (`LESSONS`)** — one entry per lesson:

```js
{ emoji:"🤖", title:"What is a Robot?", age:"5+", level:1, video:"zBmWU-qEJBQ",
  track:"Mini-makers Track", color:"linear-gradient(90deg,#38bdf8,#0066cc)",
  content:[ "Paragraph 1", "Paragraph 2", … ],
  quiz:{ q:"Question?", options:["A","B","C"], answer:1, fun:"Fun fact shown after answering" } },
```

| Field | Meaning |
|---|---|
| `track` | Must contain "Mini-makers", "Mega-makers" or "Sumo-makers" — this decides which track it appears in |
| `level` | `1` = **FREE** (Level 1 · Starter). `2` or `3` = **🔒 PREMIUM** (Explorer / Champion) — shown locked with an "Enroll to unlock" button that goes to the contact form |
| `video` | The YouTube video id (the part after `v=` in a YouTube link) |
| `content` | The lesson text, one sentence/paragraph per item |
| `quiz.answer` | Position of the right option, **counting from 0** (0 = first option) |
| `color` | Colour of the lesson's header bar |

**To add a lesson:** copy an existing lesson entry, change the fields, keep the comma between entries. It appears automatically in the right track and level. The counts on the track cards ("2 free lessons · 5 total") update themselves.

On the test page premium lessons unlock per child through enrollments (section 9B). The live page still has the old lock (`S.unlocked` is always false) and still contains the premium text until 9B is copied to it.

## 6.4 Labs section and Circuit Lab

Below the tracks, the Learn page has a **🔬 Labs** section (inside `renderLearn()`). It currently holds one card: **⚡ Circuit Lab**. New labs (such as the ESP32 Lab when it goes live) get a card here, and their page id goes into `LEARN_SUB`.

Circuit Lab (`renderLab()`) has a hub with two halves:

**Circuit Simulator** (block "CIRCUIT LAB (v2…)") — kids drag parts and wires on screen.

- `PARTS` — the parts that exist (battery, bulb, switch, button, buzzer, motor, LED, resistor, light sensor) and how they behave.
- `LEVELS` — the 10 missions. Each has `title`, `parts` (which parts and how many are given), `goal`, `hint`, `check` (a function that decides if the mission is solved) and `why` (the explanation shown after). Changing `goal`, `hint` and `why` text is safe; changing `check` needs JavaScript knowledge.
- Progress is saved as `miniMakersCircuits`.

**Practical Guide** (block "CIRCUIT LAB HUB + PRACTICAL GUIDE") — real hands-on experiments.

- `KIT` — the shopping list of parts shown at the top.
- `EXPS` — the experiments. Each has `id`, `e` (emoji), `title`, `time`, `level`, `sim` (which simulator mission matches it, or `null`), `goal`, `need` (parts list), `predict` (a question to guess before starting), `steps`, and more. Copy an experiment to add one; give it a new `id`.
- Progress is saved as `miniMakersPractical`.

## 6.5 Games tab — STEM Games hub

`renderGames()` draws the STEM Games page from `GAME_CARDS`, which is split into groups:

- **🎮 Play:** Robot Catch, Rover Lander, Binary Bots, Robot Launch
- **🛠️ Make & Code:** Robot Coder, LED Designer

Each card: `{id:"lander", age:7, e:"🚀", t:"Rover Lander", d:"Land gently…", c:"g-orange"}`

| Field | Meaning |
|---|---|
| `id` | The page id the card opens |
| `age` | **Minimum age tag** shown on the card as "Ages 7+". Only a starting age — never an upper limit, so older kids are welcome on every game. |
| `e`, `t`, `d` | Emoji, title, description |
| `c` | Card colour: `g-sky`, `g-orange`, `g-teal` or `g-blue` |

Current age tags (based on how hard the idea behind the game is, using the 5+/7+/10+ steps of the Mini/Mega/Sumo tracks):

| Game | Tag | Reason |
|---|---|---|
| Robot Catch | 5+ | Reflexes only |
| LED Designer | 5+ | Drawing on a grid |
| Rover Lander | 7+ | Thrust vs gravity |
| Binary Bots | 7+ | Binary place values |
| Robot Launch | 7+ | Angle and power |
| Robot Coder | 7+ | Sequencing commands |

To move a game between groups, cut its line from one group's `items` and paste it into the other. To add a new group, copy a whole `{ group:"…", items:[…] }` block.

## 6.6 The games, one by one

| Game (page id) | Code block | Easy things to change | Saved as |
|---|---|---|---|
| Robot Coder (`coder`) | CODER | `CHALLENGES` — each challenge has `name`, `hint`, and either a **grid** world (`grid` size, `start` with optional `dir` 0 up / 1 right / 2 down / 3 left, `goal`, `stars`, `walls`, optional `patrol` — squares a patrol robot walks through one per block; touching/swapping = crash) or `type:"factory"` (Sorting Factory: `parcels` = how many random 🟥/🟦 parcels per run). Optional for any challenge: `palette` (which blocks to offer — default Move, Turn left/right, Wait, Repeat, End repeat), `conds` (the If menu: grid `wall`/`open`, factory `red`/`blue`), `maxBlocks` (block limit — forces smart programs), `speed` (ms per step). Blocks are offered in colour **tabs** (🚗 Move, 🔁 Loops, ❓ Decisions, 🦾 Arm); each shows its full name and what it does — edit these in `BLOCK_INFO` (name, `does`, tab) and `BLOCK_CATS` (tabs); names shown inside the program come from `blkLabel`. Factory belts always contain 🟥🟥 and 🟦🟦 (in `facNew`) so half-right programs can't pass by luck. Factory animation stages (`f.phase`: scan, fly-l/fly-r, arrive) are timed from the challenge's `speed` (650 ms); a **🐢 Slow / 🐇 Normal** button under Run makes every challenge 1.8× slower and is remembered on the device (`localStorage` key `miniMakersCoderSlow`). `BLOCKS` holds every block: Move, Turn, ⏳ Wait, 🔁 Repeat ×, 🔁 Repeat until (⭐ reached / belt empty), ❓ If / ↪️ Else / End if, Push left/right. `parseProgram` turns the block list into a tree (a missing End closes at the end; a stray End is ignored); `runProgram` runs it (max 400 steps, then "stuck"). *Test page:* challenges 4 Robot Patrol, 5 Maze Runner, 6 Sorting Factory. If you change a maze, re-check that the smart program still works and that hard-coding needs more than `maxBlocks` | stars in `miniMakersAcademy` |
| 🎨 Sensor Dash (`dash`) and 🐞 Bug Hunt (`bugs`) — *test page* | CODER (same engine) | `DASH` and `BUGS`, just after `CHALLENGES`. Same fields as Robot Coder challenges, plus `tiles` (`"x,y": "red" \| "blue"` coloured floor squares, read by the If conditions `red`/`blue`), `wallE` (emoji for walls, e.g. 📦), `learn` (science tip shown on a win), and for Bug Hunt `broken` (the buggy program the level starts with; its length becomes the block limit). See 7.4 | stars in `miniMakersAcademy` |
| 🔩 Gear Garage (`gears`) — *test page* | GEAR GARAGE | `GG_PARTS` (gear sizes: teeth `t`, a double gear also `t2`), `GG_LEVELS` (`motor`, `parts`, `max` gears, `out` fan/winch, goals `dir`, `ratio`, `maxRatio`, `hint`, `learn`). See 7.4 | `miniMakersGears` |
| Robot Catch (`game`) | GAME (v2…) | Speeds and scoring inside the block; all art is drawn by code, sounds in `SFX` | best score in `miniMakersAcademy` |
| LED Designer (`leds`) | micro:bit LED DESIGNER | `STAMPS` (ready-made pictures). Help page: `learn/led-designer-guide.html` | `miniMakersLeds` |
| Rover Lander (`lander`) | ROVER LANDER | `PLANETS` (gravity per planet), `LANDER` (thrust, fuel burn, safe landing speeds) | `miniMakersLander` |
| Binary Bots (`binary`) | BINARY BOTS | `BMODES` (how many cards / difficulty) | `miniMakersBinary` |
| Robot Launch (`launch`) | ROBOT LAUNCH | `LWORLDS` (worlds and gravity), `LV_MAX` (launcher speed), `LTYPES` (level shapes) | `miniMakersLaunch` |
| ⚙️ Chain Reaction Lab (`machines`) | CHAIN REACTION LAB | `CR_LEVELS` — each level: `id`, `name`, `idea` (STEM idea), `goal`, `learn` (shown on success), `tray` (which parts and how many the child gets), `fixed` (parts already in the level: `ball`, `heavy`, `ramp`, `block`, `domino`, `box`, `seesaw`, `pad`, `fan`, goals `bell` / `button` / `basket`; position `x`,`y` in an 800×480 world, angle `a` in radians, `len`/`w`/`h`), `hint` (one placement that works — shown as a dotted ghost by 💡). `CR_PARTS` = part names and descriptions. Physics in `crMakeWorld` / `crStep` (Matter.js **0.20.0**, loaded from jsdelivr only when the game opens — `CR_MATTER_URL`). Note: Matter resets bounciness on fixed bodies, so the bouncy pad sets `restitution` after creating the body. **If you change a level, re-check it:** it must fail with no parts placed and its `hint` must still solve it | `miniMakersMachines` (`done` levels, `sandbox` parts; synced) Dominoes always drop onto the surface below them (`crSnapDomino`); if you add a new flat part type, add its top surface to `crSurfaceY`. Level 1 is a tutorial: `crTutorial()` shows its `hint` outline and the "First time?" steps until it has been solved once. **Physics notes (28 Dec):** the run is played `CR_SPEED` = 1.8× faster than the physics clock (same paths, realistic tabletop speed); balls are drawn rolling (`it.roll`, tennis-ball seams / bowling-ball holes); balls or boxes that start in mid-air hang from a little holder (`crFloating`, `crDrawHolder`) that opens on ▶ Start; the bouncy pad gives back 90% (`restitution 0.9`, was 125%). New parts from the tray never appear on a spot that already solves the level (`crSpawnSpot` runs the machine silently, `crWouldWin`). In the levels the player's own balls can't ring the bell / fill the basket by themselves (`W.counts`; not in the Sandbox). The seesaw is one plank (`density 0.004`) pinned at its middle; when an end reaches the floor it locks (`it.latched`, static) and unlocks when something lands on its raised side (in `collisionStart`, before the hit is solved). A seesaw spec can start resting on a post with `rest:-1` (left end down) or `rest:1`. Why: the physics library can't turn a pinned plank out of the floor and lets the pieces of a combined body drift apart, so the old two-lip seesaw slid off its pivot and seemed to go through the ground. Dominoes always stand upright (no Turn buttons; `crSnapDomino` sets `a = 0`), because a domino tips over past ~8° and the Turn step is 15°. Lever Launch now: level plank on a support post, small ball at the left end, bell at (280, 250); heavy ball density 0.01. |

When changing numbers in a game, change one thing at a time and play it on both a phone and a PC.

## 6.7 Stars and saved progress

Kids earn ⭐ stars through the `award(n, text)` function, which also shows the toast message and confetti. Total stars and the Robot Catch best score are stored as `miniMakersAcademy`.

**Learning record (`REC`):** `miniMakersAcademy` also keeps `quiz` — the child's **first** answer to each lesson quiz, keyed by lesson title (`{ ok, track, at }`) — and `code` — each coding challenge solved, keyed by challenge name, with the **fewest blocks** used (`{ blocks, at }`). These feed the progress pages in the dashboard (9D). Because they are keyed by title/name, **renaming a lesson or challenge** starts a fresh record for it — also update the matching list at the top of the reports block in `learn/admin.html`.

All browser storage keys used by the site:

| Key | Used by |
|---|---|
| `miniMakersAcademy` | Stars total, best catch score, lesson-quiz results, coding challenges solved |
| `miniMakersCircuits` | Circuit Simulator missions |
| `miniMakersPractical` | Practical Guide experiments |
| `miniMakersLeds` | LED Designer drawings |
| `miniMakersLander` | Rover Lander |
| `miniMakersBinary` | Binary Bots |
| `miniMakersLaunch` | Robot Launch |
| `miniMakersEsp32` | ESP32 Lab |
| `miniMakersBuilds` | Builds tracker edits (test page only) |
| `miniMakersActiveChild` | Which child is playing on this device + sync bookkeeping (section 9A) |
| `miniMakersMachines` | Chain Reaction Lab: levels solved and the Sandbox machine (synced) |
| `miniMakersCoderSlow` | Robot Coder 🐢 Slow speed switch (not synced) |
| `miniMakersGears` | Gear Garage: levels solved (test page, not synced yet) |
| `miniMakersClassKid` | A class child logged in on this device: login token, name, class, sync bookkeeping (test page, section 9C) |
| `mmCart` | Shop cart |

**Never rename an existing key** — every child would lose their progress.

# 7. The test page — `learn/test.html`

`learn/test.html` is a copy of the live Play & Learn page with work-in-progress features added. It lives at **minimakers.me/learn/test.html**.

Differences from the live page:

- Its `<title>` starts with `TEST ·` and it has `<meta name="robots" content="noindex">` so Google doesn't list it.
- It has a **🧪 Builds** tab (the pending builds tracker, section 8) and a shortcut card on its home screen.
- It has the **📶 ESP32 Lab** tab and home card (section 9).
- Everything else should be **identical to the live page**. When you change the live page, make the same change on the test page so they don't drift apart.

The test-only features check `IS_TEST` (true when the address ends in `test.html` or the title starts with `TEST`), so the Builds tab never shows on the live page even if the code is copied.

## 7.1 Promoting a feature from test to live

1. Tick the build's steps in the Builds tracker and get it checked on a phone and a PC.
2. Copy **only that feature's code** from `test.html` into `learn/index.html`: its CSS (end of the `<style>` block), its JavaScript block, and its lines in `TABS` / `GAME_CARDS` / `LEARN_SUB` / `render()` / hash links as needed.
3. Don't copy the whole test file over the live file — that would also copy the TEST title, the `noindex` tag and other unfinished features.
4. Open the live file locally and check the feature plus two or three other pages still work. Open the browser console (F12) and check for red errors.
5. Commit, then update the build's status to **Live** in the `BUILDS` list (section 8) and update this guide.

## 7.2 What is still test-only (28 December 2026)

Since 28 December 2026 **all games and labs are live**: Robot Coder (all 6 challenges), Robot Catch, Rover Lander, Binary Bots, Robot Launch, LED Designer, Circuit Lab, ⚙️ Chain Reaction Lab, 📶 ESP32 Lab and the 🏆 Monthly Leaderboard, plus the ✏️ edit-child box and 🎨 avatar picker for families. Their code blocks are identical in both pages.

Still only on the test page: the three new games being prototyped (🎨 Sensor Dash, 🐞 Bug Hunt, 🔩 Gear Garage — section 7.4), the 🧪 Builds tracker, 💳 paid tracks / premium lesson unlocking (9B, so the `LESSONS` list differs), 🏫 class codes and class logins (9C), 💳 Mobile Money payments (9E), and the Online Lessons layout page. In the page code, `IS_TEST` now only gates the Builds tab and the payment buttons; the other test-only features simply aren't in `learn/index.html`. Any `IS_TEST` check that might run on the live page must be written `typeof IS_TEST !== "undefined" && IS_TEST`, because the live page doesn't define it.

## 7.3 Compact game controls (GAME UI KIT) — live since 30 December 2026

To keep game pages tidy (especially on phones), every game uses the same small set of controls from the **GAME UI KIT** block just before the Robot Coder code in `learn/test.html` and `learn/index.html` (identical in both):

| Helper | What it does | Example |
|---|---|---|
| `gxLevelSelect(id, items, current, label, locked, icon)` | One dropdown instead of a row of level buttons. `items` = `{ v, label, done, disabled }`; ✅ is added for `done`; `locked` disables it while a round is being played. | Robot Coder challenges, Circuit missions, Lander planets, Binary modes, Launch levels (🔒 = `disabled`), ESP32 lessons |
| `gxOpenMenu(where, items, title, grid)` | A pop-up list next to a button (`where` = the element) or a finger/mouse point (`{x,y}`). `items` = `{ icon, label, sub, right, act, disabled, danger }` or `{ note }` for a line of text. `grid` = true shows the items as a 3-column grid of tiles (used for toolboxes with more than 5 parts, e.g. the Sandbox). Always stays fully on screen; the list itself can be scrolled; closes on an outside tap, Esc, scrolling the page or resizing. | 🧰 Parts / toolbox, ⋯ More, long-press menus |
| `gxPress(element, fn)` | Long-press (touch, ~0.5 s without moving) **or** right-click (mouse) calls `fn(x, y)`; the click that follows a long-press is ignored. | Parts on the Chain Reaction canvas, circuit parts and wires, Robot Coder blocks, LED frames |
| `gxMoreMenu(button, howToText, extraItems, onSound)` | The usual ⋯ menu: extra items, then Sound on/off, then a "how to play" line. | Lander, Binary Bots, Robot Launch |

CSS classes: `gx-bar`, `gx-lvl`, `gx-btn` (`.tb` = dark toolbox button, `.gx-badge` = count), `gx-menu`, `gx-info` (a `<details>` box for explanations / hints), `gx-goal`, `gx-hint`.

**Rules for new games:** put levels in `gxLevelSelect`, parts or blocks in a 🧰 toolbox (`gxOpenMenu` from a button, or a compact grid like Robot Coder's), actions on a selected thing in a `gxPress` menu, rarely used buttons (sound, clear, reset, speed, hints) in ⋯, and long explanations in a `gx-info` box. Every action in a long-press menu should also be reachable another way or be explained in a `gx-hint` line under the game, because long-press isn't obvious to everyone.

What changed per game: Chain Reaction Lab opens on a **level grid** instead of a dropdown (`renderCrGrid`: a card per level with a small picture drawn by `crThumb`, ✅ when solved, "Start here" on the first unsolved one, and a 🎨 Sandbox card; `CRS.view` is `"grid"` or `"play"`, `crOpenLevel(n | "sandbox")` opens a level, and the 🚪 door `crExit()` (top right, beside the level name) stops any run and goes back; leaving the tab always returns it to the grid. On the level screen ❓ How to play (`#cr-how`, opens a bubble under the button: `gxOpenMenu(..., "tip")`) and 💡 hint (`#cr-hint`, shows the dotted outline for 8 s plus a one-line strip on top of the machine, `crHintBar`; tap the strip to hide it) sit together on the top-right corner of the machine (`.cr-corner`; both hidden while running, 💡 hidden in the Sandbox) and 🧹 Clear (`#cr-clear`) sits right after ▶ Start; Chain Reaction Lab has no ⋯ menu any more), plus `crToolbox`, `crPartMenu`, `crPartTool`, `crAddPart`; Robot Coder (`coderBlockMenu`; challenge ✅ from `REC.code`); Circuit Simulator (`#lab-parts`, `#lab-more`, long-press on `L.cv`; the old `lab-pal`, `lab-rot`, `lab-del` are gone); Rover Lander (`#ld-pl`, `#ld-more`); Binary Bots (`#bb-md`, hints toggle in ⋯); Robot Launch (`#ln-lv`, rebuilt in `lStartLevel` so new levels unlock); LED Designer (`#ld-edit`, `#ld-pics`, long-press on frame thumbnails; Copy/Delete frame moved there); ESP32 Lab (`#es-lv`, Reset code in `#es-more`). Robot Catch is unchanged.

## 7.4 New games being prototyped (test page, 31 December 2026)

Three games from the owner's game-ideas list (Feature Ideas 5.12), plus "why it didn't work" messages. Their cards on 🎮 Games carry a yellow **🧪 NEW** tag and only appear on the test page (`IS_TEST` check where `GAME_CARDS` is built); deep links `#dash`, `#bugs`, `#gears`.

- **🎨 Sensor Dash** (ages 7+, 3 levels) — Robot Coder with a **colour sensor**: coloured floor squares (`tiles`) and If conditions "🟥 floor is red", "🟦 floor is blue", "📦 box ahead". Each level has a block limit so only a Repeat until + If program fits (checked by simulation). 
- **🐞 Bug Hunt** (ages 7+, 5 levels) — each level opens with a program that has ONE bug (wrong turn, off-by-one Repeat count, wrong order, wrong turn at walls, wrong If question). The block limit is the length of the buggy program; ⋯ › ↺ puts the buggy program back.
- Both use the Robot Coder engine: `CSETS` lists the three games that share it (`coder`, `dash`, `bugs`), `cset()` / `curCh()` give the current game and level, `cLvlKey(i)` its content key (`level:dash:d1`, `level:bugs:b1`, Robot Coder unchanged `level:coder:c1`), `coderEnter()` keeps a separate current level per game, `coderFresh()` loads a level (and the buggy program). Usage is counted under `dash` / `bugs`; they don't send leaderboard points yet (the leaderboard function only knows the current games).
- **🔩 Gear Garage** (ages 6+, 6 levels) — add gears (8, 16 or 24 teeth, and a 🟣 double gear 8+24 on one axle) between a ⚡ motor and a fan or a winch with a heavy bucket. There is no physics engine: each gear turns at teeth of the driving gear ÷ teeth of the driven gear, and the direction flips at every mesh (`ggSpeeds`). `ggCheck` decides the result and the reason (wrong direction, too slow / too fast with the speed it got, motor stalls). Tap a gear on the picture to swap or remove it. Levels solved are kept in `miniMakersGears`; first win gives ⭐5. Usage under `gears`.
- **Why it didn't work** — Robot Coder (and the two games above) now says *where* it went wrong: "🧱 Bump! At block 3 the robot drove into a wall" (that block and square get an orange outline, `S.bump`), "stopped 1 square away from the star", and an endless loop is caught as soon as the robot comes back to the same square facing the same way for the third time (it used to spin for up to a minute). Chain Reaction Lab (`crWhy`) replaces "Not quite" with a reason: nothing moved, so close (within half a ball of the goal), dominoes still standing, none of the dominoes fell, the player's own ball reached the goal (doesn't count), or how many ball-widths away things stopped.
- **Content switches:** the new games and their levels are in dashboard › 🗂️ Content (`game:dash`, `game:bugs`, `game:gears`, `level:gears:1…6` etc.).
- **To go live:** copy the CODER block (with `DASH`, `BUGS`, `CSETS`), the GEAR GARAGE block, the CHAIN REACTION LAB block, the router lines and the `GAME_CARDS` lines without the `IS_TEST` check; add `dash`, `bugs`, `gears` to `lb_cap` if they should earn leaderboard points.

# 8. Pending builds tracker (test page only)

The **🧪 Builds** tab on the test page lists everything that is not live yet, with a status, a checklist of steps, a progress bar and notes.

- The shared list is the `BUILDS` array in `test.html` (block "BUILD TRACKER"). Each build has `id`, `title`, `where`, `link`, `status`, `started`, `notes` and `checks` (each step is `{ t:"step text", d:true/false }`).
- Statuses: `Idea` → `Building` → `Testing` → `Ready to go live` → `Live`.
- Ticks, notes, new steps and new builds made **on the page** are saved only on that device (`miniMakersBuilds`). To make them permanent for everyone: tap **📋 Copy as code**, paste the result over the `BUILDS` list in `test.html`, commit, then tap **↺ Undo my changes** on your device.

Builds at the time of writing:

| Build | Status |
|---|---|
| 📶 ESP32 Lab | Testing |
| 👤 Family accounts (Supabase) | Live |
| 🎓 Online Lessons layout | Testing |
| ⚡ Circuit Lab → Learn tab | Live |
| 🗂️ Top tabs: Learn + Games | Live |

# 9. ESP32 Lab

A virtual ESP32 on a breadboard for the Sumo-makers (10+). Kids edit real Arduino-style C++ code, press **▶ Run**, and watch LEDs blink and messages appear in a Serial Monitor. Code block: "ESP32 LAB" in `test.html`; CSS starts at `/* ESP32 Lab */`.

**When it goes live it belongs in the Learn tab's Labs section, not as its own tab** (add a card in the Labs section and add `esp32` to `LEARN_SUB`), with an "Ages 10+" level.

## 9.1 Lessons (`ESP_LESSONS`)

Each lesson has `id`, `title`, `ready` (false shows it greyed out as "soon"), `leds` (which pins the LEDs are on, their colours and names), `starter` (the starting code), and three HTML texts for the tabs: `overview`, `pinout`, `tryit`.

Lesson 1 "Flash two LEDs" is finished: red LED on GPIO 26, amber LED on GPIO 27, plus the board's built-in blue LED on GPIO 2. Lessons 2–4 (Fridge alarm, Use Wi-Fi, Sound) are placeholders.

**Finishing a lesson:** the lesson is marked complete (and gives 3 ⭐) when every LED in `leds` has switched on/off at least 4 times (`esCheckDone`).

## 9.2 What code it understands

The interpreter (`esCompile` / `esRun`) is deliberately tiny. It understands:

- `void setup() { … }` and `void loop() { … }` (both required)
- `pinMode(pin, OUTPUT)` / `INPUT`, `digitalWrite(pin, HIGH/LOW)`, `delay(ms)`
- `Serial.begin(…)`, `Serial.print(…)`, `Serial.println(…)` with text in quotes or a number
- Variables at the top: `int redPin = 26;`, `const int …`, `#define NAME value`, and simple maths like `250 * 2`
- `LED_BUILTIN` (= 2), comments `//` and `/* */`

It does **not** yet understand `if`, `for`, `while`, `digitalRead`, `analogRead` or functions — it shows a friendly "not in this lesson yet" message. New lessons that need sensors or buzzers will need the interpreter extended and new parts drawn in `esBoardSvg()`.

# 9A. Family accounts and the backend (Supabase)

Parents can create an account, add their children, and choose which child is playing on a device. Each child's stars and game progress are then saved to the cloud and follow them to any device. Children never have an email or password.

## 9A.1 The backend at a glance

| What | Value |
|---|---|
| Service | Supabase (hosted Postgres database + logins) — https://supabase.com/dashboard |
| Project | **Minimakers**, region `eu-west-2` (London), project id `dpkeejuafdxtlniixeke` |
| Plan | Free (see the warning in 9A.6) |
| API address in the page | `SB_URL` in the ACCOUNTS block of `learn/index.html` and `learn/test.html` |
| Public key in the page | `SB_KEY` (a *publishable* key — safe to be public) |
| Library | `@supabase/supabase-js` loaded from cdn.jsdelivr.net in `<head>` (version pinned, e.g. `@2.120.0`) |

**Keys and passwords:** the publishable key in the page is meant to be public — the database rules (9A.3) are what protect the data. The **secret / service_role key** and the **database password** must never be put in the website, a commit, a chat or an email. Only the owner keeps them, in a password manager.

## 9A.2 Database tables

| Table | One row per | Columns |
|---|---|---|
| `profiles` | parent login | `id` (same as the login's id), `display_name`, `created_at` — created automatically on sign-up by the `handle_new_user` trigger |
| `children` | child | `id`, `parent_id`, `nickname` (1–30 characters), `age_group` (`mini`/`mega`/`sumo`), `avatar` (emoji), `created_at` — max 10 per family (trigger `limit_children`) |
| `progress` | child + storage key | `child_id`, `key` (e.g. `miniMakersLander`), `data` (the saved JSON), `updated_at` |

Deleting a child deletes their progress. Deleting a login (Supabase › Authentication › Users) deletes the parent's profile, children and progress.

We deliberately store **no** child surname, birthday, school, photo or contact details. Keep it that way: it keeps families safe and keeps us on the right side of Uganda's Data Protection and Privacy Act.

## 9A.3 Privacy rules (Row Level Security)

Every table has Row Level Security switched on:

- A signed-in parent can only read and change **their own** profile, **their own** children, and **their own children's** progress.
- Signed-out visitors can read nothing.

These rules were tested with two pretend parents: neither could see, edit or write anything of the other's. **Never switch RLS off** on these tables, and when adding a new table always add RLS policies before using it. After any database change, run Supabase › Advisors › Security Advisor (it should show no warnings).

**About "API DISABLED" in Supabase › Authentication › Policies:** it is expected. Tables are not opened to the website automatically; each table only gets the exact permissions it needs (granted in the migrations), and the Row Level Security policies then decide which rows. `child_tokens` has no permissions at all on purpose — only database functions use it. Signed-out visitors (`anon`) have no table permissions; they only use the class-login functions.

Database changes are made as *migrations* (Supabase › Database › Migrations shows them all): `accounts_children_progress`, `children_limit_trigger`, `grant_authenticated`.

## 9A.4 How it works in the page

Code block "ACCOUNTS" in both `learn/index.html` and `learn/test.html` (keep them identical); CSS starts at `/* Accounts */`.

- **Account icon** in the header (`id="acct-pill"`): a round avatar (👤, or the active child's emoji) plus a name on wider screens. It opens a **drop-down menu** (`acMenuRender`): signed out → Sign in / Create account; signed in → the parent's name and email, who is playing, **⚙️ Account details**, **👨‍👩‍👧 My family** (switch child) and **🚪 Sign out**. The menu closes on a tap outside it or the Esc key, and opens towards whichever side of the screen has room.
- **Account details** (`AC.view = "details"`): change the parent's name (saved to the login and the `profiles` table), see the email and "member since", change password (asked twice), link to the Privacy Notice, and an "Email us a deletion request" link that opens an email to minimakersug@gmail.com.
- **Signed out:** Sign in / Create account / Forgot password. Sign-up asks for the parent's name, the password twice (they must match; a "Show passwords" tick-box reveals them) and a tick-box "I am a parent or guardian, aged 18 or over, and I agree to the Privacy Notice (including storage outside Uganda)" — this is the parent consent the law requires for children's data. Supabase emails a confirmation link.
- **Signed in (My family):** list of children with **Play as …**, ✏️ **edit** (avatar, nickname, age group, 🏆 public leaderboard switch — progress kept), 🗑️ remove, and an **Add a child** form (nickname, age group, avatar). Sign out is in the account menu and on the Account details page.
- **Change avatar while playing** (family children on both pages; class children on the test page only): account menu › 🎨 (and a button on the class welcome page) opens `acAvatarPicker`. A family child is saved with the parent's login; a class child through `class_set_avatar` (checks the class login token). Only the 12 avatars in `AVATARS` are accepted (database function `avatar_ok` — if you add an avatar, add it there too).
- **Syncing** (`acPush`): every 20 seconds, and when the page is hidden or closed, any changed `SYNC_KEYS` values are uploaded for the active child.
- **Play as** (`acUseChild`): saves the current child, downloads the chosen child's progress into the browser, then reloads the page so every game picks it up. The **first** time a child with no cloud data is chosen on a device that already has guest progress, that guest progress is kept and saved to the child.
- **Sign out** saves, then clears the synced keys so the next person on the device starts fresh as a guest.
- `SYNC_KEYS` lists the storage keys that are synced (all game progress keys from 6.7). When a new game adds a storage key, add it to `SYNC_KEYS` too — and name it `miniMakers…` (the database only accepts keys starting with `miniMakers`).

## 9A.5 Supabase dashboard settings (must be set by the owner)

- **Authentication › URL Configuration › Site URL:** `https://minimakers.me`
- **Redirect URLs:** `https://minimakers.me/learn/**` (covers the live page and the test page). Without these, confirmation and password-reset links won't come back to the site.
- **Email sending (Brevo):** login emails go through **Brevo** (free plan, 300 emails/day). Supabase › Authentication › Emails › SMTP Settings: custom SMTP on, sender `no-reply@minimakers.me` / `MiniMakers`, host `smtp-relay.brevo.com`, port `587`, username = the *Login* shown in Brevo › Settings › SMTP & API, password = a Brevo **SMTP key** (not an API key; never commit or share it). The minimakers.me domain must stay verified in Brevo (DNS records at the domain registrar) or emails go to spam. Sent emails can be checked in Brevo › Transactional › Logs.
- **Email templates:** the branded "Confirm signup" and "Reset password" emails are kept in `docs/email-templates/` (subjects in its README). If you change them in Supabase, update those files too.
- **Email rate limit:** Supabase › Authentication › Rate Limits controls how many auth emails can be sent per hour; raise it if many families sign up at once (Brevo's free plan allows 300/day).

## 9A.6 Costs, pausing and moving later

- **Free plan:** free projects pause after 1 week with no activity, and logins stop working until someone presses *Restore* in the dashboard. Move to the paid **Pro** plan (about US$25/month) before real learners depend on it — Pro projects don't pause.
- **Backups:** download one from Supabase › Database › Backups (or `pg_dump`) before big changes.
- **Moving to a bigger system later:** the data is ordinary Postgres, so it can be exported and loaded into any Postgres host, or Supabase can be self-hosted. Only `SB_URL`/`SB_KEY` (or the login code) in the page would need to change.

## 9A.7 Going live checklist

Follow the **👤 Family accounts** build in the Builds tracker. In short: Site URL + Redirect URLs set, tested by the owner on phone and PC, custom SMTP connected, a short privacy notice for parents, Pro plan, then copy the ACCOUNTS code, CSS, the header button, the `<script>` tag for the library, the `account` route and `#account` hash into `learn/index.html`.

# 9B. Paid tracks — enrollments and premium lessons (test page; live page still uses the old lock)

**The rule:** payment is **per child**, and one payment unlocks **one track** (Mini-makers, Mega-makers or Sumo-makers) **for one year**. By default Level 1 lessons are free for everyone and Level 2–3 lessons are paid; since 30 December 2026 any lesson (and any game, level or lab lesson) can be switched between free and paid in the dashboard — see 9I.

## 9B.1 How it is protected

- Premium (Level 2–3) lesson **content is not in the page**. In `learn/test.html` the `LESSONS` list only has their title, emoji, level, colour and a `pid` (lesson id). The text, video and quiz live in the Supabase **`lessons`** table.
- The page gets premium lessons only by calling the database function **`premium_lessons(child, track)`**. It returns lessons only if the signed-in parent owns that child **and** the child has an enrollment for that track that is valid right now. Otherwise it returns nothing — viewing the page source or calling the database directly doesn't help.
- Nobody except admins can read the `lessons` table directly, or create/change enrollments. These rules were tested: a paid child gets their track; a sibling, another family, an expired enrollment, a parent trying to enroll or extend themselves, or trying to make themselves admin — all blocked.

## 9B.2 Database tables

| Table | One row per | Columns |
|---|---|---|
| `enrollments` | paid child + track | `child_id`, `track` (`mini`/`mega`/`sumo`), `starts_at`, `ends_at` (default 1 year later), `note` (e.g. mobile money reference), `created_by`, `created_at` |
| `lessons` | premium lesson | `id` (e.g. `mega-loops-and-code-blocks`), `track`, `level` (2–3), `sort`, `data` (the whole lesson: emoji, title, age, track, color, video, content, quiz) |
| `admins` | MiniMakers staff login | `user_id`. Currently: minimakersug@gmail.com and sbethwell@gmail.com |

`profiles` now also has `email` (copied from the login automatically) so admins can find families. Parents can only change their own `display_name`.

Migration: `enrollments_lessons_admins`.

## 9B.3 Enrolling a child (the everyday job)

1. The parent pays (e.g. mobile money) and tells you their email and child's nickname. The parent must already have an account and have added the child.
2. Open the dashboard (9D) › **👨‍👩‍👧 Families & paid tracks**.
3. Search for the parent's name, email or child's nickname.
4. On the child's track (the one matching their age group is highlighted) press **Enroll 1 year** and type the payment reference.
5. The child's Level 2–3 lessons unlock immediately (the parent may need to refresh). The Learn page shows "✅ *Nickname* is enrolled in … until *date*".

Other buttons: **+1 year** (extends from the current end date, or from today if already ended), **Remove** (locks immediately), **Renew 1 year** (for an ended enrollment). Expired enrollments lock automatically — nothing to do.

You can also manage enrollments in Supabase › Table Editor › `enrollments`.

**Adding another admin:** in Supabase › SQL Editor run `insert into public.admins (user_id) select id from auth.users where email = 'their@email';`. Remove with `delete from public.admins where user_id = (select id from auth.users where email = 'their@email');`. Admins can see every family's name, email and children — only give it to staff who need it.

## 9B.4 Adding or editing a premium lesson

1. In Supabase › Table Editor › `lessons`, add a row (or edit `data` of an existing one). `id`: lowercase words with dashes; `track`; `level` 2 or 3; `sort` (order); `data`: the lesson in the same shape as a free lesson in `LESSONS` (6.3).
2. In `learn/test.html` and `learn/index.html`, add a stub line to `LESSONS` with the same `emoji`, `title`, `age`, `level`, `track`, `color` and `"pid": "<the id>"` (no content). This is what shows the lesson's name in the list.
3. Never put premium lesson text back into the page files.

## 9B.5 In the page

Code: in the ACCOUNTS block — `trackUnlocked(track)`, `acLoadEnrollments()` (runs after sign-in and after admin changes), `acFetchPremium(track)` (loads and caches the active child's premium lessons), `enrLockHtml()` (the lock message: guests → "Enroll / Already enrolled? Sign in"; no child chosen → "Choose who is playing"; child not enrolled → "Enroll *Nickname*"), (the admin enrollments page moved to the dashboard, 9D). In `renderLearn()` the old `S.unlocked` checks are replaced with `trackUnlocked(S.track)`.

## 9B.6 Later: automatic enrollment

When a mobile money payment provider is added, a Supabase Edge Function receiving the provider's payment confirmation will insert the `enrollments` row itself, so no manual step is needed.

# 9C. Class codes — schools and clubs (test page)

For school clubs and classes. Children don't need a parent account or an email: they log in with a **class code**, their **name** and a **2-picture secret password**.

## 9C.1 Who does what

| Who | What they can do |
|---|---|
| **Admin** (MiniMakers) | In the dashboard (9D): create classes (name, school, age group, teacher, consent tick), change the teacher, **enroll the whole class** in a track for a year, delete a class. |
| **Teacher** (account created by an admin, 9D.2) | In the dashboard › **🏫 My classes**: sees only their own classes, adds children (one name per line), sees picture passwords and progress, 🔑 new picture password, 🗑️ remove, prints login cards. |
| **Child** | On any device: 👤 › **🏫 Join my class** › type the code › tap their name › tap their 2 pictures in order. Their stars and progress save to their class profile; paid lessons unlock if their class is enrolled. Menu: **🔄 Switch** (another child on the same tablet) and **🚪 Log out of class**. |

Teachers get their accounts from an admin (9D.2).

## 9C.2 Starting a class (step by step)

1. Admin, in the dashboard: 🏫 Classes › **New class**: name (e.g. "Robotics Club — Wednesdays"), school, age group, teacher, tick that the school has parents' consent › **Create class**. A code like `K7P-3XM` is made automatically.
2. Open the class › **Add children**: type first names/nicknames, one per line › **Add children**.
3. **🖨️ Print login cards** — one card per child with their avatar, the class code and their 2 secret pictures. Cut out and hand out.
4. If the school has paid: **💳 Enroll whole class** › type `mini`, `mega` or `sumo` › payment reference. Children already enrolled in that track are skipped.
5. Children log in as in 9C.1. A link like `minimakers.me/learn/#join-K7P-3XM` opens the join screen with the code filled in.

## 9C.3 Safety

- Children are stored with **nickname, age group, avatar and picture password only**. The teacher confirms parents' consent when the class is created (the database refuses a class without it).
- After **8 wrong picture-password tries** a child's login is locked for **10 minutes**. A teacher can give a new picture password (🔑), which also logs that child out on every device.
- A child's device keeps a random login token; the database stores only a scrambled (hashed) copy. All class-child reading and saving goes through database functions that check that token.
- Parents can't see the picture-password column; teachers see only their own classes; class children's progress is visible to their teacher and admins.

## 9C.4 Database

| Table / function | Purpose |
|---|---|
| `classes` | `name`, `school`, `age_group`, `code` (unique, made by `gen_class_code()`), `teacher_id`, `consent_confirmed`, `created_by` |
| `class_members` | which children are in which class |
| `children` (new columns) | `pin` (the 2 emoji), `pin_fails`, `pin_locked_until`; `parent_id` is empty for class-only children |
| `child_tokens` | hashed login tokens for class children (no direct access) |
| `admin_create_class`, `admin_set_class_teacher`, `enroll_class` | admin only |
| `class_add_child`, `class_remove_child`, `class_reset_pin`, `class_roster`, `class_set_child_avatar` (🎨 in the dashboard) | the class's teacher or an admin |
| `class_lookup`, `class_login`, `class_logout`, `class_progress_get/put`, `class_enrollments`, `class_premium_lessons`, `class_set_avatar` | used by the child's device (work without an account; protected by the class code, picture password and token) |

Migrations: `classes_and_class_logins`, `fix_class_login_lockout`. Access rules were tested with pretend admin, teacher, other teacher, parent and signed-out users (28 checks).

## 9C.5 In the page

Play & Learn ACCOUNTS block (child side only): `acStartJoin`, `acRenderJoin`, `acJoinLookup`, `acJoinTryPin` (child login), `acClassLogout`, `acClassLogoutThen` (switch child). Teacher and admin pages are in the dashboard (`learn/admin.html`). A logged-in class child is `AC.mode = "class"`, saved on the device as `miniMakersClassKid`; syncing (`acPush`), enrollments and premium lessons switch to the class functions automatically.

# 9D. Admin dashboard and teacher accounts

**Address:** https://minimakers.me/learn/admin.html (not linked publicly, not shown to Google). Admins and teachers can also reach it from Play & Learn › account menu › **🛠️ Dashboard**. File: `learn/admin.html` — one self-contained page (HTML + CSS + JS), using the same Supabase project and the same database rules as Play & Learn.

## 9D.1 What each person sees

| Signed in as | Sidebar |
|---|---|
| **Admin** | 📊 Overview · 👨‍👩‍👧 Families & paid tracks · 🏫 Classes · 👩‍🏫 Teachers · 🗂️ Content · ⚠️ Check scores · 🕒 Activity log |
| **Teacher** | 🏫 My classes only (their own classes) |
| Anyone else | "No access" |

- **Overview:** totals (family accounts, children in families, children in classes, classes, teachers, active paid tracks, new accounts this week), paid tracks ending in the next 30 days (for renewals), newest family accounts.
- **Families & paid tracks:** search a parent / email / child; per child and track: **Enroll 1 year** (with payment reference), **+1 year**, **Remove**, **Renew**.
- **Classes:** create a class (name, school, age group, teacher from the list, consent tick); open a class to add children (one name per line), see picture passwords and progress, 🔑 new picture password, 🗑️ remove, 🖨️ print login cards; admins also **Enroll whole class**, change the teacher, delete the class.
- **Teachers:** create teacher accounts, give a new temporary password, remove a teacher.
- **Activity log:** who changed what and when (section 9F).
- **Learner progress (admins and teachers):** in a class, a **📈 Class summary** (children, active this week, stars, % of quiz answers right, coding challenges solved, average progress), extra table columns (✅ Quizzes, 🤖 Coding, ⚡ Circuits, 🔬 Experiments, 📈 Progress bar) and **📥 Download report (CSV)** (opens in Excel/Google Sheets). Tap a child's name for their **progress page**: every lesson quiz (right / wrong / not yet), coding challenges with blocks used, Circuit Lab missions, hands-on experiments, games, last active and an overall % (activities done out of all lessons + challenges + missions + experiments). Admins also get **📈 View progress** next to each child under Families & paid tracks. Teachers only see children in their own classes (enforced by the database).
  - Code: `learn/admin.html` reports block — `R_LESSONS`, `R_CODE`, `R_CIRC`, `R_EXP` (names must match `learn/index.html`; update them when lessons, challenges, missions or experiments are added), `report()`, `childPage()`, `classCsv()`. Quiz and coding results only exist from 17 Dec 2026 onwards (see 6.7).
- **🗂️ Content:** switch any lesson, game, game level or lab lesson between free and paid (section 9I). It replaces the old read-only "Premium lessons" list; lessons kept in the database are marked 🔐 *database* there (edit their text as in 9B.4).

## 9D.2 Teacher accounts (created by MiniMakers)

1. Dashboard › **Teachers** › **New teacher**: name + email › **Create teacher account**.
2. A **temporary password** like `Kite-4821-Robot` is shown **once**, with a ready-made message to copy and send privately (WhatsApp/SMS). Each teacher gets their own random temporary password — never one shared password.
3. The first time the teacher signs in (dashboard or Play & Learn) they must choose their own password before doing anything else.
4. Assign them to a class (Classes › New class › Teacher, or the teacher drop-down inside a class).
5. Forgotten password: **🔑 New temporary password** (same process). **Remove** takes them off their classes and removes the teacher role; their login stays as an ordinary account.
- If the email already has an account (e.g. a parent who also teaches), it is just given the teacher role; its password doesn't change.

## 9D.3 How it works behind the scenes

- Creating logins and setting passwords needs Supabase's **secret key**, which must never be in a web page. So it runs in a Supabase **Edge Function** called `admin-teachers` (code kept in the repo at `supabase/functions/admin-teachers/index.ts`). It checks that the caller is signed in **and** is in the `admins` table before doing anything. To change it, edit that file and redeploy it in Supabase › Edge Functions (or ask Claude, which can deploy it).
- Table `teachers` (`user_id`, `name`, `created_by`, `created_at`) marks who is a teacher. Function `user_id_by_email` is only callable by the Edge Function.
- The "must change password" flag is `must_change_password` in the login's user metadata; it is cleared when the teacher saves a new password.
- Migration: `teachers`. Later hardening: `revoke_unused_table_privileges` (removed unused TRUNCATE/REFERENCES/TRIGGER permissions from website roles).

# 9E. Mobile money payments (Nylon Pay) — being set up

Goal: a parent pays by MTN MoMo / Airtel Money and their child's paid track unlocks automatically (section 9B), with no manual step.

**Status (16 Dec 2026):** sandbox (test mode) **working end to end**; Nylon Pay KYC Level 1 **approved** (16 Dec), but kept on sandbox by choice until the owner decides to go live — first dry run: Pay button → Nylon Pay sandbox → webhook → Mega-makers unlocked for one year, in about 15 seconds. The Pay button is on the **test page only** (`learn/test.html`); the live page still says "Enroll" and children are enrolled by hand in the dashboard.

## 9E.1 How it fits together

1. The parent (signed in, child chosen) opens a locked track and taps **💳 Pay with Mobile Money**, then enters their MTN/Airtel number. The `nylonpay-start` function creates a `payments` row (reference, child, track, parent, amount) and asks Nylon Pay to send the USSD prompt. The pay window then checks the `payments` row every 3 seconds and shows "Payment received" (track unlocked) or "didn't go through".
2. The parent approves on their phone.
3. Nylon Pay calls our **webhook**: `https://dpkeejuafdxtlniixeke.supabase.co/functions/v1/nylonpay-webhook`
4. The webhook checks the signature, updates the `payments` row and — if successful and the row names a child and track — creates the enrollment for one year (or extends an existing one by a year). Enrollment notes start with "Nylon Pay" (and "TEST" for sandbox payments).

## 9E.2 The webhook (`nylonpay-webhook` Edge Function)

- Code: `supabase/functions/nylonpay-webhook/index.ts` (keep in step with what's deployed; redeploy after changes).
- **Security:** every request must carry a valid HMAC signature (`x-nylon-signature` SHA-256 or `x-nylon-signature-v2` SHA-512) made with the webhook secret, and a timestamp within 5 minutes. Anything else gets 401/400. Each `delivery_id` is applied only once (`webhook_deliveries` table), and a successful payment can never be turned back into failed.
- **Secret:** stored as the Edge Function secret `NYLONPAY_WEBHOOK_SECRET` (Supabase › Edge Functions › Secrets). It comes from Nylon Pay › Webhooks and is shown there only once; if it's lost, generate a new one in Nylon Pay and replace the secret in Supabase. Never put it in the website or a commit.
- Payments Nylon Pay reports that we didn't start (e.g. from a dashboard payment link) are still recorded in `payments` as *unmatched*, for an admin to match by hand.

## 9E.2b Starting a payment (`nylonpay-start` Edge Function)

- Code: `supabase/functions/nylonpay-start/index.ts`. Deployed with verify_jwt off because its `check` action is open; every other action checks the parent's login itself and that the child belongs to them (admins may pay for any child).
- Actions: `check` (says which secrets are set — true/false only — and test/live mode), `quote` (price), `start` (create row + send prompt), `status` (asks Nylon Pay for the latest status; the pay window uses it after 40 s).
- **Secrets** (Supabase › Edge Functions › Secrets): `NYLONPAY_API_KEY`, `NYLONPAY_API_SECRET` (sandbox keys start `npk_test_` / `nps_test_`), and optional `NYLONPAY_PRICE_UGX` — the price of one track for one child for a year. In sandbox the price defaults to 1,000 UGX; **in live mode payments refuse to start until `NYLONPAY_PRICE_UGX` is set** (minimum 500).
- **Test or live? — set `NYLONPAY_MODE`.** Our Nylon Pay keys do **not** say "test" or "live" (they are just `npk_` + a code), so the secret `NYLONPAY_MODE` decides: currently `test`. Nylon Pay confirms the real mode in every webhook (`mode: test/live`, visible in the payment's details). When going live, change it to `live` (see 9E.4) — otherwise parents would see the sandbox banner. If a key isn't recognised as sandbox and no price is set, the pay window says so and shows the start of the key (the label only, never the secret part).
- Sandbox only: the pay window shows a "Sandbox result" choice (succeed / fail) and nothing is charged. When `NYLONPAY_MODE` is `live` that choice and the sandbox banner disappear.
- Phone numbers are accepted as 07…, 7…, 256… or +256… and stored as 2567XXXXXXXX. A second Pay tap for the same child and track within 3 minutes reuses the waiting payment instead of sending another prompt.
- If the pay window says "Payments aren't set up yet", it names the missing secret(s) and any similar names it found (names only, never values). Fix the name in Supabase › Edge Functions › Secrets; no redeploy needed.
- **Server permissions:** Edge Functions run as the database role `service_role`. This project did not give that role table access by default, so migration `grant_service_role` grants it (and future tables automatically). If a function ever says "permission denied for table …", check that grant first.
- **Server key note (all Edge Functions):** the project's new secret key (`sb_secret_…`, from `SUPABASE_SECRET_KEYS`) is not a JWT. Each function wraps `fetch` so the key goes only on the `apikey` header; if it is also sent as `Authorization: Bearer`, Supabase rejects the request and database reads silently come back empty. Keep this wrapper in any new function.
- Problems: Supabase › Edge Functions › `nylonpay-start` › Logs shows Nylon Pay's raw replies ("collect …", "nylon auth failed …").

## 9E.3 Tables

| Table | Purpose |
|---|---|
| `payments` | One row per payment: `reference` (ours, unique), `transaction_id` (Nylon Pay's), `child_id`, `track`, `parent_id`, `amount`, `currency`, `phone`, `status` (pending / processing / successful / failed / cancelled), `mode` (test / live), `failure_reason`, `enrollment_id`, `last_event`. Admins can read all; parents can read their own. Only server functions write. |
| `webhook_deliveries` | Delivery ids already handled. |

Migration: `payments`.

## 9E.4 Going live checklist

Nylon Pay KYC Level 1 approved (national ID + phone in your name; 10M UGX/month) → switch the API key, API secret and webhook secret from sandbox to live → set `NYLONPAY_MODE` = `live` and `NYLONPAY_PRICE_UGX` = the real price → add Nylon Pay to the Privacy Notice's provider list → test one real small payment → copy the Pay button to the live page.

# 9F. Activity log (who did what, when)

**Where:** Dashboard › **🕒 Activity log** (admins only). Filter by type (Enrollments, Payments, Classes, Children, Teachers, Lessons, Admins), search by name / email / track, tap **details** to see the record before and after the change, and **Load older entries** for history (100 at a time).

## 9F.1 What is recorded

| Type | Recorded when | Example |
|---|---|---|
| Enrollments | added, dates changed, removed | "Removed tendo's sumo enrollment (was until 16 Dec 2027)" |
| Payments | started, and each status change (processing / successful / failed / cancelled); unmatched payments | "Payment successful: UGX 1000 for tendo · mega (sandbox)" |
| Classes | created, teacher changed, details changed, deleted; child added to / removed from a class | "Class "P5 Blue" at Test School created (code AB1-CD2)" |
| Children | added, removed, avatar / nickname / age group changed (says what changed), picture password reset | "Zawadi: avatar 🦁 → 🚀" |
| Teachers | account created, temporary password issued, removed | "Temporary password issued for teacher@school.ug" |
| Premium lessons | added, edited, removed (the old lesson text is kept) | "Premium lesson mega-3-1 (mega, level 3) edited" |
| 🗂️ Content switches | an item made free or paid, its track changed, or set back to default (filter: 🗂️ Content switches) | "game:machines is now PAID (Mega-makers track)" |
| Admins | added, removed | |
| Leaderboard | an admin removed a child's scores (with a copy of every removed result); children/classes switched on or off the public board, children hidden | "Removed tendo's Robot Catch leaderboard scores for December 2026 (1 results, best 5000)" |

**Who:** the email of the signed-in person who made the change; a class child who changes their own avatar shows as e.g. **Zawadi (class login)**. Automatic changes show **Nylon Pay (automatic)** (payment results and the enrollments they create), **someone@email (Pay button)** for a payment a parent started, or **System** (e.g. a class losing its teacher when that teacher is removed).

**Not recorded (on purpose):** game/lesson progress (too frequent), wrong picture-password attempts, and passwords or picture passwords (never stored in the log).

## 9F.2 How it works

- Table `activity_log` (`at`, `actor`, `action` like `enrollment.removed`, `subject`, `summary`, `old_data`, `new_data`). Kept permanently.
- Database **triggers** (function `log_activity`) write the entries on `enrollments`, `payments`, `classes`, `class_members`, `children`, `lessons`, `admins`. Because the database writes them, a change made anywhere — website, dashboard, Edge Function or Supabase Table Editor — is logged.
- Teacher actions (which change logins, not tables) are logged by the `admin-teachers` Edge Function.
- Security: only admins can read it; no one can add, change or delete entries from the website or dashboard. (Someone with full Supabase project access could still, so keep that access to MiniMakers owners.)
- Restoring something removed by mistake: open its **details**, copy the values from "Before / removed", and re-create it (e.g. re-enroll the child with the same end date in Families & paid tracks).
- Migration: `activity_log`. To log another table, add a branch to `log_activity` and a trigger like the others.

# 9G. Monthly Leaderboard

**Where:** Play & Learn › 🎮 Games › **🏆 Monthly Leaderboard** (direct link: `minimakers.me/learn/#leaderboard`). Teachers and admins also see a small "🏆 Class leaderboard — this month" on each class page in the dashboard.

## 9G.1 What it shows

The **Top 5** in each category for one calendar month (Uganda time), **one category at a time**: tap a game button at the top (each shows how many players it has). The board is a navy card with a **podium** for the top 3 (👑 on #1, the bigger circle in the middle) and ranked bars with orange scores below; empty podium places show “?”. Styles: CSS classes starting `lbx-`. Scores start again on the 1st, so new children can reach the top. Filters: ◀ ▶ month, **age group** (All / Mini / Mega / Sumo), and for class children **🏫 My class / 🌍 Everyone** (class children start on My class). The child who is playing is highlighted, and if they're not in the Top 5 they see "You: #12 of 30".

| Category | Monthly score |
|---|---|
| ⭐ Star collector | stars earned this month (any game or lesson) |
| 🎮 Robot Catch | best single game this month |
| 🤖 Robot Coder | different challenges solved this month |
| 🚀 Rover Lander | best run this month |
| 🔢 Binary Bots | best game this month |
| 🎯 Robot Launch | best run this month |
| 🔌 Circuit Lab | different missions completed this month |
| 📶 ESP32 Lab | lessons completed for the first time this month |
| ⚙️ Chain Reaction Lab | different machine levels solved this month |

LED Designer is not included (it's a drawing tool with no score). Ties: whoever reached the score first ranks higher.

## 9G.2 Who appears (privacy)

- Only **signed-in family children** and **class children** count. Guests can look but don't score.
- **Everyone board:** a family child appears only if a parent ticks **🏆 Show … on the public Monthly Leaderboard** (My family › ✏️). A class child appears only if an admin switches the class on (dashboard › class page › "Show this class on the public board" — only with the school's/parents' agreement).
- **Class board:** only children in that class; seen by those children (class login), their teacher and admins.
- Shown: **nickname and avatar only**. Admins can hide any child from all boards (dashboard › Families › 🙈 Hide from leaderboards). Every switch is recorded in the Activity log.

## 9G.3 How it works

- Each game calls `lbSubmit(game, score, item)` when a round ends (Catch: game over; Lander: each safe landing, run score; Binary: game over; Launch: each hit, run score; Coder: challenge solved; Circuit Lab: mission done; ESP32: lesson done; stars: every `award`). It does nothing for guests.
- Database: table `lb_events` (no direct access), columns `children.lb_public`, `children.lb_hidden`, `classes.lb_public`. Functions: `lb_submit` (checks the parent's login or the class login token; caps each score with `lb_cap`; at most 300 results per child per hour), `leaderboard` (builds the board), `admin_set_lb` (admins: hide child / class on public board). Parents can't change `lb_hidden` (trigger `guard_lb_hidden`). Migrations: `monthly_leaderboard`, `children_lb_select`, `revoke_guard_lb_hidden`.
- Monthly score = for each child and game, the sum over items of the best score per item this month (arcade games have no item → best round; Coder/labs → one point per different challenge/mission; stars → each award is its own item → total).
- **Adding a new game:** give it an id, add a cap in `lb_cap`, call `lbSubmit("id", score)` at the end of a round, and add it to `LB_CATS` (both pages) and `LB_NAMES` (dashboard).
- **Honest limit:** scores are sent by the child's device, so a determined child with developer tools could send a fake score (up to the cap). Use **⚠️ Check scores** (9G.4) to find and remove them. Stronger protections (replaying Robot Coder solutions, timed game tickets) are in the ideas doc (4.6).

## 9G.4 ⚠️ Check scores (dashboard, admins)

Dashboard › **⚠️ Check scores** lists this month's leaderboard results that look unusual (tick off **Only flagged** to see every game's Top 10). Choose an earlier month from the drop-down.

| Flag | Meaning |
|---|---|
| 🔝 cap | one result hit the game's maximum score |
| 📈 outlier | #1 with at least double the #2 score (game has 3+ players) |
| ⚡ burst | 100+ results from one child in one game within an hour |
| ⭐ stars | 150+ stars in one day |

A flag is a reason to look, not proof — a really good player can trigger one. Buttons on each row:

- **🗑️ Remove scores** — deletes that child's results for that game in that month (asks for an optional reason). The board updates straight away. The Activity log keeps a copy of every removed result, so it can be checked later.
- **🙈 Hide child / 🏆 Un-hide** — the same switch as in Families: hides the child from every board (their results are kept).

Database: functions `admin_lb_review` (builds the list; thresholds are written at the top of it — change them there) and `admin_lb_remove`. Migrations `leaderboard_review`, `leaderboard_review_labels`.

# 9H. 📈 Usage tracker (live + test → dashboard)

Shows **how kids use Play & Learn** so you can see the most popular games and where to improve. It is **anonymous**: only daily totals are stored, never a child's name, account or device id.

## 9H.1 What is counted

| Count | When it goes up |
|---|---|
| **Opens** | each time a page or game is opened (`render()` calls `uPage()` when `S.tab` changes). The 🧪 Builds page is not counted. |
| **Time** | 5 seconds at a time, only while the page is on screen **and** someone touched, clicked, scrolled or typed in the last 60 seconds — a tab left open adds nothing. |
| **Tries / wins** (levels) | Robot Coder: each ▶ Run (`c1`…`c6`) and each solved challenge. Chain Reaction Lab: each ▶ Start and each solved level (Sandbox counts plays only). |

Each count is split by **who**: `guest` (not signed in), `family` (family child chosen) or `class` (class login), and by **site**: `live` or `test`.

## 9H.2 How it works

- **Live since 28 December 2026.** The same block is in `learn/index.html` (live) and `learn/test.html` (keep them identical). It counts opens, time and level tries/wins for Robot Coder and Chain Reaction Lab on both pages. Use the dashboard's site filter to look at live visits only.
- Page code: block **USAGE TRACKER** in `learn/test.html` and `learn/index.html` (`USAGE`, `uAdd`, `uPage`, `uTry`, `uWin`, `uFlush`). It collects counts in memory and sends one small batch a minute, and when the page is hidden or closed (`keepalive` fetch). Nothing is kept in `localStorage`.
- Database: table `usage_daily` (key: day, site, kind, game, item; columns opens, seconds, tries, wins). Nobody can read it directly. Function `log_usage(site, kind, batch)` adds to today's row (Kampala date); it ignores unknown names and caps each call (opens 20, seconds 300, tries/wins 50, 30 entries), so one device can't add much. Function `admin_usage(from, to, site)` is admins-only and feeds the dashboard. Migration `usage_tracker`.
- **Dashboard › 📈 Usage** (admins): choose the period and site. Shows totals, **🏅 Most popular games** (time played, opens, average per open, guests/family/class; 👀 *quick exits* = opened 5+ times but under a minute each), **🧩 Levels** (win rate; 😓 *very hard* under 25%, 🤔 *tricky* under 45% once 5+ tries; 📉 *big drop* when tries fall below 40% of the level before) and **📅 Day by day** bars.
- **Adding a level game:** call `uTry("game", "levelid")` when a kid presses Run/Start and `uWin("game", "levelid")` when they solve it, then add the level names to `LEVEL_NAMES` in `admin.html` and the game to the levels list in `usage()`. New pages appear by themselves; give them a name in `PAGE_NAMES`.
- **Honest limits:** numbers are approximate (a rough minute count, and opens count page switches, not separate children). They are for spotting trends, not exact reporting.
- The Privacy Notice (`learn/privacy.html`) describes these anonymous totals in its summary and sections 2, 3, 4 and 7. If you start counting anything new, update it there first.

# 9I. 🗂️ Content management — free or paid, item by item (test page, 30 December 2026)

Dashboard › **🗂️ Content** lets an admin switch any **lesson**, **whole game**, **game level** or **lab lesson** between **free** (everyone) and **paid**. A paid item opens only for a child enrolled in its **track** (enroll children as in 9B.3). Lessons are always paid in their own track; for games, levels and lab lessons the admin picks the track (a sensible one is suggested from the game's age). Free things stay open to everyone, guests included.

## 9I.1 Using it

1. Dashboard › 🗂️ Content. Filter with **All / Lessons / Games / Game levels / Lab lessons**, search, or tick **Only paid**.
2. Press **Free** or **💳 Paid** on a row; for games, levels and lab lessons choose the track in **Unlocked by**. It saves straight away.
3. **↺ Default** puts an item back to how it was built (Level 1 lessons free, Level 2–3 lessons paid, everything else free).
4. Children see the change the next time they open or refresh Play & Learn. Every change is in 🕒 Activity log › 🗂️ Content switches.

## 9I.2 What children see

| Content | When it is paid and the child isn't enrolled in its track |
|---|---|
| Lesson | 🔒 on its button; opening it shows the premium lesson card with Enroll / Sign in / Choose who is playing / 💳 Pay. A level whose lessons are all locked shows one "Unlock Level n lessons" card (as before). |
| Whole game | Its card on Games (or Learn, for Circuit Lab) shows 🔒 *track*; opening it shows a lock card with the same buttons and ← Back. |
| Chain Reaction level | Greyed card with 🔒 *track* on the level grid; opening it shows the lock card with the 🚪 door. |
| Other game levels / lab lessons | 🔒 in the dropdown (Robot Coder, Circuit missions, Lander planets, Binary modes, Launch levels, ESP32 lessons) or on the experiment card (Circuit Lab); picking it keeps the current one and shows a lock bubble. If the level a child was on becomes paid, the game moves to the first open one; if every level is paid, the whole game shows the lock card. |

Admins signed in on Play & Learn can open paid games and levels to check them (not database lessons — enroll a test child for those).

## 9I.3 How it works

- **Table `content_access`** — one row per item that was changed from its default: `key`, `paid`, `track` (`mini`/`mega`/`sumo`, required when paid), `updated_at`, `updated_by`. Everyone can read it (it only says what is free or paid); only admins can add, change or delete rows. A trigger writes every change to the activity log (`content.insert/update/delete`). Migrations: `content_access`, `content_access_class_lessons`, `content_access_lock_trigger_fns`.
- **Keys:** `lesson:<id>` (database lessons use their `pid`, page lessons `track-title` in lowercase, e.g. `lesson:mini-what-is-a-robot` — **renaming a lesson's title changes its key**, so set its switch again), `game:<tab>` (`coder`, `game`, `lander`, `binary`, `launch`, `leds`, `machines`, `lab`, `esp32`), `level:machines:<level id>`, `level:coder:c1…c6`, `level:sim:1…10`, `level:lander:<planet>`, `level:binary:<mode id>`, `level:launch:1…12`, `lab:esp32:<lesson id>`, `lab:circuit:<experiment id>`.
- **Database lessons switched to free** are served to everyone by `free_lessons()`; `premium_lessons` and `class_premium_lessons` follow the switches too.
- **Protection:** lessons kept in the database stay truly protected (their text is never in the page). Everything else that is switched to paid is behind a **lock screen**: that stops children, but someone who reads the page code could still get at it. That was the owner's choice (30 Dec 2026). If something needs real protection, its content has to move into the database like the Level 2–3 lessons.
- **Page code** (CONTENT ACCESS block in the ACCOUNTS area of `learn/test.html`): `CA` (the switches, loaded by `caLoad()` when the page starts), `caRule`, `caOpen(key, default)`, `caLesson(lesson)`, `caLockCard`, `caLockBubble`, `caPick` (dropdown guard), `caMark` (🔒 prefix), `caGameOpen` + `renderGameLock` (checked first in `render()`), and `caCatalog()` — the list of everything that can be switched.
- **The dashboard's list comes from the page:** 🗂️ Content opens `test.html?catalog=1` hidden and reads `caCatalog()`, so new lessons, games, levels and lab lessons appear there by themselves. In that mode the page doesn't sign in or count usage. When you add a new kind of content, add it to `caCatalog()` and guard it with `caOpen`.
- **Live page:** not copied yet — it needs the paid tracks (9B) on the live page first.

# 10. Other pages

| Page | Address | Notes |
|---|---|---|
| LED Designer guide | /learn/led-designer-guide.html | Help page linked from the LED Designer. Plain HTML; edit text directly. |
| Privacy Notice for Families | /learn/privacy.html | Explains what family accounts store and parents' rights; linked from the sign-up tick-box and the account page. Approved by the owner on 15 Dec 2026. Update it whenever what we collect, our providers (Supabase, Brevo) or where data is stored changes. Contact for data requests: minimakersug@gmail.com. |
| Online Lessons (test) | /learn/lessons-test.html | Layout prototype for future paid online lessons: learner dashboard, a lesson page ("Instructing the Robot"), and a parent progress view. Uses made-up sample data (learner "Amani"). Not linked from anywhere; `noindex`. Needs a backend (logins, payments) before going live. |

# 11. Common tasks — step by step

**Change the WhatsApp order number** — `store/index.html` › `var WHATSAPP = "…";` (5.4).

**Change a kit price** — `store/index.html` › `MANUAL_PRODUCTS` › edit `price` (5.1). Supplier part prices: change `MARKUP` in `scraper/scrape.py` (5.3).

**Replace a class photo** — upload the new photo into `images/` with the same file name (4.3).

**Change who receives contact-form emails** — new Web3Forms key › replace `access_key` in `index.html` (4.4).

**Add a lesson** — `learn/index.html` (and `test.html`) › `LESSONS` › copy an entry (6.3).

**Change a game's age tag** — `GAME_CARDS` › change `age` in both `learn/index.html` and `learn/test.html` (6.5).

**Add a menu link on the main site** — `index.html` › `nav-links` list (4.2).

**Remove the "Coming soon" banner on Play & Learn** — delete the `devBanner` `<div>` (6.2).

**Link someone straight to a game** — use a hash link, e.g. `https://minimakers.me/learn/#binary` (6.1).

**Track a new feature you're building** — add it to `BUILDS` in `test.html` (8).

**Help a parent who forgot their password** — they use "Forgot your password?" on the account page. You can also see and delete logins in Supabase › Authentication › Users (9A).

**Remove a family's data on request** — Supabase › Authentication › Users › delete the user. Their profile, children and progress are deleted with it (9A.2).

# 12. Troubleshooting

| Problem | What to do |
|---|---|
| My change isn't showing on the website | Wait 2 minutes. Then reload with `?v=2` on the address or in a private window. Check GitHub › repository › Actions/Deployments for a failed "pages build". |
| A Play & Learn page is blank | A JavaScript error. Open the page, press F12 › Console. The red message names the line. Most often a missing comma or quote in a list you edited. Undo your last change (3.3) if unsure. |
| Shop shows no supplier products | Check that `products.js` is not empty and that the last "Scrape supplier products" run in GitHub Actions succeeded. |
| Contact form says it failed | The Web3Forms key may be wrong or the service down. Test at web3forms.com. |
| A child lost their stars | Guests: progress is stored per browser/device and can't be recovered. Signed-in children: sign in and tap **Play as** for that child to download their saved progress. |
| Parents can't sign in / "Accounts can't load" | Check the Supabase project isn't paused (dashboard › project › Restore). Check internet. Check the Supabase status page. |
| Confirmation email never arrives | Built-in email only reaches Supabase team members; set up custom SMTP (9A.5). Check spam. |
| Tabs hidden on PC | Fixed 8 Dec 2026: tabs wrap onto two rows on screens wider than 700 px. If many tabs are added again, check a PC view. |

# 13. Things to be careful with

- **Don't edit `products.js` by hand** — it is overwritten daily.
- **Don't rename storage keys** (6.7).
- **Don't copy `test.html` over `learn/index.html`** (7.1).
- **Third-party resources** (workbooks, kit manuals, videos used to plan lessons) are for reference only and must not be published on the site.
- The Web3Forms `access_key` is visible in the page source. That is normal for this service, but don't reuse it elsewhere.
- Keep the site light: compress photos, avoid adding big libraries.

# 14. Plans and ideas (not built yet)

- Offer the minimaker hub 1–3 lessons online (the Online Lessons layout is the starting point). Content is being prepared by the owner and instructors in the "MiniMakers Online" folder in Drive.
- The backend (Supabase, section 9A) is in place on the test page. Next: unlocking premium lessons for enrolled families, online lessons, and payments (e.g. mobile money).
- ESP32 Lab lessons 2–4, then move ESP32 Lab into Learn › Labs on the live page.
- Quest mode: story missions that link the existing labs and games into stages. Listed in the pending builds tracker; full write-up in the ideas document (5.9).

# 15. Change log

Add one line per change, newest first: date — what changed — where.

| Date | Change | Files |
|---|---|---|
| 2026-12-26 | *(test page)* Change avatars: parent ✏️ edit, kids pick their own (family + class logins), teacher/admin 🎨 in the dashboard class page; Activity log now says what changed (9A.4, 9C.4, 9F) | migrations `change_avatars`, `class_set_avatar_clear_actor`; `learn/test.html`, `learn/admin.html` |
| 2026-12-28 | *(test page)* Monthly Leaderboard redesigned to the owner's design: one game at a time, podium with crown + ranked bars, MiniMakers navy/orange (section 9G.1) | `learn/test.html` |
| 2026-12-28 | *(test page)* New game ⚙️ Chain Reaction Lab: physics puzzles with ramps, dominoes, levers, bouncy pads and fans (6 levels + Sandbox, 💡 hints); new progress key `miniMakersMachines`; Monthly Leaderboard category `machines` (sections 6, 9G) | `learn/test.html`, `learn/admin.html`, migration `leaderboard_machines` |
| 2026-12-28 | *(test page)* Chain Reaction Lab fix: the falling stars from a finished level (e.g. Level 1) were still falling when the next level opened, so Domino Run looked like it celebrated before anything happened. Next level, the level pills and Reset now clear the celebration (`crClearCelebration`). |
| 2026-12-28 | *(test page)* Chain Reaction Lab: dominoes now drop onto the first surface below them (floor, shelf/block, box, or ramp/pad/seesaw) when added, let go after a drag, or turned, and again when ▶ Start is pressed, so they can't float in mid-air (`crSnapDomino` / `crSurfaceY`). A domino dragged into a shelf stands on top of it. |
| 2026-12-28 | *(test page)* Guest fixes from tester notes: (1) deep links rebuilt as one `ROUTES` table, read on load and on `hashchange`, with the address bar kept in step (`routeSync`), plus new `#coder`, `#catch`, `#circuit`; (2) Robot Catch shows a "👈 Move the robot! 👉" nudge on the first lost life if the player never moved (`gmNudge`) and a steering tip on Game over; (3) Chain Reaction level 1 shows the dotted ramp outline and 3 "First time?" steps until it is solved once (`crTutorial`); (4) the Monthly Leaderboard card on the Games page tells guests to sign in or join their class to get on the board. |
| 2026-12-28 | *(test page + dashboard)* New anonymous **📈 Usage tracker** (section 9H): counts page/game opens, active time per game and Robot Coder / Chain Reaction level tries and wins as daily totals (table `usage_daily`, functions `log_usage`, `admin_usage`, migration `usage_tracker`); new dashboard page 📈 Usage with most popular games, quick exits, hard levels, drop-offs and day-by-day bars. Dashboard layout fix: wide tables now scroll inside their box on phones instead of widening the page (`main { min-width:0 }`). |
| 2026-12-28 | **Live:** 📈 Usage tracker copied to `learn/index.html` (opens, time, Robot Coder level tries/wins). Privacy Notice updated (last updated 28 December 2026): anonymous usage totals added to the summary and sections 2, 3, 4 and 7, and section 2 no longer says nothing is sent for guests. Tracker uses the publishable key on the `apikey` header only. |
| 2026-12-28 | **Live: all games.** Copied to `learn/index.html`: ⚙️ Chain Reaction Lab, Robot Coder challenges 4–6 (⏳ Wait, ❓ If/Else, 🔁 Repeat until, block tabs, 🐢 Slow switch), 🏆 Monthly Leaderboard (every game reports scores; card on the Games page), 📶 ESP32 Lab tab, guest fixes (deep links, Robot Catch nudge, Chain Reaction level 1 tutorial), ✏️ edit-child box with the public leaderboard switch and the 🎨 avatar picker for family children. Styles now the same in both pages. Lessons, paid tracks, class codes and payments are unchanged on live. Test page: game `IS_TEST` gates removed so the game code is identical in both pages (7.2). Dashboard: Robot Coder progress report now counts all 6 challenges (`R_CODE`). |
| 2026-12-28 | **Live + test:** Chain Reaction Lab realism fixes after owner testing. Lever Launch no longer gives stars straight away: the heavy ball used to appear on a spot that already solved it (and the old hint only worked because the heavy ball hit the bell itself). New parts now never appear on a winning spot; player-added balls can't ring the bell / fill the basket directly; the seesaw rebuilt (one plank, stops at the floor instead of swinging through it, rests on a support post) and Lever Launch redesigned (bell at 280,250, new hint). Everything plays 1.8× faster for realistic falls; balls roll visibly; balls in mid-air hang from a holder that opens on Start; bouncy pad bounce made realistic (90%) and Bounce Over hint moved. All 6 levels re-checked by simulation (empty fails, hint wins, nudged hints mostly win). |
| 2026-12-28 | **Live + test:** Chain Reaction Lab: dominoes can no longer be tilted (owner found a tilted domino in Grand Machine fell before the ball reached it — real physics, since a domino falls past ~8° and Turn tilts 15°). The Turn buttons are hidden for dominoes with a short note, and any tilted domino (e.g. in an older saved Sandbox) is stood upright when placed or when ▶ Start is pressed. |
| 2026-12-29 | *(test page)* Tidier game pages (section 7.3): new GAME UI KIT (level dropdown, pop-up menus, long-press / right-click). Chain Reaction Lab, Robot Coder, Circuit Simulator, Rover Lander, Binary Bots, Robot Launch, LED Designer and ESP32 Lab now use level dropdowns, 🧰 toolboxes, long-press menus and a ⋯ menu instead of rows of buttons; explanations fold away. Chain Reaction page on a phone went from ~1390 px to ~910 px tall. Heavy ball description corrected to "5× heavier". |
| 2026-12-29 | *(test page)* Fix: the Chain Reaction Sandbox parts list could not be scrolled on phones, because any scroll (even inside the menu) closed it. Scrolling inside a menu no longer closes it, and toolboxes with more than 5 parts show as a 3-column grid that fits on a phone without scrolling. |
| 2026-12-30 | *(test page)* Chain Reaction Lab: the level dropdown is gone (owner preferred a grid). The lab opens on a grid of level cards with a small picture of each level, ✅ on solved ones, "Start here" on the next unsolved one and a 🎨 Sandbox card. Inside a level, a 🚪 door button (top left) goes back to the grid. After a win: Next level ➡️ (or 🎨 Try the Sandbox after the last one) and 🚪 All levels. |
| 2026-12-30 | *(test page)* Chain Reaction level screen, as the owner asked: 🚪 door moved to the right of the level name, 💡 hint moved onto the top-right corner of the machine, 🧹 Clear moved out of ⋯ to sit right next to ▶ Start (greyed when there is nothing to clear). |
| 2026-12-30 | *(test page)* Chain Reaction: "How to play" moved from the ⋯ menu to a ❓ button beside the 💡 on the machine's top-right corner; the ⋯ button is removed. |
| 2026-12-30 | *(test page)* Fix: on phones ❓ and 💡 looked like they did nothing, because their text appeared below the bottom of the screen. ❓ now opens a bubble right under the button; 💡 shows the dotted outline for 8 s with a short strip on top of the machine (so the outline isn't covered). `gxOpenMenu` got a `"tip"` style for text bubbles. |
| 2026-12-30 | **Live:** tidier game pages copied to `learn/index.html` for live user testing: GAME UI KIT, Chain Reaction Lab level grid with 🚪 door / ❓ / 💡 / 🧹 layout, and the dropdowns, 🧰 toolboxes, long-press menus and ⋯ menus in Robot Coder, Circuit Simulator, Rover Lander, Binary Bots, Robot Launch, LED Designer and ESP32 Lab. Styles copied whole (test is a superset). Lessons, paid tracks, class codes and payments unchanged on live; Learn page checked identical. |
| 2026-12-30 | *(test page + dashboard + database)* **🗂️ Content management** (section 9I): dashboard page replacing "Premium lessons" switches any lesson, whole game, game level or lab lesson between free and paid (paid items open only for children enrolled in their track; lessons always in their own track). Table `content_access` (public read, admin write, activity log), `free_lessons()`, `premium_lessons`/`class_premium_lessons` follow the switches. Play & Learn shows 🔒 marks, lock cards and lock bubbles. Pop-ups now close when you move to another page. |
| 2026-12-31 | *(test page)* **Three new game prototypes** (section 7.4): 🎨 Sensor Dash (colour + box sensors, 3 levels), 🐞 Bug Hunt (fix the one bug, 5 levels) — both on the Robot Coder engine (`CSETS`) — and 🔩 Gear Garage (gear ratios and direction, 6 levels, `miniMakersGears`). **"Why it didn't work" messages** in Robot Coder (bumped block marked, squares away, endless loops caught early) and Chain Reaction Lab (`crWhy`). |
| 2026-12-27 | *(test page)* Sorting Factory: slower step-by-step animation (scan, swing, fly, bin flash, next parcel) with sounds; 🐢 Slow / 🐇 Normal speed switch for all Robot Coder challenges (section 6 games table) | `learn/test.html` |
| 2026-12-27 | *(test page)* Robot Coder blocks grouped in colour tabs with full names and what each does; clearer names in the program; factory belts made luck-proof (section 6 games table) | `learn/test.html` |
| 2026-12-27 | *(test page)* Robot Coder conditions: ❓ If / Else / End if and 🔁 Repeat until blocks; new block runner; Challenge 5 Maze Runner (7-block limit, 🔍 sensor) and Challenge 6 Sorting Factory (conveyor belt, random parcels) (section 6 games table) | `learn/test.html` |
| 2026-12-26 | *(test page)* ⚠️ Check scores in the dashboard: flags unusual leaderboard results; admins remove a child's scores for a month (logged with a copy) (section 9G.4) | migrations `leaderboard_review`, `leaderboard_review_labels`; `learn/admin.html` |
| 2026-12-26 | *(test page)* 🏆 Monthly Leaderboard: Top 5 per game per month, age and class filters, parent opt-in, admin hide, class board + public switch in the dashboard (section 9G) | migrations `monthly_leaderboard`, `children_lb_select`, `revoke_guard_lb_hidden`; `learn/test.html`, `learn/admin.html` |
| 2026-12-26 | *(test page)* Robot Patrol made harder after testing: turns before and after the crossing (section 6 games table) | `learn/test.html` |
| 2026-12-26 | *(test page)* Robot Coder: ⏳ Wait block and Challenge 4 "Robot Patrol" (patrol robot, crash detection) (section 6 games table) | `learn/test.html` |
| 2026-12-25 | Quest mode added to the pending builds tracker (status Idea) and written up in the ideas document (5.9); nothing built yet | `learn/test.html` (tracker), `docs/ideas/FEATURE-IDEAS.md` |
| 2026-12-17 | Learner progress reports: Play & Learn now records lesson-quiz results and coding challenges solved; dashboard gets per-child progress pages, class summary, extra class columns and CSV report download (6.7, 9D.1) | `learn/index.html`, `learn/test.html`, `learn/admin.html` |
| 2026-12-16 | Nylon Pay KYC Level 1 approved; staying on sandbox for now (9E) | — |
| 2026-12-16 | ✅ First Nylon Pay sandbox payment end to end (Pay button → webhook → track unlocked, logged in Activity log). Secret `NYLONPAY_MODE` = `test` added because the keys carry no test/live label (9E) | — |
| 2026-12-16 | `nylonpay-start`: sandbox detection ignores spaces, accepts other test prefixes, optional `NYLONPAY_MODE` override; clearer message (9E.2b) | `supabase/functions/nylonpay-start/` |
| 2026-12-16 | Fix: gave the server role (`service_role`, used by Edge Functions) access to the tables — it had none, so server functions couldn't read or write (9E.2b). Activity log stays append-only | migration `grant_service_role` |
| 2026-12-16 | New 🕒 Activity log: `activity_log` table filled by database triggers and the `admin-teachers` function; admin-only dashboard tab (section 9F) | migration `activity_log`, `learn/admin.html`, `supabase/functions/admin-teachers/`, `learn/test.html` (tracker) |
| 2026-12-16 | Fix: all three Edge Functions (`admin-teachers`, `nylonpay-start`, `nylonpay-webhook`) now send the new `sb_secret_` server key only on the `apikey` header — Supabase rejects it as a Bearer token, which made the functions' database reads fail (wrongly answering "not an admin" / "child isn't in your family"). See 9E.2b | `supabase/functions/*` |
| 2026-12-16 | `nylonpay-start`: "not set up" message now names the missing secrets (9E.2b) | `supabase/functions/nylonpay-start/` |
| 2026-12-16 | Nylon Pay sandbox: 💳 Pay with Mobile Money button and pay window on the test page; new Edge Function `nylonpay-start` (section 9E.2b) | `learn/test.html`, `supabase/functions/nylonpay-start/` |
| 2026-12-16 | Nylon Pay sandbox: `payments` and `webhook_deliveries` tables; `nylonpay-webhook` Edge Function (signature-checked; auto-enrolls on successful payment) (section 9E) | `supabase/functions/nylonpay-webhook/`, migration `payments` |
| 2026-12-16 | Database hardening: removed unused TRUNCATE/REFERENCES/TRIGGER permissions from the website roles; explained "API DISABLED" labels (9A.3) | Supabase migration `revoke_unused_table_privileges` |
| 2026-12-15 | Started the Future Feature Ideas guide (`docs/ideas/FEATURE-IDEAS.md`) | docs |
| 2026-12-15 | New admin dashboard `learn/admin.html` (overview, families & paid tracks, classes, teachers, premium lessons; teachers see My classes). Teacher accounts created by admins via Edge Function `admin-teachers` with one-time temporary passwords and forced change on first sign-in. Play & Learn test page: in-app admin/class pages replaced by a 🛠️ Dashboard link | `learn/admin.html`, `learn/test.html`, `supabase/functions/admin-teachers/`, migration `teachers` |
| 2026-12-15 | Test page: class codes — admin Classes page, teacher roster/progress/login cards, child Join my class with picture password, enroll whole class (section 9C) | `learn/test.html`, Supabase migrations `classes_and_class_logins`, `fix_class_login_lockout` |
| 2026-12-15 | Live hotfix: Add a child asks only for the columns parents may read (the picture-password column is hidden from parents) | `learn/index.html` |
| 2026-12-15 | Test page: paid tracks — enrollments (per child, per track, 1 year), premium lessons moved into Supabase, admin Enrollments page; new tables enrollments/lessons/admins | `learn/test.html`, Supabase migration `enrollments_lessons_admins` |
| 2026-12-15 | Account drop-down menu and Account details page went live | `learn/index.html` |
| 2026-12-15 | Test page: account icon drop-down menu (Account details, My family, Sign out) and new Account details page | `learn/test.html` |
| 2026-12-15 | Family accounts went live on the Play & Learn page (👤 Sign in button, Family account page, cloud progress) | `learn/index.html`, `learn/test.html` |
| 2026-12-15 | Privacy Notice approved: removed DRAFT banner and noindex | `learn/privacy.html` |
| 2026-12-15 | Drafted Privacy Notice for Families and linked it from sign-up (consent tick-box) and the account page | `learn/privacy.html`, `learn/test.html` |
| 2026-12-15 | Owner tested sign-up from an outside email address through Brevo with the branded template — working | Builds tracker |
| 2026-12-15 | Sign-up and new-password forms ask for the password twice and have a "Show passwords" option | `learn/test.html` |
| 2026-12-15 | Connected Brevo as the email service (custom SMTP) and added branded confirm/reset email templates | `docs/email-templates/`, Supabase settings |
| 2026-12-15 | Owner tested sign-up end to end (confirmation email, child profile, progress sync); Builds tracker steps ticked | `learn/test.html` |
| 2026-12-15 | Added Supabase backend (project Minimakers): parent accounts, child profiles, cloud progress sync, privacy rules; Family account page and 👤 header button on the test page; Builds tracker entry | `learn/test.html`, Supabase migrations, `docs/MAINTAINER-GUIDE.md` |
| 2026-12-08 | Created this Maintainer Guide; added `CLAUDE.md` reminding that the guide must be updated with every change | `docs/MAINTAINER-GUIDE.md`, `CLAUDE.md` |
| 2026-12-08 | STEM Games cards show minimum-age tags (5+/7+) with a note that older makers are welcome | `learn/index.html`, `learn/test.html` |
| 2026-12-08 | Top tabs reduced to Learn and Games; all games behind the STEM Games hub (Play / Make & Code); logo returns home | `learn/index.html`, `learn/test.html` |
| 2026-12-08 | Circuit Lab moved from the top tabs into Learn › Labs | `learn/index.html`, `learn/test.html` |
| 2026-12-08 | Tabs wrap onto two rows on PC so none are hidden | `learn/index.html`, `learn/test.html` |
| 2026-12-08 | Added pending builds tracker (test page only) | `learn/test.html` |
| 2026-12-08 | Added ESP32 Lab prototype with "Flash two LEDs" lesson (test page only) | `learn/test.html` |
| 2026-12-01 | Added Online Lessons layout test page | `learn/lessons-test.html` |

# 16. How to update this guide

1. Edit `docs/MAINTAINER-GUIDE.md` in the repository in the same commit as your website change: fix the section that describes what you changed, and add a line at the top of the Change log.
2. Update the "Last updated" date at the top.
3. Refresh the Word copy in Drive (`minimakers website` folder). If you have pandoc installed: `pandoc docs/MAINTAINER-GUIDE.md -o "MiniMakers Website Maintainer Guide.docx"`. Otherwise ask Claude to regenerate it.

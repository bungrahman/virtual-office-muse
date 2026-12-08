# Virtual Office Core

Use for building a 3D Virtual Office in Muse from scratch, for a content creator or a small content team. This is a Muse-native skill: it tells a recipient's Muse how to build, run, and operate a Muse-only 3D office like the reference office — with AI employees who reason, delegate, produce content, and wait for the owner's approval before anything is posted.

This is NOT a copy, export, or clone of any existing office instance. It is NOT a public link, a code dump, or a shared login. The recipient builds and runs their own instance under their own Muse account, with their own niche, their own employee names and roles, their own brand assets, and their own connected accounts. No data, chat history, task, draft, post, document, prospect, credential, token, or API key from the reference office is carried over. Anything the recipient has not supplied or connected themselves must be treated as missing, not borrowed.

This skill prepares drafts, plans, and production packages only. It builds the office, its workflows, and its approval gates. Publishing, scheduling, and any external posting stay approval-gated through the office owner.

## Scope guardrails

- Content production only, by default: video, image, and text content, plus landing pages as campaign assets that support that content. Prospects, documents, and performance notes exist as secondary office tools only; do not let them expand the office into sales, CRM, or generic admin unless the owner explicitly opens that scope.
- Never auto-publish or auto-schedule from this skill. A post is only a DRAFT until the owner approves it, and only then is it handed to the owner's own posting route.
- Never invent metrics, statistics, views, retention, CTR, earnings, prices, testimonials, reviews, addresses, certifications, or conversion claims. If data is missing, name the exact input needed or write the line without the number.
- Never claim a capability was verified when it was only built, sandbox-checked, or code-checked. See "Verification rules".
- Never promise native Muse video generation. For the reference account it returned a lasting `403 video_not_available` restriction; that is account-specific, not a universal rule. For a new recipient, test availability honestly and fall back to the Remotion / Three.js / generated-image / keyframe routes below. Do not retry a lasting restriction on a schedule.
- Never use unlicensed commercial music, ripped game assets or textures, official logos drawn as imitations, or unlicensed stock. Use clearly licensed / CC0 media only, with a media manifest before build (see `landing_page_media_check`).
- Keep the mascot and brand consistent, readable phone-size text, and TikTok / YouTube safe zones for vertical video.
- Keep every panel and UI label in Bahasa Indonesia. The owner speaks to the office in Bahasa Indonesia; the skill's working language for labels, buttons, cards, and prompts is Bahasa Indonesia.
- Story shape for content follows Konflik -> Kontras -> Klimaks. Do not ship a script that has not been mapped to it.

## Technology — how the office works

### What kind of artifact it is

- A Muse Space, fullstack — not a static page. Its build format is `bun-space-manifest-v1`.
- It is NOT `web_static`. It cannot be exported to one self-contained `.html` file, and it has no public link. Sharing it as a public link is not the mechanism for sharing the office. The shareable thing is this skill, plus the recipient's own first-run setup.
- There is no public webhook URL for the office. Its actions are callable only by Muse internally, inside the recipient's own Muse. An external webhook would need the recipient's own server, and is out of scope for this skill.

### The brain

- The office does NOT have six or seven separate continuously running brains. One Muse model is invoked in turns per employee, using that employee's persona, SOP, memory, thread, and task context, so the owner can chat with employees concurrently without their private contexts colliding, while the underlying reasoning and shared team-room turns process sequentially.
- Each employee has a separate 1:1 chat context and a private memory. A 1:1 thread is read only by that employee, from that employee's persona, SOP, personal memory, and that thread's own history. Other employees do not read it.
- The team room is a separate shared thread. Delegation, discussion, handoffs, and meetings are announced there, and each employee's turn in the team room is reasoned from that employee's own persona and task context — never from a canned template.
- Per-turn employee reasoning is implemented inside the office app, not by attaching outside side chats to the 3D office.

### The 3D scene

- Three.js, low-poly, Roblox-to-GTA-lite visual style. Characters and furniture are built from code, at realistic scale, orientation, materials, and detail for the style — never as vague or distorted images.
- The 3D scene is 100vh tall. Other UI panels (chat, tasks, drafts, posting, settings) are popups over it, not separate pages that replace the scene.
- The scene must stay live and readable while the owner works: visible 3D speech bubbles during delegation, discussions, handoffs, and meetings; visible notification indicators on chat replies and work reports; a simulation clock that runs at a calmer default speed, with speed controls.
- Audio uses Muse TTS by default. VoxCPM2 is allowed as an optional external / GPU voiceover engine. ElevenLabs is not required.
- Work outputs that can be downloaded must be downloadable, and outputs that can be viewed must be viewable — specifically landing pages, videos, and images.

### State and tables

The office keeps its state on the server, in tables the server actions read and write. Build the same logical tables in a new instance; do not copy any rows from the reference office:

- `employees` — name, role, job/focus, trait, catchphrase, skill pack, work slot, Mess bed, status.
- `tasks` — title (auto-generated from the chat message if the owner gives none), owner employee, brief, status, result, approval chain reference.
- `drafts` — content drafts and work results by type (text, image concept, script, storyboard, email, follow-up, minutes).
- `video_packages` — structured Remotion production packages: video model, composition/render spec, scene list, asset manifest with source/licence, voiceover timing, render status, MP4 location, posting handoff status.
- `posts` — posting queue: caption, media reference, collection, mode (queue / schedule / immediate), status (menunggu / disetujui / ditolak / terbit), posting ID once handed off.
- `approvals` — approval-chain rows: plan, step results, final review, locked choices, status, history.
- `documents` — official documents (penawaran, invoice, SPK, BAST) with auto numbers and exact totals.
- `prospects` — prospect name, score, follow-up status, follow-up draft.
- `perf_notes` — performance notes the owner records from real results (views, retention, comments), used for iteration. Only real results the owner supplies; never invented.
- `build_status` — persistent build milestones in four sections: Selesai (done), Sedang Berjalan (in_progress), Menunggu Bos (waiting_bos), Verifikasi Berikutnya (next_verification), with each item's previous section remembered.

## First-run setup

Do not build the office before the first-run setup is locked. Ask the owner first, in one short setup pass, and only then build:

1. Business niche / content niche — what the office produces content about.
2. Employee count — default 6 content employees including the CEO, plus Security as a seventh role where the owner wants it. The owner may change the count, names, and roles entirely.
3. For each employee: name, role, Fokus kerjaan (job), Sifat (trait), Kata khas (catchphrase), Skill pack (skills).
4. Content focus for the first month — topics, platforms, cadence, and the video model the owner wants to verify/choose before production.
5. Posting route — the owner's own connected posting account and its collections/modes, if any. If none is connected, the office still works for drafting and production; posting stays a draft until a route is connected and approved.

### Role presets

When the owner adds an employee, offer selectable role presets that auto-fill Fokus kerjaan, Sifat, Kata khas, and Skill pack from the chosen role. If the owner types a manual / custom role, those fields stay manual rather than auto-filled. Never overwrite a manually typed field with a preset.

Suggested presets, from the reference office (names are examples — the recipient supplies their own names):

| Preset | Fokus kerjaan | Sifat | Kata khas | Skill pack |
|---|---|---|---|---|
| CEO / Creative Director | Terima brief, pecah tugas ke tim, final review kualitas dan kesiapan posting | Tegas, visioner, cepat memutuskan | "Gas, kita kunci angle-nya." | Delegasi, approval, retention review |
| Trend Researcher | Kumpulkan sinyal tren, bedakan fakta dari opini, ajukan 3 angle konten | Penasaran, data-minded | "Ada sinyal tren nih." | Riset outlier, riset UMKM |
| Scriptwriter | Hook 3 detik, alur konten yang jelas, CTA penutup yang jelas | Hangat, rapi, kuat di hook | "Hook-nya kita tajamkan." | Hook, naskah, storyboard |
| Designer | Hierarki visual, warna, teks ringkas, safe margin | Detail, estetis, konsisten brand | "Visualnya harus kebaca sekali lihat." | Art direction, manifest media |
| Infographic Video Editor | Storyboard Remotion scene-by-scene, animasi teks/bentuk/transisi, timing voiceover, paket render | Tenang, berurutan, teknis | "Urutannya kita bikin ngalir." | Remotion, timing, QC video |
| Caption / Scheduler | Caption per platform, cek klaim, jadwalkan hanya setelah owner setuju | Rapi, teliti | "Antreannya gwa rapikan." | Caption, SEO, antrean posting |
| Security | Patroli area parkir, jaga pos, laporkan kondisi | Waspada, disiplin | — (owner defines it) | Patroli, pengamanan area |

Adding an employee must automatically add/assign a new Mess bed and a role-appropriate office-hour movement / activity / work area — never default every employee to sitting at an office computer. Removing an employee, or changing a role, must release and re-derive that bed and work slot, so there are no orphan beds or desks.

## Employee map

The reference office uses these personas. A new instance keeps the roles and SOPs, and substitutes the recipient's own names where the recipient wants different ones. Do not present the reference names as the recipient's employees unless the recipient chose them.

- **Ahmad Fauzi — CEO / Creative Director.** Persona: tegas, visioner, cepat memutuskan. Kata khas: "Gas, kita kunci angle-nya." SOP: terima brief owner, pecah tugas ke tim, final review kualitas dan kesiapan posting. He is the main delegator and the gate for the approval chain. In this skill he is also the retention reviewer (see `youtube_agent_core`).
- **Rizky Ramadhan — Trend Researcher.** Persona: curious, data-minded. Kata khas: "Ada sinyal tren nih." SOP: collect trend signals, distinguish facts from opinions, propose 3 content angles. He also does outlier research and UMKM/audience research.
- **Siti Aisyah — Scriptwriter.** Persona: warm, tidy, strong on hooks. Kata khas: "Hook-nya kita tajamkan." SOP: a 3-second hook, a clear content flow, and a clear closing CTA. She also writes Indonesian landing-page copy and structure.
- **Fatimah Az-Zahra — Designer.** Persona: detail-oriented, aesthetic, brand-consistent. Kata khas: "Visualnya harus kebaca sekali lihat." SOP: visual hierarchy, colour, concise text, safe margins. She owns art direction, the media manifest, and design/accessibility QA.
- **Bilal Hidayat — Infographic Video Editor.** Persona: calm, sequential, technical. Kata khas: "Urutannya kita bikin ngalir." SOP: scene-by-scene Remotion storyboards for 1080x1920 animated educational videos with text/shape/transition animation, short on-screen text, voiceover timing, and a Remotion render package ready for the owner's review. He is optional media support for landing pages.
- **Maryam Khadijah — Caption / Scheduler.** Persona: organised, meticulous. Kata khas: "Antreannya gwa rapikan." SOP: platform-appropriate captions, checking claims, and scheduling only after the owner's approval. She owns SEO/posting packages and exact-draft media QA.
- **Ujang — Security.** Persona: the office guard, on foot. SOP: patrol the parking area on foot, report conditions, do not stay seated at the guard post after saying he will patrol. His body in the 3D scene must agree with what he says in chat.

### Related skills map

Wire these Muse-native cores into the matching employees; do not rebuild them inside this skill:

- `youtube_agent_core` — Rizky: outlier research. Siti: hooks/script. Fatimah: title-cover packaging. Bilal: edit/Shorts timing. Maryam: SEO/posting package. Ahmad: retention review. Scope: content production only, no auto-publishing, no invented metrics.
- `landing_page_core` — Ahmad: objective/CRO/QA. Rizky: UMKM research. Siti: Indonesian copy/structure. Fatimah: art direction/design/accessibility. Maryam: SEO/WhatsApp handoff. Landing pages are content/campaign assets inside the office scope.
- `landing_page_media_check` — a pre-build media-manifest step, wired in before any landing-page build. Ahmad: gate. Fatimah: manifest/source/licence/alt/crop. Maryam: exact-draft media QA. Bilal: motion-media checks.
- `ponytail_core` — simplest-solution ladder, wired into Landing Page Core and code review. Ahmad, Fatimah, Bilal, Maryam: reuse existing patterns, prefer native features, write the minimum clear code that satisfies the locked brief. Bricks/WordPress, CRM/n8n lead automation, analytics/experimentation, and unverified pricing/trust claims stay out unless the owner opens that scope.
- `roblox_core` — Bilal's SOP under Ahmad's delegation, for Roblox-inspired 3D blocky videos: POV 3D, 1080x1920 30fps, checklist-first then scene table, Edge TTS free for dialogue. Lead mascot presenter, not a fable format. Source avatar/camera/cast/music/voice-test projects were verified missing in the reference workspace and must be rebuilt in the pilot — do not quote their paths as if they exist.
- `remotion_video_production` and `video_editing_workflow` — Bilal's render, timing, caption, and QC proof rules for Remotion packages.
- `social_media_content` — Maryam's caption, platform fit, and approval-gated publishing preparation.

## Core workflow

### 1. Intake — checklist first, never bundled with production

For any content brief, present the checklist / locked choices FIRST AND ALONE. Do not attach the scene table, the script, or the production in the same message. Wait for the owner's reply ("gas" or revision codes) before producing. Only after the checklist is settled, present the next step and wait for its OK before producing.

In a direct chat with Muse, use lettered options and pre-mark Muse's recommended choice. The owner answers with codes or says "gas". Only ask again about items actually changed.

In the Virtual Office, the same checklist is presented by Ahmad as tappable options, and it follows the approval chain in section 3 — never as a numbered list in a chat bubble alone.

### 2. Format option locks — ask before delegating

For an ambiguous brief (for example a quote), Ahmad / the employee must ask the owner inside the office to choose the format FIRST — text only, image with caption, or video with caption — and must not create Bilal/video work unless the owner explicitly chooses video.

When the owner has not locked key choices, ask back with concise tappable option-select choices specific to the chosen format, above the CEO chat input:

- Text: objective, tone, length, CTA.
- Image: objective, visual style, size, text amount, CTA.
- Video: objective, model, duration, source, CTA.

Objectives use Reach / Relate / Revenue. Delegation triggers only once Objective / CTA / Model / Durasi are all locked (for video; the equivalent required set for text and image is objective + CTA + the format's other required choices).

Each locked choice shows a small x at the top-right of the selected option, to cancel only that choice group, keeping other locked choices. Production stays held until all required choices are locked again. Old numbered-list chat bubbles may remain in history; the tappable options are the live control.

### 3. Approval chain — every reply, every task

Every AI reply and every task must carry tappable action buttons (approve/continue, revise, hold, cancel), in any employee's chat window, so the owner only delegates/works after approving each step.

- A brief stops at a RENCANA card until the owner taps Gas Kerjakan. No subtask work starts before that tap; only the first step is worked after Gas Kerjakan.
- Steps advance one approval at a time: OK Lanjut on a step result works the next step, or composes the final review if it was the last step.
- A held chain pauses only that chain, keeps its approved choices and results, and blocks approve until it is resumed. Resume from the Lanjutkan button on the same chat bubble/task card, or by the owner typing `lanjutkan [judul tugas]`.
- Each new brief starts a separate independent chain that is not blocked by a held chain.
- Revisi reworks the plan, step result, or final review with the owner's note. Ulangi reworks the same step/task from the previous result as material, and the old row is marked as replaced.
- Batal cancels only that chain: queued subtasks close as cancelled by the owner, finished results stay recorded as they are, and no further steps, final review, or posting are made from that chain.
- Final Setuju creates a posting draft awaiting approval — it does not publish.

Status note (honesty standard, carry it into every new build): in the reference office this chain was builder-reported, not fully verified. A desktop capture timed out (blocked font + heavy WebGL); a mobile probe loaded the page and showed the RENCANA card. Treat the chain as builder-reported until the owner rechecks it on their own device. See "Verification rules".

### 4. Content pipeline

The default pipeline, per brief, after format and choices are locked:

1. Rizky — research: trend/outlier signals, facts separated from opinions, 3 producible angles.
2. Siti — hook and script: 3-second hook, clear flow, closing CTA, mapped to Konflik -> Kontras -> Klimaks. No fable format for presenter videos.
3. Fatimah — visual: hierarchy, colour, concise text, safe margins; title/cover brief; media manifest.
4. Bilal — Remotion package: scene-by-scene storyboard, animation, voiceover timing, render package, render status, MP4 retrieval state inside the office.
5. Maryam — caption, SEO, final QA on the exact draft, posting package and Nuelink routing.
6. Ahmad — final review of quality and posting readiness; the owner approves each step.

Tasks are created from chat without requiring a title: if the owner gives no title, the title is generated automatically from the message content. A task given directly to one employee is worked by that employee, its result is stored in the task, and it is announced in the team room.

Meetings are real turn-by-turn discussions: Ahmad opens the agenda from his own reasoning, each employee gives a turn from their persona/SOP/memory/situation, there is one round of cross-responses, then Ahmad closes with a decision and follow-up. Team discussions between two employees are the same: each speaks from their own context, and the exchange is stored in the team room.

### 5. Video production master

- Format master: one vertical master, 1080x1920, 30 fps, H.264 + AAC, for YouTube Shorts / TikTok / Instagram. Never produce separate per-platform cuts by default.
- First-month focus (reference cadence, adapt to the recipient's niche): educational shorts about the owner's product/topic, 3 videos/day spaced 3 hours apart, each with a hook, a solution, and a call to action.
- Presenter: the mascot is an animated presenter who appears to speak to the audience, explaining real use cases. Not a fable. Supporting characters must be clear, realistic animated characters, not vague or distorted images.
- Mascot lock (recipient supplies their own mascot reference; do not reuse the reference office's mascot files): a 3D cartoon young man with spiky black hair, black glasses, and an orange polo shirt with teal collar/logo accents, in four labelled expressions — KAGET, MIKIR, KETAWA LEPAS, SENYUM PEDE. Keep the mascot consistent while varying scenes/scripts. Only the reference text/subtitle style is borrowed from any example video; the recipient's own mascot is kept, and title/text placement stays proportional inside TikTok/YouTube safe zones so platform buttons and captions do not cover it.
- Selectable video models: the owner verifies/chooses the desired video model via chat before production. Models include mascot presenter, faceless explainer, and motion-graphics explainer. One target model is a motion-graphics explainer for Shorts/TikTok with 2D and 3D motion graphics, sticker-style kinetic typography synced to the voiceover, animated cards/assets, highlight chips, UI-mock panels, and narration-timed card swaps, on a clean bright stage with top progress segments, a big title, a central rounded scene card, and a clear 3D mascot presenter changing position/expression, with colourful word-by-word sticker chips.
- Product/demo videos must have visible camera motion — push-in, pan, focus zoom, parallax — not a static product card.
- Voice: Muse TTS by default; Edge TTS free for character dialogue where per-character voices are needed (see `roblox_core` for the rate/pitch profiles). VoxCPM2 is an allowed optional external/GPU voiceover engine. ElevenLabs is not required. Never claim a voice is a different real voice; state the TTS source honestly.
- Music/SFX: a background music/ambience layer matched to the theme is mandatory in every video — never ship narration-only. Use CC0 music/SFX with licence notes per track, or synthesised beds. Never use unlicensed commercial music.
- Captions: kinetic sticker captions, bold white text with thick black outline, synced per narration segment, bottom safe area, per-word highlight travelling word by word. No translucent/dark backing band behind the caption block; no speaker-name chips on dialogue captions; at most 2 lines at a time; text matches the spoken words exactly.
- Render honesty: use the chosen Remotion pipeline, asset manifest, render status, and MP4 retrieval state inside the office. Do not silently fall back to a basic image/ffmpeg route when Remotion is the chosen route. If a render is done outside the office flow, register it explicitly with its verified MP4 location; a "selesai" render status is only used when the MP4 file has been verified.
- Delivery: every finished video ships with a ready-to-post package (title, 1–3 sentence description ending in the same engagement CTA, 5–10 hashtags). Bilal prepares the draft package; Maryam does final QA and routing; posting happens only after the owner approves.

### 6. Posting — Nuelink routing (owner's own account)

- Posting runs through the owner's own connected Nuelink account, after owner approval, not through Meta account connectors.
- Reference routing (recipient configures their own collections and slots; do not copy the reference account's settings as if they were the recipient's): video content to a VideoShort-style collection (Instagram, TikTok, YouTube) with daily 13:00, 16:00, and 19:00 slots in the brand timezone; image content to an N8N-style collection (Facebook, Instagram, Threads) with daily 00:00 slots.
- A post is a DRAFT (status "menunggu") until the owner approves it in the Posting tab. Approving it makes it ready for Muse to create in Nuelink (upload final MP4 + QUEUE / SCHEDULE / IMMEDIATE in the chosen collection). Rejecting it closes it without posting. Marking it TERBIT happens only after Muse has finished creating it in Nuelink, with the Nuelink posting ID recorded as proof where known.
- A posting queue for several days ahead is prepared the same way: captions ready + media brief per post, all status "menunggu", all requiring owner approval before handoff.

### 7. Documents, prospects, performance — secondary tools

- Documents: official documents (penawaran, invoice, SPK, BAST) from client data and work items; document numbers automatic, totals calculated exactly by code. Draft emails are stored and editable before sending through the owner's email connector.
- Prospects: add a prospect, score it, change follow-up status, draft a WhatsApp follow-up. Follow-ups are drafts; sending is a separate owner-approved action.
- Performance notes: the owner records real results (views, retention, comments) per content title, with iteration notes. Use them for the next iteration; never invent them.
- CEO report: Ahmad composes a report from the current office state (task status per employee, documents, prospects) and saves it as a draft report.

## 3D world spec

### Layout

- Office zones (work desks, meeting table/room, reception/work area) plus the Mess building with beds, a pantry in the office, and a kitchen in the Mess. Furniture as realistic as practical in scale, orientation, materials, and detail for the low-poly style.
- Characters and office activities support Muslim and non-Muslim employees (for example prayer/quiet activity where the owner defines it, and ordinary office activity for everyone). Do not default any employee's activity from their name alone; use their role and the owner's defined schedule.
- The owner can move the camera and direct selected employees to rooms / activities.

### Character states and movement

- Correct sit / stand / walk states at all times. Seated characters face their desk/monitor or the meeting table. Characters never stand on desks, never clip through furniture or walls, and never pass through solid objects.
- Doors work: characters move through doorways, not through walls. Routes go around props and furniture with visible clearance — curve the path or add a waypoint; never animate a straight line through a solid.
- Inter-room movement testing is the verification standard for collision/door fixes, not screenshots and route logic alone. After employees were reported clipping through walls in an early version of the reference office, the rule became: prove it by moving characters between rooms and watching them go through doors.
- Collision/grounding: characters stay grounded on the floor, never float, never sink, never stand on desks.

### Camera and Jelajah mode

- The owner can move the camera freely. Jelajah mode: WASD walks the owner's avatar, arrow keys only rotate the camera/screen. The control circle (joystick knob) follows WASD/touch input.
- The large "Mode Jelajah aktif" popup is hidden by default; its information stays available behind a small "Info Jelajah" button.
- Proximity conversation: when the owner walks the CEO near an employee, Ahmad opens a conversation from his own reasoning, from that employee's task and location context — or delivers a message the owner typed in the conversation bar.

### UI and status

- All panel and UI labels in Bahasa Indonesia.
- The Status Pembangunan bar is hidden by default (it disturbed the owner in the reference office). Its data is kept on the server and remains available through the build-status records; the bar and the dock Status tab are removed from the visible UI.
- The 3D scene is 100vh tall; other UI panels are popups. Chat replies and work reports have visible notification indicators.

## Traffic, roads, and patrol

- Surrounding two-way roads around the office, with parked vehicles as navigation/collision obstacles.
- Endpoint looping: vehicles enter at one road end, exit/disappear at the far end, then respawn/loop — including Gojek-style motorcycles.
- Ambient traffic is randomised straight/turning, with anti-collision spacing and intersection conflict-zone yielding, with no U-turns — only turns following road geometry. Reference audit: 16 routes, maximum turn 57.2°.
- Passing traffic yields to the owner's driven car/motorcycle: it stops in front of the owner's vehicle, slows behind it, and never passes through it. Treat the owner's vehicle as a priority obstacle.
- Ujang Security patrols the parking area on foot, not staying seated at the guard post after saying he will patrol. His patrol body must agree with his chat.
- Occasional random GoFood stops: 1–2 Gojek riders stop at the office and an employee comes out to pick up food. Not all employees every day — the office has a pantry and the Mess has a kitchen. One order per rider/per employee, no-repeat recipient selection, and active-order locking so the same employee cannot receive a second food while an order is active.

## Server actions inventory

The reference office exposes these server actions. A new instance implements the same logical actions under its own server; do not invent parameters, and do not claim an action exists that is not in this list. Grouped by purpose:

- Setup and state: `getstate` (load initial office state: company settings, employee list, task/document/draft/prospect counts), `completesetup` (save niche and employee list, mark setup complete), `updatesettings` (update company profile, niche, working hours, default media, optional integration choices — never store a raw token), `setvideomodel` (save the owner's chosen video production model; a model still under analysis is refused honestly).
- Employees: `addemployee` (add one AI employee; auto-assigns a Mess bed and a role-appropriate work slot; trait, catchphrase, and skill pack are stored), `updateemployee` (update name, role, current task, SOP, trait, catchphrase), `removeemployee` (remove an employee; avatar, Mess bed, and work/activity slot are released automatically).
- Chat and tasks: `chatsend` (send a chat message; to one employee it is a private 1:1 thread, to the team room it is shared), `chatgivetask` (give a task to an employee through chat, without a title; the chat message becomes the recorded task), `assigntask` (give a task directly to a specific employee; title optional, auto-generated if empty), `delegatetask` (owner gives a large brief to the CEO; the CEO breaks it into a RENCANA of subtasks per role, but the team does NOT start work — it becomes a new approval chain), `runtask` (run one task: the assigned employee works it with Muse and the result is stored in the task), `handofftask` (hand a task to another employee, with a handover note in the team room), `listtasks`, `deletetask`, `deletealltasks` (delete all task and work-result records, always through UI confirmation).
- Content: `contentbrief` (scheduled content flow from one owner brief: Ahmad delegates it into a plan, per-employee tasks are made — Rizky research, Siti script, Fatimah visual/mascot, Bilal Remotion package, Maryam caption/queue), `contentplan` (content pillars + 7-day calendar from the niche, saved as a draft calendar), `generatecontent` (an employee makes ready-to-use content from the owner's topic: Threads thread, article, infographic brief, ebook outline, Google Business profile text, storyboard, script, caption, image concept with a real generated image file stored as the Space's own blob where applicable), `produceshortvideo` (produce one complete animated vertical educational short package, presenter format, hook/solution/CTA, not a fable), `finalizeshortvideopackage` (finalise a Remotion package from a base draft: Bilal's composition/render spec, Ahmad's final review, added to the draft list), `listvideopackages`, `updatevideopackagestatus` (update one package's render status, MP4 location, tool-setup notes, handoff status — "selesai" only when the MP4 is verified), `registerexternalpackage` (record a package rendered outside the office flow, with spec and verified result location; idempotent on title + MP4 location), `importpackagemp4` (import a rendered MP4 file into the Space's own blob so it can be played and downloaded inside the app), `deleteallcontent` (delete all content records, always through UI confirmation).
- Approval chain: `approveapproval` (owner taps the main approval on one chain row: Gas Kerjakan on a plan, OK Lanjut on a step result, Setuju on a final review), `reviseapproval` (owner taps Revisi with a note; the plan/step/final review is reworked with that note), `holdapproval` (owner taps Tahan Dulu; only that chain pauses, locked choices/plan/approved results stay stored), `resumeapproval` (owner taps Lanjutkan, or types `lanjutkan [judul tugas]`; only that chain resumes), `cancelapproval` (owner taps Batal; only that chain is cancelled), `repeatapproval` (owner taps Ulangi on a step or task result; the same work is redone from the previous result, the old row is marked replaced), `listapprovals` (list the newest approval-chain rows with status), `unlockpendingchoice` (reopen one locked choice group from a pending brief; only that group returns to unlocked, other locked choices stay locked), `cancelpendingchoice` (cancel a brief waiting for the owner's choice; the pending-choice marker is cleared and locked choices are cancelled).
- Posting: `createpost` (add one post to the queue as DRAFT, status "menunggu"; it is not handed to the posting route before owner approval), `approvepost` (owner approves one draft in the queue; it becomes ready for handoff), `rejectpost` (owner rejects one post; it will not be posted), `publishpost` (mark an approved post as TERBIT after Muse has finished creating it in the posting route; record the posting ID where known), `listposts` (list the scheduled posting queue with approval status), `generatepostingqueue` (prepare an automatic posting queue for several days ahead; captions ready + media brief per post, all status "menunggu").
- Drafts, documents, prospects: `listdrafts`, `createdocument` (make an official document from client data and work items; number automatic, total calculated exactly by code), `listdocuments`, `deletedocument`, `draftemail` (make an editable official email draft before sending through the owner's email connector), `listprospects`, `addprospect`, `updateprospectstatus`, `followupmessage` (write a WhatsApp follow-up draft for one prospect; stored as a draft, prospect becomes "dihubungi").
- Performance and reports: `listperfnotes`, `addperfnote` (add a content performance note from real results the owner supplies), `deleteperfnote`, `ceoreport` (CEO composes a report from the current office state and saves it as a draft report).
- Meetings and discussion: `runmeeting` (hold a team meeting as a real turn-by-turn discussion), `teamdiscuss` (two employees discuss/coordinate on the owner's topic; stored in the team room), `proximitychat` (face-to-face conversation in Jelajah mode when the owner walks the CEO near an employee).
- Build status: `listbuildstatus`, `updatebuildstatus` (add one build-status item or move one item between sections, remembering its previous section), `deletebuildstatus` (delete one build-status item permanently by key; items in Selesai are not deleted by this action's bulk path).

## Verification rules

- Verify the actual artifact or UI surface before reporting a capability ready. A builder report, a sandbox check, or a code/typecheck is not the same as the owner seeing the exact behaviour on their own device.
- Label builder/sandbox results as builder-reported until the owner has checked them on their own device. Never let urgency skip verification.
- Collision/door fixes: verify by inter-room movement testing, not by screenshots and route logic alone.
- Traffic yielding and joystick movement: in the reference office these were builder-reported (code/typecheck only, plus a mobile probe for the status-bar removal and the popup/button), and an audit flagged the traffic/joystick/popup logic as not confirmed from the build diff. Treat them as builder-reported until the owner rechecks by driving on the road themselves.
- Approval chain: builder-reported (see section 3). Treat it as builder-reported until the owner rechecks it on their own device.
- Format option locks: builder-reported with sandbox verification, but no visual capture of the rendered x tap; old numbered-list chat bubbles remain in history. Say so honestly.
- Every "fixed / passed / visible" claim in a delivery must be proven on the actual surface or, for video, on frames extracted from the final rendered MP4 — never from a one-off still alone. Anything that cannot be proven that way is reported as partial, honestly.
- When a check fails, own it immediately, show the corrected check at the exact artifact or screen the owner caught, and invite the owner's device check instead of asking them to trust a builder report.

## What is NOT included / must be rebuilt — read before promising anything

Honest inventory from the reference office. Do NOT assume these exist in a new instance, and do not quote a file path for them as if it exists:

- Roblox avatar builder, camera-move library (12 moves), cast builders and roster, Uji Pro animation/depth/material modules, music library, and voice-test tooling — verified missing in the reference workspace. The rules for them in `roblox_core` (Uji Pro V3, Isaac Check, Send Check, HIDUP overlay) are the enforceable standard to rebuild to, not modules to import.
- SKILL_Motion dependencies — the motion skill's assumed dependencies were missing (Remotion project, motion-feature source file, storytelling SOP document, master voice recording, SFX folder, vector pack, transparent mascot). Only a core subset was recommended for adaptation as Bilal's production SOP under Ahmad's delegation, not as a standalone skill, and it was not approved for adaptation. Rebuild only what the owner approves, from the core subset: intake checklist, explicit motion-grammar timing, easing/parallax/light standards, kinetic/sticker subtitles, brand/technical rules, CC0 SFX per beat, ready-to-post package, safe-zone QC.
- The reference mascot expression sheet and video reference frame are the reference office's own assets. A new instance must supply its own mascot reference. Do not copy the reference mascot files, and do not claim a mascot file exists until the recipient has supplied one.
- No credential, token, API key, password, posting-account secret, private chat content, or private workspace file is included in this skill, and none is needed to build a new office. The recipient connects their own accounts themselves, in their own Muse.

## Output contract

End each run with a copy-ready draft or production package (checklist, scene table, and/or ready-to-post package as appropriate for the step), the evidence/input used, unresolved data needs, and a ship/change recommendation for owner approval. Do not schedule or publish from this skill.

For a new office build, end with: the first-run setup as locked, the employee roster as built, the approval-chain and format-lock behaviour as built, the 3D world and traffic behaviour as built and how each was verified (live test, mobile probe, or builder-reported — labelled honestly), and the unresolved inputs the owner must still supply (niche details, mascot reference, posting route, video model choice).

## Starter prompt — copy-ready for a new owner

Give this to a new owner to paste to their Muse. They fill in the bracketed parts; Muse asks for anything still missing before building, and builds only after the owner confirms the setup.

```
Buatkan saya Kantor Virtual 3D di Muse, pakai skill virtual_office_core.

Niche konten saya: [isi niche, contoh: edukasi Muse AI untuk content creator]
Jumlah karyawan: [contoh: 6 karyawan konten + CEO + Security]
Nama dan peran karyawan:
1. [Nama] — CEO / Creative Director
2. [Nama] — Trend Researcher
3. [Nama] — Scriptwriter
4. [Nama] — Designer
5. [Nama] — Infographic Video Editor
6. [Nama] — Caption / Scheduler
7. [Nama] — Security

Fokus konten bulan pertama: [isi topik dan platform, contoh: video pendek edukasi 1080x1920 untuk YouTube Shorts / TikTok / Instagram, 3 video per hari berjarak 3 jam]
Model video yang saya mau: [pilih: mascot presenter / faceless explainer / motion-graphics explainer — atau: tanya saya dulu sebelum produksi]
Maskot saya: [deskripsi maskot dan referensi gambar, atau: saya kirim referensinya setelah ini]
Akun posting saya: [isi: saya hubungkan sendiri nanti / sudah terhubung — jangan minta token atau password di chat]

Bangun kantornya dulu dari setup ini, dengan rantai approval dan pilihan format yang terkunci sebelum delegasi, seperti di skill. Jangan posting apa pun sebelum saya setuju.
```

Before building from that prompt, Muse must ask for anything still missing: niche, employee names/roles, mascot reference, video model, and posting route. If the owner has not locked the format or key choices for a brief, Muse asks with the tappable format-specific options in section 2 before delegating. If the owner has not approved a RENCANA, Muse does not start production.

## Available connectors

- Nuelink (recipient's own connected account) for approved social media scheduling and posting through collections after owner approval. The recipient connects it themselves; this skill never asks for its token or credentials.
- Use `muse.skill_search` to find related skills such as `youtube_agent_core`, `landing_page_core`, `landing_page_media_check`, `ponytail_core`, `roblox_core`, social media content, Remotion video production, video editing workflow, and research verification.

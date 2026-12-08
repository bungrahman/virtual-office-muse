# Technology — what is behind this template (and the live office)

## The template's stack

| Layer | Technology | Why |
|---|---|---|
| Build / dev server | Vite 6 + TypeScript 5.9 | Fast dev, `npm run dev`, `npm run build` produces static files |
| UI shell | React 19 + plain CSS (`src/styles.css`) | The top bar, sidebar, clock card, dock, chips and panels are ordinary React; the 3D canvas is one component (`src/components/OfficeCanvas.tsx`) |
| 3D | Three.js 0.187 (`three`) | The whole scene is code-built geometry — no model files |
| Camera controls | `OrbitControls` from `three/addons` | Orbit / pan / zoom in the default view; disabled in Jelajah mode, where the camera follows the CEO |

No Tailwind, no database, no server framework, and no node_modules
are committed. `npm install` fetches the dependencies listed in
`package.json`.

## How the 3D scene works

File: `src/three/officeScene.ts` (class `OfficeScene`).

- **Scene graph:** one `THREE.Scene` with a hemisphere light plus a
  directional "sun" with shadows. Everything is a `Mesh` built from
  `BoxGeometry`, `CylinderGeometry`, `SphereGeometry` or `PlaneGeometry`
  with `MeshStandardMaterial` — low-poly, Roblox-to-GTA-lite style.
- **Ground:** one large dark-green plane (`0x36473a`, 140 × 100, widened after the second, zoomed-out screenshot so the whole plot fits).
- **Default camera:** isometric at ~(30, 34, 30), target (4, 0, 0) — the zoomed-out view from the second screenshot. Roads form a full loop/cross around the site (top, left, right, bottom), with a white car on the right road and a Gojek rider at the bottom-centre intersection. The Mess has a large flat tan/orange roof area over its south-east part.
  Buildings sit on it as cream floor planes (`0xf5efe3`).
- **People:** `makePerson()` — a torso box (shirt colour), a head box,
  a hair box, optional black-glasses strip (Ahmad / CEO) or hijab box
  (Siti, Fatimah, Maryam), and two leg boxes named `legL` / `legR` so
  the walk animation can swing them. Seated staff are placed behind
  their desk, rotated to face the monitor.
- **Name labels:** `makeLabel()` draws the name on a `<canvas>` and
  uses it as a `THREE.Sprite` texture floating above the person.
- **Furniture:** `makeDesk()` (wood top, four legs, monitor with a
  light-blue screen, chair), the meeting table (long wood box + eight
  blue chairs + dark filing cabinets), the orange reception desk,
  Mess beds (wood frame, white mattress, coloured blanket box),
  teal sofa, TV (dark box + light-blue screen).
- **Cars / motorcycles:** `makeCar()` (body box, cabin box, four
  cylinder wheels) and `makeMotorcycle()` (body + two wheels).
- **Roads:** grey planes with yellow dashed centre lines drawn as an
  `InstancedMesh` of small yellow boxes (one draw call for all dashes),
  plus white stripe planes for the zebra crosswalk.
- **Trees:** cylinder trunk + sphere foliage.
- **Camera:** a `PerspectiveCamera` at roughly `(20, 24, 20)` looking
  at `(2, 0, -1)` — the isometric-style view in the screenshot.
  `Reset Kamera` restores exactly that position and target.
- **Traffic:** `buildTraffic()` creates Gojek riders (green bike +
  green rider) and a white car with a speed and a min/max x-range.
  Each frame they move along the top road and wrap around when they
  pass an end — endpoint looping, the same rule as the live office.
- **Jelajah mode:** `setExplore(true)` disables OrbitControls. WASD
  keys are read in `keydown`/`keyup` listeners; movement is
  camera-relative (forward = camera direction projected on the ground),
  heading is set from the velocity (`atan2(move.x, move.z)`) so the
  avatar never moonwalks, legs swing with `sin(walkPhase)`, and the
  body bobs. A simple collision check clamps the avatar to the plot
  and blocks the office walls except through the south door gap
  (x −1..1, z = 7).
- **Clicking an employee:** a `Raycaster` on `pointerdown` tests the
  clickable person groups (each mesh carries `userData.employeeId`);
  a hit calls `onSelectEmployee(id)`, which the React shell turns
  into the chat panel.
- **Render loop:** `requestAnimationFrame`, `clock.getDelta()` capped
  at 0.05 s, traffic + CEO update, `controls.update()`, render.

## How the live office's technology differs

The live Virtual Office is a Muse Space, fullstack
(`bun-space-manifest-v1`) — not this template. Its public stack,
from its `package.json`, is: Bun 1.3.10, TypeScript, React 19.2.5,
Three.js ^0.187.0, Tailwind CSS 4.1.13, Drizzle ORM 0.45.2,
`@tanstack/react-query` 5.100.10, `zod` 4.4.3, `recharts` 2.15.3.

What that means, in plain words:

- **Same 3D idea, different runtime:** the live office also builds
  its scene from Three.js low-poly geometry in a React shell, but it
  runs inside Muse's Space runtime, with server actions instead of
  the placeholder functions in this template.
- **The brain is not in this template:** in the live office, one Muse
  model is invoked in turns per employee, using that employee's
  persona, SOP, memory, thread and task context. This template has
  no AI at all — `src/api/placeholders.ts` returns canned replies.
- **The data is not in this template:** the live office keeps
  employees, tasks, drafts, video packages, posts, approvals,
  documents, prospects and performance notes in server tables
  (Drizzle ORM). This template keeps state in plain TypeScript
  objects (`src/data/employees.ts`) and React state. There is no
  database file.
- **Posting is not in this template:** the live office hands approved
  drafts to the owner's own posting route (Nuelink, after approval).
  This template's `publishPost()` is deliberately blocked, and
  `.env.example` holds only placeholders.

## How to tune it

| Want to change… | Edit… |
|---|---|
| Employee names, roles, colours, catchphrases, desk positions | `src/data/employees.ts` (`EMPLOYEES`) |
| Mess beds (count, colours, positions) | `src/data/employees.ts` (`MESS_BEDS`) |
| Office / Mess / parking layout, roads, trees, traffic speed | `src/three/officeScene.ts` (`buildOffice`, `buildMess`, `buildParking`, `buildRoads`, `buildTraffic`) |
| CEO avatar look (procedural placeholder mascot) | `buildCeo()` in `src/three/officeScene.ts` — replace with your own mascot reference; no mascot image files are included |
| Chat replies, plan steps, posting | `src/api/placeholders.ts` — replace stubs with `fetch()` to your own API |
| Clock start time / speed | `src/App.tsx` (`useState(8 * 60 + 15)`, speed select) |
| Dock / panels / labels | `src/App.tsx`, `src/styles.css` (all UI labels are Bahasa Indonesia) |

Keep changes small and verify them the same way the skill demands:
run the app, look at the actual scene, and test movement and clicks
— do not claim a change works from code alone.

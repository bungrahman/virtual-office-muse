# Virtual Office — Template 3D (standalone)

A standalone, runnable template for a 3D Virtual Office, based on the
`virtual_office_core` skill in the parent repo. It recreates the *look*
of the reference office from its screenshot — isometric office + Mess +
parking + roads — with plain Three.js and a React UI shell.

This template is **visual + workflow only**. It is not Bos's live office,
not his data, and not his Muse brain. Read the placeholders section
before you expect it to think or post.

> There is no screenshot file in this template on purpose (no binary
> assets are committed). Run it and compare it with the reference
> screenshot: isometric view, dark-green ground, cream office floor
> centre-left, Mess with coloured beds on the right, parking and roads
> on the left.

## Run it

```bash
cd template
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Build a production bundle:

```bash
npm run build
npm run preview
```

Requirements: Node.js 20+ and npm. No Muse account, no server, and no
credentials are needed to run it.

## What you see

- **Isometric 3D scene:** office building centre-left with white/cream
  floor, desks with monitors and seated low-poly employees with name
  labels (Ahmad, Rizky, Siti, Fatimah, Bilal, Maryam), a meeting room
  with a long wooden table and blue chairs, an orange reception desk.
- **Mess building on the right:** beds with coloured blankets (red,
  pink, blue, purple, green, orange), a teal sofa, and a TV.
- **Parking on the left:** red, blue, white and black cars, motorcycles,
  an orange guard post with Ujang (Security).
- **Roads around the buildings:** grey asphalt, yellow dashed centre
  lines, a zebra crosswalk, Gojek riders and a car looping along the
  top road.
- **Simulation clock (top-left):** starts at `08:15 WIB (simulasi)`,
  with session text. Jeda / 1x / 2x / 4x / Hari controls top-right.
- **Bottom dock:** Tugas, Chat, Konten, Pipeline, Posting, Draft,
  Pengaturan, Detail Ahmad — and employee chips at the very bottom.
- **Left sidebar:** quick-access icons.

## What you can do in it

- **Orbit / pan / zoom** the camera with the mouse (drag to orbit,
  right-drag to pan, scroll to zoom). **Reset Kamera** returns to the
  isometric home view.
- **Mode Jelajah (CEO):** click it, then move the CEO avatar with
  **WASD**. Movement is camera-relative, the avatar's heading always
  matches its velocity (no moonwalk), and it bobs while walking.
  Click it again to leave Jelajah mode.
- **Click an employee** in the 3D scene (or an employee chip at the
  bottom) to open a chat panel for them.
- **Tugas → Gas Kerjakan:** opens the placeholder approval card
  (RENCANA → steps → OK Lanjut / Setuju). It advances through canned
  steps and then reports that publishing is blocked — it never posts.

## Placeholders — read this, it is honest

- **Employee reasoning:** `src/api/placeholders.ts` — `sendChat()`
  returns a canned reply. No AI employee is listening. Replace it
  with a call to your own backend / AI to get real replies.
- **Approval plan:** `createPlan()` returns canned steps. The card
  shows the workflow, it does not delegate to a real team.
- **Posting:** `publishPost()` is deliberately blocked. The template
  never posts anything. To wire a real posting route, gate it behind
  the owner's explicit approval (the Setuju button) and read the
  token from `.env` — never hard-code one.
- **Credentials:** `.env.example` contains only
  `NUELINK_API_KEY=YOUR_NUELINK_API_KEY_HERE` and
  `POSTING_TOKEN=YOUR_TOKEN_HERE`. There are no real values anywhere
  in this template.
- **Mascot:** the CEO avatar is a procedural placeholder (orange polo,
  black glasses, spiky black hair, built from boxes). No mascot image
  files are included. Drop in your own mascot reference — see
  `TECHNOLOGY.md` for where the avatar is built.
- **Data:** state lives in plain TypeScript objects in
  `src/data/employees.ts` and React state. There is no database, no
  `app.db`, and no Bos data.

## Tune it up

- **Change the team:** edit `src/data/employees.ts` — names, roles,
  colours, catchphrases, desk positions.
- **Change the layout:** edit `src/three/officeScene.ts` — floor
  sizes, desk/meeting/Mess/parking positions, road lengths, traffic
  speed (see `TECHNOLOGY.md`).
- **Change the workflow:** edit `src/api/placeholders.ts` and the
  approval card in `src/App.tsx`.

Contributions are welcome in the parent repo — see its
`CONTRIBUTING.md`. Anyone can use this template and tune it up.

## Technology

See [`TECHNOLOGY.md`](TECHNOLOGY.md) for the stack, how the 3D scene
works, and how the live office's technology differs from this template.

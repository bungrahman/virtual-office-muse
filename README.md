# virtual-office-muse

A Muse-native skill for building a 3D Virtual Office in Muse from scratch — for a content creator or a small content team.

This is **not** a copy, export, or clone of anyone's existing office. It is **not** a public link, a code dump, or a shared login. It is a skill: it tells *your* Muse how to build, run, and operate a Muse-only 3D office like the reference office, under *your* Muse account, with *your* niche, *your* employee names and roles, *your* brand assets, and *your* connected accounts.

No data, chat history, task, draft, post, document, prospect, credential, token, or API key from the reference office is carried over. Anything you have not supplied or connected yourself must be treated as missing, not borrowed.

## What the office does

- **First-run setup:** business niche, employee count, names, and roles. Role presets auto-fill job focus, trait, catchphrase, and skill pack.
- **AI employees who actually work:** a CEO / Creative Director who locks the plan and delegates, a Trend Researcher, a Scriptwriter, a Designer, an Infographic Video Editor, a Caption / Scheduler, and Security — each with their own persona, SOP, memory, and 1:1 chat thread.
- **Content production:** research → hook/script → visual → Remotion video package (1080x1920, 30fps) → caption/QA → posting queue. Story shape: Konflik → Kontras → Klimaks.
- **Approval first:** every brief stops at a RENCANA card until you tap Gas Kerjakan. Steps advance one approval at a time. Hold pauses only that chain. Format choices (text / image / video, objective, CTA, model, duration) are locked with tappable options before delegation starts.
- **3D world:** a Three.js low-poly office and Mess building, correct sit/stand/walk states, collision, Jelajah mode (WASD to walk, arrow keys for camera), proximity chats, visible 3D speech bubbles, surrounding roads with endpoint-looping traffic that yields to your driven car/motorcycle, and GoFood stops.
- **Posting, only after you approve:** drafts sit in a queue until you approve them, then they are handed to your own posting route.

Read the full skill for the complete spec, guardrails, server-action inventory, and verification rules:

- [`virtual_office_core/SKILL.md`](virtual_office_core/SKILL.md)

## Runnable 3D template

Want the office to look like the reference, not just work like it? There is a standalone, runnable template in [`template/`](template/) — Vite + React + TypeScript + Three.js, built fresh from the reference screenshot. It recreates the isometric office + Mess + parking + roads look, with WASD Jelajah, employee click-to-chat, and a placeholder RENCANA approval card. See [`template/README.md`](template/README.md) for how to run it and [`template/TECHNOLOGY.md`](template/TECHNOLOGY.md) for the technology behind it. No credentials are needed to run it; posting and AI reasoning are placeholders you fill in yourself.

## Lihat dulu — cuplikan kantornya

Rekaman layar kantor referensi di Mode Jelajah: Ahmad (CEO) jalan keliling Area Kerja, lalu nyetir mobil putih di jalan keliling kantor, Gojek lewat di zebra cross, dan panel detail karyawan + chat.

<video src="https://raw.githubusercontent.com/bungrahman/virtual-office-muse/main/docs/preview/jelajah-driving.mp4" controls width="100%"></video>

[▶ Tonton cuplikan Jelajah — nyetir keliling kantor (16 detik, MP4)](docs/preview/jelajah-driving.mp4)

| Area Kerja, close-up | Tampilan jauh seluruh plot | Panel detail karyawan |
| --- | --- | --- |
| ![Area Kerja, close-up](docs/preview/office-closeup.jpg) | ![Tampilan jauh seluruh plot](docs/preview/office-wide.jpg) | ![Panel detail karyawan](docs/preview/employee-detail.jpg) |

Cuplikan di atas adalah rekaman kantor referensi, bukan hasil render template — template di [`template/`](template/) adalah kode baru yang meniru tampilan dan alur kerjanya.

## Use it

1. Copy this repo's skill into your Muse skills folder, or paste the starter prompt below to your Muse.
2. Fill in your niche, employee names/roles, mascot reference, video model, and posting route.
3. Your Muse asks for anything still missing, then builds your office — and does not post anything before you approve it.

Starter prompt (also in [`examples/starter-prompt.md`](examples/starter-prompt.md)):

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

## Contributors welcome

**Everyone is welcome here.** Anyone can use this skill, tune it up, fix it, and make it better — see [`CONTRIBUTING.md`](CONTRIBUTING.md).

- Found a gap, a wrong step, or a better workflow? Open an issue or a pull request.
- Improved the 3D world spec, the approval chain, a persona SOP, or the starter prompt? Send it in.
- Small fixes count too: typos, clearer wording, better examples.

Please do not include credentials, tokens, API keys, passwords, private chat contents, or anyone's private data in an issue or a pull request. The skill is designed so none of that is ever needed.

## License

MIT — see [`LICENSE`](LICENSE). Use it, tune it up, and share what you build.

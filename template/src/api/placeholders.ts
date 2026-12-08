// PLACEHOLDER API — every function in this file is a STUB.
// In Bos's live office these actions run on a server (Muse Space
// server actions) and talk to the office brain + posting route.
// In this template they do NOTHING real: they log, wait a beat,
// and return a canned result, so you can see the workflow UI
// (RENCANA -> Gas Kerjakan -> step -> Setuju) without posting
// anything anywhere.
//
// To wire this template to a real backend, replace these functions
// with fetch() calls to your own API. Never paste a real token
// or API key here — read it from import.meta.env instead, and
// keep the real value in .env (see .env.example).

export interface ApprovalStep {
  title: string
  owner: string
  result: string
}

export interface PlanResult {
  planId: string
  steps: ApprovalStep[]
}

export async function createPlan(brief: string): Promise<PlanResult> {
  // PLACEHOLDER: no server, no AI reasoning, no posting.
  console.log('[placeholder] createPlan called with brief:', brief)
  await new Promise((r) => setTimeout(r, 300))
  return {
    planId: 'RENCANA-PLACEHOLDER-001',
    steps: [
      { title: 'Riset tren & angle', owner: 'Rizky', result: '[placeholder] 3 angle (isi sendiri)' },
      { title: 'Hook & skrip', owner: 'Siti', result: '[placeholder] skrip (isi sendiri)' },
      { title: 'Visual & cover', owner: 'Fatimah', result: '[placeholder] visual (isi sendiri)' },
      { title: 'Paket video 1080x1920', owner: 'Bilal', result: '[placeholder] paket Remotion (isi sendiri)' },
      { title: 'Caption & antrean posting', owner: 'Maryam', result: '[placeholder] caption (isi sendiri)' },
    ],
  }
}

export async function approveStep(planId: string, stepIndex: number): Promise<boolean> {
  // PLACEHOLDER: records nothing anywhere.
  console.log(`[placeholder] approveStep ${planId} step ${stepIndex}`)
  return true
}

export async function sendChat(employeeId: string, message: string): Promise<string> {
  // PLACEHOLDER: no AI employee is listening. Return a canned reply
  // so the chat panel visibly works; replace with your own backend.
  console.log(`[placeholder] chat to ${employeeId}:`, message)
  await new Promise((r) => setTimeout(r, 250))
  return '[placeholder] Ini balasan contoh — hubungkan backend / AI kamu sendiri di src/api/placeholders.ts untuk balasan sungguhan.'
}

export async function publishPost(caption: string): Promise<string> {
  // PLACEHOLDER: this template NEVER posts. If you wire a real
  // posting route, gate it behind the owner's explicit approval
  // (the Setuju button) and a real token from .env — never hard-code one.
  console.log('[placeholder] publishPost BLOCKED — template never posts:', caption)
  return 'DIBLOKIR (placeholder): template ini tidak pernah posting.'
}

import { useEffect, useMemo, useState } from 'react'
import OfficeCanvas from './components/OfficeCanvas'
import { EMPLOYEES } from './data/employees'
import {
  approveStep,
  createPlan,
  publishPost,
  sendChat,
  type PlanResult,
} from './api/placeholders'

type Panel = 'tugas' | 'chat' | 'konten' | 'pipeline' | 'posting' | 'draft' | 'pengaturan' | 'detail' | null

const DOCK: { id: Exclude<Panel, null>; label: string }[] = [
  { id: 'tugas', label: 'Tugas' },
  { id: 'chat', label: 'Chat' },
  { id: 'konten', label: 'Konten' },
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'posting', label: 'Posting' },
  { id: 'draft', label: 'Draft' },
  { id: 'pengaturan', label: 'Pengaturan' },
  { id: 'detail', label: 'Detail Ahmad' },
]

function fmtClock(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24
  const m = minutes % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string>('ahmad')
  const [panel, setPanel] = useState<Panel>(null)
  const [explore, setExplore] = useState(false)
  const [paused, setPaused] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [day, setDay] = useState(1)
  const [minutes, setMinutes] = useState(8 * 60 + 15) // 08:15, like the screenshot
  const [resetSignal, setResetSignal] = useState(0)
  const [focusId, setFocusId] = useState<string | null>(null)

  const [chatInput, setChatInput] = useState('')
  const [chatLog, setChatLog] = useState<{ from: string; text: string }[]>([])
  const [brief, setBrief] = useState('Buatkan 1 video pendek tentang muse.ai')
  const [plan, setPlan] = useState<PlanResult | null>(null)
  const [stepIdx, setStepIdx] = useState(0)
  const [held, setHeld] = useState(false)
  const [approvalMsg, setApprovalMsg] = useState('')

  const selected = useMemo(
    () => EMPLOYEES.find((e) => e.id === selectedId) ?? EMPLOYEES[0],
    [selectedId],
  )

  // Simulation clock: 1 sim-minute per real second, times the speed.
  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setMinutes((m) => m + speed), 1000)
    return () => clearInterval(t)
  }, [paused, speed])

  const pickEmployee = (id: string) => {
    setSelectedId(id)
    setFocusId(id)
    setPanel('chat')
  }

  const handleGas = async () => {
    const p = await createPlan(brief)
    setPlan(p)
    setStepIdx(0)
    setHeld(false)
    setApprovalMsg('RENCANA dibuat (placeholder). Tim diam sampai Bos tap Gas Kerjakan — ini sudah dikerjakan.')
  }

  const handleNext = async () => {
    if (!plan) return
    await approveStep(plan.planId, stepIdx)
    if (stepIdx < plan.steps.length - 1) {
      setStepIdx(stepIdx + 1)
    } else {
      const msg = await publishPost('Draft posting (placeholder)')
      setApprovalMsg(`Final review disetujui. ${msg}`)
    }
  }

  const handleSendChat = async () => {
    if (!chatInput.trim()) return
    const text = chatInput
    setChatInput('')
    setChatLog((l) => [...l, { from: 'Bos', text }])
    const reply = await sendChat(selected.id, text)
    setChatLog((l) => [...l, { from: selected.name, text: reply }])
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="avatar" title="Maskot placeholder — ganti dengan referensi maskot kamu sendiri">
          J
        </div>
        <h1>Virtual Office</h1>
        <span className="topbar-note">Template — bukan kantor live Bos</span>
      </header>

      <aside className="sidebar">
        {['Chat', 'Cari', 'Dokumen', 'Ide', 'Tugas', 'Tim', 'Tambah', 'Unduh'].map((label) => (
          <button key={label} className="side-btn" onClick={() => setPanel('chat')} title={label}>
            {label.slice(0, 1)}
          </button>
        ))}
      </aside>

      <main className="scene-area">
        <OfficeCanvas
          explore={explore}
          resetSignal={resetSignal}
          focusId={focusId}
          onSelectEmployee={pickEmployee}
        />

        <div className="clock-card">
          <strong>
            {fmtClock(minutes)} <span>WIB (simulasi)</span>
          </strong>
          <div>
            Hari {day} · Sesi Fokus I — riset tren &amp; skrip di meja masing-masing
          </div>
        </div>

        <div className="top-controls">
          <button onClick={() => setPaused((p) => !p)}>{paused ? '▶ Lanjut' : '⏸ Jeda'}</button>
          <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))} aria-label="Kecepatan simulasi">
            <option value={1}>1x</option>
            <option value={2}>2x</option>
            <option value={4}>4x</option>
          </select>
          <button
            onClick={() => {
              setDay((d) => d + 1)
              setMinutes(8 * 60)
            }}
          >
            ↻ Hari
          </button>
          <button onClick={() => setResetSignal((s) => s + 1)}>⟲ Reset Kamera</button>
          <button
            className={explore ? 'active' : ''}
            onClick={() => setExplore((e) => !e)}
          >
            ▶ Mode Jelajah (CEO)
          </button>
          {explore && <div className="explore-hint">Mode Jelajah aktif — WASD untuk jalan, klik karyawan untuk ngobrol.</div>}
        </div>

        {panel && (
          <section className="panel">
            <button className="panel-close" onClick={() => setPanel(null)}>
              ✕
            </button>
            {panel === 'chat' && (
              <div>
                <h2>Chat — {selected.name}</h2>
                <p className="muted">
                  {selected.role} · “{selected.catchphrase}”
                </p>
                <div className="chat-log">
                  {chatLog.length === 0 && (
                    <p className="muted">[placeholder] Ketik pesan di bawah. Balasan di template ini contoh saja, bukan AI sungguhan.</p>
                  )}
                  {chatLog.map((m, i) => (
                    <p key={i}>
                      <strong>{m.from}:</strong> {m.text}
                    </p>
                  ))}
                </div>
                <div className="row">
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && void handleSendChat()}
                    placeholder={`Tanya ${selected.name}…`}
                  />
                  <button onClick={() => void handleSendChat()}>Kirim</button>
                </div>
              </div>
            )}

            {panel === 'tugas' && (
              <div>
                <h2>RENCANA — kartu approval (placeholder)</h2>
                <p className="muted">
                  Alur di skill: brief berhenti di RENCANA sampai Bos tap Gas Kerjakan, lalu tiap langkah
                  butuh OK Lanjut. Template ini TIDAK posting apa pun.
                </p>
                {!plan ? (
                  <div>
                    <textarea value={brief} onChange={(e) => setBrief(e.target.value)} rows={3} />
                    <div className="row">
                      <button onClick={() => void handleGas()}>Gas Kerjakan</button>
                      <button onClick={() => setPanel(null)}>Batalkan Rantai</button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p>
                      <strong>Langkah {stepIdx + 1}/{plan.steps.length}:</strong> {plan.steps[stepIdx].title} —{' '}
                      {plan.steps[stepIdx].owner}
                    </p>
                    <p className="muted">{plan.steps[stepIdx].result}</p>
                    <p>{approvalMsg}</p>
                    <div className="row">
                      <button disabled={held} onClick={() => void handleNext()}>
                        OK Lanjut / Setuju
                      </button>
                      <button onClick={() => setHeld(true)}>Tahan Dulu</button>
                      {held && <button onClick={() => setHeld(false)}>Lanjutkan</button>}
                      <button
                        onClick={() => {
                          setPlan(null)
                          setApprovalMsg('')
                        }}
                      >
                        Batalkan Rantai
                      </button>
                    </div>
                    {held && <p className="muted">Rantai ditahan — hanya rantai ini yang jeda, hasil yang sudah disetujui tetap tersimpan (placeholder).</p>}
                  </div>
                )}
              </div>
            )}

            {panel !== 'chat' && panel !== 'tugas' && (
              <div>
                <h2>{DOCK.find((d) => d.id === panel)?.label ?? 'Panel'}</h2>
                <p className="muted">
                  [placeholder] Panel ini di template hanya penanda. Isi sungguhannya (konten, pipeline,
                  posting, draft, pengaturan, detail karyawan) ada di skill virtual_office_core dan di
                  kantor live — hubungkan backend kamu sendiri di src/api/placeholders.ts.
                </p>
              </div>
            )}
          </section>
        )}

        <div className="dock">
          {DOCK.map((d) => (
            <button
              key={d.id}
              className={panel === d.id ? 'active' : ''}
              onClick={() => setPanel(panel === d.id ? null : d.id)}
            >
              {d.label}
            </button>
          ))}
        </div>

        <div className="chips">
          {EMPLOYEES.map((e) => (
            <button
              key={e.id}
              className={selectedId === e.id ? 'active' : ''}
              onClick={() => pickEmployee(e.id)}
              style={{ ['--chip' as string]: e.color }}
            >
              <span className="dot" /> {e.name} · {e.role}
            </button>
          ))}
        </div>
      </main>
    </div>
  )
}

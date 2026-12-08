// PLACEHOLDER DATA — edit this file to make the office yours.
// These are the *roles* from the virtual_office_core skill, with
// sample names. Replace the names, colours and catchphrases with
// your own team. Nothing here is Bos's live data.

export interface Employee {
  id: string
  name: string
  role: string
  catchphrase: string
  color: string // chip + avatar accent colour
  shirt: string // 3D avatar shirt colour (hex)
  /** Desk position in the office, in scene units. */
  desk: [number, number]
  /** Facing direction (radians) while seated at the desk. */
  facing: number
}

export const EMPLOYEES: Employee[] = [
  {
    id: 'ahmad',
    name: 'Ahmad',
    role: 'CEO / Creative Director',
    catchphrase: 'Gas, kita kunci angle-nya.',
    color: '#d9a521',
    shirt: '#e8a33d',
    desk: [2.5, -6.5],
    facing: Math.PI,
  },
  {
    id: 'rizky',
    name: 'Rizky',
    role: 'Trend Researcher',
    catchphrase: 'Ada sinyal tren nih.',
    color: '#e5484d',
    shirt: '#e5484d',
    desk: [-2.5, -3.5],
    facing: Math.PI / 2,
  },
  {
    id: 'siti',
    name: 'Siti',
    role: 'Scriptwriter',
    catchphrase: 'Hook-nya kita tajamkan.',
    color: '#2f6fed',
    shirt: '#2f6fed',
    desk: [0.5, -3.5],
    facing: Math.PI / 2,
  },
  {
    id: 'fatimah',
    name: 'Fatimah',
    role: 'Designer',
    catchphrase: 'Visualnya harus kebaca sekali lihat.',
    color: '#8e4ec6',
    shirt: '#8e4ec6',
    desk: [3.5, -1.5],
    facing: Math.PI / 2,
  },
  {
    id: 'bilal',
    name: 'Bilal',
    role: 'Infographic Video Editor',
    catchphrase: 'Urutannya kita bikin ngalir.',
    color: '#e93d82',
    shirt: '#e93d82',
    desk: [-2.5, 0.5],
    facing: Math.PI / 2,
  },
  {
    id: 'maryam',
    name: 'Maryam',
    role: 'Caption / Scheduler',
    catchphrase: 'Antreannya gwa rapikan.',
    color: '#12a150',
    shirt: '#12a150',
    desk: [0.5, 0.5],
    facing: Math.PI / 2,
  },
  {
    id: 'ujang',
    name: 'Ujang',
    role: 'Security',
    catchphrase: 'Parkiran aman, Bos.',
    color: '#f76b15',
    shirt: '#2f3a45',
    desk: [-11, 4.5], // guard post, near the parking area — not a desk
    facing: 0,
  },
]

export const CEO_ID = 'ahmad'

/** Beds in the Mess building (right side of the screenshot). */
export const MESS_BEDS: { label: string; color: string; pos: [number, number] }[] = [
  { label: 'Kasur 1', color: '#e5484d', pos: [16, -4] },
  { label: 'Kasur 2', color: '#e93d82', pos: [19, -4] },
  { label: 'Kasur 3', color: '#2f6fed', pos: [16, 1] },
  { label: 'Kasur 4', color: '#8e4ec6', pos: [19, 1] },
  { label: 'Kasur 5', color: '#12a150', pos: [16, 6] },
  { label: 'Kasur 6', color: '#f76b15', pos: [19, 6] },
]

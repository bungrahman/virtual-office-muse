import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { EMPLOYEES, MESS_BEDS } from '../data/employees'

// ---------------------------------------------------------------------------
// Fresh code, written for this template. It recreates the *look* of Bos's
// screenshot (isometric office + Mess + parking + roads) with plain
// Three.js BoxGeometry / CylinderGeometry / SphereGeometry characters
// and furniture. It is NOT copied from the live office.
// ---------------------------------------------------------------------------

export interface SceneCallbacks {
  onSelectEmployee: (id: string) => void
}

const GROUND_GREEN = 0x36473a
const ROAD_GREY = 0x5a5f66
const FLOOR_CREAM = 0xf5efe3
const WOOD = 0xa06a35
const WOOD_LIGHT = 0xb07a45

function box(
  w: number,
  h: number,
  d: number,
  color: number,
  x = 0,
  y = 0,
  z = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color, roughness: 0.85 }),
  )
  mesh.position.set(x, y, z)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

function makeLabel(text: string): THREE.Sprite {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 64
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = 'rgba(20,20,20,0.85)'
  ctx.beginPath()
  ctx.roundRect(28, 8, 200, 40, 12)
  ctx.fill()
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 24px sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, 128, 29)
  const tex = new THREE.CanvasTexture(canvas)
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }),
  )
  sprite.scale.set(2.4, 0.6, 1)
  return sprite
}

/** A low-poly seated/standing person built from boxes. */
function makePerson(shirt: number, opts: { glasses?: boolean; hijab?: boolean } = {}): THREE.Group {
  const g = new THREE.Group()
  const torso = box(0.55, 0.6, 0.32, shirt, 0, 0.75, 0)
  const head = box(0.38, 0.38, 0.36, 0xf0c8a0, 0, 1.25, 0)
  const hair = box(0.4, 0.14, 0.38, 0x1a1a1a, 0, 1.48, 0)
  g.add(torso, head, hair)
  if (opts.glasses) {
    g.add(box(0.42, 0.07, 0.05, 0x111111, 0, 1.28, 0.19))
  }
  if (opts.hijab) {
    // A coloured head covering, matching the screenshot's Muslim staff.
    g.add(box(0.44, 0.5, 0.42, 0x7a5c9e, 0, 1.28, 0))
  }
  const legL = box(0.2, 0.45, 0.22, 0x2f3a45, -0.14, 0.22, 0)
  const legR = box(0.2, 0.45, 0.22, 0x2f3a45, 0.14, 0.22, 0)
  legL.name = 'legL'
  legR.name = 'legR'
  g.add(legL, legR)
  return g
}

function makeDesk(x: number, z: number, facing: number): THREE.Group {
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = facing
  g.add(box(1.7, 0.08, 0.95, WOOD_LIGHT, 0, 0.72, 0))
  g.add(box(0.08, 0.7, 0.08, 0x8a5a2b, -0.75, 0.36, -0.4))
  g.add(box(0.08, 0.7, 0.08, 0x8a5a2b, 0.75, 0.36, -0.4))
  g.add(box(0.08, 0.7, 0.08, 0x8a5a2b, -0.75, 0.36, 0.4))
  g.add(box(0.08, 0.7, 0.08, 0x8a5a2b, 0.75, 0.36, 0.4))
  // Monitor (dark screen facing the seated employee).
  g.add(box(0.7, 0.45, 0.05, 0x222831, 0, 1.0, -0.25))
  g.add(box(0.5, 0.32, 0.02, 0x9fd8ff, 0, 1.0, -0.22))
  // Chair, on the employee side of the desk.
  g.add(box(0.5, 0.08, 0.5, 0x3a5a7a, 0, 0.45, 0.85))
  g.add(box(0.5, 0.6, 0.08, 0x3a5a7a, 0, 0.8, 1.1))
  return g
}

function makeCar(color: number): THREE.Group {
  const g = new THREE.Group()
  g.add(box(1.7, 0.5, 3.2, color, 0, 0.45, 0))
  g.add(box(1.5, 0.45, 1.6, 0x222831, 0, 0.9, -0.2))
  const wheelGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.2, 12)
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111 })
  for (const [wx, wz] of [[-0.85, 1.0], [0.85, 1.0], [-0.85, -1.0], [0.85, -1.0]] as const) {
    const w = new THREE.Mesh(wheelGeo, wheelMat)
    w.rotation.z = Math.PI / 2
    w.position.set(wx, 0.28, wz)
    g.add(w)
  }
  return g
}

function makeMotorcycle(color: number): THREE.Group {
  const g = new THREE.Group()
  g.add(box(0.25, 0.25, 1.5, color, 0, 0.45, 0))
  g.add(box(0.2, 0.5, 0.4, 0x222831, 0, 0.7, -0.2))
  const wheelGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.12, 12)
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111 })
  for (const wz of [0.6, -0.6]) {
    const w = new THREE.Mesh(wheelGeo, wheelMat)
    w.rotation.z = Math.PI / 2
    w.position.set(0, 0.28, wz)
    g.add(w)
  }
  return g
}

function makeTree(x: number, z: number): THREE.Group {
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.16, 0.9, 8),
    new THREE.MeshStandardMaterial({ color: 0x7a5230 }),
  )
  trunk.position.y = 0.45
  const leaves = new THREE.Mesh(
    new THREE.SphereGeometry(0.65, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0x4caf50, roughness: 0.9 }),
  )
  leaves.position.y = 1.35
  leaves.castShadow = true
  g.add(trunk, leaves)
  return g
}

interface TrafficVehicle {
  group: THREE.Group
  speed: number
  axis: 'x' | 'z'
  min: number
  max: number
}

export class OfficeScene {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera: THREE.PerspectiveCamera
  private controls: OrbitControls
  private clock = new THREE.Clock()
  private raf = 0
  private disposed = false
  private keys = new Set<string>()
  private explore = false
  private ceo: THREE.Group
  private ceoHeading = 0
  private walkPhase = 0
  private traffic: TrafficVehicle[] = []
  private raycaster = new THREE.Raycaster()
  private pointer = new THREE.Vector2()
  private clickTargets: THREE.Object3D[] = []
  // Zoomed-out default from the second (08:47) screenshot: the whole
  // plot fits in frame, not just the office.
  private homeCamPos = new THREE.Vector3(30, 34, 30)
  private homeTarget = new THREE.Vector3(4, 0, 0)

  constructor(container: HTMLElement, private cb: SceneCallbacks) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    container.appendChild(this.renderer.domElement)

    this.scene.background = new THREE.Color(0x2e3d33)
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 300)
    this.camera.position.copy(this.homeCamPos)
    this.controls = new OrbitControls(this.camera, this.renderer.domElement)
    this.controls.target.copy(this.homeTarget)
    this.controls.enableDamping = true
    this.controls.maxPolarAngle = Math.PI / 2.4
    this.controls.minDistance = 8
    this.controls.maxDistance = 90

    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x3a4a3f, 1.1))
    const sun = new THREE.DirectionalLight(0xfff2d9, 1.6)
    sun.position.set(18, 28, 10)
    sun.castShadow = true
    sun.shadow.mapSize.set(2048, 2048)
    sun.shadow.camera.left = -45
    sun.shadow.camera.right = 45
    sun.shadow.camera.top = 45
    sun.shadow.camera.bottom = -45
    this.scene.add(sun)

    this.buildWorld()
    this.ceo = this.buildCeo()
    this.scene.add(this.ceo)

    this.resize()
    window.addEventListener('resize', this.resize)
    window.addEventListener('keydown', this.onKeyDown)
    window.addEventListener('keyup', this.onKeyUp)
    this.renderer.domElement.addEventListener('pointerdown', this.onPointerDown)
    this.animate()
  }

  // -- public controls used by the React shell ------------------------------

  setExplore(on: boolean) {
    this.explore = on
    this.controls.enabled = !on
    if (on) {
      // Follow the CEO: camera drops closer, behind the avatar.
      this.camera.position.set(this.ceo.position.x + 6, 8, this.ceo.position.z + 8)
      this.controls.target.copy(this.ceo.position)
    } else {
      this.resetCamera()
    }
  }

  resetCamera() {
    this.camera.position.copy(this.homeCamPos)
    this.controls.target.copy(this.homeTarget)
    this.controls.update()
  }

  focusEmployee(id: string) {
    const emp = EMPLOYEES.find((e) => e.id === id)
    if (!emp) return
    const target = new THREE.Vector3(emp.desk[0], 0, emp.desk[1])
    this.controls.target.copy(target)
    this.camera.position.set(target.x + 8, 10, target.z + 8)
    this.controls.update()
  }

  dispose() {
    this.disposed = true
    cancelAnimationFrame(this.raf)
    window.removeEventListener('resize', this.resize)
    window.removeEventListener('keydown', this.onKeyDown)
    window.removeEventListener('keyup', this.onKeyUp)
    this.renderer.domElement.removeEventListener('pointerdown', this.onPointerDown)
    this.controls.dispose()
    this.renderer.dispose()
  }

  // -- world ----------------------------------------------------------------

  private buildWorld() {
    const s = this.scene

    // Dark-green ground, widened so the whole plot fits (second screenshot).
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(140, 100),
      new THREE.MeshStandardMaterial({ color: GROUND_GREEN, roughness: 1 }),
    )
    ground.rotation.x = -Math.PI / 2
    ground.receiveShadow = true
    s.add(ground)

    this.buildRoads()
    this.buildOffice()
    this.buildMess()
    this.buildParking()
    this.buildTraffic()

    // Trees scattered around the plot, like the screenshot.
    for (const [x, z] of [[-7, -9], [11, -8], [11, 9], [-8, 9], [26, -8], [26, 9], [-19, -9]] as const) {
      s.add(makeTree(x, z))
    }
  }

  private buildRoads() {
    const s = this.scene
    const roadMat = new THREE.MeshStandardMaterial({ color: ROAD_GREY, roughness: 1 })
    // Horizontal road across the top of the plot.
    const roadH = new THREE.Mesh(new THREE.PlaneGeometry(62, 4.2), roadMat)
    roadH.rotation.x = -Math.PI / 2
    roadH.position.set(4, 0.01, -12)
    roadH.receiveShadow = true
    s.add(roadH)
    // Vertical road down the left side.
    const roadV = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 38), roadMat)
    roadV.rotation.x = -Math.PI / 2
    roadV.position.set(-18, 0.01, 2)
    roadV.receiveShadow = true
    s.add(roadV)
    // Vertical road down the right side (second screenshot: full loop).
    const roadR = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 38), roadMat)
    roadR.rotation.x = -Math.PI / 2
    roadR.position.set(28, 0.01, 2)
    roadR.receiveShadow = true
    s.add(roadR)
    // Horizontal road across the bottom of the plot (full loop).
    const roadB = new THREE.Mesh(new THREE.PlaneGeometry(50, 4.2), roadMat)
    roadB.rotation.x = -Math.PI / 2
    roadB.position.set(5, 0.01, 14)
    roadB.receiveShadow = true
    s.add(roadB)

    // Yellow dashed centre lines (InstancedMesh, as in TECHNOLOGY.md).
    const dashGeo = new THREE.BoxGeometry(1.1, 0.02, 0.18)
    const dashMat = new THREE.MeshStandardMaterial({ color: 0xf2c531 })
    const dashes = new THREE.InstancedMesh(dashGeo, dashMat, 80)
    const m = new THREE.Matrix4()
    let i = 0
    for (let x = -26; x <= 32; x += 3) {
      if (i >= 80) break
      m.makeRotationY(0)
      m.setPosition(x, 0.03, -12)
      dashes.setMatrixAt(i++, m)
    }
    for (let x = -18; x <= 28; x += 3) {
      if (i >= 80) break
      m.makeRotationY(0)
      m.setPosition(x, 0.03, 14)
      dashes.setMatrixAt(i++, m)
    }
    for (let z = -14; z <= 16; z += 3) {
      if (i >= 80) break
      m.makeRotationY(Math.PI / 2)
      m.setPosition(-18, 0.03, z)
      dashes.setMatrixAt(i++, m)
    }
    for (let z = -14; z <= 16; z += 3) {
      if (i >= 80) break
      m.makeRotationY(Math.PI / 2)
      m.setPosition(28, 0.03, z)
      dashes.setMatrixAt(i++, m)
    }
    dashes.count = i
    s.add(dashes)

    // Zebra crosswalk on the vertical road, near the parking entrance.
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0xffffff })
    for (let k = 0; k < 6; k++) {
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.45), stripeMat)
      stripe.rotation.x = -Math.PI / 2
      stripe.position.set(-18, 0.03, -5 + k * 0.8)
      s.add(stripe)
    }
    // X crosswalk marking at the bottom intersection (second screenshot).
    for (let k = 0; k < 6; k++) {
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.45), stripeMat)
      stripe.rotation.x = -Math.PI / 2
      stripe.position.set(5 + k * 0.8 - 2, 0.03, 14)
      s.add(stripe)
    }
  }

  private buildOffice() {
    const s = this.scene
    // Cream office floor, centre-left — the main building.
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 16),
      new THREE.MeshStandardMaterial({ color: FLOOR_CREAM, roughness: 0.95 }),
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.set(0, 0.02, -1)
    floor.receiveShadow = true
    s.add(floor)

    // Low walls with a door gap on the south side (x -1..1, z = 7).
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xe8e0cf })
    const wall = (w: number, d: number, x: number, z: number) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.9, d), wallMat)
      mesh.position.set(x, 0.45, z)
      mesh.castShadow = true
      s.add(mesh)
    }
    wall(18, 0.3, 0, -9) // north
    wall(0.3, 16, -9, -1) // west
    wall(0.3, 16, 9, -1) // east
    wall(8, 0.3, -5, 7) // south, west of the door
    wall(8, 0.3, 5, 7) // south, east of the door

    // Desks + seated employees (all except Ujang, who is at the guard post).
    for (const emp of EMPLOYEES) {
      if (emp.id === 'ujang') continue
      s.add(makeDesk(emp.desk[0], emp.desk[1], emp.facing))
      const person = makePerson(new THREE.Color(emp.shirt).getHex(), {
        glasses: emp.id === 'ahmad',
        hijab: emp.id === 'siti' || emp.id === 'fatimah' || emp.id === 'maryam',
      })
      // Sit just behind the desk, facing the monitor.
      const rad = emp.facing
      person.position.set(
        emp.desk[0] - Math.sin(rad) * 1.15,
        0,
        emp.desk[1] - Math.cos(rad) * 1.15,
      )
      person.rotation.y = rad + Math.PI
      person.traverse((o) => {
        o.userData.employeeId = emp.id
      })
      const label = makeLabel(emp.name)
      label.position.y = 2.1
      person.add(label)
      s.add(person)
      this.clickTargets.push(person)
    }

    // Meeting room, north-east corner: long wooden table + blue chairs.
    const table = box(4.6, 0.15, 1.7, WOOD, 5.5, 0.75, -6.5)
    s.add(table)
    s.add(box(0.15, 0.7, 0.15, 0x8a5a2b, 3.6, 0.35, -7.1))
    s.add(box(0.15, 0.7, 0.15, 0x8a5a2b, 7.4, 0.35, -7.1))
    for (let k = 0; k < 4; k++) {
      const x = 3.9 + k * 1.1
      s.add(box(0.55, 0.08, 0.55, 0x2f5f9e, x, 0.45, -7.9))
      s.add(box(0.55, 0.6, 0.08, 0x2f5f9e, x, 0.8, -8.15))
      s.add(box(0.55, 0.08, 0.55, 0x2f5f9e, x, 0.45, -5.1))
      s.add(box(0.55, 0.6, 0.08, 0x2f5f9e, x, 0.8, -4.85))
    }
    // Dark filing cabinets beside the meeting table.
    for (let k = 0; k < 3; k++) {
      s.add(box(0.7, 1.6, 0.5, 0x2b2f36, 8.0, 0.8, -5.4 + k * 0.65))
    }

    // Orange reception desk near the south door.
    s.add(box(2.4, 1.0, 0.7, 0xe67e22, 0, 0.5, 5.2))
  }

  private buildMess() {
    const s = this.scene
    // Mess building on the right, cream floor.
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 16),
      new THREE.MeshStandardMaterial({ color: 0xf5efe3, roughness: 0.95 }),
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.set(17, 0.02, 1)
    floor.receiveShadow = true
    s.add(floor)

    // Beds with coloured blankets, as in the screenshot.
    for (const bed of MESS_BEDS) {
      const g = new THREE.Group()
      g.position.set(bed.pos[0], 0, bed.pos[1])
      g.add(box(1.2, 0.25, 2.2, 0x8a5a2b, 0, 0.15, 0))
      g.add(box(1.1, 0.18, 2.1, 0xffffff, 0, 0.35, 0))
      g.add(box(1.1, 0.1, 1.2, new THREE.Color(bed.color).getHex(), 0, 0.45, 0.4))
      g.add(box(1.0, 0.15, 0.4, 0xffffff, 0, 0.45, -0.85))
      s.add(g)
    }
    // Large flat tan/orange roof area over the south-east part of the
    // Mess (second screenshot, zoomed-out view).
    s.add(box(6.5, 0.12, 5.5, 0xd9a05b, 20, 0.08, 6.5))
    // Teal sofa + TV in the Mess lounge.
    s.add(box(2.2, 0.5, 0.9, 0x2a7f6f, 13.5, 0.45, 6))
    s.add(box(2.2, 0.7, 0.25, 0x2a7f6f, 13.5, 0.9, 6.4))
    const tv = box(1.8, 1.1, 0.08, 0x222831, 17, 1.0, 6.5)
    s.add(tv)
    s.add(box(1.6, 0.9, 0.02, 0x9fd8ff, 17, 1.0, 6.45))
    s.add(box(1.4, 0.4, 0.8, WOOD_LIGHT, 15, 0.2, 5))
  }

  private buildParking() {
    const s = this.scene
    // Asphalt parking area on the left.
    const lot = new THREE.Mesh(
      new THREE.PlaneGeometry(9, 13),
      new THREE.MeshStandardMaterial({ color: 0x4a4f55, roughness: 1 }),
    )
    lot.rotation.x = -Math.PI / 2
    lot.position.set(-13, 0.015, 2)
    lot.receiveShadow = true
    s.add(lot)

    const cars: [number, number, number, number][] = [
      [-14.5, -1, 0xe5484d, 0],
      [-14.5, 2.2, 0x2f6fed, 0],
      [-14.5, 5.4, 0xf2f2f2, 0],
      [-11.5, 7.5, 0x222831, Math.PI / 2],
    ]
    for (const [x, z, color, rot] of cars) {
      const car = makeCar(color)
      car.position.set(x, 0, z)
      car.rotation.y = rot
      s.add(car)
    }
    for (const [x, z] of [[-11, -0.5], [-11, 1.2], [-11, 2.9]] as const) {
      const bike = makeMotorcycle(0xf76b15)
      bike.position.set(x, 0, z)
      bike.rotation.y = Math.PI / 2
      s.add(bike)
    }

    // Guard post (orange desk) with Ujang standing beside it.
    s.add(box(1.6, 1.0, 0.8, 0xe67e22, -11, 0.5, 4.5))
    s.add(box(2.0, 0.08, 1.2, 0xd35400, -11, 1.6, 4.5))
    const ujang = makePerson(0x2f3a45)
    ujang.position.set(-11, 0, 5.8)
    ujang.traverse((o) => {
      o.userData.employeeId = 'ujang'
    })
    const label = makeLabel('Ujang')
    label.position.y = 2.1
    ujang.add(label)
    s.add(ujang)
    this.clickTargets.push(ujang)
  }

  private buildTraffic() {
    // Gojek riders (green) + a white car, looping along the top road.
    const mkRider = () => {
      const g = new THREE.Group()
      const bike = makeMotorcycle(0x12a150)
      g.add(bike)
      const rider = makePerson(0x12a150)
      rider.scale.setScalar(0.9)
      rider.position.y = 0.35
      g.add(rider)
      return g
    }
    const r1 = mkRider()
    r1.position.set(-24, 0, -12)
    const r2 = mkRider()
    r2.position.set(10, 0, -10.6)
    r2.rotation.y = Math.PI
    const car = makeCar(0xf2f2f2)
    car.position.set(20, 0, -13.4)
    car.rotation.y = Math.PI / 2
    // White car on the right-side road (second screenshot), travelling
    // along z with endpoint looping.
    const carR = makeCar(0xf2f2f2)
    carR.position.set(28, 0, -8)
    // Gojek rider at the bottom-centre intersection (second screenshot).
    const r3 = mkRider()
    r3.position.set(-8, 0, 14)
    this.scene.add(r1, r2, car, carR, r3)
    this.traffic = [
      { group: r1, speed: 3.2, axis: 'x', min: -26, max: 32 },
      { group: r2, speed: -2.6, axis: 'x', min: -26, max: 32 },
      { group: car, speed: -4, axis: 'x', min: -26, max: 32 },
      { group: carR, speed: 3.5, axis: 'z', min: -14, max: 16 },
      { group: r3, speed: 3.0, axis: 'x', min: -18, max: 28 },
    ]
  }

  private buildCeo(): THREE.Group {
    // The movable CEO avatar (Ahmad) for Mode Jelajah.
    // Procedural placeholder mascot: orange polo, black glasses,
    // spiky black hair — drop in your own mascot reference instead.
    const ceo = makePerson(0xe8a33d, { glasses: true })
    ceo.position.set(0, 0, 5.5)
    const label = makeLabel('Ahmad · CEO')
    label.position.y = 2.1
    ceo.add(label)
    ceo.traverse((o) => {
      o.userData.employeeId = 'ahmad'
    })
    this.clickTargets.push(ceo)
    return ceo
  }

  // -- input ----------------------------------------------------------------

  private onKeyDown = (e: KeyboardEvent) => {
    this.keys.add(e.key.toLowerCase())
  }

  private onKeyUp = (e: KeyboardEvent) => {
    this.keys.delete(e.key.toLowerCase())
  }

  private onPointerDown = (e: PointerEvent) => {
    const rect = this.renderer.domElement.getBoundingClientRect()
    this.pointer.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1,
    )
    this.raycaster.setFromCamera(this.pointer, this.camera)
    const hits = this.raycaster.intersectObjects(this.clickTargets, true)
    if (hits.length > 0) {
      const id = hits[0].object.userData.employeeId as string | undefined
      if (id) this.cb.onSelectEmployee(id)
    }
  }

  private resize = () => {
    const parent = this.renderer.domElement.parentElement
    if (!parent) return
    const w = parent.clientWidth || 800
    const h = parent.clientHeight || 600
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(w, h)
  }

  // -- loop -----------------------------------------------------------------

  private animate = () => {
    if (this.disposed) return
    this.raf = requestAnimationFrame(this.animate)
    const dt = Math.min(this.clock.getDelta(), 0.05)
    const t = this.clock.elapsedTime

    // Traffic: endpoint looping — leave at one end, respawn at the other.
    for (const v of this.traffic) {
      if (v.axis === 'z') {
        v.group.position.z += v.speed * dt
        if (v.speed > 0 && v.group.position.z > v.max) v.group.position.z = v.min
        if (v.speed < 0 && v.group.position.z < v.min) v.group.position.z = v.max
      } else {
        v.group.position.x += v.speed * dt
        if (v.speed > 0 && v.group.position.x > v.max) v.group.position.x = v.min
        if (v.speed < 0 && v.group.position.x < v.min) v.group.position.x = v.max
      }
    }

    // CEO movement in Jelajah mode (WASD, camera-relative, no moonwalk:
    // heading always matches the actual velocity direction).
    if (this.explore) {
      const forward = new THREE.Vector3()
      this.camera.getWorldDirection(forward)
      forward.y = 0
      forward.normalize()
      const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).negate()
      const move = new THREE.Vector3()
      if (this.keys.has('w')) move.add(forward)
      if (this.keys.has('s')) move.sub(forward)
      if (this.keys.has('d')) move.add(right)
      if (this.keys.has('a')) move.sub(right)
      if (move.lengthSq() > 0) {
        move.normalize()
        const speed = 5
        const next = this.ceo.position.clone().addScaledVector(move, speed * dt)
        // Simple collision: stay on the plot, out of the Mess/office
        // walls except through the office south door (x -1..1, z = 7).
        next.x = THREE.MathUtils.clamp(next.x, -20, 26)
        next.z = THREE.MathUtils.clamp(next.z, -14, 12)
        const inOfficeWall =
          (Math.abs(next.z - 7) < 0.6 && next.x > -9 && next.x < 9 && Math.abs(next.x) > 1) ||
          (Math.abs(next.z + 9) < 0.6 && next.x > -9 && next.x < 9)
        if (!inOfficeWall) this.ceo.position.copy(next)
        this.ceoHeading = Math.atan2(move.x, move.z)
        this.walkPhase += dt * 10
      }
      this.ceo.rotation.y = this.ceoHeading
      const bob = Math.abs(Math.sin(this.walkPhase)) * 0.07
      this.ceo.position.y = bob
      const legL = this.ceo.getObjectByName('legL')
      const legR = this.ceo.getObjectByName('legR')
      if (legL && legR) {
        legL.rotation.x = Math.sin(this.walkPhase) * 0.5
        legR.rotation.x = -Math.sin(this.walkPhase) * 0.5
      }
      // Camera follows the CEO.
      const target = this.ceo.position.clone()
      this.controls.target.lerp(target, 0.1)
      this.camera.position.lerp(
        new THREE.Vector3(target.x + 6, 8, target.z + 8),
        0.08,
      )
      this.camera.lookAt(target)
    }

    // Gentle idle bob for seated staff, so the scene feels alive.
    void t
    this.controls.update()
    this.renderer.render(this.scene, this.camera)
  }
}

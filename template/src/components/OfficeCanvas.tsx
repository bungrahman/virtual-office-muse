import { useEffect, useRef } from 'react'
import { OfficeScene } from '../three/officeScene'

interface Props {
  explore: boolean
  resetSignal: number
  focusId: string | null
  onSelectEmployee: (id: string) => void
}

export default function OfficeCanvas({ explore, resetSignal, focusId, onSelectEmployee }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<OfficeScene | null>(null)
  const cbRef = useRef(onSelectEmployee)
  cbRef.current = onSelectEmployee

  useEffect(() => {
    if (!containerRef.current) return
    const scene = new OfficeScene(containerRef.current, {
      onSelectEmployee: (id) => cbRef.current(id),
    })
    sceneRef.current = scene
    return () => {
      scene.dispose()
      sceneRef.current = null
      if (containerRef.current) containerRef.current.innerHTML = ''
    }
  }, [])

  useEffect(() => {
    sceneRef.current?.setExplore(explore)
  }, [explore])

  useEffect(() => {
    if (resetSignal > 0) sceneRef.current?.resetCamera()
  }, [resetSignal])

  useEffect(() => {
    if (focusId) sceneRef.current?.focusEmployee(focusId)
  }, [focusId])

  return <div ref={containerRef} className="canvas-wrap" aria-label="Scene 3D Kantor Virtual" />
}

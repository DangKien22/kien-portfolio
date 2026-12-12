import { useRef } from 'react'
import { useThreePacketScene } from '../../hooks/useThreePacketScene'

export interface PacketScenePoint {
  x: number
  y: number
}

interface ThreePacketSceneProps {
  enabled: boolean
  aim: PacketScenePoint
  packets: PacketScenePoint[]
  caught: number[]
  onModeChange: (mode: 'webgl' | 'fallback') => void
}

export default function ThreePacketScene({ enabled, aim, packets, caught, onModeChange }: ThreePacketSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  useThreePacketScene(hostRef, { enabled, aim, packets, caught, onModeChange })

  return (
    <div ref={hostRef} className="packet-scene" aria-hidden="true">
      <div className="packet-scene-fallback">
        <span className="packet-fallback-orbit" />
        <span className="packet-fallback-orbit packet-fallback-orbit-inner" />
        {packets.map((point, index) => (
          <span
            className={`packet-fallback-cube${caught.includes(index) ? ' is-caught' : ''}`}
            style={{ left: `${point.x * 100}%`, top: `${point.y * 100}%` }}
            key={index}
          />
        ))}
        <span className="packet-fallback-catcher" style={{ left: `${aim.x * 100}%`, top: `${aim.y * 100}%` }} />
      </div>
    </div>
  )
}
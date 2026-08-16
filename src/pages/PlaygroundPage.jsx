import { useMemo, useRef, useState } from 'react'
import SiteLayout from '../components/Layout.jsx'
import { PLAYGROUND_GAP, PLAYGROUND_IMG_W, PLAYGROUND_OFFSETS, PLAYGROUND_ROWS } from '../data.js'

/* Rotations alternate around the collage, like the original site */
const ROT_A = [-2, 1, -2, 2, -2, 2, -2, 2, 1, -2, 2, -2, 1, -2, 2, -2, 1, 1, -2, -3.68, 1, -2, 1, -2, 1, -2, 2, 1, 1, -2, 2, -1, 1]
const ROT_B = [2, -1, 2, -2, 2, -2, 2, -2, -1, 2, -2, 2, -1, 2, -2, 2, -1, -1, 2, 3.68, -1, 2, -1, 2, -1, 2, -2, -1, -1, 2, -2, 1, -1]

export default function PlaygroundPage() {
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const drag = useRef(null)

  /* Build the collage layout from the original's row data */
  const tiles = useMemo(() => {
    const items = []
    let y = 80
    PLAYGROUND_ROWS.forEach((heights, row) => {
      let x = PLAYGROUND_OFFSETS[row]
      heights.forEach((h, i) => {
        items.push({ src: `assets/playground/${items.length + 1}.png`, w: PLAYGROUND_IMG_W, h, x, y })
        x += PLAYGROUND_IMG_W + PLAYGROUND_GAP
      })
      y += Math.max(...heights) + PLAYGROUND_GAP
    })
    return items
  }, [])

  const totalW = PLAYGROUND_IMG_W * 7 + PLAYGROUND_GAP * 6 + 450
  const totalH = tiles.length ? Math.max(...tiles.map((t) => t.y + t.h)) + 80 : 1000

  const onPointerDown = (e) => {
    drag.current = { sx: e.clientX, sy: e.clientY, px: pan.x, py: pan.y }
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const onPointerMove = (e) => {
    if (!drag.current) return
    const d = drag.current
    setPan({ x: d.px + e.clientX - d.sx, y: d.py + e.clientY - d.sy })
  }
  const onPointerUp = () => { drag.current = null }

  const onKeyDown = (e) => {
    const step = e.shiftKey ? 120 : 24
    const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key]
    if (!delta) return
    e.preventDefault()
    setPan((p) => ({ x: p.x + delta[0], y: p.y + delta[1] }))
  }

  return (
    <SiteLayout showBack>
      <div
        className="relative w-full h-full min-h-[calc(100dvh-74px)] md:min-h-0 md:flex-1 overflow-hidden select-none touch-none cursor-crosshair"
      >
        {/* dotted background */}
        <div className="absolute inset-0 bg-[radial-gradient(#D6DCE1_2px,transparent_2px)]" style={{ backgroundSize: '40px 40px' }} />

        {/* draggable collage */}
        <div
          className="absolute top-1/2 left-1/2 cursor-move touch-none"
          style={{ width: totalW, height: totalH, transform: `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px))` }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          onKeyDown={onKeyDown}
          role="application"
          tabIndex={0}
          aria-label="Playground collage — drag to explore, arrow keys to pan"
        >
          {tiles.map((t, i) => {
            const rot = i % 2 === 0 ? ROT_A[i] : ROT_B[i]
            return (
              <div
                key={i}
                className="absolute"
                style={{ left: t.x, top: t.y, transform: `translate(-50%, -50%) rotate(${rot}deg)` }}
              >
                <div className="overflow-hidden rounded-[26px] border-[4.51px] border-white glass-shadow-effect">
                  <img
                    src={t.src}
                    alt={`Playground image ${i + 1}`}
                    draggable={false}
                    className="w-full h-full object-cover pointer-events-none"
                    style={{ width: t.w, height: t.h }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </SiteLayout>
  )
}

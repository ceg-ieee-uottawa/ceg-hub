import { useEffect, useRef, useState } from 'react'

// The traces from the posters. Right angles and 45 degree corners, a lit pad
// at the end of a run, a few loose squares and rings. Everything here is
// decoration, so the whole thing is hidden from screen readers.
//
// To change the board, edit TRACES. Each is a polyline in a 1200 x 800 grid;
// the component slices it to whatever box it is dropped into.

const TRACES = [
  { d: 'M-20 60 H120 L170 110 H300 L340 150 H470', pad: [470, 150] },
  { d: 'M-20 120 H60 L110 170 V250 L150 290 H260', pad: [260, 290] },
  { d: 'M40 -20 V80 L90 130 H210 L250 170 V320', pad: [250, 320] },
  { d: 'M300 -20 V40 L340 80 H520 L560 120 H700', pad: [700, 120] },
  { d: 'M620 -20 V70 L660 110 V200 L700 240 H840', pad: [840, 240] },
  { d: 'M1220 180 H1080 L1030 230 H900 L860 270 V360', pad: [860, 360] },
  { d: 'M1220 500 H1120 L1070 450 H960 L920 490 V620', pad: [920, 620] },
  { d: 'M1220 700 H1040 L990 650 H880', pad: [880, 650] },
  { d: 'M-20 760 H160 L210 710 H330 L370 670 V560', pad: [370, 560] },
  { d: 'M120 820 V700 L170 650 H290', pad: [290, 650] },
  { d: 'M520 820 V720 L570 670 H690 L730 710 H900', pad: [900, 710] },
  { d: 'M460 820 V760 L500 720 H620', pad: [620, 720] },
]

// loose pads and vias, the ones not attached to a run
const VIAS: [number, number, number][] = [
  [196, 96, 9], [268, 300, 11], [585, 240, 10], [120, 186, 12],
  [1040, 590, 10], [742, 764, 8], [64, 498, 7], [930, 446, 6],
]
const RINGS: [number, number, number][] = [
  [246, 72, 7], [488, 18, 7], [646, 366, 11], [60, 500, 12],
  [424, 608, 9], [1010, 190, 8], [828, 596, 10],
]
const CHIPS: [number, number][] = [
  [288, 20], [320, 20], [352, 20], [610, 40], [355, 200], [355, 240],
  [178, 304], [898, 544], [716, 660], [1094, 452],
]

export default function CircuitField({ className = '' }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null)
  const [on, setOn] = useState(false)

  // it draws the first time it is scrolled to, and stays drawn after
  useEffect(() => {
    const el = svg.current
    if (!el) return
    const eye = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true)
          eye.disconnect()
        }
      },
      { threshold: 0.08 },
    )
    eye.observe(el)
    return () => eye.disconnect()
  }, [])

  return (
    <svg
      ref={svg}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      {TRACES.map((t, i) => (
        <g key={i}>
          <path
            d={t.d}
            stroke="hsl(var(--brand))"
            strokeWidth={2}
            strokeOpacity={0.55}
            strokeLinecap="square"
            strokeDasharray="1600"
            strokeDashoffset="1600"
            style={on ? { animation: `trace-draw 3.8s ease-out ${i * 0.22}s forwards` } : undefined}
          />
          <circle
            cx={t.pad[0]}
            cy={t.pad[1]}
            r={9}
            fill="hsl(var(--brand))"
            className="pad"
            style={on ? { animation: `pad-pulse 4s ease-in-out ${i * 0.3}s infinite` } : { opacity: 0 }}
          />
        </g>
      ))}

      {VIAS.map(([cx, cy, r], i) => (
        <circle key={`v${i}`} cx={cx} cy={cy} r={r} fill="hsl(var(--brand) / 0.65)" className="pad" />
      ))}

      {RINGS.map(([cx, cy, r], i) => (
        <circle key={`r${i}`} cx={cx} cy={cy} r={r} stroke="hsl(var(--ink) / 0.25)" strokeWidth={2} />
      ))}

      {CHIPS.map(([x, y], i) => (
        <rect key={`c${i}`} x={x} y={y} width={11} height={11} fill="hsl(var(--ink) / 0.22)" />
      ))}
    </svg>
  )
}

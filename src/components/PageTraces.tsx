import CircuitField from './CircuitField'

// The board carries on down the whole page, in the two margins either side of
// the text column. Each column is exactly as wide as the gap between the edge
// of the window and the first letter, so no trace ever runs behind a word, and
// each fades toward the text and at the top and bottom.
//
// It needs a `relative` parent and sits behind everything.

// the margin the shell leaves, plus the shell's own gutter
const WIDTH = 'calc(max(0px, (100vw - 1240px) / 2) + var(--shell-x))'

const fade = (toward: 'right' | 'left') => ({
  maskImage: `linear-gradient(to ${toward}, transparent 0, #000 22%, #000 58%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 5%, #000 93%, transparent 100%)`,
  WebkitMaskImage: `linear-gradient(to ${toward}, transparent 0, #000 22%, #000 58%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 5%, #000 93%, transparent 100%)`,
  maskComposite: 'intersect' as const,
  WebkitMaskComposite: 'source-in' as const,
  width: WIDTH,
})

// three stacked fields, so a tall page keeps getting new runs instead of one
// stretched picture
function Run({ flip = false }: { flip?: boolean }) {
  return (
    <>
      <div className="absolute inset-x-0 top-0 h-[1800px]">
        <CircuitField className={flip ? 'scale-x-[-1]' : ''} />
      </div>
      <div className="absolute inset-x-0 top-[1800px] h-[1800px]">
        <CircuitField className={flip ? 'rotate-180' : 'scale-y-[-1]'} />
      </div>
      <div className="absolute inset-x-0 bottom-0 top-[3600px]">
        <CircuitField className={flip ? 'scale-x-[-1]' : ''} />
      </div>
    </>
  )
}

export default function PageTraces() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden md:block">
      <div className="absolute inset-y-0 left-0 opacity-80" style={fade('right')}>
        <Run />
      </div>
      <div className="absolute inset-y-0 right-0 opacity-80" style={fade('left')}>
        <Run flip />
      </div>
    </div>
  )
}

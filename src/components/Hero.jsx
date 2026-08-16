import { useEffect, useRef, useState } from 'react'
import { MAILTO_CALL } from '../data.js'
import { useMediaQuery } from '../hooks.js'
import { IconMeet } from './icons.jsx'

const SIZES = [12, 14, 16, 18, 20, 24, 28, 32, 40, 48]
const WEIGHTS = ['Regular', 'Medium', 'Semibold', 'Bold']
const FAMILIES = ['Inter', 'Caveat']
const WEIGHT_MAP = { Regular: 400, Medium: 500, Semibold: 600, Bold: 700 }

const ALIGN_ICONS = {
  left: [
    'M2.67188 3.33203H13.3385',
    'M5.25781 8H10.5911',
    'M2.67188 12.6641H13.3385',
  ],
  center: [
    'M2.67188 3.33203H13.3385',
    'M4 8H12',
    'M2.67188 12.6641H13.3385',
  ],
  right: [
    'M2.66406 3.33203H13.3307',
    'M8 8H13.3333',
    'M2.66406 12.6641H13.3307',
  ],
}

function AlignButton({ align, value, setFont }) {
  const label = value.charAt(0).toUpperCase() + value.slice(1)
  return (
    <button
      type="button"
      className={'t-btn' + (align === value ? ' on' : '')}
      title={label}
      aria-label={label + ' align'}
      onClick={() => setFont((f) => ({ ...f, align: value }))}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
        {ALIGN_ICONS[value].map((d) => (
          <path key={d} d={d} stroke="black" strokeWidth="1.25778" strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </svg>
    </button>
  )
}

function ToolPop({ items, value, onPick, label }) {
  return (
    <div className="t-pop" role="listbox" aria-label={label}>
      {items.map((it) => (
        <button key={it} role="option" aria-selected={it === value} className={it === value ? 'font-bold' : ''} onClick={() => onPick(it)}>
          {it}
        </button>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Font toolbar — controls the hero headline (fully functional)       */
/* ------------------------------------------------------------------ */
function FontToolbar({ font, setFont }) {
  const [pop, setPop] = useState(null)
  const boxRef = useRef(null)

  useEffect(() => {
    function onDoc(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) setPop(null)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const align = font.align

  return (
    <div ref={boxRef} className="font-tool" role="toolbar" aria-label="Text style controls">
      <button className="t-btn" onClick={() => setPop(pop === 'family' ? null : 'family')} title="Font family">
        {font.family}
        {pop === 'family' && <ToolPop items={FAMILIES} value={font.family} onPick={(v) => { setFont((f) => ({ ...f, family: v })); setPop(null) }} label="Font family" />}
      </button>
      <span className="t-dot">•</span>
      <button className="t-btn" onClick={() => setPop(pop === 'weight' ? null : 'weight')} title="Font weight">
        {font.weight}
        {pop === 'weight' && <ToolPop items={WEIGHTS} value={font.weight} onPick={(v) => { setFont((f) => ({ ...f, weight: v })); setPop(null) }} label="Font weight" />}
      </button>
      <span className="t-dot">•</span>
      {['left', 'center', 'right'].map((a) => (
        <AlignButton key={a} align={align} value={a} setFont={setFont} />
      ))}
      <span className="t-dot">•</span>
      <div className="t-sizes" role="listbox" aria-label="Font size">
        {SIZES.map((s) => (
          <button key={s} className={'t-btn' + (font.size === s ? ' on' : '')} onClick={() => setFont((f) => ({ ...f, size: s }))} title={`${s}px`}>
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */
export default function Hero() {
  const [font, setFont] = useState({ family: 'Inter', weight: 'Regular', size: 56, align: 'center' })

  // Clamp the toolbar-driven size so smaller screens keep the responsive 34px headline.
  // Matches the `lg:` breakpoint used by the Tailwind classes on the same element.
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const headlineStyle = {
    fontSize: Math.min(font.size, isDesktop ? 56 : 34),
    fontWeight: WEIGHT_MAP[font.weight],
    fontFamily: `"${font.family}", sans-serif`,
    textAlign: font.align,
  }

  return (
    <div className="relative">
      <FontToolbar font={font} setFont={setFont} />

      <div className="flex max-md:px-0 max-lg:px-7 md:max-w-[660px] max-md:items-center mx-auto flex-col w-full">
        <h3 className="uppercase text-[#304F6866] font-semibold md:font-bold text-xs md:text-sm">
          helped 50+ founders raise <span className="text-[#456176]">$200M+</span>
        </h3>
        <div className="flex flex-col gap-4.5 max-md:px-2">
          <p
            className="text-[#304F67] text-[34px] max-md:max-w-full max-md:text-center lg:text-[56px] leading-[119%] font-semibold wrap-break-word tracking-[-0.04em] whitespace-pre-wrap"
            style={headlineStyle}
          >
            The{' '}
            <span className="inline-flex translate-y-1 md:translate-y-2 lg:translate-y-3 -translate-x-1.5 md:-translate-x-2 lg:-translate-x-3">
              <img
                src="images/logo.png"
                alt="WebTurner AI logo"
                className="lg:w-24 md:w-16 md:h-16 lg:h-24 h-12 w-12 object-contain rounded-lg"
              />
            </span>
            <span className="-ml-1.5 md:-ml-3">
              studio <span className="wrap-break-word text-[#A0AFBB]">for brands</span>
            </span>{' '}
            <br className="hidden md:inline" />
            <span className="wrap-break-word text-[#A0AFBB]">who simply</span> can&apos;t afford to <br className="hidden md:inline-flex" />
            be average
          </p>
          <div className="flex max-md:flex-col md:items-center gap-2.5">
            <div className="max-md:w-full">
              <a
                href={MAILTO_CALL}
                style={{ border: '1px solid rgba(255, 255, 255, 0.4)', backgroundColor: 'rgb(240, 242, 245)', borderRadius: 50, padding: '15px 20px', boxShadow: '0px 1.67px 4.18px rgba(181,186,203,0.31), 0px 17.57px 10.88px rgba(181,187,203,0.16), 0px 31.8px 12.55px rgba(181,187,203,0.05), 0px 50.2px 14.23px rgba(181,193,203,0.01), inset 0px 7px 32px rgb(255,255,255)' }}
                className="flex items-center rounded-full w-full justify-center gap-1.5"
              >
                <img alt="meet" width={22} height={18} src="assets/meet.svg" />
                <span className="text-[#304F67] text-base leading-[22px] font-medium">Book a Call</span>
              </a>
            </div>
            <div>
              <a
                href="#wt-services"
                style={{ border: '1px solid rgba(255, 255, 255, 0.4)', backgroundColor: 'rgb(240, 242, 245)', borderRadius: 50, padding: '15px 20px', boxShadow: '0px 1.67px 4.18px rgba(181,186,203,0.31), 0px 17.57px 10.88px rgba(181,187,203,0.16), 0px 31.8px 12.55px rgba(181,187,203,0.05), 0px 50.2px 14.23px rgba(181,193,203,0.01), inset 0px 7px 32px rgb(255,255,255)' }}
                className="flex items-center rounded-full w-full justify-center gap-1.5"
              >
                <img alt="see-projects" width={22} height={17.7} src="assets/see-projects.svg" />
                <span className="text-[#304F67] text-base whitespace-nowrap font-medium">See Projects</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

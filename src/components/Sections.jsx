import { Fragment, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  IconCheck, IconClock, IconMeet, IconTelegram,
} from './icons.jsx'
import {
  MAILTO_CALL, PLAN_BY_TAB, PLAN_DEV_ADDON, PLAN_FEATURES, PRICING_TABS, RETAINER_FEATURES, SERVICES, SHOWCASE, TEAM, TESTIMONIALS, WHATSAPP,
} from '../data.js'
import { useReveal } from '../hooks.js'

/* ------------------------------------------------------------------ */
/*  Divider row — the signature double-line section separator          */
/* ------------------------------------------------------------------ */
export function Divider({ label, className = '' }) {
  return (
    <div className={'w-full max-md:hidden px-2.5 flex items-center ' + className}>
      <div className="flex flex-col w-5 xl:flex-1 min-w-0 mr-2.5">
        <div className="w-full border-t border-[#D6DCE1]" />
        <div className="w-full border-t border-white/50" />
      </div>
      <div className="lg:w-[660px] shrink-0 flex items-center gap-2.5">
        <span className="uppercase text-[#A0AFBB] font-semibold tracking-[-0.01em] text-sm whitespace-nowrap">{label}</span>
        <div className="flex flex-col flex-1 min-w-0">
          <div className="w-full border-t border-[#D6DCE1]" />
          <div className="w-full border-t border-white/50" />
        </div>
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <div className="w-full border-t border-[#D6DCE1]" />
        <div className="w-full border-t border-white/50" />
      </div>
    </div>
  )
}

const P = ({ children, extra = '' }) => (
  <p className={`text-[#304F67] text-2xl font-medium leading-[160%] whitespace-pre-wrap wrap-break-word tracking-[-0.01em] ${extra}`}>{children}</p>
)

const Highlight = ({ children, w = 280, left = 0 }) => (
  <span className="relative inline-block">
    <img alt="span-bg" width={219} height={38} src="assets/span-bg.svg" className="absolute z-0 top-0 left-0 opacity-90" style={{ height: 42, width: w, left }} />
    <span className="relative z-10">{children}</span>
  </span>
)

/* ------------------------------------------------------------------ */
/*  Story section                                                      */
/* ------------------------------------------------------------------ */
export function Story() {
  return (
    <>
      <div className="my-17.5 px-7 max-md:hidden flex items-center justify-center w-full">
        <div className="max-w-[660px] mx-auto flex flex-col gap-8 w-full">
          <P>
            We too love the process of building a product of our own.... <br />
            An Idea,{' '}
            <span className="inline-block align-middle mx-0 overflow-visible group">
              <img alt="sketch" loading="lazy" width={84} height={29} src="assets/a-sketch.png" />
            </span>
            , A feeling that this could become something real{' '}
            <span className="inline-block align-middle mx-0 overflow-visible group">
              <span className="inline-block transition-all ease-in-out duration-200 group-hover:-translate-y-[6px] group-hover:rotate-[-8.8deg]">
                <img alt="app-store" loading="lazy" width={31} height={29} src="assets/app-store.png" />
              </span>
            </span>
            <span className="inline-block align-middle group ml-1">
              <span className="inline-block transition-all ease-in-out overflow-hidden duration-200 bg-white shadow-[0px_1.67px_4.18px_0px_#B5BBCB4F,0px_17.57px_10.88px_0px_#B5BCCB29,0px_31.8px_12.55px_0px_#B5BCCB0D,0px_50.21px_14.23px_0px_#B5C1CB03] rounded-md group-hover:-translate-y-[6px] group-hover:rotate-[-8.8deg]">
                <img alt="play-store" loading="lazy" width={31} height={29} src="assets/play-store.png" className="rounded-[1px]" />
              </span>
            </span>
          </P>
          <P>
            But then came the hard part....
            <Highlight>“Finding designers.”</Highlight>
          </P>
          <div className="flex flex-col">
            <P>Explaining the vision again and again and again and again...</P>
            <P>One person for UI, Another for branding,</P>
            <P>Someone else for motion.</P>
            <P>Compromising, co-ordinating, waiting…</P>
          </div>
          <P>Somewhere along the way, the product starts to feel less exciting, and trust us it’s not you or the designers.</P>
        </div>
      </div>

      <Divider label="What’s the real Problem?" />

      <div className="my-17.5 md:px-7 max-md:hidden w-full flex items-center justify-center">
        <div className="max-w-[660px] mx-auto flex flex-col gap-8 w-full">
          <div className="h-[38px] flex items-center gap-4 w-full">
            <P extra="tracking-[-0.01em]">It’s</P>
            <div className="flex items-center gap-2">
              {['F', 'R', 'A', 'G', 'M', 'E', 'N', 'T', 'A', 'T', 'I', 'O', 'N'].map((letter, i) => {
                const rots = [-7.31, -7.31, -12.31, 6.69, -13.81, 4.44, -5.76, 4.44, -17.9, 4.44, -30.26, 4.44, 20.78]
                return (
                  <div key={i} className="group">
                    <div
                      style={{ '--r': `${rots[i]}deg` }}
                      className="bg-white/70 [transform:rotate(var(--r))] group-hover:[transform:translateY(-6px)_rotate(8.8deg)] transition-all ease-in-out duration-200 border-gradient flex items-center justify-center h-6 w-6 xl:h-9 xl:w-9 rounded xl:rounded-xl shadow-[0px_1.1px_2.75px_0px_#B5BBCB4F,0px_11.54px_7.15px_0px_#B5BCCB29,0px_20.89px_8.25px_0px_#B5BCCB0D,0px_32.98px_9.34px_0px_#B5C1CB03]"
                    >
                      <span className="text-[#14334D] font-medium tracking-[-3%] text-xs xl:text-lg">{letter}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          <div className="flex flex-col">
            <P>- Too many people</P>
            <P>- Too many tools</P>
            <P>- Too many opinions</P>
          </div>
          <P>
            Design isn’t meant to be stitched together. It’s meant to move{' '}
            <Highlight w={180} left={10}>as ONE</Highlight>
          </P>
        </div>
      </div>

      <Divider label="What’s the Solution?" />

      <div className="my-17.5 w-full md:px-7 max-md:hidden flex items-center justify-center">
        <div className="max-w-[660px] mx-auto w-full flex items-center gap-2">
          <P extra="tracking-[-0.03em]">That’s why we built</P>
          <img src="images/logo.png" alt="WebTurner AI logo" style={{ height: 36, width: 'auto', borderRadius: 8, display: 'inline-block', verticalAlign: 'middle' }} />
        </div>
      </div>

      <Polaroids />

      <div className="mb-17.5 mx-auto max-md:hidden max-w-[660px] px-7">
        <p className="caveat_2ddf2a36-module__gaDAsq__className text-[#304F67] text-3xl text-center rotate-[-2deg]">
          Not as another agency. Not as a marketplace of freelancers… But as one team that sees the whole picture.
        </p>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Polaroid collage                                                   */
/* ------------------------------------------------------------------ */
const Frame = ({ img, pin, tape, caption, area, cls = '', imgCls = '', imgW = 196, imgH = 196, capH = 24, capRot = '' }) => (
  <div className={`[grid-area:${area}] ${cls}`}>
    <div className="w-fit h-fit relative group">
      {pin && <img alt="pin" src={pin} className="object-cover absolute top-[-20px] left-[-10px] z-4" style={{ width: 'auto', height: 46 }} />}
      <div className="w-full h-full bg-white rounded-[11px] rotate-3 relative shadow-[0px_3px_4px_0px_#00000040] p-2 pb-0 transition-all ease-in-out duration-200 origin-top-left group-hover:rotate-0">
        <img alt="frame" src={img} className={`object-cover ${imgCls}`} style={{ width: imgW, height: imgH, borderRadius: 4 }} />
        {caption && (
          <div className="w-full flex items-center justify-center" style={{ height: capH }}>
            <p className={`font-bold text-[17px] text-[#304F68] caveat_2ddf2a36-module__gaDAsq__className ${capRot}`}>{caption}</p>
          </div>
        )}
      </div>
    </div>
  </div>
)

export function Polaroids() {
  return (
    <div className="mb-17.5 mx-auto max-md:hidden max-w-[860px] w-full">
      <div className="w-[860px]">
        <div className="grid grid-cols-7 grid-rows-6 gap-0 xl:w-full translate-x-[43px]">
          <div className="[grid-area:1/1/5/3] flex justify-end pr-4 pt-2">
            <div className="w-fit h-[98%] aspect-[238/321] bg-white z-2 translate-y-3.5 rounded-[11px] rotate-[-2.09deg] relative shadow-[0px_3px_4px_0px_#00000040] p-1 pb-0">
              <img alt="frame-1" src="assets/home/frame-1.png" className="object-cover rotate-[2.09deg] aspect-[219/277]" style={{ width: 219, height: 277, borderRadius: 4 }} />
              <img alt="pin-frame-1" src="assets/home/pin-frame-1.png" className="object-cover absolute top-[-20px] right-1" style={{ width: 73, height: 64 }} />
              <img alt="tape" src="assets/home/tape.png" className="object-cover absolute bottom-[-40px] left-[-30px] z-10" style={{ width: 113, height: 80 }} />
              <div className="w-full flex items-center justify-center h-[32px]">
                <p className="font-bold text-[17px] text-[#304F68] caveat_2ddf2a36-module__gaDAsq__className">Feels fresh.....</p>
              </div>
            </div>
          </div>

          <div className="[grid-area:5/1/7/3] flex justify-end">
            <div className="w-fit h-fit aspect-[237/129] bg-white translate-y-3 rounded-[11px] relative shadow-[0px_3px_4px_0px_#00000040] p-2.5 pb-0">
              <img alt="frame-2" src="assets/home/frame-2.png" className="object-cover aspect-[217/87]" style={{ width: 217, height: 86, borderRadius: 4 }} />
              <div className="w-full flex items-center justify-center h-[32px]">
                <p className="font-bold text-[17px] text-[#304F68] caveat_2ddf2a36-module__gaDAsq__className">Brand Feel</p>
              </div>
            </div>
          </div>

          <Frame area="1/3/4/5" cls="pl-2" img="assets/home/frame-3.png" pin="assets/home/pin-frame-3.png" caption="Icon/Facee" capH={24} imgW={196} imgH={196} />

          <div className="[grid-area:4/3/7/6] pl-6">
            <div className="w-fit h-fit pt-3 relative group">
              <img alt="pin-frame-4" src="assets/home/pin-frame-4.png" className="object-cover z-4 absolute top-[5px] left-[-11px]" style={{ width: 54, height: 46 }} />
              <div className="w-full h-full bg-white rounded-[11px] p-2.5 pb-0 relative shadow-[0px_3px_4px_0px_#00000040] transition-all ease-in-out duration-200 rotate-3 group-hover:rotate-0 origin-top-left">
                <img alt="frame-4" src="assets/home/frame-4.png" className="object-cover aspect-[284/191]" style={{ width: 280, height: 186, borderRadius: 4 }} />
                <div className="w-full flex items-center justify-center h-[32px]">
                  <p className="font-bold text-[17px] text-[#304F68] caveat_2ddf2a36-module__gaDAsq__className">Posters</p>
                </div>
              </div>
            </div>
          </div>

          <div className="[grid-area:1/5/4/8] pt-2 flex items-start justify-start -translate-x-4 relative z-10">
            <div className="relative">
              <img alt="frame-5" src="assets/home/frame-5.png" className="object-cover aspect-[266/184]" style={{ width: 266, height: 183, borderRadius: 4 }} />
              <img alt="pin-frame-5" src="assets/home/pin-frame-5.png" className="object-cover absolute -top-[10px] left-1/2 -translate-x-1/2" style={{ width: 55, height: 55 }} />
            </div>
          </div>

          <div className="[grid-area:4/6/7/8] -translate-x-4 pointer-events-none relative z-0">
            <div className="w-full h-full bg-[#D9DEE3] rounded-[11px] rotate-[1.85deg]" />
          </div>
          <div className="[grid-area:4/6/7/8] -translate-x-4 relative z-20">
            <div className="w-fit h-fit relative">
              <img alt="pin-frame-6" src="assets/home/pin-frame-6.png" className="object-cover absolute -top-[35px] -right-[8px] z-30" style={{ width: 80, height: 77 }} />
              <img alt="frame-6" src="assets/home/frame-6.png" className="object-cover rotate-[1.85deg] z-1 aspect-[170/186]" style={{ width: 168, height: 185, borderRadius: 4 }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Versatility / services grid                                        */
/* ------------------------------------------------------------------ */
export function Versatility() {
  return (
    <>
      <div className="my-17.5 px-7 max-md:hidden flex items-center justify-center w-full">
        <div className="max-w-[660px] mx-auto flex flex-col gap-8 w-full">
          <div className="flex flex-col">
            <P>There’s a reason our logo is a</P>
            <P>Chameleon. They are known for one thing:</P>
            <P extra="tracking-[-0.03em]">
              <span className="text-[#304F67] text-[34px] lg:text-[56px] font-semibold tracking-[-0.04em]">Versatility</span>
            </P>
          </div>
          <div className="flex flex-col">
            <P>That’s how we approach design. We don’t force one “Kree8 style” onto everything...</P>
            <P>Different products. Different audiences. Different energy.</P>
          </div>
          <P>Same level of care. See it yourself :)</P>
        </div>
      </div>

      <div className="mb-4 max-md:hidden flex items-center justify-center w-full">
        <div className="max-w-[700px] mx-auto w-full grid grid-cols-4 lg:grid-cols-5 gap-y-7" id="projects">
          {SERVICES.map((s) => (
            <Link key={s.label} className="flex flex-col items-center h-[118px] justify-center hover:bg-[rgb(232,232,232)] transition-colors ease-in-out duration-150 rounded-3xl" to={s.href}>
              <div className="flex flex-col items-center justify-center">
                <img alt={s.label} loading="lazy" width={76} height={76} src={`assets/projects/${s.icon}`} />
                <span className="text-[#304F67] text-base font-normal">{s.label}</span>
              </div>
            </Link>
          ))}
          <Link className="flex flex-col items-center h-[118px] justify-center hover:bg-[rgb(232,232,232)] transition-colors ease-in-out duration-150 rounded-3xl" to="/projects/mobile-apps">
            <div className="flex flex-col items-center justify-center">
              <img alt="see-projects" loading="lazy" width={76} height={76} src="assets/projects/see-projects.png" />
              <span className="text-[#304F67] text-base font-normal">See all Projects</span>
            </div>
          </Link>
        </div>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Showcase — horizontally scrollable project strip                   */
/* ------------------------------------------------------------------ */
export function Showcase() {
  const stripRef = useRef(null)
  const scroll = () => stripRef.current?.scrollBy({ left: 480, behavior: 'smooth' })
  return (
    <div className="w-full max-md:hidden px-7 xl:px-8 py-5 mb-7.5 overflow-hidden">
      <div className="relative w-full rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={scroll}
          aria-label="Scroll projects"
          className="w-10 h-10 rounded-full bg-black/20 flex items-center active:scale-95 justify-center will-change-transform cursor-pointer absolute right-5 z-10 top-1/2 -translate-y-1/2"
        >
          <img alt="right" width={36} height={36} src="assets/right-arrow.svg" />
        </button>
        <div ref={stripRef} className="flex overflow-x-auto rounded-2xl [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {SHOWCASE.map((p) => (
            <img key={p.alt} alt={p.alt} src={p.src} className="rounded-2xl object-cover object-center z-1 cursor-grab flex-shrink-0 w-full" />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Pricing                                                            */
/* ------------------------------------------------------------------ */
export function Pricing() {
  const [tab, setTab] = useState(0)
  const [addDev, setAddDev] = useState(true)
  const [tasks, setTasks] = useState(1)
  const plan = PLAN_BY_TAB[PRICING_TABS[tab]]

  const pill = (active) =>
    active
      ? 'transition-all cursor-pointer ease-in-out duration-200 px-5.5 py-4 rounded-full border shadow-[0px_1.67px_4.18px_0px_rgba(181,186,203,0.31),0px_17.57px_10.88px_0px_rgba(181,187,203,0.16),0px_31.8px_12.55px_0px_rgba(181,187,203,0.05),0px_50.21px_14.23px_0px_rgba(181,193,203,0.01),inset_0px_7px_32px_0px_rgb(255,255,255)]'
      : 'transition-all cursor-pointer ease-in-out duration-200 px-5.5 py-4 rounded-full border border-transparent'

  return (
    <>
      <div className="my-17.5 md:px-7 max-md:hidden flex items-center justify-center w-full">
        <div className="max-w-[660px] mx-auto flex flex-col gap-8 w-full">
          <P>You can choose between One-time plan, or a Retainer plan (fixed monthly price), whatever works best for you.</P>
        </div>
      </div>
      <div className="flex mt-17.5 mb-4 md:hidden items-center justify-center h-11">
        <h3 className="uppercase text-[28px] text-[#304F67] font-extrabold tracking-[-0.02em] phudu_45f17b79-module__oCHLOa__className">PRICING</h3>
      </div>

      <div id="pricing" className="w-full px-2 md:px-8 max-md:mb-17.5 md:mb-17.5">
        <div className="rounded-4xl gap-7.5 py-10 flex flex-col items-center relative overflow-hidden pb-16">
          <div style={{ boxShadow: 'rgba(48, 79, 102, 0.11) 0px -3px 2px 0px inset, rgba(48, 79, 102, 0.11) 0px 1px 2px 0px inset' }} className="z-1 absolute top-0 left-0 w-full h-full rounded-4xl" />

          <div className="relative z-10 px-4 flex flex-col max-md:px-3 items-center gap-7.5 w-full">
            <div className="flex items-center flex-wrap justify-center">
              {PRICING_TABS.map((t, i) => (
                <button key={t} type="button" onClick={() => setTab(i)} className={pill(tab === i)} style={tab === i ? { backgroundColor: '#f0f2f5', borderColor: 'rgba(255,255,255,0.5)', boxSizing: 'border-box', height: 57 } : {}}>
                  <span className="text-[#304F67] whitespace-nowrap text-base font-medium">{t}</span>
                </button>
              ))}
            </div>

            <div className="overflow-hidden w-full flex flex-col items-center gap-7.5" style={{ height: 'auto' }}>
              {/* One-time plan */}
              <div className="max-w-[860px] w-full rounded-4xl bg-white/70 shadow-[0px_1.67357px_4.18394px_0px_rgba(181,186,203,0.31),0px_17.5725px_10.8782px_0px_rgba(181,187,203,0.16),0px_31.7979px_12.5518px_0px_rgba(181,187,203,0.05),0px_50.2072px_14.2254px_0px_rgba(181,193,203,0.01)] py-4 pb-6">
                <div className="grid grid-cols-1 px-4 md:pl-5.5 md:pr-3.5 lg:grid-cols-2 max-md:grid-cols-1">
                  <div className="flex flex-col gap-3 max-md:order-2">
                    <div className="flex items-center gap-2.5 h-[38px]">
                      <h3 className="uppercase text-2xl text-[#304F67] whitespace-nowrap font-extrabold tracking-[-0.04em] phudu_2322d0f7-module__SSR8kq__className">{plan.name}</h3>
                      <div className="border border-[rgb(232,232,232)] p-[5px_9px_4px_6px] flex items-center gap-0.75 rounded-[9px]">
                        <IconClock />
                        <span className="text-[#456176] text-xs">{plan.delivery}</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-4">
                      <button type="button" onClick={() => setAddDev((v) => !v)} aria-pressed={addDev} className="flex items-start transition-colors ease-in-out duration-200 cursor-pointer justify-between bg-[#F0F0F0D1] p-3 pr-4 rounded-[18px]">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[#304F67] text-base font-medium">Add Development</span>
                            <div className="flex items-center">
                              <div className="relative w-5 h-5 shrink-0" style={{ zIndex: 4 }}><img alt="nextjs" width={40} height={40} className="w-5 h-5" src="assets/icons/nextjs.svg" /></div>
                              <div className="relative w-5 h-5 shrink-0" style={{ zIndex: 3 }}><img alt="framer" width={40} height={40} className="w-5 h-5" src="assets/icons/framer.svg" /></div>
                              <div className="relative w-5 h-5 shrink-0" style={{ zIndex: 2 }}><img alt="webflow" width={40} height={40} className="w-5 h-5" src="assets/icons/webflow.svg" /></div>
                            </div>
                          </div>
                          <span className="text-[#6E8495] text-lg text-left font-extrabold phudu_2322d0f7-module__SSR8kq__className">+${PLAN_DEV_ADDON.toLocaleString('en-US')}</span>
                        </div>
                        <div className={'rounded-full w-8 h-4.5 relative transition-colors ease-in-out duration-200 ' + (addDev ? 'bg-[#68C810]' : 'bg-[#D6DCE1]')}>
                          <div className={'absolute size-6 bg-white shadow-[0px_0.87px_3.07906px_0px_rgba(183,181,203,0.31),0px_4.37px_6.15813px_0px_rgba(183,181,203,0.27),0px_9.18px_8.00557px_0px_rgba(183,181,203,0.16),0px_16.61px_9.23719px_0px_rgba(183,181,203,0.05),0px_26.22px_10.4688px_0px_rgba(183,181,203,0.01)] rounded-full transition-transform ease-in-out duration-200 top-1/2 -translate-y-1/2 ' + (addDev ? 'left-4' : '-left-2')} />
                        </div>
                      </button>
                      <div className="flex items-center justify-between bg-[#F0F0F0D1] p-[13px] rounded-[18px]">
                        <span className="text-[#304F67] text-base font-medium">Extra Pages</span>
                        <span className="text-[#6E8495] text-lg font-extrabold leading-[32px] phudu_2322d0f7-module__SSR8kq__className">+$800/page</span>
                      </div>
                      <div className="flex items-center justify-between bg-[#F0F0F0D1] p-[13px] rounded-[18px]">
                        <span className="text-[#304F67] text-base font-medium">Animations</span>
                        <span className="text-[#6E8495] text-lg font-extrabold leading-[32px] phudu_2322d0f7-module__SSR8kq__className">+$800/ANIM</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-4">
                      {PLAN_FEATURES.map((f) => (
                        <div key={f} className="flex items-center gap-2">
                          <span className="shrink-0 translate-y-px"><IconCheck /></span>
                          <span className="text-base font-medium text-[#304F67]">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="md:pl-5.5 lg:pt-0 max-md:pt-0 flex flex-col gap-4 max-md:order-1 max-md:pb-4">
                    <div>
                      <div
                        className="h-[237px] flex px-5 py-4 flex-col justify-between w-full relative overflow-hidden rounded-[20px] shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.43),_0_77px_27px_0_rgba(181,186,203,0.31)]"
                        style={{ backgroundImage: 'url(assets/blue-pricing.png)', backgroundBlendMode: 'overlay', backgroundSize: 'cover, auto', backgroundPosition: 'center, right bottom', backgroundRepeat: 'no-repeat, no-repeat' }}
                      >
                        <div className="pointer-events-none absolute inset-0 rounded-[20px] z-10" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.18) 0%, transparent 60%)' }} />
                        <div className="shrink-0 absolute right-0 -bottom-4 w-[202px] h-[228px] bg-no-repeat" style={{ backgroundImage: 'url(assets/chameleon-pricing.svg)' }} />
                        <h4 className="phudu_e8cd129-module__YbU6lq__className text-[#007BE540] text-3xl font-extrabold">KREE8</h4>
                        <div className="flex flex-col">
                          <span className="uppercase font-mono tracking-[20%] font-bold text-[13px] sm:text-[15px] text-[#007BE5]">{plan.tagline}</span>
                          <h4 className="phudu_e8cd129-module__YbU6lq__className text-[#007BE5] text-[30px] sm:text-[40px] leading-[30px] sm:leading-[40px] font-extrabold">
                            ${addDev ? plan.price + PLAN_DEV_ADDON : plan.price}
                          </h4>
                        </div>
                      </div>
                    </div>
                    <div className="flex max-lg:flex-nowrap max-sm:flex-wrap flex-wrap xl:flex-nowrap items-center gap-2.5 w-full">
                      <div className="inline-flex w-full">
                        <a target="_blank" rel="noopener" className="px-3.5 bg-[#304F67] flex w-full items-center justify-center gap-1.5 py-3.25 rounded-full" href={WHATSAPP}>
                          <span className="flex items-center gap-1.5 pointer-events-none">
                            <IconTelegram />
                            <span className="text-white text-base whitespace-nowrap font-medium">Send a Message</span>
                          </span>
                        </a>
                      </div>
                      <div className="inline-flex w-full justify-center">
                        <a
                          href={MAILTO_CALL}
                          style={{ border: '1px solid rgba(255, 255, 255, 0.4)', backgroundColor: 'rgb(240, 242, 245)', width: '100%', borderRadius: 50, boxShadow: 'rgba(181, 186, 203, 0.31) 0px 1.67357px 4.18394px 0px, rgba(181, 187, 203, 0.16) 0px 17.5725px 10.8782px 0px, rgba(181, 187, 203, 0.05) 0px 31.7979px 12.5518px 0px, rgba(181, 193, 203, 0.01) 0px 50.2072px 14.2254px 0px, rgb(255, 255, 255) 0px 7px 32px 0px inset' }}
                          className="px-3.5 w-full flex items-center justify-center gap-1.5 py-3.25 rounded-full"
                        >
                          <span className="flex items-center gap-1.5 pointer-events-none">
                            <IconMeet />
                            <span className="text-[#304F67] text-base whitespace-nowrap font-medium">Book a Call</span>
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col w-full px-10">
                <div className="w-full border-t border-[#D6DCE1]" />
                <div className="w-full border-t border-white/50" />
              </div>

              {/* Retainer plan */}
              <div className="max-w-[860px] w-full grid grid-cols-1 lg:grid-cols-2 max-md:grid-cols-1 rounded-4xl bg-white/70 h-auto shadow-[0px_1.67357px_4.18394px_0px_rgba(181,186,203,0.31),0px_17.5725px_10.8782px_0px_rgba(181,187,203,0.16),0px_31.7979px_12.5518px_0px_rgba(181,187,203,0.05),0px_50.2072px_14.2254px_0px_rgba(181,193,203,0.01)] py-4 pb-6 md:pl-5.5 px-4 md:pr-3.5">
                <div className="flex flex-col gap-3 max-md:order-2">
                  <div className="flex items-center gap-2.5 h-[38px]">
                    <h3 className="uppercase text-2xl text-[#304F67] font-extrabold tracking-[-0.02em] phudu_9bca0af9-module__-NgXaW__className">KREE8 Retainer</h3>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                      <span className="shrink-0 translate-y-px"><IconCheck /></span>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center h-[31px] min-w-[82px] bg-[#68C810] rounded-[10px] p-0.5">
                          <button type="button" onClick={() => setTasks((t) => Math.max(1, t - 1))} disabled={tasks <= 1} className="bg-[#F0F2F5] active:scale-95 border border-white/40 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer w-6.75 h-6.75 rounded-lg flex items-center justify-center" aria-label="Decrease tasks">
                            <img alt="minus" width={15} height={15} src="assets/minus.svg" />
                          </button>
                          <div className="phudu_9bca0af9-module__-NgXaW__className flex-1 min-w-0 flex items-center justify-center text-white text-xl font-bold" style={{ fontVariant: 'tabular-nums' }}>{tasks}</div>
                          <button type="button" onClick={() => setTasks((t) => Math.min(5, t + 1))} disabled={tasks >= 5} className="bg-[#F0F2F5] active:scale-95 border border-white/40 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer w-6.75 h-6.75 rounded-lg flex items-center justify-center" aria-label="Increase tasks">
                            <img alt="plus" width={15} height={15} src="assets/plus.svg" />
                          </button>
                        </div>
                        <span className="text-base font-medium text-[#304F67]">Active Task</span>
                      </div>
                    </div>
                    {RETAINER_FEATURES.map((f) => (
                      <div key={f} className="flex items-center gap-2">
                        <span className="shrink-0 translate-y-px"><IconCheck /></span>
                        <span className="text-base font-medium text-[#304F67]">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="md:pl-5.5 lg:pt-0 max-md:pt-0 flex flex-col gap-4 max-md:order-1 max-md:pb-4">
                  <div>
                    <div className="h-[237px] flex px-5 py-4 flex-col justify-between w-full relative overflow-hidden rounded-[20px] shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.43),_0_77px_27px_0_rgba(181,186,203,0.31)]" style={{ backgroundImage: 'url(assets/green-pricing.png)', backgroundBlendMode: 'overlay', backgroundSize: 'cover, auto', backgroundPosition: 'center, right bottom', backgroundRepeat: 'no-repeat, no-repeat' }}>
                      <div className="pointer-events-none absolute inset-0 rounded-[20px] z-10" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.18) 0%, transparent 60%)' }} />
                      <div className="shrink-0 absolute right-0 -bottom-4 w-[202px] h-[228px] bg-no-repeat" style={{ backgroundImage: 'url(assets/chameleon-pricing.svg)' }} />
                      <h4 className="phudu_e8cd129-module__YbU6lq__className text-[#6FCB0030] text-3xl font-extrabold">KREE8</h4>
                      <div className="flex flex-col">
                        <span className="uppercase font-mono tracking-[20%] font-bold text-[13px] sm:text-[15px] text-[#6FCB00]">Kree8 Retainer Service</span>
                        <h4 className="phudu_e8cd129-module__YbU6lq__className text-[#6FCB00] text-[30px] sm:text-[40px] leading-[30px] sm:leading-[40px] font-extrabold">${7199 * tasks}</h4>
                      </div>
                    </div>
                  </div>
                  <div className="flex max-lg:flex-nowrap max-sm:flex-wrap flex-wrap xl:flex-nowrap items-center gap-2.5 w-full">
                    <div className="inline-flex w-full">
                      <a target="_blank" rel="noopener" className="px-3.5 bg-[#304F67] flex w-full items-center justify-center gap-1.5 py-3.25 rounded-full" href={WHATSAPP}>
                        <span className="flex items-center gap-1.5 pointer-events-none">
                          <IconTelegram />
                          <span className="text-white text-base whitespace-nowrap font-medium">Send a Message</span>
                        </span>
                      </a>
                    </div>
                    <div className="inline-flex w-full justify-center">
                      <a
                        href={MAILTO_CALL}
                        style={{ border: '1px solid rgba(255, 255, 255, 0.4)', backgroundColor: 'rgb(240, 242, 245)', width: '100%', borderRadius: 50, boxShadow: 'rgba(181, 186, 203, 0.31) 0px 1.67357px 4.18394px 0px, rgba(181, 187, 203, 0.16) 0px 17.5725px 10.8782px 0px, rgba(181, 187, 203, 0.05) 0px 31.7979px 12.5518px 0px, rgba(181, 193, 203, 0.01) 0px 50.2072px 14.2254px 0px, rgb(255, 255, 255) 0px 7px 32px 0px inset' }}
                        className="px-3.5 w-full flex items-center justify-center gap-1.5 py-3.25 rounded-full"
                      >
                        <span className="flex items-center gap-1.5 pointer-events-none">
                          <IconMeet />
                          <span className="text-[#304F67] text-base whitespace-nowrap font-medium">Book a Call</span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Testimonials — quote cards                                         */
/* ------------------------------------------------------------------ */
export function Testimonials() {
  const { ref, inView } = useReveal(0.1)
  return (
    <>
      <div className="mb-17.5 md:px-7 max-md:hidden flex items-center justify-center w-full">
        <div className="max-w-[660px] mx-auto flex flex-col gap-8 w-full">
          <P>Just few clicks and decision today and tomorrow you’ll find us in a Figma, working your project and see it finally starting to become real....</P>
          <P>Still in doubt?</P>
          <P>Maybe our clients can help you decide</P>
        </div>
      </div>
      <div className="flex mt-17.5 mb-4 md:hidden items-center justify-center h-11">
        <h3 className="uppercase text-[28px] text-[#304F67] font-extrabold tracking-[-0.01em] phudu_45f17b79-module__oCHLOa__className">Testimonial</h3>
      </div>
      <div ref={ref} className={'mb-17.5 flex items-center justify-center w-full overflow-hidden px-8' + (inView ? ' reveal-up in' : ' reveal-up')}>
        <div className="w-full overflow-x-auto rounded-[24px] flex gap-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>
      </div>
    </>
  )
}

function TestimonialCard({ t }) {
  return (
    <div className="flex flex-col shrink-0 gap-2.5 w-[300px]">
      <div className="relative h-[230px] bg-white rounded-3xl p-5 flex flex-col justify-between shadow-[0px_1.67px_4.18px_0px_rgba(181,186,203,0.31),0px_17.57px_10.88px_0px_rgba(181,187,203,0.16),0px_31.8px_12.55px_0px_rgba(181,187,203,0.05),0px_50.21px_14.23px_0px_rgba(181,193,203,0.01)]">
        <p className="text-[#304F67] text-base leading-[1.6]">“{t.quote}”</p>
        <span className="text-[#A0AFBB] text-3xl leading-none select-none">&rdquo;</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img alt={t.name} width={52} height={52} src={t.avatar} className="object-cover rounded-full w-[52px] h-[52px]" />
          <div className="flex flex-col">
            <span className="text-[#304F67] text-base leading-[22px]">{t.name}</span>
            <span className="text-[#6E8495] text-sm">{t.role}</span>
          </div>
        </div>
        <img alt={`${t.name} logo`} width={44} height={44} src={t.logo} className="object-cover rounded-full" />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Team                                                               */
/* ------------------------------------------------------------------ */
function AvatarChip({ a }) {
  return (
    <span className="group inline-block relative rounded-full border-3 shadow-[0px_10px_13px_0px_rgba(0,0,0,0.11)] border-white align-middle mx-0 overflow-visible cursor-pointer">
      <span className="absolute top-1/2 left-1/2 flex flex-col items-center justify-center opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto will-change-transform origin-center transition-all duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] [transform:translateX(-50%)_translateY(-50%)_scale(0.1)] group-hover:[transform:translateX(-80%)_translateY(-200%)_rotate(-26deg)_scale(2)]">
        <span className="flex items-center gap-1">
          {a.links.map((l, j) => (
            <a key={j} target="_blank" rel="noopener" className="shadow-[0_10px_13px_0px_rgba(0,0,0,0.11)] bg-white/11 rounded-md p-1" href={l.href}>
              <img alt="social" width={8} height={8} src={l.icon} />
            </a>
          ))}
        </span>
        <p className="nanum_brush_script_bca977fd-module__uIr1wa__className text-[#304F67] text-xs whitespace-nowrap">{a.handle}</p>
      </span>
      <img alt={`${a.handle}`} width={36} height={36} src={a.img} className="rounded-full group-hover:scale-110 transition-transform ease-out duration-150" />
    </span>
  )
}

export function Team() {
  const avatars = [
    { img: 'assets/jay.png', handle: 'Hi! Jay here', links: [{ icon: 'assets/follow-x.svg', href: 'https://x.com/jaydwivedi_' }, { icon: 'assets/instagram.svg', href: 'https://www.instagram.com/dwi__jay' }] },
    { img: 'assets/satya.png', handle: 'Hi! Satya here', links: [{ icon: 'assets/follow-x.svg', href: 'https://x.com/satya_kri' }, { icon: 'assets/instagram.svg', href: 'https://www.instagram.com/satya__kri' }] },
  ]
  return (
    <>
      <Divider label="Who are we" className="mb-17.5" />
      <div className="md:px-7 flex max-md:hidden items-center justify-center w-full">
        <div className="max-w-[660px] mx-auto flex flex-col gap-8 w-full">
          <div className="flex flex-col">
            <P>
              Kree8 is led by{' '}
              {avatars.map((a, i) => (
                <Fragment key={a.handle}>
                  <AvatarChip a={a} />
                  {i < avatars.length - 1 && <span> and </span>}
                </Fragment>
              ))}
              . <br />
              Designers first. Founders second.
            </P>
            <P>Careful about the details that matter. If something doesn’t feel right, we don’t ship it.</P>
            <P>Our team is small and close-knit.</P>
            <P>Designers with different strengths, and a shared sense of taste.</P>
          </div>
        </div>
      </div>

      <div className="my-15 overflow-hidden flex items-center w-full select-none">
        <div className="flex gap-12 whitespace-nowrap animate-marquee will-change-transform">
          {[...TEAM, ...TEAM].map((m, i) => (
            <div key={i} className="flex items-center gap-3 flex-shrink-0">
              <img alt={m.name} loading="lazy" width={44} height={44} src={m.img} className="rounded-full object-cover w-11 h-11" />
              <div className="flex flex-col text-left">
                <span className="text-[#304F67] text-base font-medium whitespace-nowrap">{m.name}</span>
                <span className="text-[#6E8495] text-sm whitespace-nowrap">{m.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Final note + footer                                                */
/* ------------------------------------------------------------------ */
export function Finale() {
  return (
    <>
      <Divider label="Final Note" className="mb-17.5" />
      <div style={{ backgroundImage: 'linear-gradient(to bottom, #EFEFEF 50%, rgba(239, 239, 239, 0) 100%), url(assets/footer/footer.png)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }} className="flex items-center md:px-7 justify-center rounded-b-[29px] w-full z-11 pb-[300px] md:pb-[440px]">
        <div className="max-w-[660px] mx-auto flex flex-col max-md:items-center max-md:text-center md:gap-8 w-full">
          <P extra="max-md:hidden">Thanks for reading this far, lastly we want to add is...</P>
          <P extra="max-md:hidden">
            Kree8 is for founders who care about how people perceive their brand, about how a{' '}
            <Highlight>good design</Highlight> impact on conversion and customer experience.
          </P>
          <P extra="max-md:hidden">If that’s you, we’ll make sure you don’t have to worry about the brand in terms of designs that’s our promise..</P>
          <P extra="max-md:hidden">
            Someday, you’ll look back at{' '}
            <span className="inline-block align-middle -translate-y-px mx-0 overflow-visible">
              <img alt="image" loading="lazy" width={36} height={22} src="assets/early.png" />
            </span>{' '}
            your early product. And you’ll remember two things:
          </P>
          <P extra="max-md:hidden">The moment it finally felt right. And the team that helped you get there.</P>
          <div className="flex flex-col">
            <P extra="text-lg md:text-2xl">You don’t need ten tools.</P>
            <P extra="text-lg md:text-2xl">You don’t need to overthink this.</P>
            <P extra="text-lg md:text-2xl">.</P>
            <P extra="text-lg md:text-2xl">.</P>
          </div>
          <P extra="text-lg md:text-2xl">
            You just need <Highlight>Kree8</Highlight>
          </P>
          <div className="flex items-center gap-8 max-md:mt-8">
            <div className="flex flex-col items-center justify-center">
              <div className="h-25 flex items-end">
                <img alt="signjay" loading="lazy" width={143} height={73} src="assets/jaysign.png" className="w-[108px] h-[55px] md:w-[143px] md:h-[73px]" />
              </div>
              <span className="text-[#304F67] text-base text-center">Jay Dwivedi</span>
              <span className="text-[#A0AFBB] text-sm text-center">Co-founder</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <div className="h-25 flex items-end">
                <img alt="satyasign" loading="lazy" width={143} height={73} src="assets/satyasign.png" className="w-[78px] h-[78px] md:w-[143px] md:h-[73px] rotate-[10deg] translate-y-3" />
              </div>
              <span className="text-[#304F67] text-base text-center">Satya</span>
              <span className="text-[#A0AFBB] text-sm text-center">Co-founder</span>
            </div>
          </div>
          <div className="flex md:items-center gap-2.5 max-md:mt-8 max-md:w-full max-md:px-4 max-md:flex-col">
            <div className="max-md:w-full">
              <a href={MAILTO_CALL} className="flex bg-white items-center max-md:w-full rounded-full px-5.75 py-4 justify-center gap-1.5 shadow-[0px_1.67px_4.18px_0px_#B5BBCB4F,0px_17.57px_10.88px_0px_#B5BCCB29,0px_31.8px_12.55px_0px_#B5BCCB0D,0px_50.21px_14.23px_0px_#B5C1CB03]">
                <span className="flex items-center gap-1.5 pointer-events-none">
                  <img alt="meet" width={22} height={18} src="assets/meet.svg" />
                  <span className="text-[#304F67] text-base font-medium">Book a Call</span>
                </span>
              </a>
            </div>
            <div>
              <a className="flex bg-white items-center rounded-full px-5.75 py-4 justify-center gap-1.5 shadow-[0px_1.67px_4.18px_0px_#B5BBCB4F,0px_17.57px_10.88px_0px_#B5BCCB29,0px_31.8px_12.55px_0px_#B5BCCB0D,0px_50.21px_14.23px_0px_#B5C1CB03]" href="#wt-services">
                <span className="flex items-center gap-1.5 pointer-events-none">
                  <img alt="see-projects" width={22} height={17.7} src="assets/see-projects.svg" />
                  <span className="text-[#304F67] text-base font-medium">See Projects</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export function Footer() {
  return (
    <div className="flex max-lg:flex-col items-center justify-between gap-5 pt-10 max-w-275 px-10 mx-auto w-full">
      <div className="flex items-center gap-4">
        <a className="text-[#457176] text-sm" href="#pricing">Pricing</a>
        <a className="text-[#457176] text-sm" href="#projects">Our Works</a>
        <a target="_blank" rel="noopener" className="text-[#457176] text-sm" href="https://linkedin.com/company/webturnerai">LinkedIn</a>
        <a target="_blank" rel="noopener" className="text-[#457176] text-sm" href="https://instagram.com/webturnerai">Instagram</a>
        <a target="_blank" rel="noopener" className="text-[#457176] text-sm" href="https://github.com/Aicodebyprince">GitHub</a>
      </div>
      <p className="text-[#6E8495] text-sm">© {new Date().getFullYear()} WebTurner AI | All rights reserved</p>
    </div>
  )
}

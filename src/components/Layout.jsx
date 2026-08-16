import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { BRANDS, MAILTO_CALL, NAV_ITEMS, SOCIALS, WHATSAPP } from '../data.js'
import { IconCareer, IconDots, IconHome, IconMeet, IconPlayground, IconPricing, IconProjects, IconTelegram } from './icons.jsx'
import { useReveal } from '../hooks.js'

const NAV_ICONS = { home: IconHome, projects: IconProjects, playground: IconPlayground, pricing: IconPricing, career: IconCareer }

/* ------------------------------------------------------------------ */
/*  Desktop sidebar (route-aware active state)                         */
/* ------------------------------------------------------------------ */
export function Sidebar() {
  const { ref, inView } = useReveal(0.2)
  const { pathname } = useLocation()

  const isActive = (to) => {
    if (to === '#') return false
    if (to === '/') return pathname === '/'
    // All project categories share one nav item.
    if (to.startsWith('/projects')) return pathname.startsWith('/projects')
    return pathname.startsWith(to)
  }

  return (
    <aside
      className="w-[270px] xl:w-[320px] shrink-0 h-full p-5 hidden md:flex flex-col justify-between"
      style={{ background: 'linear-gradient(270deg, rgba(232, 232, 232, 0) 0%, #E8E8E8 60%)' }}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div style={{ width: 150 }} className="relative h-[40px]">
            <Link className="block w-full h-full" to="/" aria-label="WebTurner AI">
              <img src="images/logo.png" alt="WebTurner AI logo" style={{ height: 34, width: 'auto', borderRadius: 8, display: 'block' }} />
            </Link>
          </div>
          <button
            type="button"
            className="size-[42px] cursor-pointer flex items-center justify-center"
            aria-label="Menu"
            title="More options"
          >
            <IconDots />
          </button>
        </div>

        <div className="flex flex-col overflow-hidden">
          <div className="w-full border-t border-[#D6DCE1]" />
          <div className="w-full border-t border-white/50" />
        </div>

        <nav className="flex flex-col gap-1" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const Icon = NAV_ICONS[item.icon]
            const active = isActive(item.to)
            const inner = (
              <>
                <span className="flex items-center gap-1.5 transition-all ease-in-out duration-150 group-hover:opacity-70">
                  <Icon />
                  <span className={'text-base tracking-[0%] ' + (active ? 'font-semibold text-[#456176]' : 'font-medium text-[#456176]')}>
                    {item.label}
                  </span>
                </span>
                {item.soon && (
                  <span className="bg-[#D5DBE073] flex items-center justify-center px-2 h-6.25 rounded-md">
                    <span className="text-[#456176] text-xs font-medium">Coming soon</span>
                  </span>
                )}
              </>
            )
            const cls =
              'flex items-center border border-transparent transition-all h-[54px] ease-in-out duration-200 group justify-between px-5 py-4' +
              (active
                ? ' bg-[#F0F2F5] rounded-[50px] shadow-[0px_1.67357px_4.18394px_0px_rgba(181,186,203,0.31),0px_17.5725px_10.8782px_0px_rgba(181,187,203,0.16),0px_31.7979px_12.5518px_0px_rgba(181,187,203,0.05),0px_50.2072px_14.2254px_0px_rgba(181,193,203,0.01),inset_0px_7px_32px_0px_rgb(255,255,255)]'
                : '')
            return item.soon ? (
              <span key={item.label} className={cls + ' opacity-70 cursor-not-allowed'}>
                {inner}
              </span>
            ) : (
              <Link key={item.label} to={item.to} className={cls}>
                {inner}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="px-5 flex flex-col gap-3">
        <span className="uppercase text-[#304F6866] font-bold text-sm h-5">Start Project</span>
        <div className="flex flex-col gap-1">
          <a href={MAILTO_CALL} className="py-4 flex items-center gap-1.5 hover:opacity-70 transition-opacity ease-in-out duration-200">
            <IconMeet />
            <span className="text-[#456176] text-base font-medium h-6">Book a Call</span>
          </a>
          <a target="_blank" rel="noopener" href={WHATSAPP} className="py-4 flex items-center gap-1.5 hover:opacity-70 transition-opacity ease-in-out duration-200">
            <IconTelegram />
            <span className="text-[#456176] text-base font-medium h-6">Send a Message</span>
          </a>
        </div>
      </div>

      <div ref={ref} className={'flex flex-col gap-3 relative' + (inView ? ' worked-fade in' : ' worked-fade')}>
        <span className="uppercase text-[#304F6866] font-bold text-sm pl-5">
          Worked with <span className="text-[#456176]">130+ Brands</span>
        </span>
        <div className="py-3.25 px-2 flex flex-wrap">
          {BRANDS.map((brand) => (
            <div key={brand} className="p-2 cursor-pointer transition-opacity duration-200 ease-out" style={{ opacity: 1 }}>
              <img alt={brand} width={91} height={22} src={`assets/brands/${brand}.svg`} style={{ color: 'transparent' }} />
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}

/* ------------------------------------------------------------------ */
/*  Mobile header + slide-down menu (back button for playground)        */
/* ------------------------------------------------------------------ */
export function MobileHeader({ showBack = false }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  return (
    <div className="flex flex-col px-4 md:hidden pb-0 relative z-[99] sticky top-0" style={{ backgroundColor: 'rgba(232, 232, 232, 0.92)', backdropFilter: 'blur(12px)' }}>
      <div className="h-[74px] flex items-center justify-between relative">
        <div className="flex items-center flex-1">
          {showBack ? (
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="size-14 rounded-full flex items-center justify-center bg-white shadow-[0px_1.67px_4.18px_0px_rgba(181,186,203,0.31),0px_17.57px_10.87px_0px_rgba(181,187,203,0.16),inset_0px_7px_32px_0px_rgb(255,255,255)]"
            >
              <img alt="Back" width={36} height={36} src="assets/arrow-left.svg" />
            </button>
          ) : (
            <Link className="block" to="/" aria-label="WebTurner AI">
              <img src="images/logo.png" alt="WebTurner AI logo" style={{ height: 34, width: 'auto', borderRadius: 8, display: 'block' }} />
            </Link>
          )}
        </div>
        <button
          type="button"
          className="size-14 rounded-full flex items-center justify-center transition-all duration-300"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <div className={open ? 'rotate-90 transition-transform duration-300' : 'transition-transform duration-300'}>
            <img alt="Menu" width={36} height={36} src="assets/burger.svg" />
          </div>
        </button>
      </div>
      <div
        className="flex flex-col w-full origin-left overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? 320 : 0, opacity: open ? 1 : 0 }}
      >
        <div className="w-full border-t border-white/50" />
        <div className="w-full border-t border-[#D6DCE1]" />
        <div className="flex flex-col py-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-3 px-2 text-[#456176] text-base font-medium"
            >
              {item.label}
              {item.soon && <span className="text-xs text-[#45617666]">Coming soon</span>}
            </Link>
          ))}
          <a href={MAILTO_CALL} onClick={() => setOpen(false)} className="mt-2 py-3.5 px-4 text-center bg-[#14334D] text-white rounded-full text-sm font-medium">
            Book a Discovery Call
          </a>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Shared footer (subpages)                                           */
/* ------------------------------------------------------------------ */
export function SiteFooter() {
  return (
    <div className="flex max-lg:flex-col items-center justify-between gap-5 pt-10 max-w-275 px-10 mx-auto w-full pb-10">
      <div className="flex items-center gap-4">
        <Link className="text-[#457176] text-sm" to="/pricing">Pricing</Link>
        <Link className="text-[#457176] text-sm underline" to="/projects/mobile-apps">Our Works</Link>
        <a target="_blank" rel="noopener" className="text-[#457176] text-sm" href={SOCIALS.linkedin}>LinkedIn</a>
        <a target="_blank" rel="noopener" className="text-[#457176] text-sm" href={SOCIALS.instagram}>Instagram</a>
        <a target="_blank" rel="noopener" className="text-[#457176] text-sm" href={SOCIALS.github}>GitHub</a>
      </div>
      <p className="text-[#6E8495] text-sm">© {new Date().getFullYear()} WebTurner AI | All rights reserved</p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Site shell — green frame, sidebar, scrollable content column        */
/* ------------------------------------------------------------------ */
export default function SiteLayout({ children, showBack = false }) {
  return (
    <div className="min-h-dvh max-w-[1920px] mx-auto" style={{ backgroundColor: '#38CB00' }}>
      <div className="p-2.5 md:p-5">
        <div className="rounded-[30px] max-w-full mx-auto max-md:rounded-[18px]" style={{ background: '#E8E8E8' }}>
          <div className="flex justify-center md:items-stretch md:h-[calc(100dvh-40px)] md:overflow-hidden">
            <Sidebar />

            <div className="flex-1 min-w-0 rounded-[30px] bg-[#EFEFEF] max-md:rounded-[18px] card-enter flex flex-col md:overflow-y-auto">
              <MobileHeader showBack={showBack} />
              <main className="flex-1 flex flex-col">{children}</main>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import SiteLayout from '../components/Layout.jsx'
import { useReveal } from '../hooks.js'
import {
  APP_STORE_APPS, MAILTO_CALL, PROJECT_CATEGORIES, WHATSAPP,
  WORK_BRANDING, WORK_MOBILE_APPS, WORK_WEB_APPS, WORK_WEBSITES,
} from '../data.js'
import { IconMeet, IconTelegram } from '../components/icons.jsx'

const WORK_BY_SLUG = {
  'mobile-apps': WORK_MOBILE_APPS,
  'web-apps': WORK_WEB_APPS,
  websites: WORK_WEBSITES,
  branding: WORK_BRANDING,
}

function WorkStack({ items, label }) {
  const { ref, inView } = useReveal(0.05)
  return (
    <div
      ref={ref}
      className={'flex flex-col gap-5 relative' + (inView ? ' worked-fade in' : ' worked-fade')}
      aria-label={label}
    >
      {items.map((item, i) => (
        <div
          key={i}
          className="flex relative items-center flex-col w-full max-w-[1100px] bg-[#EFEFEF] mx-auto rounded-[29px] overflow-hidden"
          style={{ boxShadow: '0px 1.67px 4.18px 0px #B7B5CB4F, 0px 8.37px 8.37px 0px #B7B5CB45, 0px 17.57px 10.88px 0px #B7B5CB29, 0px 31.8px 12.55px 0px #B7B5CB0D, 0px 50.21px 14.23px 0px #B7B5CB03' }}
        >
          <img src={item.src} alt={item.alt} loading="lazy" className="w-full h-auto rounded-[29px]" />
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  App store — phone screenshots strip per app                        */
/* ------------------------------------------------------------------ */
function AppStoreStack() {
  const { ref, inView } = useReveal(0.05)
  return (
    <div ref={ref} className={'flex flex-col gap-5 relative' + (inView ? ' worked-fade in' : ' worked-fade')}>
      {APP_STORE_APPS.map((app) => (
        <div
          key={app.project}
          className="flex relative flex-col w-full max-w-[1100px] bg-[#EFEFEF] mx-auto rounded-[29px] text-black"
          style={{ boxShadow: '0px 1.67px 4.18px 0px #B7B5CB4F, 0px 8.37px 8.37px 0px #B7B5CB45, 0px 17.57px 10.88px 0px #B7B5CB29, 0px 31.8px 12.55px 0px #B7B5CB0D, 0px 50.21px 14.23px 0px #B7B5CB03' }}
        >
          <div className="p-5 flex items-center gap-4 w-full">
            <img
              src={`assets/work/app-store/project${app.project}/logo/512.avif`}
              alt={`${app.name} logo`}
              loading="lazy"
              className="w-full rounded-[20px] w-[78px] h-[78px] object-cover"
              style={{ maxWidth: 78 }}
            />
            <div className="flex flex-col">
              <span className="text-[#304F67] text-xl font-semibold">{app.name}</span>
              <span className="text-[#A0AFBB] text-lg">{app.tagline}</span>
            </div>
          </div>
          <div className="p-5 flex gap-5 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <img
                key={n}
                src={`assets/work/app-store/project${app.project}/${n}/946.avif`}
                alt={`${app.name} screenshot ${n}`}
                loading="lazy"
                className="w-full rounded-[20px] shrink-0 md:max-w-[310px] w-[171px] h-[370px] md:w-[310px] md:h-[670px] object-cover"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  CTA + footer block (shared by all project pages)                   */
/* ------------------------------------------------------------------ */
export function ProjectsCta() {
  return (
    <div className="flex items-center justify-center w-full py-12 px-4">
      <div className="flex flex-col items-center my-3.5 w-full">
        <h3 className="uppercase text-2xl text-[#304F67] leading-9.5 font-extrabold tracking-[-0.02em] phudu_45f17b79-module__oCHLOa__className text-center">
          Let&apos;s create something
        </h3>
        <h3 className="uppercase text-2xl text-[#304F67] leading-9.5 font-extrabold tracking-[-0.02em] phudu_45f17b79-module__oCHLOa__className text-center">
          big together :)
        </h3>
        <div className="flex items-center max-md:flex-col gap-2.5 w-full justify-center mt-4">
          <div className="max-md:w-full">
            <a target="_blank" rel="noopener" className="px-3.5 bg-[#304F67] flex w-full md:w-[201px] shrink-0 items-center justify-center gap-1.5 py-3.25 rounded-full" href={WHATSAPP}>
              <span className="flex items-center gap-1.5 pointer-events-none">
                <IconTelegram />
                <span className="text-white text-base whitespace-nowrap font-medium">Send a Message</span>
              </span>
            </a>
          </div>
          <div className="max-md:w-full">
            <a
              href={MAILTO_CALL}
              className="px-3.5 w-full md:w-[201px] shrink-0 justify-center bg-[#FFFFFF] shadow-[0_1.67357px_4.18394px_0_rgba(181,186,203,0.31),_0_17.5725px_10.8782px_0_rgba(181,187,203,0.16),_0_31.7979px_12.5518px_0_rgba(181,187,203,0.05),_0_50.2072px_14.2254px_0_rgba(181,193,203,0.01),inset_0_7px_32px_0_rgb(255,255,255)] flex items-center gap-1.5 py-3.25 rounded-full"
            >
              <span className="flex items-center gap-1.5 pointer-events-none">
                <IconMeet />
                <span className="text-[#304F67] text-base font-medium">Book a Call</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Projects page                                                      */
/* ------------------------------------------------------------------ */
export default function ProjectsPage() {
  const { category = 'websites' } = useParams()
  const topRef = useRef(null)

  useEffect(() => {
    topRef.current?.scrollIntoView({ block: 'start' })
  }, [category])

  const active = PROJECT_CATEGORIES.find((c) => c.slug === category)
  if (!active) return null

  const pill = (isActive) =>
    'px-5.5 py-4 rounded-full transition-all cursor-pointer ease-in-out duration-200' +
    (isActive
      ? ' bg-white/70 book-call-button shadow-[0px_1.67px_4.18px_0px_rgba(181,186,203,0.31),0px_17.57px_10.88px_0px_rgba(181,187,203,0.16),0px_31.8px_12.55px_0px_rgba(181,187,203,0.05),0px_50.21px_14.23px_0px_rgba(181,193,203,0.01),inset_0px_7px_32px_0px_rgb(255,255,255)]'
      : '')

  return (
    <SiteLayout>
      <div ref={topRef} style={{ scrollMarginTop: 80 }}>
        <div className="w-full px-2.5 md:px-8 pt-6">
          <div className="flex items-center justify-center flex-wrap gap-1">
            {PROJECT_CATEGORIES.map((c) => (
              <Link key={c.slug} to={`/projects/${c.slug}`} className={pill(c.slug === category)}>
                <span className="text-[#304F67] whitespace-nowrap text-base font-medium">{c.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="w-full px-2.5 md:px-8 py-6">
          {category === 'app-store-screenshots' ? (
            <AppStoreStack />
          ) : (
            <WorkStack items={WORK_BY_SLUG[category] ?? []} label={active.label} />
          )}
        </div>

        <ProjectsCta />
      </div>
    </SiteLayout>
  )
}

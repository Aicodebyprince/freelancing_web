import { useState } from 'react'
import { MAILTO_CALL, WHATSAPP, WT_FAQ, WT_SERVICES } from '../data.js'
import { Divider } from './Sections.jsx'
import { useReveal } from '../hooks.js'

/* ------------------------------------------------------------------ */
/*  WebTurner AI section — services, FAQ, contact (Kree8-style light)  */
/* ------------------------------------------------------------------ */
export function WebTurner() {
  const { ref, inView } = useReveal(0.08)
  return (
    <>
      <Divider label="Built by WebTurner AI" />

      <div className="my-17.5 md:px-7 px-4 flex items-center justify-center w-full">
        <div className="max-w-[980px] mx-auto flex flex-col gap-10 w-full">
          <div className="flex flex-col gap-4">
            <p className="text-[#304F67] text-[28px] md:text-[40px] font-semibold tracking-[-0.04em] leading-[115%]">
              WebTurner AI — websites, portals &amp; automations that{' '}
              <span className="wt-brand-teal">work for you</span>
            </p>
            <p className="text-[#6E8495] text-base md:text-lg max-w-[620px]">
              From high-converting websites to custom dashboards, client portals, and AI
              automations — one team that sees the whole picture.
            </p>
          </div>

          <div ref={ref} className={'wt-grid' + (inView ? ' reveal-up in' : ' reveal-up')}>
            {WT_SERVICES.map((s) => (
              <div key={s.title} className="wt-card">
                <div className="wt-ic" style={{ background: s.tint }}>{s.emoji}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
                <span className="wt-tag">{s.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Divider label="Common Questions" />

      <div className="my-17.5 md:px-7 px-4 flex items-center justify-center w-full">
        <div className="max-w-[660px] mx-auto flex flex-col gap-8 w-full">
          <p className="text-[#304F67] text-[28px] md:text-[36px] font-semibold tracking-[-0.04em]">
            Questions? Answered.
          </p>
          <Faq />
        </div>
      </div>

      <Divider label="Let’s Talk" />

      <div className="my-17.5 md:px-7 px-4 flex items-center justify-center w-full">
        <div className="max-w-[760px] mx-auto flex flex-col gap-8 w-full items-center">
          <p className="text-[#304F67] text-[28px] md:text-[36px] font-semibold tracking-[-0.04em] text-center">
            Have a project in mind? <span className="wt-brand-teal">Let’s build it.</span>
          </p>
          <div className="wt-contact w-full">
            <a href={MAILTO_CALL}>
              <b>📧 hello@webturnerai.tech</b>
              <span>Book a free strategy call</span>
            </a>
            <a target="_blank" rel="noopener" href={WHATSAPP}>
              <b>💬 +91 93215 42484</b>
              <span>Chat with us on WhatsApp</span>
            </a>
            <div>
              <b>⚡ 2–8 week delivery</b>
              <span>Fast, on-time, no surprises</span>
            </div>
          </div>
          <div className="wt-cta mt-2">
            <a className="wt-primary" href={MAILTO_CALL}>Book a Free Strategy Call</a>
            <a className="wt-wa" target="_blank" rel="noopener" href={WHATSAPP}>Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="wt-faq">
      {WT_FAQ.map((item, i) => (
        <details key={item.q} open={open === i} onToggle={(e) => e.target.open && setOpen(i)}>
          <summary onClick={(e) => { e.preventDefault(); setOpen(open === i ? -1 : i) }}>
            {item.q}
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  )
}

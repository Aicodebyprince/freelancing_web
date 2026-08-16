import { Link } from 'react-router-dom'
import SiteLayout from '../components/Layout.jsx'

export default function NotFoundPage() {
  return (
    <SiteLayout>
      <div className="flex flex-col items-center justify-center gap-6 py-28 px-6 text-center flex-1">
        <h1 className="uppercase text-7xl text-[#304F67] font-extrabold tracking-[-0.04em] phudu_45f17b79-module__oCHLOa__className">
          404
        </h1>
        <p className="text-[#6E8495] text-lg max-w-sm">
          This page could not be found. Let&apos;s get you back to something great.
        </p>
        <Link
          to="/"
          className="px-5.5 py-4 rounded-full bg-white/70 book-call-button shadow-[0px_1.67px_4.18px_0px_rgba(181,186,203,0.31),0px_17.57px_10.88px_0px_rgba(181,187,203,0.16),inset_0px_7px_32px_0px_rgb(255,255,255)]"
        >
          <span className="text-[#304F67] text-base font-medium">Back to Home</span>
        </Link>
      </div>
    </SiteLayout>
  )
}

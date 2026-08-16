import SiteLayout from '../components/Layout.jsx'
import { Pricing } from '../components/Sections.jsx'

export default function PricingPage() {
  return (
    <SiteLayout>
      <div className="pt-8 md:pt-14">
        <div className="flex items-center justify-center w-full mb-2">
          <h1 className="uppercase text-[28px] md:text-4xl text-[#304F67] font-extrabold tracking-[-0.02em] phudu_45f17b79-module__oCHLOa__className">
            Pricing
          </h1>
        </div>
        <Pricing />
      </div>
    </SiteLayout>
  )
}

import Hero from '../components/Hero.jsx'
import { Finale, Footer, Pricing, Showcase, Story, Team, Testimonials, Versatility } from '../components/Sections.jsx'
import { WebTurner } from '../components/WebTurner.jsx'
import SiteLayout from '../components/Layout.jsx'

export default function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <Story />
      <Versatility />
      <Showcase />
      <Pricing />
      <Testimonials />
      <WebTurner />
      <Team />
      <Finale />
      <Footer />
    </SiteLayout>
  )
}

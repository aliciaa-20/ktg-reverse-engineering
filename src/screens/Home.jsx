import HeroRing from '../components/HeroRing.jsx'
import PerksMarquee from '../components/PerksMarquee.jsx'
import Manifesto from '../components/Manifesto.jsx'
import Departments from '../components/Departments.jsx'
import TheEdit from '../components/TheEdit.jsx'
import Spotlight from '../components/Spotlight.jsx'
import LaunchOffer from '../components/LaunchOffer.jsx'
import PerksRow from '../components/PerksRow.jsx'
import Partners from '../components/Partners.jsx'
import Testimonials from '../components/Testimonials.jsx'

export default function Home() {
  return (
    <>
      <HeroRing />
      <PerksMarquee />
      <Manifesto />
      <Departments />
      <TheEdit />
      <Spotlight />
      <LaunchOffer />
      <PerksRow />
      <Partners />
      <Testimonials />
      {/* TODO(spec): remaining home sections between the manifesto and the footer */}
    </>
  )
}

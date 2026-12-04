import HeroRing from '../components/HeroRing.jsx'
import PerksMarquee from '../components/PerksMarquee.jsx'
import Manifesto from '../components/Manifesto.jsx'

export default function Home() {
  return (
    <>
      <HeroRing />
      <PerksMarquee />
      <Manifesto />
      {/* TODO(spec): remaining home sections between the manifesto and the footer */}
    </>
  )
}

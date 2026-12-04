import HeroRing from '../components/HeroRing.jsx'
import PerksMarquee from '../components/PerksMarquee.jsx'
import Manifesto from '../components/Manifesto.jsx'
import Departments from '../components/Departments.jsx'
import TheEdit from '../components/TheEdit.jsx'
import Spotlight from '../components/Spotlight.jsx'

export default function Home() {
  return (
    <>
      <HeroRing />
      <PerksMarquee />
      <Manifesto />
      <Departments />
      <TheEdit />
      <Spotlight />
      {/* TODO(spec): remaining home sections between the manifesto and the footer */}
    </>
  )
}

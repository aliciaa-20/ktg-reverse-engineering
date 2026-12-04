import HeroRing from '../components/HeroRing.jsx'
import PerksMarquee from '../components/PerksMarquee.jsx'
import Manifesto from '../components/Manifesto.jsx'
import Departments from '../components/Departments.jsx'
import TheEdit from '../components/TheEdit.jsx'

export default function Home() {
  return (
    <>
      <HeroRing />
      <PerksMarquee />
      <Manifesto />
      <Departments />
      <TheEdit />
      {/* TODO(spec): remaining home sections between the manifesto and the footer */}
    </>
  )
}

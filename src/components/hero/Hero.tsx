import { SmokeCanvas } from '../background/SmokeCanvas'
import { Navbar } from '../layout/Navbar'
import { SocialLinks } from '../layout/SocialLinks'
import { HeroDetails } from './HeroDetails'
import { NameBlock } from './NameBlock'
import { ScrollIndicator } from './ScrollIndicator'

export function Hero() {
  return (
    <section className="hero" id="home">
      <SmokeCanvas />
      <Navbar />
      <div className="hero-content">
        <NameBlock />
        <HeroDetails />
      </div>
      <SocialLinks />
      <ScrollIndicator />
      <div className="hero-exit" aria-hidden="true" />
    </section>
  )
}

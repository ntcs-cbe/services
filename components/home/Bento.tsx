import Nav from './nav/Nav';
import Hero from './hero/Hero';
import MobileSection from './mobile/MobileSection';
import LaptopTransition from './laptop/LaptopTransition';
import LaptopSection from './laptop/LaptopSection';
import FeaturesSection from './features/FeaturesSection';
import ReviewsSection from './reviews/ReviewsSection';
import Faq from './faq/Faq';
import ContactSection from './contact/ContactSection';
import FooterSection from './footer/FooterSection';
import SmoothScroll from './SmoothScroll';
import s from './home.module.css';

/** Homepage: nav, then hero -> mobile -> (transition) -> laptop -> reviews -> visit, then footer. */
export default function Home() {
  return (
    <div className={s.root}>
      <SmoothScroll />
      <Nav />
      <main id="top">
        <Hero />
        <MobileSection />
        <LaptopTransition />
        <LaptopSection />
        <FeaturesSection />
        <ReviewsSection />
        <Faq />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
}

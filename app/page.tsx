import Home from '@/components/home/Bento';
import { faqJsonLd } from '@/lib/structured-data';

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\u003c') }} />
      <Home />
    </>
  );
}

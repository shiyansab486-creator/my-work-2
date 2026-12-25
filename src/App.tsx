import { useCallback, useEffect, useState } from 'react';
import { HeaderHeroAbout } from './components/HeaderHeroAbout';
import { Modals, type ModalState } from './components/Modals';
import { OrbitMarqueesFaqFooter } from './components/OrbitMarqueesFaqFooter';
import { ServicesWhyLedgerErp } from './components/ServicesWhyLedgerErp';
import { ARTICLES, REVIEWS, SERVICES, WHY_ITEMS } from './data/siteData';

const COUNTS = {
  svc: SERVICES.length,
  why: WHY_ITEMS.length,
  rev: REVIEWS.length,
  art: ARTICLES.length,
};

export default function App() {
  const [modal, setModal] = useState<ModalState>(null);
  const [offerOpen, setOfferOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  // Trigger Year-End Offer Popup 700ms after mount (exact behavior of original site)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOfferOpen(true);
    }, 700);
    return () => window.clearTimeout(timer);
  }, []);

  // Scroll progress bar fallback for browsers without animation-timeline: scroll(root)
  useEffect(() => {
    const supportsTimeline =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('animation-timeline: scroll(root)');
    if (supportsTimeline) return;

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTo = useCallback((selector: string) => {
    if (selector === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenService = useCallback((index: number) => {
    setOfferOpen(false);
    setModal({ kind: 'svc', index });
  }, []);

  const handleOpenWhy = useCallback((index: number) => {
    setOfferOpen(false);
    setModal({ kind: 'why', index });
  }, []);

  const handleOpenReview = useCallback((index: number) => {
    setOfferOpen(false);
    setModal({ kind: 'rev', index });
  }, []);

  const handleOpenArticle = useCallback((index: number) => {
    setOfferOpen(false);
    setModal({ kind: 'art', index });
  }, []);

  const handleMoveModal = useCallback((delta: number) => {
    setModal((prev) => {
      if (!prev) return null;
      const n = COUNTS[prev.kind];
      return { kind: prev.kind, index: (prev.index + delta + n) % n };
    });
  }, []);

  const supportsScrollTimeline =
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('animation-timeline: scroll(root)');

  return (
    <div
      id="home"
      style={{
        fontFamily: "'Metropolis', sans-serif",
        color: '#333333',
        background: '#FFFFFF',
        width: '100%',
        overflowX: 'hidden',
      }}
    >
      <div
        className="sprog"
        aria-hidden="true"
        style={supportsScrollTimeline ? undefined : { transform: `scaleX(${scrollPct})` }}
      />

      <HeaderHeroAbout onOpenService={handleOpenService} onScrollTo={handleScrollTo} />

      <ServicesWhyLedgerErp
        onOpenService={handleOpenService}
        onOpenWhy={handleOpenWhy}
        onScrollTo={handleScrollTo}
      />

      <OrbitMarqueesFaqFooter
        onOpenReview={handleOpenReview}
        onOpenArticle={handleOpenArticle}
        onOpenService={handleOpenService}
        onScrollTo={handleScrollTo}
      />

      <Modals
        modal={modal}
        onCloseModal={() => setModal(null)}
        onMoveModal={handleMoveModal}
        offerOpen={offerOpen}
        onCloseOffer={() => setOfferOpen(false)}
        onScrollTo={handleScrollTo}
      />
    </div>
  );
}

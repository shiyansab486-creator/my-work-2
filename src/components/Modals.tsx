import React, { useEffect, useRef } from 'react';
import { ARTICLES, BRAND, REVIEWS, SERVICES, WHY_ITEMS } from '../data/siteData';
import { BrandLogo } from './BrandMark';

export type ModalState =
  | { kind: 'svc'; index: number }
  | { kind: 'why'; index: number }
  | { kind: 'rev'; index: number }
  | { kind: 'art'; index: number }
  | null;

interface ModalsProps {
  modal: ModalState;
  onCloseModal: () => void;
  onMoveModal: (delta: number) => void;
  offerOpen: boolean;
  onCloseOffer: () => void;
  onScrollTo: (selector: string) => void;
}

const pad2 = (n: number) => (n < 10 ? '0' : '') + n;

const ArrowBox: React.FC = () => (
  <span className="bx" aria-hidden="true">
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  </span>
);

export const Modals: React.FC<ModalsProps> = ({
  modal,
  onCloseModal,
  onMoveModal,
  offerOpen,
  onCloseOffer,
  onScrollTo,
}) => {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const offerCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (modal && closeRef.current) {
      closeRef.current.focus();
    }
  }, [modal]);

  useEffect(() => {
    if (offerOpen && offerCloseRef.current) {
      offerCloseRef.current.focus();
    }
  }, [offerOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modal) {
        if (e.key === 'Escape') {
          e.preventDefault();
          onCloseModal();
        } else if (e.key === 'ArrowRight') {
          onMoveModal(1);
        } else if (e.key === 'ArrowLeft') {
          onMoveModal(-1);
        }
      } else if (offerOpen && e.key === 'Escape') {
        e.preventDefault();
        onCloseOffer();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [modal, offerOpen, onCloseModal, onMoveModal, onCloseOffer]);

  const jumpTo = (selector: string) => {
    onCloseModal();
    onCloseOffer();
    window.setTimeout(() => onScrollTo(selector), 60);
  };

  const svc = modal?.kind === 'svc' ? SERVICES[modal.index] : null;
  const why = modal?.kind === 'why' ? WHY_ITEMS[modal.index] : null;
  const rev = modal?.kind === 'rev' ? REVIEWS[modal.index] : null;
  const art = modal?.kind === 'art' ? ARTICLES[modal.index] : null;

  return (
    <>
      {/* ============ DETAIL MODAL ============ */}
      {modal && (
        <div className="ov" onClick={onCloseModal}>
          <div
            className="dlg"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dlg-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="x"
              type="button"
              aria-label="Close"
              ref={closeRef}
              onClick={onCloseModal}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>

            {/* Service Detail Modal */}
            {svc && (
              <>
                <div className="side ledger-d">
                  <div
                    className="orb orb1"
                    style={{
                      width: 260,
                      height: 260,
                      background: 'rgba(108,192,74,.3)',
                      top: -80,
                      left: -80,
                    }}
                  />
                  <div style={{ position: 'relative' }}>
                    <div
                      className="anim"
                      style={{
                        fontSize: 110,
                        fontWeight: 800,
                        lineHeight: 0.9,
                        color: 'transparent',
                        WebkitTextStroke: '1.5px rgba(255,255,255,.3)',
                      }}
                    >
                      {svc.no}
                    </div>
                    <div
                      className="anim2"
                      style={{
                        width: 76,
                        height: 76,
                        marginTop: 22,
                        borderRadius: 14,
                        background: '#6CC04A',
                        color: '#171629',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 0 10px rgba(108,192,74,.15)',
                      }}
                    >
                      <svg
                        width="36"
                        height="36"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={svc.icon} />
                      </svg>
                    </div>
                  </div>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <button
                      className="navb"
                      type="button"
                      aria-label="Previous service"
                      onClick={() => onMoveModal(-1)}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M19 12H5M11 6l-6 6 6 6" />
                      </svg>
                    </button>
                    <button
                      className="navb"
                      type="button"
                      aria-label="Next service"
                      onClick={() => onMoveModal(1)}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </button>
                    <span
                      style={{
                        marginLeft: 6,
                        fontSize: 14,
                        fontWeight: 700,
                        color: 'rgba(255,255,255,.75)',
                      }}
                    >
                      {pad2(modal.index + 1)} / {SERVICES.length}
                    </span>
                  </div>
                </div>

                <div className="body">
                  <div className="tag anim">Our Services</div>
                  <h3
                    id="dlg-title"
                    className="anim"
                    style={{
                      fontSize: 32,
                      lineHeight: 1.2,
                      fontWeight: 800,
                      letterSpacing: '-0.02em',
                      color: '#171629',
                      margin: '16px 50px 0 0',
                    }}
                  >
                    {svc.title}
                  </h3>
                  <p
                    className="anim2"
                    style={{ fontSize: 17, fontWeight: 700, color: '#357A1C', margin: '16px 0 0' }}
                  >
                    {svc.tag}
                  </p>
                  <p
                    className="anim2"
                    style={{ fontSize: 17, lineHeight: 1.8, color: '#4A4D57', margin: '14px 0 0' }}
                  >
                    {svc.desc}
                  </p>
                  {svc.long && (
                    <p
                      className="anim3"
                      style={{
                        fontSize: 16,
                        lineHeight: 1.8,
                        color: '#4A4D57',
                        margin: '14px 0 0',
                        paddingLeft: 16,
                        borderLeft: '3px solid #6CC04A',
                      }}
                    >
                      {svc.long}
                    </p>
                  )}
                  <div
                    className="anim3"
                    style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 30 }}
                  >
                    <button
                      type="button"
                      className="btn btn-g"
                      onClick={() => jumpTo('#callback')}
                    >
                      Get a Quote <ArrowBox />
                    </button>
                    <button
                      type="button"
                      className="btn btn-o np"
                      onClick={() => jumpTo('#callback')}
                    >
                      Get a Call in 5 minutes
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Why Choose Us Modal */}
            {why && (
              <>
                <div
                  className="side ledger-d"
                  style={{ alignItems: 'center', justifyContent: 'center' }}
                >
                  <div
                    className="orb orb2"
                    style={{
                      width: 280,
                      height: 280,
                      background: 'rgba(42,150,211,.3)',
                      bottom: -90,
                      right: -80,
                    }}
                  />
                  <div
                    className="anim"
                    style={{
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 220,
                      height: 220,
                    }}
                  >
                    {why.vis === 'ring90' && (
                      <svg className="ring" width="220" height="220" viewBox="0 0 110 110" aria-hidden="true">
                        <circle
                          cx="55"
                          cy="55"
                          r="48"
                          fill="none"
                          stroke="rgba(255,255,255,.1)"
                          strokeWidth="8"
                        />
                        <circle
                          className="v p90"
                          cx="55"
                          cy="55"
                          r="48"
                          fill="none"
                          stroke="#6CC04A"
                          strokeWidth="8"
                          strokeLinecap="round"
                          transform="rotate(-90 55 55)"
                        />
                        <text
                          x="55"
                          y="62"
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="22"
                          fontWeight="800"
                          fontFamily="Metropolis, sans-serif"
                        >
                          90%
                        </text>
                      </svg>
                    )}

                    {why.vis === 'ring100' && (
                      <svg className="ring" width="220" height="220" viewBox="0 0 110 110" aria-hidden="true">
                        <circle
                          cx="55"
                          cy="55"
                          r="48"
                          fill="none"
                          stroke="rgba(255,255,255,.1)"
                          strokeWidth="8"
                        />
                        <circle
                          className="v p100"
                          cx="55"
                          cy="55"
                          r="48"
                          fill="none"
                          stroke="#2A96D3"
                          strokeWidth="8"
                          strokeLinecap="round"
                          transform="rotate(-90 55 55)"
                        />
                        <text
                          x="55"
                          y="62"
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="22"
                          fontWeight="800"
                          fontFamily="Metropolis, sans-serif"
                        >
                          100%
                        </text>
                      </svg>
                    )}

                    {why.vis === 'clock' && (
                      <svg width="200" height="200" viewBox="0 0 100 100" aria-hidden="true">
                        <circle cx="50" cy="50" r="44" fill="none" stroke="#6CC04A" strokeWidth="4" />
                        <line
                          className="hand"
                          x1="50"
                          y1="50"
                          x2="50"
                          y2="18"
                          stroke="#FFFFFF"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                        <line
                          className="hand m"
                          x1="50"
                          y1="50"
                          x2="72"
                          y2="50"
                          stroke="#2A96D3"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                        <circle cx="50" cy="50" r="4" fill="#6CC04A" />
                        <text
                          x="50"
                          y="80"
                          textAnchor="middle"
                          fill="#9BD67A"
                          fontSize="9"
                          fontWeight="800"
                          fontFamily="Metropolis, sans-serif"
                        >
                          24*7
                        </text>
                      </svg>
                    )}

                    {why.vis === 'bars' && (
                      <span
                        className="bars"
                        style={{
                          width: 200,
                          height: 160,
                          display: 'flex',
                          alignItems: 'flex-end',
                          gap: 10,
                        }}
                      >
                        <i style={{ height: '35%', animationDelay: '.1s' }} />
                        <i style={{ height: '55%', animationDelay: '.2s' }} />
                        <i style={{ height: '45%', animationDelay: '.3s' }} />
                        <i style={{ height: '75%', animationDelay: '.4s' }} />
                        <i style={{ height: '62%', animationDelay: '.5s' }} />
                        <i style={{ height: '100%', background: '#6CC04A', animationDelay: '.6s' }} />
                      </span>
                    )}

                    {why.vis === 'icon' && (
                      <span
                        style={{
                          width: 150,
                          height: 150,
                          borderRadius: 24,
                          background: '#6CC04A',
                          color: '#171629',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow:
                            '0 0 0 16px rgba(108,192,74,.15), 0 0 0 32px rgba(108,192,74,.07)',
                        }}
                      >
                        <svg
                          width="70"
                          height="70"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d={why.icon || ''} />
                        </svg>
                      </span>
                    )}
                  </div>
                </div>

                <div className="body">
                  <div className="tag anim">Why Choose us?</div>
                  <h3
                    id="dlg-title"
                    className="anim"
                    style={{
                      fontSize: 32,
                      lineHeight: 1.2,
                      fontWeight: 800,
                      letterSpacing: '-0.02em',
                      color: '#171629',
                      margin: '16px 50px 0 0',
                    }}
                  >
                    {why.title}
                  </h3>
                  <p
                    className="anim2"
                    style={{ fontSize: 18, lineHeight: 1.8, color: '#4A4D57', margin: '18px 0 0' }}
                  >
                    {why.desc}
                  </p>
                  <div className="anim3" style={{ marginTop: 28 }}>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: '.16em',
                        textTransform: 'uppercase',
                        color: '#4A4D57',
                      }}
                    >
                      Related
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
                      {why.rel.map((x) => (
                        <button
                          key={x.label}
                          type="button"
                          className="rel"
                          onClick={() => jumpTo(x.target)}
                        >
                          {x.label} <span aria-hidden="true">→</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div
                    className="anim3"
                    style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 30 }}
                  >
                    <button
                      type="button"
                      className="btn btn-g"
                      onClick={() => jumpTo('#callback')}
                    >
                      Get a Call in 5 minutes <ArrowBox />
                    </button>
                    <button
                      className="btn btn-o np"
                      type="button"
                      onClick={() => onMoveModal(1)}
                    >
                      Next reason
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Review Detail Modal */}
            {rev && (
              <>
                <div className="side ledger-d">
                  <div
                    className="orb orb1"
                    style={{
                      width: 260,
                      height: 260,
                      background: 'rgba(108,192,74,.3)',
                      top: -80,
                      right: -80,
                    }}
                  />
                  <div style={{ position: 'relative' }}>
                    <svg className="anim" width="80" height="66" viewBox="0 0 34 28" aria-hidden="true">
                      <path
                        d="M0 28V16.4C0 7.3 4.6 1.8 13.1 0l1.6 3.9C10 5.3 7.6 8.4 7.3 13h6.3v15zm19.3 0V16.4C19.3 7.3 23.9 1.8 32.4 0L34 3.9c-4.7 1.4-7.1 4.5-7.4 9.1h6.3v15z"
                        fill="#6CC04A"
                      />
                    </svg>
                    <div
                      className="anim2"
                      style={{
                        width: 90,
                        height: 90,
                        marginTop: 30,
                        borderRadius: 16,
                        background: '#6CC04A',
                        color: '#171629',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 30,
                        fontWeight: 800,
                      }}
                      aria-hidden="true"
                    >
                      {rev.init}
                    </div>
                    <div className="anim2" style={{ marginTop: 18, fontSize: 20, fontWeight: 800 }}>
                      {rev.name}
                    </div>
                    <div
                      className="anim3"
                      style={{ marginTop: 6, fontSize: 15, color: 'rgba(255,255,255,.72)' }}
                    >
                      {rev.company}
                    </div>
                  </div>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <button
                      className="navb"
                      type="button"
                      aria-label="Previous review"
                      onClick={() => onMoveModal(-1)}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M19 12H5M11 6l-6 6 6 6" />
                      </svg>
                    </button>
                    <button
                      className="navb"
                      type="button"
                      aria-label="Next review"
                      onClick={() => onMoveModal(1)}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </button>
                    <span
                      style={{
                        marginLeft: 6,
                        fontSize: 14,
                        fontWeight: 700,
                        color: 'rgba(255,255,255,.75)',
                      }}
                    >
                      {pad2(modal.index + 1)} / {REVIEWS.length}
                    </span>
                  </div>
                </div>

                <div
                  className="body"
                  style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
                >
                  <div className="tag anim">Our Customer Reviews</div>
                  <h3 id="dlg-title" className="sr">
                    {rev.name}
                  </h3>
                  <blockquote
                    className="anim2"
                    style={{
                      margin: '22px 40px 0 0',
                      fontSize: 21,
                      lineHeight: 1.65,
                      fontWeight: 500,
                      color: '#171629',
                    }}
                  >
                    {rev.text}
                  </blockquote>
                </div>
              </>
            )}

            {/* Blog Article Reader Modal */}
            {art && (
              <>
                <div className="side ledger-d" style={{ background: art.bg }}>
                  <div
                    className="orb orb1"
                    style={{
                      width: 260,
                      height: 260,
                      background: 'rgba(108,192,74,.28)',
                      top: -80,
                      left: -80,
                    }}
                  />
                  <div style={{ position: 'relative' }}>
                    <div
                      className="anim"
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: '.18em',
                        textTransform: 'uppercase',
                        color: art.accentText,
                      }}
                    >
                      Insights · Guide
                    </div>
                    <div
                      className="anim2"
                      style={{
                        marginTop: 18,
                        fontSize: 26,
                        lineHeight: 1.25,
                        fontWeight: 800,
                      }}
                    >
                      {art.title}
                    </div>
                    <p
                      className="anim3"
                      style={{
                        marginTop: 16,
                        fontSize: 15,
                        lineHeight: 1.65,
                        color: 'rgba(255,255,255,.82)',
                      }}
                    >
                      {art.summary}
                    </p>
                  </div>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <button
                      className="navb"
                      type="button"
                      aria-label="Previous article"
                      onClick={() => onMoveModal(-1)}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M19 12H5M11 6l-6 6 6 6" />
                      </svg>
                    </button>
                    <button
                      className="navb"
                      type="button"
                      aria-label="Next article"
                      onClick={() => onMoveModal(1)}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </button>
                    <span
                      style={{
                        marginLeft: 6,
                        fontSize: 14,
                        fontWeight: 700,
                        color: 'rgba(255,255,255,.75)',
                      }}
                    >
                      {pad2(modal.index + 1)} / {ARTICLES.length}
                    </span>
                  </div>
                </div>

                <div className="body">
                  <div className="tag anim">Our Articles</div>
                  <h3
                    id="dlg-title"
                    className="anim"
                    style={{
                      fontSize: 28,
                      lineHeight: 1.22,
                      fontWeight: 800,
                      letterSpacing: '-0.02em',
                      color: '#171629',
                      margin: '16px 50px 0 0',
                    }}
                  >
                    {art.title}
                  </h3>
                  <div className="anim2" style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {art.body.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        style={{ margin: 0, fontSize: 16, lineHeight: 1.78, color: '#4A4D57' }}
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                  <div
                    className="anim3"
                    style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}
                  >
                    <button
                      type="button"
                      className="btn btn-g"
                      onClick={() => jumpTo('#callback')}
                    >
                      Speak with an Advisor <ArrowBox />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ============ YEAR-END OFFER POPUP ============ */}
      {offerOpen && (
        <div className="yeo-ov" onClick={onCloseOffer}>
          <div
            className="yeo"
            role="dialog"
            aria-modal="true"
            aria-labelledby="yeo-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="yeo-x"
              type="button"
              aria-label="Close offer"
              onClick={onCloseOffer}
              ref={offerCloseRef}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <div className="yeo-l">
              <div className="yeo-tag">
                <i />
                Year-end offer
              </div>
              <div className="yeo-big" aria-hidden="true">
                <b>90%</b>
                <span>OFF</span>
              </div>
              <p className="yeo-yr">
                Close the year with your books, VAT and records handled by {BRAND.short}.
              </p>
            </div>

            <div className="yeo-r">
              <div className="yeo-logo">
                <BrandLogo height={40} />
              </div>
              <h2 id="yeo-title">
                Year-end offer: <span className="hl">90% off</span>
              </h2>
              <ul className="yeo-list">
                <li>
                  <em>Yearly Accounting</em>
                  <span className="yeo-pr">
                    <small>AED</small>3,499
                  </span>
                </li>
                <li>
                  <em>VAT Filing</em>
                  <span className="yeo-free">Free</span>
                </li>
              </ul>
              <div className="yeo-cta">
                <button
                  type="button"
                  className="yeo-b p"
                  onClick={() => jumpTo('#callback')}
                >
                  Claim the offer <span aria-hidden="true">→</span>
                </button>
                <button
                  type="button"
                  className="yeo-b o"
                  onClick={() => jumpTo('#callback')}
                >
                  WhatsApp us
                </button>
              </div>
              <div className="yeo-foot">
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo('#faq');
                  }}
                >
                  T&amp;C apply
                </a>
                <button className="yeo-later" type="button" onClick={onCloseOffer}>
                  Maybe later
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

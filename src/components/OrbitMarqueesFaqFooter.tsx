import React, { useState } from 'react';
import {
  ARTICLES,
  AUTHORITY_LOGOS,
  BRAND,
  FAQ_ITEMS,
  REVIEWS,
  SOFTWARE_ITEMS,
} from '../data/siteData';
import { AuthorityMark, BrandLogo, BrandWatermark, SoftwareMark } from './BrandMark';

const REQ = 'This field is required';
const BADMAIL = 'This field must contain a valid email';
const okMail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

interface OrbitMarqueesFaqFooterProps {
  onOpenReview: (index: number) => void;
  onOpenArticle: (index: number) => void;
  onOpenService: (index: number) => void;
  onScrollTo: (selector: string) => void;
}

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

const FiveStars: React.FC = () => (
  <span className="stars" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((s) => (
      <svg key={s} width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
      </svg>
    ))}
  </span>
);

export const OrbitMarqueesFaqFooter: React.FC<OrbitMarqueesFaqFooterProps> = ({
  onOpenReview,
  onOpenArticle,
  onOpenService,
  onScrollTo,
}) => {
  const [revPaused, setRevPaused] = useState(false);
  const [nlEmail, setNlEmail] = useState('');
  const [nlErr, setNlErr] = useState('');
  const [nlBusy, setNlBusy] = useState(false);
  const [nlSent, setNlSent] = useState(false);

  const logosA = [...AUTHORITY_LOGOS.slice(0, 13), ...AUTHORITY_LOGOS.slice(0, 13)];
  const logosB = [...AUTHORITY_LOGOS.slice(13), ...AUTHORITY_LOGOS.slice(13)];
  const reviewsA = [...REVIEWS.slice(0, 6), ...REVIEWS.slice(0, 6)];
  const reviewsB = [...REVIEWS.slice(6), ...REVIEWS.slice(6)];

  const handleLink = (e: React.MouseEvent, selector: string) => {
    e.preventDefault();
    onScrollTo(selector);
  };

  const handleNlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nlBusy) return;
    const v = nlEmail.trim();
    if (!v) {
      setNlErr(REQ);
      return;
    }
    if (!okMail(v)) {
      setNlErr(BADMAIL);
      return;
    }
    setNlBusy(true);
    setNlErr('');
    window.setTimeout(() => {
      setNlBusy(false);
      setNlSent(true);
    }, 450);
  };

  return (
    <>
      {/* ============ SOFTWARE ORBIT ============ */}
      <section
        id="software"
        className="sec ledger"
        style={{
          position: 'relative',
          padding: '120px 0 110px',
          backgroundColor: '#F7F9F6',
          overflow: 'hidden',
        }}
      >
        <div className="wrap">
          <div className="rv" style={{ textAlign: 'center', maxWidth: 760, margin: '0 auto 30px' }}>
            <div className="tag tag-c" style={{ justifyContent: 'center' }}>
              Our Compatibility with Accounting softwares
            </div>
            <h2
              className="h2"
              style={{
                fontSize: 44,
                lineHeight: 1.12,
                fontWeight: 800,
                letterSpacing: '-0.03em',
                color: '#171629',
                margin: '18px 0 0',
              }}
            >
              Our exceptional software capabilities
            </h2>
          </div>

          <div className="orbit rv s2">
            <svg
              aria-hidden="true"
              viewBox="0 0 900 440"
              preserveAspectRatio="none"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            >
              <path
                d="M90 430 A360 360 0 0 1 810 430"
                fill="none"
                stroke="#C7CBD6"
                strokeWidth="1.5"
                strokeDasharray="5 9"
              />
              <path
                d="M250 430 A200 200 0 0 1 650 430"
                fill="none"
                stroke="#C7CBD6"
                strokeWidth="1.5"
                strokeDasharray="5 9"
              />
            </svg>

            <div
              className="core"
              style={{
                position: 'absolute',
                left: '50%',
                top: '78%',
                transform: 'translate(-50%,-50%)',
              }}
            >
              <div
                style={{
                  width: 150,
                  height: 150,
                  borderRadius: '50%',
                  background: '#FFFFFF',
                  boxShadow:
                    '0 0 0 14px rgba(108,192,74,.14), 0 30px 60px -30px rgba(23,22,41,.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <BrandLogo height={36} compact />
              </div>
            </div>

            {SOFTWARE_ITEMS.map((w) => (
              <div
                key={w.name}
                className="bub"
                style={
                  {
                    '--x': w.x,
                    '--y': w.y,
                    animationDelay: w.delay,
                  } as React.CSSProperties
                }
                title={w.name}
              >
                <SoftwareMark short={w.short} sub={w.sub} />
              </div>
            ))}
          </div>

          <div className="rv" style={{ display: 'flex', justifyContent: 'center', marginTop: 30 }}>
            <button type="button" className="btn btn-n" onClick={() => onOpenService(6)}>
              Accounting Software Solutions <ArrowBox />
            </button>
          </div>
        </div>
      </section>

      {/* ============ APPROVED AUDITORS ============ */}
      <section
        id="approvals"
        className="sec"
        style={{ padding: '120px 0', background: '#FFFFFF', overflow: 'hidden' }}
      >
        <div className="wrap rv" style={{ marginBottom: 46 }}>
          <div className="tag">Approved Auditors</div>
          <h2
            className="h2"
            style={{
              fontSize: 44,
              lineHeight: 1.12,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: '#171629',
              margin: '18px 0 0',
              maxWidth: 720,
            }}
          >
            {BRAND.tagline}
          </h2>
        </div>

        <div className="mq">
          <div className="mq-in">
            {logosA.map((l, idx) => (
              <div key={`${l.name}-${idx}`} className="lg" title={l.name}>
                <AuthorityMark abbr={l.abbr} sub={l.sub} />
              </div>
            ))}
          </div>
        </div>

        <div className="mq" style={{ marginTop: 16 }}>
          <div className="mq-in r">
            {logosB.map((l, idx) => (
              <div key={`${l.name}-${idx}`} className="lg" title={l.name}>
                <AuthorityMark abbr={l.abbr} sub={l.sub} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section
        id="testimonials"
        className="sec ledger"
        style={{
          position: 'relative',
          padding: '130px 0',
          backgroundColor: '#F2F8EF',
          overflow: 'hidden',
        }}
      >
        <div
          className="wrap rv"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 24,
            marginBottom: 46,
          }}
        >
          <div>
            <div className="tag">Testimonials</div>
            <h2
              className="h2"
              style={{
                fontSize: 46,
                lineHeight: 1.1,
                fontWeight: 800,
                letterSpacing: '-0.03em',
                color: '#171629',
                margin: '18px 0 0',
              }}
            >
              Our Customer Reviews
            </h2>
          </div>
          <button
            className="btn btn-o np"
            type="button"
            onClick={() => setRevPaused((p) => !p)}
            aria-pressed={revPaused}
            style={{ minHeight: 46, fontSize: 15 }}
          >
            {revPaused ? 'Play reviews' : 'Pause reviews'}
          </button>
        </div>

        <div className="mq">
          <div
            className="mq-in slow"
            style={{ animationPlayState: revPaused ? 'paused' : 'running' }}
          >
            {reviewsA.map((r, idx) => (
              <button
                key={`a-${idx}`}
                className="rc"
                type="button"
                aria-haspopup="dialog"
                onClick={() => onOpenReview(idx % 6)}
              >
                <FiveStars />
                <span className="q">{r.text}</span>
                <span className="who">
                  <span className="av" aria-hidden="true">
                    {r.init}
                  </span>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
                    <span style={{ fontSize: 15, fontWeight: 700 }}>{r.name}</span>
                    <span style={{ fontSize: 13, color: '#4A4D57' }}>{r.company}</span>
                  </span>
                  <span className="rd">Read more</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mq" style={{ marginTop: 18 }}>
          <div
            className="mq-in r slow"
            style={{ animationPlayState: revPaused ? 'paused' : 'running' }}
          >
            {reviewsB.map((r, idx) => (
              <button
                key={`b-${idx}`}
                className="rc"
                type="button"
                aria-haspopup="dialog"
                onClick={() => onOpenReview(6 + (idx % 6))}
              >
                <FiveStars />
                <span className="q">{r.text}</span>
                <span className="who">
                  <span className="av" aria-hidden="true">
                    {r.init}
                  </span>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
                    <span style={{ fontSize: 15, fontWeight: 700 }}>{r.name}</span>
                    <span style={{ fontSize: 13, color: '#4A4D57' }}>{r.company}</span>
                  </span>
                  <span className="rd">Read more</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="sec" style={{ padding: '130px 0', background: '#FFFFFF' }}>
        <div className="wrap g-faq">
          <div className="rv">
            <div className="tag">FAQs</div>
            <h2
              className="h2"
              style={{
                fontSize: 46,
                lineHeight: 1.1,
                fontWeight: 800,
                letterSpacing: '-0.03em',
                color: '#171629',
                margin: '18px 0 0',
              }}
            >
              Questions before you start
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: '#4A4D57', margin: '18px 0 0' }}>
              A new licence, a renewal, or getting ready for e-invoicing — an ERP consultant calls
              you back within one business day.
            </p>
            <a
              className="btn btn-n"
              href="#callback"
              onClick={(e) => handleLink(e, '#callback')}
              style={{ marginTop: 28 }}
            >
              Talk to the ERP team <ArrowBox />
            </a>
          </div>

          <div className="rv s2" style={{ borderTop: '2px solid #171629' }}>
            {FAQ_ITEMS.map((item, idx) => (
              <details key={item.q} className="faq" open={idx === 0}>
                <summary>
                  {item.q}
                  <span className="pm" aria-hidden="true">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p
                  className="ans"
                  style={{ margin: '0 0 24px', fontSize: 16, lineHeight: 1.75, color: '#4A4D57' }}
                >
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ BLOG ============ */}
      <section id="blog" className="sec" style={{ padding: '0 0 130px', background: '#FFFFFF' }}>
        <div className="wrap">
          <div
            className="rv"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 20,
              marginBottom: 46,
            }}
          >
            <div>
              <div className="tag">Our Articles</div>
              <h2
                className="h2"
                style={{
                  fontSize: 46,
                  lineHeight: 1.1,
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: '#171629',
                  margin: '18px 0 0',
                }}
              >
                Read our Latest Blog
              </h2>
            </div>
            <button
              type="button"
              className="btn btn-o np"
              onClick={() => onOpenArticle(0)}
            >
              Load More
            </button>
          </div>

          <div className="g-post">
            {ARTICLES.map((art, idx) => (
              <article
                key={art.id}
                className={`post rv ${idx === 1 ? 's2' : idx === 2 ? 's3' : ''}`}
                onClick={() => onOpenArticle(idx)}
              >
                <div className="th" style={{ background: art.bg }}>
                  <BrandWatermark color={art.watermarkColor} />
                  <span
                    style={{
                      position: 'relative',
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: '.16em',
                      textTransform: 'uppercase',
                      color: art.accentText,
                    }}
                  >
                    Insights
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 16,
                    padding: 26,
                    flex: 1,
                  }}
                >
                  <h3 style={{ fontSize: 20, lineHeight: 1.4, fontWeight: 700, margin: 0 }}>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenArticle(idx);
                      }}
                      title={art.title}
                    >
                      {art.title}
                    </button>
                  </h3>
                  <span className="rm" style={{ marginTop: 'auto' }}>
                    Read More <span aria-hidden="true">→</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="cta-led" style={{ position: 'relative' }}>
        <div
          className="wrap cta-pad"
          style={{
            position: 'relative',
            padding: '120px 32px 90px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 28,
          }}
        >
          <h2
            className="h2"
            style={{
              position: 'relative',
              fontSize: 42,
              lineHeight: 1.12,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: '#171629',
              margin: 0,
              maxWidth: 640,
            }}
          >
            Driven by Accuracy, <span className="hl-l">Committed to Transparency.</span>
          </h2>
          <div style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a
              className="btn btn-n"
              href="#callback"
              onClick={(e) => handleLink(e, '#callback')}
            >
              Get a Quote <ArrowBox />
            </a>
            <a className="btn btn-o np" href={BRAND.phoneHref}>
              Call Now! | {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer
        id="footer"
        style={{ background: '#FFFFFF', color: '#333333', padding: '80px 0 0' }}
      >
        <div className="wrap">
          <div className="g-foot">
            <div>
              <a
                href="#home"
                onClick={(e) => handleLink(e, '#home')}
                aria-label={`${BRAND.short} — home`}
                style={{ display: 'inline-block', textDecoration: 'none' }}
              >
                <BrandLogo height={60} />
              </a>
              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.7,
                  fontWeight: 600,
                  color: '#171629',
                  margin: '20px 0 0',
                }}
              >
                {BRAND.tagline}
              </p>
              <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                <a
                  className="soc"
                  href="#home"
                  onClick={(e) => handleLink(e, '#home')}
                  aria-label="Facebook"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  className="soc"
                  href="#callback"
                  onClick={(e) => handleLink(e, '#callback')}
                  aria-label="Whatsapp"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
                  </svg>
                </a>
                <a
                  className="soc"
                  href="#home"
                  onClick={(e) => handleLink(e, '#home')}
                  aria-label="Instagram"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <path d="M17.5 6.5h.01" />
                  </svg>
                </a>
                <a
                  className="soc"
                  href="#home"
                  onClick={(e) => handleLink(e, '#home')}
                  aria-label="Linkedin"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: 16, fontWeight: 700, color: '#171629', margin: '0 0 18px' }}>
                Company
              </h4>
              <nav
                aria-label="Company"
                style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 15 }}
              >
                <a className="flink" href="#about" onClick={(e) => handleLink(e, '#about')}>
                  About Us
                </a>
                <a
                  className="flink"
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenService(3);
                  }}
                >
                  Corporate Tax
                </a>
                <a className="flink" href="#callback" onClick={(e) => handleLink(e, '#callback')}>
                  Contact
                </a>
              </nav>
            </div>

            <div>
              <h4 style={{ fontSize: 16, fontWeight: 700, color: '#171629', margin: '0 0 18px' }}>
                Help
              </h4>
              <nav
                aria-label="Help"
                style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 15 }}
              >
                <a className="flink" href="#callback" onClick={(e) => handleLink(e, '#callback')}>
                  Customer Support
                </a>
                <a className="flink" href="#faq" onClick={(e) => handleLink(e, '#faq')}>
                  Terms &amp; Conditions
                </a>
                <a className="flink" href="#faq" onClick={(e) => handleLink(e, '#faq')}>
                  Privacy Policy
                </a>
              </nav>
            </div>

            <div>
              <h4 style={{ fontSize: 16, fontWeight: 700, color: '#171629', margin: '0 0 18px' }}>
                Newsletter
              </h4>
              {!nlSent ? (
                <form
                  aria-label="Newsletter"
                  noValidate
                  onSubmit={handleNlSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  <label className="sr" htmlFor="nl-email">
                    Enter your email address
                  </label>
                  <input
                    id="nl-email"
                    className={`nfld ${nlErr ? 'bad' : ''}`}
                    name="email-970"
                    type="email"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    value={nlEmail}
                    onChange={(e) => {
                      setNlEmail(e.target.value);
                      if (nlErr) setNlErr('');
                    }}
                  />
                  {nlErr && (
                    <span role="alert" style={{ fontSize: 13, fontWeight: 600, color: '#C62828' }}>
                      {nlErr}
                    </span>
                  )}
                  <button
                    className="btn btn-n np"
                    type="submit"
                    disabled={nlBusy}
                    style={{ width: '100%' }}
                  >
                    {nlBusy ? 'Subscribe Now…' : 'Subscribe Now'}
                  </button>
                </form>
              ) : (
                <div role="status">
                  <strong>Thank you for subscribing.</strong>
                </div>
              )}
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 70,
            background: '#171629',
            color: 'rgba(255,255,255,.75)',
            fontSize: 14,
          }}
        >
          <div
            className="wrap"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 6,
              padding: '22px 32px',
              textAlign: 'center',
            }}
          >
            <span>© 2026 {BRAND.legal}. All Rights Reserved. |</span>
            <a
              href="#faq"
              onClick={(e) => handleLink(e, '#faq')}
              style={{ color: '#9BD67A', textDecoration: 'none' }}
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        className="wa"
        href="#callback"
        onClick={(e) => handleLink(e, '#callback')}
        aria-label={`WhatsApp ${BRAND.phoneDisplay}`}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
          <path d="M9 10c.5 2 2 3.5 4 4l1.2-1.2 1.8.8-.4 1.6c-3.4.2-7-3.4-6.8-6.8l1.6-.4.8 1.8z" />
        </svg>
        <span className="wa-t">{BRAND.phoneDisplay}</span>
      </a>
    </>
  );
};

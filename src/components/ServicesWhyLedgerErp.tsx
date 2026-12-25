import React, { useEffect, useRef, useState } from 'react';
import { BRAND, MILESTONES, SERVICES, STATS, WHY_ITEMS } from '../data/siteData';

interface ServicesWhyLedgerErpProps {
  onOpenService: (index: number) => void;
  onOpenWhy: (index: number) => void;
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

export const ServicesWhyLedgerErp: React.FC<ServicesWhyLedgerErpProps> = ({
  onOpenService,
  onOpenWhy,
  onScrollTo,
}) => {
  const [countProgress, setCountProgress] = useState(0);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const tick = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(tick);
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    let rafId = 0;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || typeof IntersectionObserver === 'undefined' || !el) {
      setCountProgress(1);
      return;
    }

    const runCount = () => {
      let start: number | null = null;
      const dur = 1800;
      const step = (t: number) => {
        if (start === null) start = t;
        const k = Math.min(1, (t - start) / dur);
        setCountProgress(1 - Math.pow(1 - k, 3));
        if (k < 1) rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          runCount();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const nextIdx = MILESTONES.findIndex((m) => m.t > now);
  const diff = nextIdx >= 0 ? Math.max(0, MILESTONES[nextIdx].t - now) : 0;
  const cd = {
    d: String(Math.floor(diff / 86400000)),
    h: pad2(Math.floor(diff / 3600000) % 24),
    m: pad2(Math.floor(diff / 60000) % 60),
    s: pad2(Math.floor(diff / 1000) % 60),
  };

  const handleLink = (e: React.MouseEvent, selector: string) => {
    e.preventDefault();
    onScrollTo(selector);
  };

  return (
    <>
      {/* ============ SERVICES ============ */}
      <section
        id="services"
        className="sec ledger"
        style={{ position: 'relative', padding: '130px 0', backgroundColor: '#F7F9F6' }}
      >
        <div className="wrap">
          <div
            className="rv"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 24,
              marginBottom: 50,
            }}
          >
            <div style={{ maxWidth: 640 }}>
              <div className="tag">Our Services</div>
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
                Comprehensive Auditing &amp; Advisory Solutions
              </h2>
            </div>
            <p
              style={{
                maxWidth: 440,
                fontSize: 17,
                lineHeight: 1.7,
                color: '#4A4D57',
                margin: 0,
              }}
            >
              At {BRAND.short}, we offer a full suite of services tailored to meet the needs of
              businesses operating in today’s competitive market. Our services include:
            </p>
          </div>

          <div className="g-sc">
            {SERVICES.map((v, idx) => (
              <button
                key={v.slug}
                className="sc rv"
                type="button"
                aria-haspopup="dialog"
                onClick={() => onOpenService(idx)}
              >
                <span className="no" aria-hidden="true">
                  {v.no}
                </span>
                <span className="ic">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={v.icon} />
                  </svg>
                </span>
                <span className="tt">{v.title}</span>
                <span className="tg">{v.tag}</span>
                <span className="vd">
                  View details <i aria-hidden="true">+</i>
                </span>
              </button>
            ))}
          </div>

          <div className="rv" style={{ display: 'flex', justifyContent: 'center', marginTop: 44 }}>
            <button type="button" className="btn btn-n" onClick={() => onOpenService(0)}>
              Services <ArrowBox />
            </button>
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE (bento) ============ */}
      <section
        id="why"
        className="sec ledger-d"
        style={{
          position: 'relative',
          padding: '130px 0',
          backgroundColor: '#171629',
          color: '#FFFFFF',
          overflow: 'hidden',
        }}
      >
        <div className="wrap" style={{ position: 'relative' }}>
          <div
            className="rv"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 24,
              marginBottom: 54,
            }}
          >
            <div style={{ maxWidth: 820 }}>
              <div className="tag lt">Why Choose us?</div>
              <h2
                className="h2"
                style={{
                  fontSize: 46,
                  lineHeight: 1.1,
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  margin: '18px 0 0',
                }}
              >
                Decades of Experience. Industry Expertise.{' '}
                <span style={{ color: '#6CC04A' }}>Client-Centered Solutions</span>
              </h2>
            </div>
          </div>

          <div className="bento">
            {WHY_ITEMS.map((item, idx) => {
              const stagger = idx % 3 === 1 ? 's2' : idx % 3 === 2 ? 's3' : '';
              return (
                <button
                  key={item.title}
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => onOpenWhy(idx)}
                  className={`bx-c rv ${stagger}`}
                >
                  {item.vis === 'ring90' ? (
                    <svg className="ring" width="70" height="70" viewBox="0 0 110 110" aria-hidden="true">
                      <circle
                        cx="55"
                        cy="55"
                        r="48"
                        fill="none"
                        stroke="rgba(255,255,255,.1)"
                        strokeWidth="9"
                      />
                      <circle
                        className="v p90"
                        cx="55"
                        cy="55"
                        r="48"
                        fill="none"
                        stroke="#6CC04A"
                        strokeWidth="9"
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
                  ) : item.vis === 'ring100' ? (
                    <svg className="ring" width="70" height="70" viewBox="0 0 110 110" aria-hidden="true">
                      <circle
                        cx="55"
                        cy="55"
                        r="48"
                        fill="none"
                        stroke="rgba(255,255,255,.1)"
                        strokeWidth="10"
                      />
                      <circle
                        className="v p100"
                        cx="55"
                        cy="55"
                        r="48"
                        fill="none"
                        stroke="#2A96D3"
                        strokeWidth="10"
                        strokeLinecap="round"
                        transform="rotate(-90 55 55)"
                      />
                      <text
                        x="55"
                        y="63"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="24"
                        fontWeight="800"
                        fontFamily="Metropolis, sans-serif"
                      >
                        100%
                      </text>
                    </svg>
                  ) : item.vis === 'clock' ? (
                    <svg width="70" height="70" viewBox="0 0 100 100" aria-hidden="true">
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#6CC04A" strokeWidth="5" />
                      <line
                        className="hand"
                        x1="50"
                        y1="50"
                        x2="50"
                        y2="18"
                        stroke="#FFFFFF"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                      <line
                        className="hand m"
                        x1="50"
                        y1="50"
                        x2="72"
                        y2="50"
                        stroke="#2A96D3"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                      <circle cx="50" cy="50" r="5" fill="#6CC04A" />
                    </svg>
                  ) : (
                    <span className="ic">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={item.icon || ''} />
                      </svg>
                    </span>
                  )}
                  <span className="t">{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ NUMBERS LEDGER ============ */}
      <section id="numbers" className="sec" style={{ padding: '130px 0', background: '#FFFFFF' }}>
        <div className="wrap g2" style={{ alignItems: 'start' }}>
          <div className="rv" style={{ position: 'sticky', top: 130 }}>
            <div className="tag">Our Track Record</div>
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
              Excellence in Numbers, Confidence in Results
            </h2>
            <a
              className="btn btn-g"
              href="#callback"
              onClick={(e) => handleLink(e, '#callback')}
              style={{ marginTop: 32 }}
            >
              Get a Quote <ArrowBox />
            </a>
          </div>

          <div
            ref={statsRef}
            className="rv s2 cut-s"
            style={{
              background: '#F7F9F6',
              padding: '10px 34px 24px',
              borderTop: '6px solid #6CC04A',
            }}
          >
            {STATS.map((s) => {
              const val = Math.round(s.to * countProgress).toLocaleString('en-US') + s.suffix;
              return (
                <div key={s.label} className="srow2">
                  <span style={{ fontSize: 16, fontWeight: 600, color: '#4A4D57', maxWidth: '62%' }}>
                    {s.label}
                  </span>
                  <span className="lead" aria-hidden="true" />
                  <span className="v">{val}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ ERP & E-INVOICING ============ */}
      <section
        id="erp"
        className="sec ledger-d"
        style={{
          position: 'relative',
          padding: '130px 0',
          backgroundColor: '#12112A',
          color: '#FFFFFF',
          overflow: 'hidden',
        }}
      >
        <div
          className="orb orb1"
          style={{
            width: 560,
            height: 560,
            background: 'rgba(108,192,74,.2)',
            top: -200,
            left: -160,
          }}
        />
        <div
          className="orb orb2"
          style={{
            width: 520,
            height: 520,
            background: 'rgba(42,150,211,.22)',
            bottom: -220,
            right: -160,
          }}
        />

        <div className="wrap" style={{ position: 'relative' }}>
          <div className="g-erp">
            <div className="rv">
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 14px',
                  background: 'rgba(108,192,74,.14)',
                  border: '1px solid rgba(108,192,74,.4)',
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: '#9BD67A',
                }}
              >
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: '50%',
                    background: '#6CC04A',
                    animation: 'pulseG 1.8s infinite',
                  }}
                />
                Authorised Tally &amp; Zoho Partner — UAE
              </div>
              <h2
                className="h2"
                style={{
                  fontSize: 46,
                  lineHeight: 1.12,
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  margin: '22px 0 0',
                }}
              >
                On 1 January 2027, a <span className="strk">PDF</span> stops being a{' '}
                <span style={{ color: '#6CC04A' }}>tax invoice</span>.
              </h2>
              <p
                style={{
                  fontSize: 17,
                  lineHeight: 1.75,
                  color: 'rgba(255,255,255,.76)',
                  margin: '20px 0 0',
                  maxWidth: 560,
                }}
              >
                Larger UAE businesses must issue structured e-invoices through an Accredited Service
                Provider. Everyone else follows six months later. The software that raises your
                invoices is now part of your compliance.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 32 }}>
                <a
                  className="btn btn-g"
                  href="#callback"
                  onClick={(e) => handleLink(e, '#callback')}
                >
                  Talk to the ERP team <ArrowBox />
                </a>
                <a className="btn btn-w np" href="#faq" onClick={(e) => handleLink(e, '#faq')}>
                  Read the UAE e-invoicing guide
                </a>
              </div>
            </div>

            <div className="rv s2">
              <div className="gb cut">
                <div className="cut" style={{ position: 'relative', background: '#1B1938', padding: 32 }}>
                  {nextIdx >= 0 && (
                    <>
                      <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,.75)' }}>
                        days until the first deadline: appointing your Accredited Service Provider.
                      </div>
                      <div style={{ display: 'flex', gap: 10, marginTop: 16 }} aria-live="off">
                        <div className="cd">
                          <b>{cd.d}</b>
                          <span>Days</span>
                        </div>
                        <div className="cd">
                          <b>{cd.h}</b>
                          <span>Hours</span>
                        </div>
                        <div className="cd">
                          <b>{cd.m}</b>
                          <span>Mins</span>
                        </div>
                        <div className="cd cd-s">
                          <b>{cd.s}</b>
                          <span>Secs</span>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="track" aria-hidden="true">
                    <i />
                    {MILESTONES.map((m, i) => (
                      <span
                        key={m.date}
                        className={`mdot ${i === nextIdx ? 'nx' : ''}`}
                        style={{ left: m.pos }}
                      />
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
                      gap: 10,
                    }}
                  >
                    {MILESTONES.map((m, i) => {
                      const past = m.t <= now;
                      const next = i === nextIdx;
                      const status = past ? 'Passed' : next ? 'Next' : 'Upcoming';
                      const chipBg = next
                        ? '#6CC04A'
                        : past
                        ? 'rgba(255,255,255,.18)'
                        : 'rgba(42,150,211,.25)';
                      const chipFg = next ? '#171629' : '#FFFFFF';
                      return (
                        <div key={m.date} style={{ textAlign: m.align }}>
                          <div style={{ fontSize: 15, fontWeight: 800, color: '#FFFFFF' }}>
                            {m.date}
                          </div>
                          <div
                            style={{
                              fontSize: 12.5,
                              lineHeight: 1.45,
                              color: 'rgba(255,255,255,.66)',
                              marginTop: 4,
                            }}
                          >
                            {m.label}
                          </div>
                          <div
                            style={{
                              display: 'inline-block',
                              marginTop: 8,
                              padding: '3px 9px',
                              fontSize: 11,
                              fontWeight: 800,
                              letterSpacing: '.08em',
                              textTransform: 'uppercase',
                              background: chipBg,
                              color: chipFg,
                            }}
                          >
                            {status}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Animated Flow */}
          <div className="rv flow" style={{ marginTop: 70 }} aria-hidden="true">
            <div className="node">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,.7)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ margin: '0 auto', display: 'block' }}
              >
                <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6" />
              </svg>
              <span className="lbl">PDF</span>
            </div>

            <div className="wire">
              <i />
            </div>

            <div className="node" style={{ borderColor: 'rgba(108,192,74,.5)' }}>
              <div style={{ width: 120, margin: '0 auto', textAlign: 'left' }}>
                <span className="ln" style={{ '--w': '90%', marginLeft: 0 } as React.CSSProperties} />
                <span
                  className="ln"
                  style={{ '--w': '60%', marginLeft: 0, animationDelay: '.3s' } as React.CSSProperties}
                />
                <span
                  className="ln"
                  style={
                    {
                      '--w': '75%',
                      marginLeft: 0,
                      animationDelay: '.6s',
                      background: 'rgba(108,192,74,.6)',
                    } as React.CSSProperties
                  }
                />
                <span
                  className="ln"
                  style={{ '--w': '50%', marginLeft: 0, animationDelay: '.9s' } as React.CSSProperties}
                />
              </div>
              <span className="lbl">PINT-AE field mapping</span>
            </div>

            <div className="wire b">
              <i />
            </div>

            <div className="node">
              <span className="okb">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span className="lbl">ASP connection</span>
            </div>
          </div>

          {/* Four-Step Plan */}
          <div className="rv" style={{ textAlign: 'center', maxWidth: 720, margin: '90px auto 60px' }}>
            <div className="tag lt" style={{ justifyContent: 'center' }}>
              The Plan
            </div>
            <h3
              className="h2"
              style={{
                fontSize: 38,
                lineHeight: 1.15,
                fontWeight: 800,
                letterSpacing: '-0.02em',
                margin: '16px 0 0',
              }}
            >
              Four steps between today and 1 January.
            </h3>
            <p
              style={{
                fontSize: 16.5,
                lineHeight: 1.7,
                color: 'rgba(255,255,255,.74)',
                margin: '14px 0 0',
              }}
            >
              Your team keeps billing the way it does now. We change what happens behind the screen.
            </p>
          </div>

          <div className="g-proc">
            <div className="step rv">
              <div className="num">01</div>
              <h4 style={{ fontSize: 19, fontWeight: 700, margin: '24px 0 0' }}>
                PINT-AE field mapping
              </h4>
              <p
                style={{
                  fontSize: 15.5,
                  lineHeight: 1.7,
                  color: 'rgba(255,255,255,.72)',
                  margin: '10px 0 0',
                }}
              >
                Masters and voucher fields aligned to the UAE data dictionary — TRNs, item codes,
                tax categories.
              </p>
            </div>
            <div className="step rv s2">
              <div className="num">02</div>
              <h4 style={{ fontSize: 19, fontWeight: 700, margin: '24px 0 0' }}>ASP connection</h4>
              <p
                style={{
                  fontSize: 15.5,
                  lineHeight: 1.7,
                  color: 'rgba(255,255,255,.72)',
                  margin: '10px 0 0',
                }}
              >
                Your software linked to your chosen Accredited Service Provider for sending and
                receiving invoices.
              </p>
            </div>
            <div className="step rv s3">
              <div className="num">03</div>
              <h4 style={{ fontSize: 19, fontWeight: 700, margin: '24px 0 0' }}>
                Credit notes and corrections
              </h4>
              <p
                style={{
                  fontSize: 15.5,
                  lineHeight: 1.7,
                  color: 'rgba(255,255,255,.72)',
                  margin: '10px 0 0',
                }}
              >
                Electronic credit notes and amendments flow through the same compliant route.
              </p>
            </div>
            <div className="step rv">
              <div className="num" style={{ background: '#6CC04A', color: '#171629' }}>
                04
              </div>
              <h4 style={{ fontSize: 19, fontWeight: 700, margin: '24px 0 0' }}>
                End-to-end testing
              </h4>
              <p
                style={{
                  fontSize: 15.5,
                  lineHeight: 1.7,
                  color: 'rgba(255,255,255,.72)',
                  margin: '10px 0 0',
                }}
              >
                Sample invoices validated before go-live, with a chartered accountant signing off
                VAT treatment.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

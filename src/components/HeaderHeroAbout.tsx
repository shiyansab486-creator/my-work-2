import React, { useState } from 'react';
import { BRAND, SERVICES, STATS } from '../data/siteData';
import { BrandLogo } from './BrandMark';

const REQ = 'This field is required';
const BADMAIL = 'This field must contain a valid email';
const okMail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

interface HeaderHeroAboutProps {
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

export const HeaderHeroAbout: React.FC<HeaderHeroAboutProps> = ({
  onOpenService,
  onScrollTo,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [description, setDescription] = useState('');
  const [agreeContact, setAgreeContact] = useState(false);
  const [agreeNotJob, setAgreeNotJob] = useState(false);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const tickerItems = STATS.map((x) => ({
    v: x.to.toLocaleString('en-US') + x.suffix,
    label: x.label,
  }));
  const tickerTwice = [...tickerItems, ...tickerItems];

  const handleNavClick = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onScrollTo(target);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const er: Record<string, string> = {};
    if (!name.trim()) er.name = REQ;
    if (!phone.trim()) er.phone = REQ;
    if (!email.trim()) er.email = REQ;
    else if (!okMail(email.trim())) er.email = BADMAIL;
    if (!service.trim()) er.dropdown = REQ;
    if (!description.trim()) er.description = REQ;

    if (Object.keys(er).length > 0) {
      setErrs(er);
      return;
    }

    setBusy(true);
    setErrs({});
    window.setTimeout(() => {
      setBusy(false);
      setSent(true);
    }, 550);
  };

  const handleReset = () => {
    setSent(false);
    setErrs({});
    setName('');
    setPhone('');
    setEmail('');
    setService('');
    setDescription('');
    setAgreeContact(false);
    setAgreeNotJob(false);
  };

  return (
    <>
      {/* ============ TOP BAR ============ */}
      <div
        className="topbar"
        style={{ background: '#171629', color: '#FFFFFF', fontSize: 14, fontWeight: 500 }}
      >
        <div
          className="wrap"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            minHeight: 44,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap' }}>
            <a
              href={BRAND.phoneHref}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#6CC04A"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
              </svg>
              Call Now! | {BRAND.phoneDisplay}
            </a>
            <span className="hide-s" style={{ color: 'rgba(255,255,255,.7)' }}>
              {BRAND.tagline}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <a href="#footer" onClick={(e) => handleNavClick(e, '#footer')} aria-label="Facebook">
              <svg
                width="16"
                height="16"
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
            <a href="#footer" onClick={(e) => handleNavClick(e, '#footer')} aria-label="Instagram">
              <svg
                width="16"
                height="16"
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
            <a href="#footer" onClick={(e) => handleNavClick(e, '#footer')} aria-label="Linkedin">
              <svg
                width="16"
                height="16"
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
            <a
              href="#callback"
              onClick={(e) => handleNavClick(e, '#callback')}
              aria-label="Whatsapp"
            >
              <svg
                width="16"
                height="16"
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
          </div>
        </div>
      </div>

      {/* ============ HEADER ============ */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: 'rgba(255,255,255,.94)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: '1px solid #E7E7E7',
        }}
      >
        <div
          className="wrap"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            minHeight: 84,
          }}
        >
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            aria-label={`${BRAND.short} — home`}
            style={{ display: 'flex', alignItems: 'center', flex: 'none', textDecoration: 'none' }}
          >
            <BrandLogo height={52} />
          </a>

          <nav
            className="nav-links"
            aria-label="Main"
            style={{ display: 'flex', alignItems: 'center', gap: 14, whiteSpace: 'nowrap' }}
          >
            <a
              className="nl on"
              href="#home"
              aria-current="page"
              onClick={(e) => handleNavClick(e, '#home')}
            >
              Home
            </a>
            <a className="nl" href="#about" onClick={(e) => handleNavClick(e, '#about')}>
              About Us
            </a>

            <div className="dd">
              <a className="nl" href="#services" onClick={(e) => handleNavClick(e, '#services')}>
                Services{' '}
                <svg
                  className="chev"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </a>
              <div
                className="dd-menu"
                style={{
                  width: 620,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  columnGap: 10,
                }}
              >
                {SERVICES.map((svc, idx) => (
                  <button key={svc.slug} type="button" onClick={() => onOpenService(idx)}>
                    {svc.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="dd">
              <a className="nl" href="#erp" onClick={(e) => handleNavClick(e, '#erp')}>
                ERP &amp; E-Invoicing{' '}
                <svg
                  className="chev"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </a>
              <div className="dd-menu" style={{ width: 300 }}>
                <a href="#erp" onClick={(e) => handleNavClick(e, '#erp')}>
                  ERP Division
                </a>
                <a href="#erp" onClick={(e) => handleNavClick(e, '#erp')}>
                  E-Invoicing in the UAE
                </a>
                <a href="#software" onClick={(e) => handleNavClick(e, '#software')}>
                  Accounting cum ERP Services
                </a>
              </div>
            </div>

            <a className="nl" href="#erp" onClick={(e) => handleNavClick(e, '#erp')}>
              E-Invoicing Event
            </a>
            <a className="nl" href="#why" onClick={(e) => handleNavClick(e, '#why')}>
              Careers
            </a>
            <a className="nl" href="#blog" onClick={(e) => handleNavClick(e, '#blog')}>
              Insights
            </a>
            <a className="nl" href="#faq" onClick={(e) => handleNavClick(e, '#faq')}>
              Resources
            </a>
            <a className="nl" href="#callback" onClick={(e) => handleNavClick(e, '#callback')}>
              Contact
            </a>
            <a
              className="btn btn-g np"
              href="#callback"
              onClick={(e) => handleNavClick(e, '#callback')}
              style={{ minHeight: 46, fontSize: 15 }}
            >
              Get a Quote
            </a>
          </nav>

          <button
            className="menu-btn"
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            style={{
              width: 48,
              height: 48,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 10,
              border: '1.5px solid #171629',
              background: '#FFFFFF',
              color: '#171629',
              cursor: 'pointer',
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h10M4 17h16" />
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div
            style={{
              maxHeight: 'calc(100vh - 84px)',
              overflowY: 'auto',
              padding: '4px 18px 22px',
              borderTop: '3px solid #6CC04A',
              background: '#FFFFFF',
              animation: 'fadeIn .3s',
            }}
          >
            <nav aria-label="Mobile" style={{ display: 'flex', flexDirection: 'column' }}>
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, '#home')}
                style={{
                  color: '#171629',
                  textDecoration: 'none',
                  fontWeight: 700,
                  padding: '14px 4px',
                  borderBottom: '1px solid #E7E7E7',
                }}
              >
                Home
              </a>
              <a
                href="#about"
                onClick={(e) => handleNavClick(e, '#about')}
                style={{
                  color: '#171629',
                  textDecoration: 'none',
                  fontWeight: 700,
                  padding: '14px 4px',
                  borderBottom: '1px solid #E7E7E7',
                }}
              >
                About Us
              </a>
              <a
                href="#services"
                onClick={(e) => handleNavClick(e, '#services')}
                style={{
                  color: '#171629',
                  textDecoration: 'none',
                  fontWeight: 700,
                  padding: '14px 4px 8px',
                }}
              >
                Services
              </a>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '0 0 10px 14px',
                  borderBottom: '1px solid #E7E7E7',
                  fontSize: 15,
                }}
              >
                {SERVICES.map((svc, idx) => (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenService(idx);
                    }}
                    style={{
                      background: 'none',
                      border: 0,
                      textAlign: 'left',
                      color: '#4A4D57',
                      padding: '9px 4px',
                      fontFamily: 'inherit',
                      fontSize: 15,
                      cursor: 'pointer',
                    }}
                  >
                    {svc.title}
                  </button>
                ))}
              </div>
              <a
                href="#erp"
                onClick={(e) => handleNavClick(e, '#erp')}
                style={{
                  color: '#171629',
                  textDecoration: 'none',
                  fontWeight: 700,
                  padding: '14px 4px 8px',
                }}
              >
                ERP &amp; E-Invoicing
              </a>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '0 0 10px 14px',
                  borderBottom: '1px solid #E7E7E7',
                  fontSize: 15,
                }}
              >
                <a
                  href="#erp"
                  onClick={(e) => handleNavClick(e, '#erp')}
                  style={{ color: '#4A4D57', textDecoration: 'none', padding: '9px 4px' }}
                >
                  ERP Division
                </a>
                <a
                  href="#erp"
                  onClick={(e) => handleNavClick(e, '#erp')}
                  style={{ color: '#4A4D57', textDecoration: 'none', padding: '9px 4px' }}
                >
                  E-Invoicing in the UAE
                </a>
                <a
                  href="#software"
                  onClick={(e) => handleNavClick(e, '#software')}
                  style={{ color: '#4A4D57', textDecoration: 'none', padding: '9px 4px' }}
                >
                  Accounting cum ERP Services
                </a>
              </div>
              <a
                href="#erp"
                onClick={(e) => handleNavClick(e, '#erp')}
                style={{
                  color: '#171629',
                  textDecoration: 'none',
                  fontWeight: 700,
                  padding: '14px 4px',
                  borderBottom: '1px solid #E7E7E7',
                }}
              >
                E-Invoicing Event
              </a>
              <a
                href="#why"
                onClick={(e) => handleNavClick(e, '#why')}
                style={{
                  color: '#171629',
                  textDecoration: 'none',
                  fontWeight: 700,
                  padding: '14px 4px',
                  borderBottom: '1px solid #E7E7E7',
                }}
              >
                Careers
              </a>
              <a
                href="#blog"
                onClick={(e) => handleNavClick(e, '#blog')}
                style={{
                  color: '#171629',
                  textDecoration: 'none',
                  fontWeight: 700,
                  padding: '14px 4px',
                  borderBottom: '1px solid #E7E7E7',
                }}
              >
                Insights
              </a>
              <a
                href="#faq"
                onClick={(e) => handleNavClick(e, '#faq')}
                style={{
                  color: '#171629',
                  textDecoration: 'none',
                  fontWeight: 700,
                  padding: '14px 4px',
                  borderBottom: '1px solid #E7E7E7',
                }}
              >
                Resources
              </a>
              <a
                href="#callback"
                onClick={(e) => handleNavClick(e, '#callback')}
                style={{
                  color: '#171629',
                  textDecoration: 'none',
                  fontWeight: 700,
                  padding: '14px 4px',
                }}
              >
                Contact
              </a>
              <a
                className="btn btn-g np"
                href="#callback"
                onClick={(e) => handleNavClick(e, '#callback')}
                style={{ marginTop: 10 }}
              >
                Get a Quote
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* ============ HERO ============ */}
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#F7F9F6',
          padding: '80px 0 100px',
        }}
      >
        <div className="wrap hero-grid" style={{ position: 'relative' }}>
          <div>
            <div className="tag in d1">
              {BRAND.full} · Since {BRAND.since}
            </div>
            <h1
              className="hero-h in d2"
              style={{
                fontSize: 66,
                lineHeight: 1.04,
                fontWeight: 800,
                letterSpacing: '-0.035em',
                color: '#171629',
                margin: '24px 0 0',
              }}
            >
              Trusted <span className="hl">Auditing</span> and{' '}
              <span className="hl b">Accounting</span> Services
            </h1>
            <p
              className="in d3"
              style={{
                fontSize: 19,
                lineHeight: 1.7,
                color: '#4A4D57',
                maxWidth: 560,
                margin: '26px 0 0',
              }}
            >
              Expert Solutions for Your Business’s Financial Integrity and Growth. We follow the
              highest level of professional ethics and quality in our services.
            </p>
            <div
              className="in d4"
              style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 36 }}
            >
              <a
                className="btn btn-g"
                href="#callback"
                onClick={(e) => handleNavClick(e, '#callback')}
              >
                Get a quote now! <ArrowBox />
              </a>
              <a className="btn btn-o np" href={BRAND.phoneHref}>
                Call Now! | {BRAND.phoneDisplay}
              </a>
            </div>
            <div
              className="in d5"
              style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 40 }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 14px',
                  background: '#FFFFFF',
                  border: '1px solid #E7E7E7',
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#171629',
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    background: '#6CC04A',
                    clipPath: 'polygon(50% 0,100% 100%,0 100%)',
                  }}
                />
                Approved Auditors
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 14px',
                  background: '#FFFFFF',
                  border: '1px solid #E7E7E7',
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#171629',
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    background: '#2A96D3',
                    clipPath: 'polygon(50% 0,100% 100%,0 100%)',
                  }}
                />
                Authorised Tally &amp; Zoho Partner
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 14px',
                  background: '#FFFFFF',
                  border: '1px solid #E7E7E7',
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#171629',
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    background: '#6CC04A',
                    clipPath: 'polygon(50% 0,100% 100%,0 100%)',
                  }}
                />
                24*7 support
              </span>
            </div>
          </div>

          {/* Right: Animated Stacked Sheets + Callback Form Card */}
          <div className="in d3" style={{ position: 'relative' }}>
            <div className="sheets" aria-hidden="true">
              <div
                className="sheet ledger"
                style={
                  {
                    '--r': '-5deg',
                    position: 'absolute',
                    inset: '24px -14px -18px 26px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E1E8DC',
                    boxShadow: '0 30px 60px -36px rgba(23,22,41,.4)',
                  } as React.CSSProperties
                }
              />
              <div
                className="sheet"
                style={
                  {
                    '--r': '3deg',
                    position: 'absolute',
                    inset: '-16px 18px 30px -12px',
                    background: '#6CC04A',
                    animationDelay: '-3s',
                  } as React.CSSProperties
                }
              />
            </div>

            <div
              id="callback"
              className="form-card cut"
              style={{
                position: 'relative',
                background: '#171629',
                color: '#FFFFFF',
                padding: 34,
                scrollMarginTop: 110,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 22,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: '.16em',
                      textTransform: 'uppercase',
                      color: '#9BD67A',
                    }}
                  >
                    Connect With us
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 800, marginTop: 6 }}>
                    Get a Call in 5 minutes
                  </div>
                </div>
                <span
                  style={{
                    width: 46,
                    height: 46,
                    flex: 'none',
                    borderRadius: 10,
                    background: '#6CC04A',
                    color: '#171629',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  aria-hidden="true"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                  </svg>
                </span>
              </div>

              {!sent ? (
                <form aria-label="Callback Request Form" noValidate onSubmit={handleSubmit}>
                  <div className="g-form">
                    <div style={{ gridColumn: 'span 2' }}>
                      <label className="sr" htmlFor="f-name">
                        Your Name
                      </label>
                      <input
                        className={`fld ${errs.name ? 'bad' : ''}`}
                        id="f-name"
                        name="names[first_name]"
                        type="text"
                        autoComplete="name"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errs.name) setErrs((p) => ({ ...p, name: '' }));
                        }}
                      />
                      {errs.name && (
                        <span className="err" role="alert">
                          {errs.name}
                        </span>
                      )}
                    </div>

                    <div>
                      <label className="sr" htmlFor="f-phone">
                        Phone Number
                      </label>
                      <input
                        className={`fld ${errs.phone ? 'bad' : ''}`}
                        id="f-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errs.phone) setErrs((p) => ({ ...p, phone: '' }));
                        }}
                      />
                      {errs.phone && (
                        <span className="err" role="alert">
                          {errs.phone}
                        </span>
                      )}
                    </div>

                    <div>
                      <label className="sr" htmlFor="f-email">
                        Email
                      </label>
                      <input
                        className={`fld ${errs.email ? 'bad' : ''}`}
                        id="f-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errs.email) setErrs((p) => ({ ...p, email: '' }));
                        }}
                      />
                      {errs.email && (
                        <span className="err" role="alert">
                          {errs.email}
                        </span>
                      )}
                    </div>

                    <div style={{ gridColumn: 'span 2' }}>
                      <label className="sr" htmlFor="f-svc">
                        Services Required
                      </label>
                      <select
                        className={`fld ${errs.dropdown ? 'bad' : ''}`}
                        id="f-svc"
                        name="dropdown"
                        value={service}
                        onChange={(e) => {
                          setService(e.target.value);
                          if (errs.dropdown) setErrs((p) => ({ ...p, dropdown: '' }));
                        }}
                      >
                        <option value="">- Services Required -</option>
                        <option value="Auditing and Assurance">Auditing and Assurance</option>
                        <option value="Accounting and Bookkeeping">
                          Accounting and Bookkeeping
                        </option>
                        <option value="VAT Services">VAT Services</option>
                        <option value="Advisory and Consulting">Advisory and Consulting</option>
                        <option value="Accounting Software Solutions">
                          Accounting Software Solutions
                        </option>
                        <option value="Accounts Outsourcing">Accounts Outsourcing</option>
                        <option value="Tally Renewal Services">Tally Renewal Services</option>
                        <option value="Corporate Tax">Corporate Tax</option>
                      </select>
                      {errs.dropdown && (
                        <span className="err" role="alert">
                          {errs.dropdown}
                        </span>
                      )}
                    </div>

                    <div style={{ gridColumn: 'span 2' }}>
                      <label className="sr" htmlFor="f-msg">
                        What is your requirement...
                      </label>
                      <textarea
                        className={`fld ${errs.description ? 'bad' : ''}`}
                        id="f-msg"
                        name="description"
                        placeholder="What is your requirement..."
                        value={description}
                        onChange={(e) => {
                          setDescription(e.target.value);
                          if (errs.description) setErrs((p) => ({ ...p, description: '' }));
                        }}
                      />
                      {errs.description && (
                        <span className="err" role="alert">
                          {errs.description}
                        </span>
                      )}
                    </div>

                    <label className="chk" style={{ gridColumn: 'span 2' }}>
                      <input
                        type="checkbox"
                        checked={agreeContact}
                        onChange={(e) => setAgreeContact(e.target.checked)}
                      />
                      I agree to be contacted by an {BRAND.short} sales executive
                    </label>
                    <label className="chk" style={{ gridColumn: 'span 2' }}>
                      <input
                        type="checkbox"
                        checked={agreeNotJob}
                        onChange={(e) => setAgreeNotJob(e.target.checked)}
                      />
                      I confirm that I am not filling this form in search of a job or to sell
                      something.
                    </label>
                  </div>

                  <button
                    className="btn btn-g"
                    type="submit"
                    disabled={busy}
                    style={{ width: '100%', marginTop: 18, justifyContent: 'space-between' }}
                  >
                    {busy ? 'Connect With us…' : 'Connect With us'} <ArrowBox />
                  </button>
                </form>
              ) : (
                <div
                  role="status"
                  style={{ textAlign: 'center', padding: '40px 6px', animation: 'up .5s both' }}
                >
                  <div
                    style={{
                      width: 76,
                      height: 76,
                      margin: '0 auto',
                      borderRadius: 12,
                      background: '#6CC04A',
                      color: '#171629',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      animation: 'pulseG 2s infinite',
                    }}
                  >
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <p style={{ margin: '24px 0 0' }}>
                    <strong style={{ display: 'block', fontSize: 18 }}>
                      Thank you for your message.
                    </strong>
                    <span style={{ display: 'block', marginTop: 6 }}>
                      We will get in touch with you shortly.
                    </span>
                  </p>
                  <button
                    className="btn btn-w np"
                    type="button"
                    onClick={handleReset}
                    style={{ marginTop: 22 }}
                  >
                    Connect With us
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============ STATS TICKER ============ */}
      <div
        style={{
          background: '#171629',
          color: '#FFFFFF',
          overflow: 'hidden',
          borderTop: '4px solid #6CC04A',
        }}
        aria-label="Excellence in Numbers"
      >
        <div
          style={{
            display: 'flex',
            width: 'max-content',
            animation: 'marquee 48s linear infinite',
            padding: '22px 0',
            whiteSpace: 'nowrap',
          }}
        >
          {tickerTwice.map((t, idx) => (
            <span
              key={idx}
              style={{
                display: 'inline-flex',
                alignItems: 'baseline',
                gap: 12,
                padding: '0 34px',
                borderRight: '1px solid rgba(255,255,255,.12)',
              }}
            >
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: '#6CC04A',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {t.v}
              </span>
              <span style={{ fontSize: 15, fontWeight: 600, color: 'rgba(255,255,255,.82)' }}>
                {t.label}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* ============ ABOUT ============ */}
      <section
        id="about"
        className="sec"
        style={{ position: 'relative', padding: '130px 0', background: '#FFFFFF', overflow: 'hidden' }}
      >
        <div className="wrap g2">
          <div className="rv about-vis" style={{ position: 'relative', minHeight: 520 }}>
            <div className="gb cut" style={{ position: 'absolute', inset: '0 40px 40px 0' }}>
              <div
                className="cut ledger-d"
                style={{
                  position: 'relative',
                  height: '100%',
                  overflow: 'hidden',
                  backgroundColor: '#171629',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  className="orb orb1"
                  style={{
                    width: 320,
                    height: 320,
                    background: 'rgba(108,192,74,.32)',
                    top: -80,
                    left: -60,
                  }}
                />
                <div
                  className="orb orb2"
                  style={{
                    width: 280,
                    height: 280,
                    background: 'rgba(42,150,211,.3)',
                    bottom: -90,
                    right: -40,
                  }}
                />

                <div className="af-stage" aria-hidden="true">
                  <div className="af-sheet af-back">
                    <span className="af-h">Statement of Financial Position</span>
                    <span className="af-row">
                      <b />
                      <em />
                    </span>
                    <span className="af-row">
                      <b />
                      <em />
                    </span>
                    <span className="af-row">
                      <b />
                      <em />
                    </span>
                    <span className="af-row">
                      <b />
                      <em />
                    </span>
                    <span className="af-row">
                      <b />
                      <em />
                    </span>
                    <span className="af-row">
                      <b />
                      <em />
                    </span>
                    <span className="af-row">
                      <b />
                      <em />
                    </span>
                  </div>

                  <div className="af-sheet af-front">
                    <BrandLogo height={34} />
                    <span className="af-k">Audited financial statements</span>
                    <span className="af-t">Independent Auditor’s Report</span>
                    <span className="af-ln">
                      <i style={{ width: '92%' }} />
                      <i style={{ width: '70%' }} />
                      <i style={{ width: '84%' }} />
                      <i style={{ width: '60%' }} />
                      <i style={{ width: '88%' }} />
                      <i style={{ width: '74%' }} />
                    </span>
                    <span className="af-sig">
                      <i />
                      {BRAND.full}
                    </span>
                    <svg className="af-stamp" viewBox="0 0 120 120">
                      <defs>
                        <path
                          id="afStampPath"
                          d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                        />
                      </defs>
                      <circle cx="60" cy="60" r="56" fill="none" stroke="#357A1C" strokeWidth="3" />
                      <circle
                        cx="60"
                        cy="60"
                        r="33"
                        fill="none"
                        stroke="#357A1C"
                        strokeWidth="1.5"
                      />
                      <text
                        fontSize="11.5"
                        fontWeight="800"
                        letterSpacing="2.4"
                        fill="#357A1C"
                        fontFamily="Metropolis, sans-serif"
                      >
                        <textPath href="#afStampPath">
                          APPROVED AUDITORS • {BRAND.short.toUpperCase()} •{' '}
                        </textPath>
                      </text>
                      <path
                        d="M47 61l9 9 18-20"
                        fill="none"
                        stroke="#357A1C"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <div className="af-tag">
                    <b>✓</b>VAT return filed on time
                  </div>
                </div>
              </div>
            </div>

            <div className="chipf cut-s" style={{ left: -10, top: 8, borderLeft: '4px solid #6CC04A' }}>
              <b>7</b>
              <span>Years in Service</span>
            </div>
            <div
              className="chipf cut-s"
              style={{
                right: 0,
                top: 8,
                borderLeft: '4px solid #2A96D3',
                animationDelay: '-2s',
              }}
            >
              <b>20+</b>
              <span>Qualified Staff Members</span>
            </div>
            <div
              className="chipf cut-s"
              style={{
                left: 34,
                bottom: 0,
                borderLeft: '4px solid #6CC04A',
                animationDelay: '-4s',
              }}
            >
              <b>300+</b>
              <span>Yearly Audits Done</span>
            </div>
          </div>

          <div className="rv s2">
            <div className="tag">About Us</div>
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
              A Legacy of{' '}
              <span className="hl" style={{ animation: 'none', backgroundSize: '100% 100%' }}>
                Financial Expertise
              </span>
            </h2>
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.8,
                color: '#4A4D57',
                margin: '22px 0 0',
              }}
            >
              Since {BRAND.since}, {BRAND.full} has been at the forefront of providing comprehensive
              accounting, auditing, and financial consulting services across the UAE. {BRAND.short}{' '}
              has grown into a multi-disciplinary firm serving clients across various industries and
              global markets. Our team consists of several partners and well-trained staff, enabling
              us to deliver efficient, cost-effective solutions.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 34 }}>
              <a className="btn btn-n" href="#why" onClick={(e) => handleNavClick(e, '#why')}>
                About Us <ArrowBox />
              </a>
              <a
                className="btn btn-o np"
                href="#callback"
                onClick={(e) => handleNavClick(e, '#callback')}
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

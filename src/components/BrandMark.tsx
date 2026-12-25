import React from 'react';
import { BRAND } from '../data/siteData';

interface BrandLogoProps {
  height?: number;
  inverted?: boolean;
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  height = 56,
  inverted = false,
  compact = false,
  className = '',
}) => {
  const fg = inverted ? '#FFFFFF' : '#171629';
  const muted = inverted ? 'rgba(255,255,255,0.72)' : '#4A4D57';
  const green = '#6CC04A';
  const blue = '#2A96D3';

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? 8 : 11,
        height,
        userSelect: 'none',
      }}
    >
      <svg
        width={compact ? height * 0.86 : height * 0.82}
        height={compact ? height * 0.86 : height * 0.82}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        style={{ flex: 'none' }}
      >
        <path d="M24 4L44 42H33.5L24 23.5L14.5 42H4L24 4Z" fill={fg} />
        <path d="M24 4L33.5 22.5L24 28L14.5 22.5L24 4Z" fill={green} />
        <path d="M24 28.5L31 42H17L24 28.5Z" fill={blue} />
      </svg>
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span
          style={{
            fontSize: compact ? Math.round(height * 0.44) : Math.round(height * 0.4),
            fontWeight: 800,
            letterSpacing: '0.04em',
            color: fg,
            textTransform: 'uppercase',
          }}
        >
          {BRAND.short}
        </span>
        {!compact && (
          <span
            style={{
              marginTop: 4,
              fontSize: Math.max(8.5, Math.round(height * 0.145)),
              fontWeight: 700,
              letterSpacing: '0.16em',
              color: muted,
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            Chartered Accountants
          </span>
        )}
      </span>
    </span>
  );
};

export const BrandWatermark: React.FC<{ color?: string; className?: string }> = ({
  color = '#6CC04A',
  className = 'alv-mark',
}) => (
  <svg className={className} viewBox="0 0 180 140" fill="none" aria-hidden="true">
    <path d="M90 8L168 132H128L90 70L52 132H12L90 8Z" fill={color} />
    <path d="M90 88L116 132H64L90 88Z" fill={color} fillOpacity="0.65" />
  </svg>
);

const SW_COLORS: Record<string, string> = {
  Tally: '#1C76AD',
  QuickBooks: '#2CA01C',
  xero: '#13B5EA',
  ZOHO: '#D93025',
  sage: '#00D639',
  FOCUS: '#171629',
  SAP: '#0FAAFF',
  ORACLE: '#C74634',
  Dynamics: '#0078D4',
  TallyPrime: '#1C76AD',
};

export const SoftwareMark: React.FC<{ short: string; sub?: string }> = ({ short, sub }) => {
  const color = SW_COLORS[short] || '#171629';
  return (
    <span
      className="sw-mark"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        lineHeight: 1.05,
        color,
      }}
    >
      <span
        style={{
          fontSize: short.length > 8 ? 12 : short.length > 5 ? 14 : 17,
          fontWeight: 800,
          letterSpacing: short === 'SAP' || short === 'ORACLE' || short === 'ZOHO' ? '0.08em' : '-0.02em',
        }}
      >
        {short}
      </span>
      {sub && (
        <span
          style={{
            marginTop: 3,
            fontSize: 9.5,
            fontWeight: 700,
            letterSpacing: '0.14em',
            color: '#4A4D57',
            textTransform: 'uppercase',
          }}
        >
          {sub}
        </span>
      )}
    </span>
  );
};

export const AuthorityMark: React.FC<{ abbr: string; sub: string }> = ({ abbr, sub }) => (
  <span
    className="lg-inner"
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      gap: 5,
      width: '100%',
    }}
  >
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        fontSize: abbr.length > 8 ? 13 : 16,
        fontWeight: 800,
        letterSpacing: '0.07em',
        color: '#171629',
        lineHeight: 1,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          background: '#6CC04A',
          transform: 'rotate(45deg)',
          flex: 'none',
        }}
      />
      {abbr}
    </span>
    <span
      style={{
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: '0.04em',
        color: '#4A4D57',
        lineHeight: 1.25,
        maxWidth: '100%',
      }}
    >
      {sub}
    </span>
  </span>
);

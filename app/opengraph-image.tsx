import { ImageResponse } from 'next/og';

export const alt = 'NEW TECHNOLOGY Mobile & Laptop Service Centre - Singanallur, Coimbatore';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'radial-gradient(circle at top right, #1e293b, #090d16 70%)',
          padding: '60px 70px',
          fontFamily: 'sans-serif',
          color: '#ffffff',
          position: 'relative',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #0ea5e9, #38bdf8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '22px',
                color: '#ffffff',
              }}
            >
              NT
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: '24px',
                  fontWeight: 800,
                  letterSpacing: '1px',
                  color: '#ffffff',
                }}
              >
                NEW TECHNOLOGY
              </span>
              <span
                style={{
                  fontSize: '12px',
                  letterSpacing: '2px',
                  color: '#38bdf8',
                  fontWeight: 700,
                }}
              >
                MOBILE &amp; LAPTOP SERVICE CENTRE
              </span>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(56, 189, 248, 0.12)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              padding: '10px 22px',
              borderRadius: '999px',
              color: '#38bdf8',
              fontSize: '16px',
              fontWeight: 700,
            }}
          >
            SINGANALLUR • COIMBATORE
          </div>
        </div>

        {/* Center Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            style={{
              fontSize: '56px',
              fontWeight: 900,
              lineHeight: 1.15,
              maxWidth: '960px',
              background: 'linear-gradient(to right, #ffffff, #e2e8f0, #93c5fd)',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Express Mobile &amp; Laptop Care Lab
          </div>
          <p
            style={{
              fontSize: '24px',
              lineHeight: 1.4,
              color: '#94a3b8',
              maxWidth: '880px',
              margin: 0,
            }}
          >
            Certified BGA logic board micro-soldering, 30-minute display &amp; battery replacements, water damage recovery, and OEM spares with warranty.
          </p>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(148, 163, 184, 0.2)',
            paddingTop: '28px',
          }}
        >
          <div style={{ display: 'flex', gap: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#22c55e', fontSize: '18px', fontWeight: 900 }}>+</span>
              <span style={{ fontSize: '18px', color: '#cbd5e1', fontWeight: 600 }}>
                Free Diagnostics
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#22c55e', fontSize: '18px', fontWeight: 900 }}>+</span>
              <span style={{ fontSize: '18px', color: '#cbd5e1', fontWeight: 600 }}>
                Up to 1-Year Warranty
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#eab308', fontSize: '18px', fontWeight: 900 }}>*</span>
              <span style={{ fontSize: '18px', color: '#cbd5e1', fontWeight: 600 }}>
                4.7/5 (4,370+ Reviews)
              </span>
            </div>
          </div>

          <div
            style={{
              fontSize: '22px',
              fontWeight: 800,
              color: '#38bdf8',
            }}
          >
            Tel: +91 90422 55557
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

import { ImageResponse } from 'next/og';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const LOGO = `data:image/png;base64,${readFileSync(join(process.cwd(), 'public', 'logo.png')).toString('base64')}`;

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
          background: 'radial-gradient(circle at top right, #2a0f13, #0b0b0d 70%)',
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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} width={64} height={64} alt="" />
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
                  color: '#ff4d5e',
                  fontWeight: 700,
                }}
              >
                MOBILE &amp; LAPTOP SERVICE CENTRE
              </span>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(225, 29, 46, 0.16)',
              border: '1px solid rgba(225, 29, 46, 0.55)',
              padding: '10px 22px',
              borderRadius: '999px',
              color: '#ff4d5e',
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
              background: 'linear-gradient(to right, #ffffff, #e8e8ea, #ff9aa4)',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Mobile &amp; Laptop Service Centre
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
            Chip-level repair, display and battery replacement, water damage, software and upgrades. Singanallur, Coimbatore.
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
              <span style={{ color: '#e11d2e', fontSize: '18px', fontWeight: 900 }}>+</span>
              <span style={{ fontSize: '18px', color: '#cbd5e1', fontWeight: 600 }}>
                Singanallur, Coimbatore
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#e11d2e', fontSize: '18px', fontWeight: 900 }}>+</span>
              <span style={{ fontSize: '18px', color: '#cbd5e1', fontWeight: 600 }}>
                +91 90422 55557
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#e11d2e', fontSize: '18px', fontWeight: 900 }}>*</span>
              <span style={{ fontSize: '18px', color: '#cbd5e1', fontWeight: 600 }}>
                4.7/5 (4,597 Reviews)
              </span>
            </div>
          </div>

          <div
            style={{
              fontSize: '22px',
              fontWeight: 800,
              color: '#ff4d5e',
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

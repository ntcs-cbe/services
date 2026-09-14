import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #090d16 0%, #111827 50%, #0369a1 100%)',
          borderRadius: '36px',
          border: '4px solid rgba(56, 189, 248, 0.4)',
        }}
      >
        <div
          style={{
            fontSize: 84,
            fontWeight: 900,
            color: '#38bdf8',
            letterSpacing: '-2px',
          }}
        >
          NT
        </div>
        <div
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '2px',
            marginTop: 4,
          }}
        >
          COIMBATORE
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

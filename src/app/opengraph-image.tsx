import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Adonay Rodriguez - AI Engineering Expert';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 128,
          background: '#0A0A0A',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* Background gradient */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 30% 50%, rgba(255, 204, 0, 0.1), transparent 50%)',
          }}
        />
        
        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
          }}
        >
          <h1
            style={{
              fontSize: 72,
              fontWeight: 300,
              color: 'white',
              margin: 0,
              textAlign: 'center',
            }}
          >
            Adonay Rodriguez
          </h1>
          <p
            style={{
              fontSize: 32,
              color: '#FFCC00',
              margin: 0,
              textAlign: 'center',
            }}
          >
            AI Engineering Expert
          </p>
          <p
            style={{
              fontSize: 24,
              color: '#999',
              margin: 0,
              marginTop: 20,
              textAlign: 'center',
            }}
          >
            Building production AI systems that actually work
          </p>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
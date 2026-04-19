// Hero.jsx — Homepage current exhibition hero section
function Hero({ onExplore }) {
  return (
    <section style={{ background: '#fff', padding: '48px 32px 0' }}>
      {/* Page title + subtitle */}
      <div style={{ maxWidth: 580 }}>
        <h1 style={{
          fontFamily: "'Inter', sans-serif", fontWeight: 700,
          fontSize: 80, lineHeight: 1, letterSpacing: '-0.02em',
          color: '#212529', marginBottom: 16,
        }}>Current<br/>Exhibition</h1>
        <p style={{
          fontFamily: "'Inter', sans-serif", fontWeight: 500,
          fontSize: 24, color: '#212529', marginBottom: 12,
        }}>A study in porcelain and silence.</p>
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 18, color: '#212529', lineHeight: 1.5, maxWidth: 560,
        }}>
          Our featured object is a vessel that holds more than liquid. It holds pause.
          Crafted from a single batch of porcelain and fired at 1370°C, its form is a lesson
          in weight, balance, and the empty space that gives a thing its purpose.
        </p>
      </div>

      {/* Object image grid */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 0, marginTop: 40, border: '1px solid #DEDFE3',
      }}>
        <div style={{ background: '#E9ECEF', minHeight: 360, position: 'relative', overflow: 'hidden' }}>
          <img
            src="../../assets/object-hero-1.png"
            alt="Object No. 1 — porcelain vessel, front view"
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%)', display: 'block', minHeight: 360 }}
          />
        </div>
        <div style={{ background: '#2A2A2A', minHeight: 360, overflow: 'hidden' }}>
          <img
            src="../../assets/object-hero-2.png"
            alt="Object No. 1 — editorial study, material context"
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(60%) contrast(1.1)', display: 'block', minHeight: 360 }}
          />
        </div>
      </div>

      {/* CTA */}
      <div style={{ textAlign: 'center', padding: '40px 0 48px' }}>
        <button
          onClick={onExplore}
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontWeight: 700, fontSize: 32,
            color: '#495057', background: 'transparent',
            border: 'none', cursor: 'pointer',
            textDecoration: 'underline',
          }}
        >Explore the Object</button>
      </div>
    </section>
  );
}

Object.assign(window, { Hero });

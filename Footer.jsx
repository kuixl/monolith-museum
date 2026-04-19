// Footer.jsx — MONOLITH MUSEUM footer bar
function Footer({ onNav }) {
  return (
    <footer style={{
      background: '#000', padding: '28px 32px',
      display: 'flex', justifyContent: 'space-between',
      alignItems: 'flex-start', gap: 32,
    }}>
      <div>
        <div style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontWeight: 700, fontSize: 20, color: '#fff',
        }}>MONOLITH MUSEUM</div>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 14, color: '#fff', marginTop: 6, opacity: 0.8,
        }}>A digital museum of singular objects. Open to all.</div>
      </div>

      <nav style={{ display: 'flex', gap: 24, alignItems: 'center', paddingTop: 4 }}>
        <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.3)' }} />
        {['Exhibitions', 'Manifesto', 'VISIT'].map(l => (
          <a key={l} href="#" onClick={e => e.preventDefault()} style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 14, color: '#fff', textDecoration: 'none',
          }}>{l}</a>
        ))}
        <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.3)' }} />
      </nav>

      <div style={{ textAlign: 'right' }}>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#fff', lineHeight: 1.7 }}>
          info@monolith-archive.com
        </div>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
          © 2026 Monolith Museum. Inclusive by design.
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Footer });

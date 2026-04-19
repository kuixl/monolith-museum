// Header.jsx — MONOLITH MUSEUM sticky nav
// Usage: <Header currentPage="archive" />
// Pages: "home" | "archive" | "testimonials" | "philosophy" | "materials"

function Header({ currentPage, onNav }) {
  const navItems = [
    { id: 'home', label: 'EXHIBITIONS' },
    { id: 'archive', label: 'ARCHIVE' },
    { id: 'testimonials', label: 'TESTIMONIALS' },
    { id: 'philosophy', label: 'PHILOSOPHY' },
    { id: 'materials', label: 'MATERIALS' },
  ];

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: '#000', height: 80,
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
    }}>
      <a
        href="#"
        onClick={e => { e.preventDefault(); onNav && onNav('home'); }}
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontWeight: 700, fontSize: 20, color: '#fff',
          textDecoration: 'underline', letterSpacing: '0.02em',
        }}
      >MONOLITH MUSEUM</a>

      <nav style={{ display: 'flex', gap: 28 }} aria-label="Primary navigation">
        {navItems.map(item => (
          <a
            key={item.id}
            href="#"
            onClick={e => { e.preventDefault(); onNav && onNav(item.id); }}
            aria-current={currentPage === item.id ? 'page' : undefined}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500, fontSize: 14,
              letterSpacing: '0.08em', color: '#fff',
              textDecoration: currentPage === item.id ? 'underline' : 'none',
              opacity: currentPage === item.id ? 1 : 0.75,
            }}
          >{item.label}</a>
        ))}
      </nav>

      <button
        onClick={() => onNav && onNav('subscribe')}
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 500, fontSize: 12,
          letterSpacing: '0.08em', color: '#ADB5BD',
          border: '1px solid #DEDFE3', background: 'transparent',
          padding: '8px 12px', cursor: 'pointer',
        }}
      >SUBSCRIBE</button>
    </header>
  );
}

Object.assign(window, { Header });

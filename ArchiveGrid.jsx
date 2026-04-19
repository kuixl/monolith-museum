// ArchiveGrid.jsx — Archive listing + Testimonials + Philosophy screens

const ARCHIVE_ITEMS = [
  { no: 1, title: 'The Vessel', date: 'January 2025', value: '6.902$' },
  { no: 2, title: 'The Coat', date: 'February 2025', value: '9.910$' },
  { no: 3, title: 'The Glove', date: 'March 2025', value: '11.465$' },
  { no: 4, title: 'The Buckle', date: 'April 2025', value: '234.786$' },
  { no: 5, title: 'The Hem', date: 'May 2025', value: '4.537$' },
  { no: 6, title: 'The Collar', date: 'June 2025', value: '29.847$' },
  { no: 7, title: 'The Lining', date: 'July 2025', value: '17.465$' },
  { no: 8, title: 'The Sole', date: 'August 2025', value: '12.486$' },
  { no: 9, title: 'The Seam', date: 'September 2025', value: '282.567$' },
  { no: 10, title: 'The Label', date: 'October 2025', value: '57.990$' },
  { no: 11, title: 'The Button', date: 'November 2025', value: '45.146$' },
  { no: 12, title: 'The Shadow', date: 'December 2025', value: '6.902$' },
];

const TESTIMONIALS = [
  { time: '08:30', witness: 'Anna, architect', text: 'First light. Cold porcelain meets warm skin.' },
  { time: '10:15', witness: 'Leo, sound designer', text: 'Silence before the city wakes. Steam as only movement.' },
  { time: '14:20', witness: 'Maya, industrial designer', text: 'A vessel for ideas, not just tea. The weight of potential.' },
  { time: '17:45', witness: 'Thomas, photographer', text: 'A momentary pause. Water traces a path down its cheek.' },
  { time: '21:03', witness: 'Elara, editor', text: 'The day\'s last sun casts long shadows. Quiet companionship.' },
  { time: '23:58', witness: 'Kai, writer', text: 'The ritual ends. A faint memory of leaves at the bottom.' },
];

const PHILOSOPHY = [
  {
    principle: 'One object. One month. No variants.',
    body: 'This constraint is our freedom. By focusing on a single entity, we strip away the illusion of choice and demand deeper consideration. The object is not compared; it is studied. Its story is not advertised; it is revealed through use and material truth.',
  },
  {
    principle: 'The origin is the story.',
    body: 'We document the chain of transformation: raw material, process, hand, final form. This transparency is our luxury. The value is not in scarcity, but in understanding — in knowing the temperature of the kiln, the source of the clay, the hand that shaped it.',
  },
  {
    principle: 'An object is completed by its user.',
    body: 'The archive is not a museum. An object must live. Its surface will gain traces, its balance will become familiar, its silence will become a companion. We do not sell a product; we initiate a dialogue between a person and a thing.',
  },
  {
    principle: 'We are curators of silence.',
    body: 'Monolith is an ongoing argument against compulsive consumption. It is a slow, deliberate collection of quiet things that speak volumes. It is for those who find more meaning in one perfect mark on paper than in a blank notebook full of potential.',
  },
];

function ArchiveScreen({ onItemClick }) {
  return (
    <section style={{ background: '#fff', padding: '48px 32px' }}>
      <h1 style={{ fontFamily: "'Inter',sans-serif", fontWeight: 700, fontSize: 80, letterSpacing: '-0.02em', color: '#212529', lineHeight: 1, marginBottom: 12 }}>Archive</h1>
      <p style={{ fontFamily: "'Inter',sans-serif", fontWeight: 500, fontSize: 24, color: '#495057', marginBottom: 40 }}>A chronological index of acquired objects.</p>

      <div>
        {ARCHIVE_ITEMS.map((item, i) => (
          <div
            key={i}
            onClick={() => onItemClick && onItemClick(item)}
            style={{
              borderBottom: '1px solid #DEDFE3',
              padding: '20px 0',
              display: 'grid',
              gridTemplateColumns: '56px 1fr auto',
              gap: 24, alignItems: 'center',
              cursor: 'pointer',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#F8F9FA'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontWeight: 700, fontSize: 20, color: '#ADB5BD' }}>
              {String(item.no).padStart(2, '0')}
            </span>
            <div>
              <div style={{ fontFamily: "'Inter',sans-serif", fontWeight: 500, fontSize: 18, color: '#212529' }}>
                Object No. {item.no} — {item.title}
              </div>
            </div>
            <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 13, color: '#ADB5BD' }}>{item.date}</span>
          </div>
        ))}
      </div>

      <div style={{ borderTop: '1px solid #212529', paddingTop: 48, marginTop: 48 }}>
        <h2 style={{ fontFamily: "'Inter',sans-serif", fontWeight: 700, fontSize: 58, letterSpacing: '-0.02em', color: '#212529', lineHeight: 1, marginBottom: 16 }}>
          Twelve objects. One year. An ongoing study.
        </h2>
        <p style={{ fontFamily: "'Inter',sans-serif", fontWeight: 500, fontSize: 24, color: '#495057', maxWidth: 800 }}>
          A linear testament to our pursuit of the essential. Each number marks a point of convergence between material, form, and time.
        </p>
      </div>
    </section>
  );
}

function TestimonialsScreen() {
  return (
    <section style={{ background: '#fff', padding: '48px 32px' }}>
      <h1 style={{ fontFamily: "'Inter',sans-serif", fontWeight: 700, fontSize: 80, letterSpacing: '-0.02em', color: '#212529', lineHeight: 1, marginBottom: 12 }}>Testimonials</h1>
      <p style={{ fontFamily: "'Inter',sans-serif", fontWeight: 500, fontSize: 24, color: '#212529', marginBottom: 48 }}>Object No. 3. A chronicle of its first day.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '80px 80px 1fr', gap: 0 }}>
        {/* Column headers */}
        {['TIME', 'WITNESS', 'OBSERVATION'].map(h => (
          <div key={h} style={{
            borderBottom: '2px solid #212529', paddingBottom: 8, marginBottom: 0,
            fontFamily: "'IBM Plex Mono',monospace", fontSize: 11,
            color: '#ADB5BD', letterSpacing: '0.08em',
          }}>{h}</div>
        ))}
        {TESTIMONIALS.map((t, i) => (
          <React.Fragment key={i}>
            <div style={{ borderBottom: '1px solid #DEDFE3', padding: '20px 16px 20px 0' }}>
              <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 16, color: '#212529' }}>{t.time}</span>
            </div>
            <div style={{ borderBottom: '1px solid #DEDFE3', borderLeft: '1px solid #DEDFE3', padding: '20px 16px' }}>
              <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 12, color: '#495057', fontStyle: 'italic' }}>{t.witness}</span>
            </div>
            <div style={{ borderBottom: '1px solid #DEDFE3', borderLeft: '1px solid #DEDFE3', padding: '20px 16px' }}>
              <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontStyle: 'italic', fontSize: 16, color: '#212529', lineHeight: 1.5 }}>{t.text}</span>
            </div>
          </React.Fragment>
        ))}
      </div>

      <div style={{ marginTop: 48, textAlign: 'center' }}>
        <a href="#" style={{ fontFamily: "'IBM Plex Mono',monospace", fontWeight: 500, fontSize: 13, color: '#495057', textDecoration: 'underline' }}>Return to Object No. 3</a>
      </div>
    </section>
  );
}

function PhilosophyScreen() {
  return (
    <section style={{ background: '#fff', padding: '48px 32px' }}>
      <h1 style={{ fontFamily: "'Inter',sans-serif", fontWeight: 700, fontSize: 80, letterSpacing: '-0.02em', color: '#212529', lineHeight: 1, marginBottom: 12 }}>Philosophy</h1>
      <p style={{ fontFamily: "'Inter',sans-serif", fontWeight: 500, fontSize: 24, color: '#212529', marginBottom: 48 }}>Our principles of acquisition, preservation, and essence.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
        {PHILOSOPHY.map((p, i) => (
          <div key={i} style={{
            padding: '40px 32px',
            borderBottom: i < 2 ? '1px solid #DEDFE3' : 'none',
            borderRight: i % 2 === 0 ? '1px solid #DEDFE3' : 'none',
            background: i === 1 || i === 2 ? '#F8F9FA' : '#fff',
          }}>
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: '#ADB5BD', letterSpacing: '0.08em', marginBottom: 16 }}>
              {String(i + 1).padStart(2, '0')}
            </div>
            <h3 style={{ fontFamily: "'Inter',sans-serif", fontWeight: 700, fontSize: 24, color: '#212529', marginBottom: 16, lineHeight: 1.2 }}>{p.principle}</h3>
            <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: '#495057', lineHeight: 1.6 }}>{p.body}</p>
          </div>
        ))}
      </div>

      <div style={{ borderTop: '1px solid #DEDFE3', marginTop: 48, paddingTop: 32, textAlign: 'center' }}>
        <a href="#" style={{ fontFamily: "'IBM Plex Mono',monospace", fontWeight: 500, fontSize: 13, color: '#495057', textDecoration: 'underline' }}>Explore the Archive</a>
      </div>
    </section>
  );
}

function MaterialsScreen() {
  return (
    <section style={{ background: '#fff', padding: '48px 32px' }}>
      <h1 style={{ fontFamily: "'Inter',sans-serif", fontWeight: 700, fontSize: 80, letterSpacing: '-0.02em', color: '#212529', lineHeight: 1, marginBottom: 12 }}>Materials</h1>
      <p style={{ fontFamily: "'Inter',sans-serif", fontWeight: 500, fontSize: 24, color: '#495057', marginBottom: 48 }}>A study of substance, origin, and process.</p>
      <div style={{ border: '1px solid #DEDFE3', padding: 48, textAlign: 'center' }}>
        <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 13, color: '#ADB5BD' }}>— MATERIAL STUDIES CONTENT NOT YET IN SCOPE —</span>
      </div>
    </section>
  );
}

Object.assign(window, { ArchiveScreen, TestimonialsScreen, PhilosophyScreen, MaterialsScreen, ARCHIVE_ITEMS });

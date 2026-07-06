import React from 'react';

function App() {
  const colors = {
    bg: '#121212',
    cardBg: '#1e1e1e',
    textMain: '#ffffff',
    textMuted: '#b0b0b0',
    accent: '#d4af37',
    border: '#333333',
  };

  const styleTag = `
    @keyframes slideIn { from { opacity: 0; transform: translateX(-50px); } to { opacity: 1; transform: translateX(0); } }
    .animate-about { animation: slideIn 1s ease-out forwards; }
    .hover-link:hover { color: #d4af37 !important; letter-spacing: 3px !important; }
    .card-hover:hover { transform: translateY(-15px) !important; box-shadow: 0 20px 40px rgba(0,0,0,0.5) !important; }
  `;

  // Padding aur margin ko proper kiya hai taake koi line ya section chup na ho
  const sectionStyle = { padding: '80px 10%', maxWidth: '1200px', margin: 'auto', borderBottom: `1px solid ${colors.border}`, boxSizing: 'border-box' };

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", backgroundColor: colors.bg, color: colors.textMuted, lineHeight: '1.8', minHeight: '100vh' }}>
      <style>{styleTag}</style>

      {/* Dark Navbar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '25px 10%', alignItems: 'center', position: 'sticky', top: 0, backgroundColor: colors.bg, zIndex: 1000, boxShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
        <h2 style={{ fontSize: '1.8rem', letterSpacing: '3px', color: colors.textMain, margin: 0 }}>
          BR <span style={{ fontWeight: '300', color: colors.accent }}>ARCHITECTS</span>
        </h2>
        <div style={{ display: 'flex', gap: '35px', fontWeight: '500', fontSize: '0.95rem' }}>
          {['Projects', 'About', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover-link" style={{ textDecoration: 'none', color: colors.textMain, transition: '0.4s' }}>
              {item.toUpperCase()}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <header style={{ height: '85vh', background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000')`, backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 20px' }}>
        <h1 style={{ color: colors.textMain, fontSize: '4.5rem', letterSpacing: '10px', textTransform: 'uppercase', fontWeight: '800', margin: '0 0 20px 0' }}>VISIONARY <span style={{ color: colors.accent }}>SPACES</span></h1>
        <p style={{ fontSize: '1.5rem', color: colors.textMain, maxWidth: '700px', fontWeight: '300', letterSpacing: '1px' }}>Redefining modern architecture with innovation and timeless elegance.</p>
      </header>

      {/* Projects Grid */}
      <section id="projects" style={sectionStyle}>
        <h2 style={{ fontSize: '2.5rem', color: colors.textMain, marginBottom: '50px', borderLeft: `5px solid ${colors.accent}`, paddingLeft: '20px', textTransform: 'uppercase', letterSpacing: '2px' }}>Featured Works</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
          {[
            { title: "Ethereal Villa", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80" },
            { title: "Skyline Tower", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" },
            { title: "Modern Museum", img: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=800&q=80" },
            { title: "Urban Loft", img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80" }
          ].map((project) => (
            <div key={project.title} className="card-hover" style={{ backgroundColor: colors.cardBg, borderRadius: '8px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', transition: '0.4s' }}>
              <img src={project.img} alt={project.title} style={{ width: '100%', height: '280px', objectFit: 'cover', display: 'block' }} onError={(e) => { e.target.src = 'https://via.placeholder.com/800x280?text=Image+Unavailable'; }} />
              <div style={{ padding: '25px' }}>
                <h4 style={{ margin: '0 0 10px 0', fontSize: '1.4rem', color: colors.textMain }}>{project.title}</h4>
                <p style={{ margin: 0, fontSize: '0.95rem' }}>Contemporary design focusing on light and geometry.</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section - Fix for full text visibility */}
      <section id="about" className="animate-about" style={sectionStyle}>
        <h2 style={{ fontSize: '2.5rem', color: colors.textMain, marginBottom: '30px', borderLeft: `5px solid ${colors.accent}`, paddingLeft: '20px', textTransform: 'uppercase', letterSpacing: '2px' }}>About Us</h2>
        <p style={{ fontSize: '1.1rem', color: colors.textMuted, maxWidth: '900px', wordBreak: 'break-word' }}>
          We are a team of visionary architects dedicated to blending functionality with aesthetic brilliance. With over 15 years of experience in modern design, we transform spaces into timeless masterpieces that inspire and elevate the human experience.
        </p>
      </section>

      {/* Dark Contact Section */}
      <section id="contact" style={sectionStyle}>
        <h2 style={{ fontSize: '2.5rem', color: colors.textMain, marginBottom: '30px', textTransform: 'uppercase', letterSpacing: '2px' }}>Initialize Project</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '60px', alignItems: 'start' }}>
          <div>
            <p style={{ fontSize: '1.1rem', color: colors.textMain, marginBottom: '20px' }}>Ready to create something exceptional?</p>
            <p>Discuss your vision with our lead architects. Fill the form or email us directly. We ensure a premium consulting experience.</p>
            <p style={{ marginTop: '30px', color: colors.textMain }}>
              <strong>Email:</strong> <a href="mailto:khandevlabs@gmail.com" style={{ color: colors.accent, textDecoration: 'none' }}>khandevlabs@gmail.com</a>
            </p>
            
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <input type="text" placeholder="Name" style={{ padding: '18px', backgroundColor: colors.cardBg, border: `1px solid ${colors.border}`, color: colors.textMain, fontSize: '1rem', width: '100%', boxSizing: 'border-box' }} />
            <input type="email" placeholder="Email" style={{ padding: '18px', backgroundColor: colors.cardBg, border: `1px solid ${colors.border}`, color: colors.textMain, fontSize: '1rem', width: '100%', boxSizing: 'border-box' }} />
            <textarea placeholder="Project Brief & Requirements" rows="5" style={{ padding: '18px', backgroundColor: colors.cardBg, border: `1px solid ${colors.border}`, color: colors.textMain, fontSize: '1rem', fontFamily: 'inherit', width: '100%', boxSizing: 'border-box' }}></textarea>
            <button style={{ padding: '20px 40px', backgroundColor: colors.accent, color: '#000', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', letterSpacing: '2px', transition: '0.3s', alignSelf: 'start' }}
                    onMouseOver={(e) => { e.target.style.backgroundColor = '#fff'; e.target.style.color = '#000'; }}
                    onMouseOut={(e) => { e.target.style.backgroundColor = colors.accent; e.target.style.color = '#000'; }}>
              SEND INQUIRY
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '50px 10%', backgroundColor: '#0a0a0a', color: colors.textMuted, textAlign: 'center', fontSize: '0.9rem' }}>
        <p style={{ marginBottom: '15px', letterSpacing: '2px', color: colors.textMain }}>BR ARCHITECTS</p>
        <p>&copy; 2026 BR Architects. All rights reserved. Curated for High-End Design.</p>
      </footer>
    </div>
  );
}

export default App;
import React from 'react';

function App() {
  const accentColor = '#d4af37';

  const styleTag = `
    .custom-hover-link {
      color: #ffffff !important;
      transition: all 0.4s ease-in-out !important;
      letter-spacing: 1px;
    }
    .custom-hover-link:hover {
      color: ${accentColor} !important;
      letter-spacing: 3px !important;
      text-shadow: 0 0 10px rgba(212, 175, 55, 0.4);
    }
    .card-hover {
      transition: all 0.4s ease-in-out !important;
    }
    .card-hover:hover {
      transform: translateY(-12px) !important;
      box-shadow: 0 20px 40px rgba(0,0,0,0.7), 0 0 15px rgba(212, 175, 55, 0.2) !important;
      border: 1px solid rgba(212, 175, 55, 0.3) !important;
    }
    .form-control::placeholder {
      color: #8c8c8c !important;
      opacity: 1;
    }
  `;

  return (
    <div style={{ backgroundColor: '#121212', color: '#b0b0b0', minHeight: '100vh', fontFamily: "'Poppins', sans-serif" }}>
      <style>{styleTag}</style>
      
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg sticky-top navbar-dark bg-dark shadow-sm px-4 px-lg-5 py-3">
        <div className="container-fluid">
          <a className="navbar-brand fs-3 fw-bold" href="#" style={{ letterSpacing: '3px' }}>
            BR <span className="fw-light" style={{ color: accentColor }}>ARCHITECTS</span>
          </a>
          <button 
            className="navbar-toggler border-0 shadow-none" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNavDropdown" 
            aria-controls="navbarNavDropdown" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNavDropdown">
            <ul className="navbar-nav gap-lg-4 fs-6 fw-medium text-center text-lg-start mt-3 mt-lg-0">
              {['Projects', 'About', 'Contact'].map(item => (
                <li className="nav-item my-2 my-lg-0" key={item}>
                  <a className="nav-link custom-hover-link text-uppercase" href={`#${item.toLowerCase()}`}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="d-flex flex-column align-items-center justify-content-center text-center px-3" 
              style={{ height: '85vh', background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000') center/cover no-repeat` }}>
        <h1 className="text-white display-3 display-md-1 fw-bold text-uppercase mb-3" style={{ letterSpacing: '8px' }}>
          VISIONARY <span style={{ color: accentColor }}>SPACES</span>
        </h1>
        <p className="text-white fs-5 fw-light mx-auto" style={{ maxWidth: '700px', letterSpacing: '1px' }}>
          Redefining modern architecture with innovation and timeless elegance.
        </p>
      </header>

      {/* Projects Grid */}
      <section id="projects" className="py-5 px-4 px-lg-5 border-bottom border-secondary border-opacity-25" style={{ maxWidth: '1200px', margin: 'auto' }}>
        <h2 className="text-white fs-2 text-uppercase mb-5 border-start border-4 ps-3" style={{ borderColor: accentColor, letterSpacing: '2px' }}>
          Featured Works
        </h2>
        <div className="row g-4">
          {[
            { title: "Ethereal Villa", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80" },
            { title: "Skyline Tower", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" },
            { title: "Modern Museum", img: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=800&q=80" },
            { title: "Urban Loft", img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800" }
          ].map((project) => (
            <div className="col-12 col-md-6 col-lg-6" key={project.title}>
              <div className="card card-hover bg-dark text-light border-0 shadow-lg h-100 overflow-hidden">
                <img src={project.img} alt={project.title} className="card-img-top object-fit-cover" style={{ height: '260px' }} />
                <div className="card-body p-4">
                  <h4 className="card-title text-white fs-4 mb-2">{project.title}</h4>
                  <p className="card-text text-secondary mb-0">Contemporary design focusing on light and geometry.</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-5 px-4 px-lg-5 border-bottom border-secondary border-opacity-25" style={{ maxWidth: '1200px', margin: 'auto' }}>
        <h2 className="text-white fs-2 text-uppercase mb-4 border-start border-4 ps-3" style={{ borderColor: accentColor, letterSpacing: '2px' }}>
          About Us
        </h2>
        <p className="fs-5 text-secondary" style={{ maxWidth: '900px', lineHeight: '1.8' }}>
          We are a team of visionary architects dedicated to blending functionality with aesthetic brilliance. With over 15 years of experience in modern design, we transform spaces into timeless masterpieces that inspire and elevate the human experience.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5 px-4 px-lg-5 border-bottom border-secondary border-opacity-25" style={{ maxWidth: '1200px', margin: 'auto' }}>
        <div className="row g-5 align-items-start">
          <div className="col-12 col-lg-5">
            <h2 className="text-white fs-2 text-uppercase mb-4 border-start border-4 ps-3" style={{ borderColor: accentColor, letterSpacing: '2px' }}>
              Initialize Project
            </h2>
            <p className="text-white fs-5 mb-3">Ready to create something exceptional?</p>
            <p className="mb-4">Discuss your vision with our lead architects. Fill the form or email us directly. We ensure a premium consulting experience.</p>
            <p className="text-white mb-2"><strong>Email:</strong> <a href="mailto:khandevlabs@gmail.com" style={{ color: accentColor, textDecoration: 'none' }}>khandevlabs@gmail.com</a></p>
           
          </div>
          <div className="col-12 col-lg-7">
            <h2 className="text-white fs-2 text-uppercase mb-4 ps-lg-3" style={{ letterSpacing: '2px' }}>
              Contact Us
            </h2>
            <div className="d-flex flex-column gap-3 ps-lg-3">
              <input type="text" placeholder="Name" className="form-control bg-dark text-white border-secondary py-3 px-4 shadow-none fs-5" />
              <input type="email" placeholder="Email" className="form-control bg-dark text-white border-secondary py-3 px-4 shadow-none fs-5" />
              <textarea placeholder="Project Brief & Requirements" rows="5" className="form-control bg-dark text-white border-secondary py-3 px-4 shadow-none fs-5"></textarea>
              <button className="btn fw-bold px-5 py-3 mt-3 text-uppercase text-dark align-self-start" style={{ backgroundColor: accentColor, letterSpacing: '2px' }}>
                SEND INQUIRY
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-4 text-center text-secondary bg-black fs-6">
        <p className="text-white mb-1 tracking-wide" style={{ letterSpacing: '2px' }}>BR ARCHITECTS</p>
        <p className="mb-0 small">&copy; 2026 BR Architects. All rights reserved. Curated for High-End Design.</p>
      </footer>
    </div>
  );
}

export default App;
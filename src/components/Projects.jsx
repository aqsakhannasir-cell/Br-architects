export default function Projects() {
  const projects = [
    { title: "Summer House", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80" },
    { title: "Brick House", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=500&q=80" },
    { title: "Renovated", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=500&q=80" },
    { title: "Barn House", img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=500&q=80" }
  ];

  return (
    <div id="projects" style={{ padding: '60px 40px' }}>
      <h3 style={{ borderBottom: '1px solid #ccc', paddingBottom: '15px' }}>Projects</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '30px' }}>
        {projects.map((p, index) => (
          <div key={index} style={{ position: 'relative', height: '250px', overflow: 'hidden' }}>
            <span style={{ position: 'absolute', top: 0, left: 0, backgroundColor: '#000', color: '#fff', padding: '8px 15px' }}>{p.title}</span>
            <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        ))}
      </div>
    </div>
  );
}
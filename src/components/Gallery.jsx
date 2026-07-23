import React from 'react';

const Gallery = () => {
  const photos = [
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80'
  ];

  return (
    <section className="py-5 bg-white">
      <div className="container px-3 py-3">
        <div className="text-center mb-4">
          <span className="text-uppercase text-burgundy fw-bold" style={{ letterSpacing: '2px', fontSize: '0.75rem' }}>
            Portfolio
          </span>
          <h2 className="display-6 text-burgundy mt-1">Featured Moments</h2>
        </div>

        <div className="row g-3">
          {photos.map((src, index) => (
            <div className="col-12 col-md-6" key={index}>
              <div className="rounded overflow-hidden shadow-sm border border-burgundy-subtle">
                <img 
                  src={src} 
                  alt={`Wedding work ${index + 1}`} 
                  className="img-fluid w-100" 
                  style={{ height: '320px', objectFit: 'cover' }}
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
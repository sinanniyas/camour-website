import React from 'react';

const Services = () => {
  const packages = [
    { title: 'Candid Photography', desc: 'Documenting raw, authentic emotion as it happens naturally throughout your ceremony.' },
    { title: 'Cinematic Videography', desc: 'Full HD film highlights, 4K Save the Date reels, and drone coverage.' },
    { title: 'Full Couple Coverage', desc: 'Dedicated bride & groom teams capturing preparations, rituals, and receptions.' }
  ];

  return (
    <section className="py-5 bg-white">
      <div className="container py-5">
        <div className="text-center mb-5">
          <span className="text-uppercase text-burgundy fw-bold" style={{ letterSpacing: '2px', fontSize: '0.8rem' }}>
            What We Do
          </span>
          <h2 className="display-5 text-burgundy mt-2">Our Offerings</h2>
        </div>

        <div className="row g-4">
          {packages.map((pkg, idx) => (
            <div className="col-md-4" key={idx}>
              <div className="p-4 rounded border-0 shadow-sm h-100 bg-beige">
                <h3 className="h4 text-burgundy mb-3">{pkg.title}</h3>
                <p className="text-muted m-0">{pkg.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
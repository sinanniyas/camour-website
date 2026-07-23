// eslint-disable-next-line no-unused-vars
import React from 'react';

const About = () => {
  return (
    <section className="py-5 bg-beige text-dark">
      <div className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <img 
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80" 
              alt="Couple moment" 
              className="img-fluid rounded shadow-lg"
            />
          </div>
          <div className="col-lg-6">
            <span className="text-uppercase text-burgundy fw-bold" style={{ letterSpacing: '2px', fontSize: '0.8rem' }}>
              About Camour
            </span>
            <h2 className="display-5 my-3 text-burgundy">Preserving Emotional Elegance</h2>
            <p className="lead text-muted mb-4">
              We capture the unscripted magic, quiet glances, and grand celebrations of your wedding day with a cinematic eye and modern aesthetic.
            </p>
            <p className="text-secondary">
              Based out of South India, our team travels worldwide to document stories of love with an authentic, documentary-meets-editorial approach.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
// eslint-disable-next-line no-unused-vars
import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', date: '', details: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone, date, details } = formData;
    
    const text = `*New Booking Inquiry*%0A%0A` +
                 `*Name:* ${encodeURIComponent(name)}%0A` +
                 `*Phone:* ${encodeURIComponent(phone)}%0A` +
                 `*Date:* ${encodeURIComponent(date)}%0A` +
                 `*Event Details:* ${encodeURIComponent(details)}`;
                 
    const targetPhoneNumber = "918606700284"; // Client's WhatsApp number
    window.open(`https://wa.me/${targetPhoneNumber}?text=${text}`, '_blank');
  };

  // Custom inline style for elegant, thin input borders
  const inputStyle = {
    borderColor: 'rgba(58, 18, 25, 0.25)', 
    boxShadow: 'none'
  };

  return (
    <section id="contact" className="py-5 bg-beige">
      <div className="container px-3 py-5">
        <div 
          className="bg-white p-4 p-md-5 rounded-2 shadow-sm mx-auto" 
          style={{ maxWidth: '600px', border: '1px solid rgba(58, 18, 25, 0.1)' }}
        >
          <div className="text-center mb-5">
            <h2 className="brand-font text-burgundy display-6 mb-2">Book Your Date</h2>
            <p className="text-muted small">Directly connects to our WhatsApp team</p>
          </div>

          <form onSubmit={handleSubmit} className="d-flex flex-column gap-4">
            <div>
              <label className="form-label small text-burgundy fw-bold text-uppercase" style={{ letterSpacing: '1px', fontSize: '0.75rem' }}>
                Your Name
              </label>
              <input 
                type="text" 
                name="name"
                className="form-control form-control-lg bg-transparent fs-6 rounded-1" 
                style={inputStyle}
                placeholder="Enter full name" 
                required 
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="form-label small text-burgundy fw-bold text-uppercase" style={{ letterSpacing: '1px', fontSize: '0.75rem' }}>
                Phone Number
              </label>
              <input 
                type="tel" 
                name="phone"
                className="form-control form-control-lg bg-transparent fs-6 rounded-1" 
                style={inputStyle}
                placeholder="+91 00000 00000" 
                required 
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="form-label small text-burgundy fw-bold text-uppercase" style={{ letterSpacing: '1px', fontSize: '0.75rem' }}>
                Wedding / Event Date
              </label>
              <input 
                type="date" 
                name="date"
                className="form-control form-control-lg bg-transparent fs-6 rounded-1 text-muted" 
                style={inputStyle}
                required 
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="form-label small text-burgundy fw-bold text-uppercase" style={{ letterSpacing: '1px', fontSize: '0.75rem' }}>
                Event City & Details
              </label>
              <textarea 
                name="details"
                rows="3" 
                className="form-control form-control-lg bg-transparent fs-6 rounded-1" 
                style={inputStyle}
                placeholder="Where is the wedding taking place?" 
                required
                onChange={handleChange}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn btn-lg w-100 mt-3 py-3 rounded-1 text-uppercase fw-semibold" 
              style={{ 
                fontSize: '0.85rem', 
                letterSpacing: '2px', 
                color: '#F8F3EA', 
                backgroundColor: '#3A1219',
                border: '1px solid #3A1219',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#240a0f'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#3A1219'}
            >
              Send Inquiry to WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
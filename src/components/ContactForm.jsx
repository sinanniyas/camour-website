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

  return (
    <section id="contact" className="py-5 bg-beige">
      <div className="container px-3 py-3">
        <div className="bg-white p-4 rounded shadow-sm border border-burgundy-subtle">
          <h2 className="text-center text-burgundy display-6 mb-2">Book Your Date</h2>
          <p className="text-center text-muted small mb-4">Directly connects to our WhatsApp team</p>

          <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
            <div>
              <label className="form-label small text-burgundy fw-semibold">Your Name</label>
              <input 
                type="text" 
                name="name"
                className="form-control form-control-lg bg-beige border-0 fs-6" 
                placeholder="Enter full name" 
                required 
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="form-label small text-burgundy fw-semibold">Phone Number</label>
              <input 
                type="tel" 
                name="phone"
                className="form-control form-control-lg bg-beige border-0 fs-6" 
                placeholder="+91 00000 00000" 
                required 
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="form-label small text-burgundy fw-semibold">Wedding / Event Date</label>
              <input 
                type="date" 
                name="date"
                className="form-control form-control-lg bg-beige border-0 fs-6" 
                required 
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="form-label small text-burgundy fw-semibold">Event City & Details</label>
              <textarea 
                name="details"
                rows="3" 
                className="form-control form-control-lg bg-beige border-0 fs-6" 
                placeholder="Where is the wedding taking place?" 
                required
                onChange={handleChange}
              ></textarea>
            </div>

            <button type="submit" className="btn btn-burgundy btn-lg w-100 mt-2 py-3 rounded-1 text-uppercase" style={{ fontSize: '0.85rem', letterSpacing: '1px',display: 'block',color:'#F8F3EA',backgroundColor:'#63222d'  }}>
              Send Inquiry to WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
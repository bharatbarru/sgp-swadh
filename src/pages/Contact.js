import React, { useState } from 'react';
import '../styles/contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;   
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend or email service
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>Get In Touch</h1>
          <p>We'd love to discuss your requirements — farms, exports, layouts, or consulting.</p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact-section container">
        <div className="contact-wrapper">
          {/* Contact Form */}
          <div className="contact-form-wrapper">
            <h2>Send us a Message</h2>
            {submitted && (
              <div className="success-message">
                ✓ Thank you! We'll get back to you soon.
              </div>
            )}
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="What is this about?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us more about your inquiry..."
                  rows="6"
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="contact-info-wrapper">
            {/* Company Info */}
            <div className="info-block">
              <h3>RGP Swaadh Farms</h3>
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <p className="info-value">[Your Address]</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📞</span>
                <div>
                  <p className="info-value">[Your Phone Number]</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">✉️</span>
                <div>
                  <p className="info-value">[Your Email ID]</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">🌐</span>
                <div>
                  <p className="info-value">www.rgp-farms.com</p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="info-block">
              <h3>Business Hours</h3>
              <ul className="hours-list">
                <li>
                  <span className="day">Monday – Saturday</span>
                  <span className="time">9:00 AM – 6:00 PM</span>
                </li>
                <li>
                  <span className="day">Sunday</span>
                  <span className="time">Closed</span>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div className="info-block">
              <h3>Follow Us</h3>
              <div className="social-links">
                <a href="#facebook" className="social-link" title="Facebook">
                  f
                </a>
                <a href="#instagram" className="social-link" title="Instagram">
                  📷
                </a>
                <a href="#linkedin" className="social-link" title="LinkedIn">
                  in
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Optional) */}
      <section className="contact-map">
        <h2>Find Us On The Map</h2>
        <div className="map-placeholder">
          <p>📍 Map location will be integrated here</p>
        </div>
      </section>
    </div>
  );
}

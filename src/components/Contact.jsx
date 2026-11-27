// src/components/Contact.jsx
import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const formRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');
    setLoading(true);

    const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID || 'service_jqs2fdg';
    const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_86oy7yi';
    const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'yE7ZA2HRy_JFZ7ZKU';

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY);
      setStatus('SUCCESS');
      formRef.current.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('ERROR');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container contact" id="contact">
      <div className="contact-container">
        <div className="main-title">
          <h2>
            Contact <span>Details</span>
            <span className="bg-text">Enquiries</span>
          </h2>
        </div>

        <div className="contact-content-con">
          <div className="left-contact">
            <h4>Get in Touch</h4>
            <p className="contact-intro">
              For project enquiries, collaborations, or technical discussions, please use the form or the
              contact details below.
            </p>

            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon-badge"><i className="fas fa-map-marker-alt"></i></span>
                <div>
                  <span className="contact-label">Location</span>
                  <p>Terdal, Karnataka, India - 587315</p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon-badge"><i className="fas fa-envelope"></i></span>
                <div>
                  <span className="contact-label">Email</span>
                  <p>
                    <a href="mailto:rehan.learning@hotmail.com">rehan.learning@hotmail.com</a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon-badge"><i className="fas fa-phone"></i></span>
                <div>
                  <span className="contact-label">Mobile</span>
                  <p><a href="tel:+916362197300">+91 6362197300</a></p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon-badge"><i className="fas fa-user-graduate"></i></span>
                <div>
                  <span className="contact-label">Education</span>
                  <p>Diploma in Computer Science, GPT Mudhol</p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon-badge"><i className="fas fa-language"></i></span>
                <div>
                  <span className="contact-label">Languages</span>
                  <p>English, Kannada, Hindi</p>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href="https://github.com/RihanMujawar"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
              >
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/rehan-i-mujawar"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a
                href="https://www.instagram.com/sudo_rehan/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram profile"
              >
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          <div className="right-contact">
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
              <div className="form-heading">
                <h4>Send a Message</h4>
                <p>Please include a short overview of your requirement.</p>
              </div>

              <div className="input-control i-c-2">
                <div className="field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Your full name"
                  />
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="input-control">
                <div className="field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="7"
                    required
                    placeholder="Write your message..."
                  ></textarea>
                </div>
              </div>

              <div className="submit-btn">
                <button type="submit" className="main-btn contact-btn" disabled={loading}>
                  <span className="btn-text">{loading ? 'Sending...' : 'Send Message'}</span>
                  <span className="btn-icon"><i className="fas fa-paper-plane"></i></span>
                </button>
              </div>

              {status === 'SUCCESS' && (
                <p className="form-status success" role="status">
                  Your message has been sent successfully.
                </p>
              )}
              {status === 'ERROR' && (
                <p className="form-status error" role="alert">
                  The message could not be sent. Please try again later.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

// src/components/Contact.jsx
import React, { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const HANDLE_SIZE = 40;
const TRACK_PADDING = 4;
const COMPLETE_THRESHOLD = 92;

const SlideToSend = ({ onSend, sending }) => {
  const trackRef = useRef(null);
  const resetTimer = useRef(null);
  const completedRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [trackWidth, setTrackWidth] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const measure = () => setTrackWidth(track.clientWidth);
    measure();

    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    observer?.observe(track);

    return () => {
      observer?.disconnect();
      window.clearTimeout(resetTimer.current);
    };
  }, []);

  const travel = Math.max(trackWidth - HANDLE_SIZE - TRACK_PADDING * 2, 0);
  const offset = (travel * progress) / 100;

  const progressFromClientX = (clientX) => {
    const track = trackRef.current;
    if (!track || travel <= 0) return 0;

    const rect = track.getBoundingClientRect();
    const moved = clientX - rect.left - TRACK_PADDING - HANDLE_SIZE / 2;
    return Math.min(Math.max((moved / travel) * 100, 0), 100);
  };

  const complete = async () => {
    if (completedRef.current || sending) return;
    completedRef.current = true;
    setProgress(100);
    setDragging(false);

    try {
      await onSend();
    } finally {
      resetTimer.current = window.setTimeout(() => {
        setProgress(0);
        completedRef.current = false;
        resetTimer.current = null;
      }, 600);
    }
  };

  const handlePointerDown = (event) => {
    if (sending || completedRef.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    setProgress(progressFromClientX(event.clientX));
  };

  const handlePointerMove = (event) => {
    if (!dragging || sending || completedRef.current) return;
    const next = progressFromClientX(event.clientX);
    setProgress(next);
    if (next >= 96) complete();
  };

  const handlePointerUp = (event) => {
    if (!dragging || completedRef.current) return;
    const next = progressFromClientX(event.clientX);
    setDragging(false);
    if (next >= COMPLETE_THRESHOLD) {
      complete();
    } else {
      setProgress(0);
    }
  };

  const handleLostPointerCapture = () => {
    if (completedRef.current) return;
    setDragging(false);
    setProgress(0);
  };

  const handleKeyDown = (event) => {
    if (sending || completedRef.current) return;

    if (event.key === 'Enter' || event.key === ' ' || event.key === 'End') {
      event.preventDefault();
      complete();
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = Math.min(progress + 20, 100);
      setProgress(next);
      if (next >= COMPLETE_THRESHOLD) complete();
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setProgress(Math.max(progress - 20, 0));
    }
  };

  const isDisabled = sending || completedRef.current;

  return (
    <div
      ref={trackRef}
      className={`slide-to-send ${dragging ? 'dragging' : ''} ${isDisabled ? 'disabled' : ''}`}
      role="slider"
      tabIndex={0}
      aria-label="Slide to send message"
      aria-keyshortcuts="ArrowRight ArrowLeft End Enter"
      title="Drag right or press Arrow Right to send"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      aria-valuetext={sending ? 'Sending message' : `${Math.round(progress)} percent`}
      aria-disabled={isDisabled}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handleLostPointerCapture}
      onLostPointerCapture={handleLostPointerCapture}
      onKeyDown={handleKeyDown}
    >
      <span className="slide-progress" style={{ width: `${offset}px` }} />
      <span className="slide-label">
        {sending ? 'Sending message...' : completedRef.current ? 'Message sent' : 'Slide to send'}
      </span>
      <span className="slide-handle" style={{ transform: `translateX(${offset}px)` }}>
        <i className={sending ? 'fas fa-spinner fa-spin' : 'fas fa-arrow-right'}></i>
      </span>
    </div>
  );
};

const Contact = () => {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const formRef = useRef(null);

  const sendMessage = async () => {
    const form = formRef.current;
    if (!form || !form.reportValidity()) return;

    setStatus('');
    setLoading(true);

    const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID || 'service_cqmg4gb';
    const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_srvs8yf';
    const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'HEqt_C7U-vU6Zz9uc';

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY);
      setStatus('SUCCESS');
      form.reset();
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
                  <p><a href="mailto:rehan.learning@hotmail.com">rehan.learning@hotmail.com</a></p>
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
            <form ref={formRef} onSubmit={(event) => event.preventDefault()} className="contact-form">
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
                <SlideToSend onSend={sendMessage} sending={loading} />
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

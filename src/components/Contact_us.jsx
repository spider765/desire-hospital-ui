import React, { useState } from "react";
import emailjs from "emailjs-com";
import API from "../services/api'";
const css = `
.dsc {
  font-family: "Segoe UI", sans-serif;
  background: linear-gradient(180deg, #f4faf5 0%, #ffffff 100%);
  box-sizing: border-box;
}
.dsc *, .dsc *::before, .dsc *::after { box-sizing: border-box; }

/* hero */
.dsc__hero {
  position: relative;
  overflow: hidden;
  padding: 110px 6% 190px;
  text-align: center;
  color: #fff;
  background: linear-gradient(160deg, #082a19 0%, #103b24 55%, #1b5e30 100%);
  isolation: isolate;
}
.dsc__hero::before {
  content: "";
  position: absolute;
  width: 420px; height: 420px;
  border-radius: 50%;
  background: rgba(41,182,246,.2);
  filter: blur(80px);
  top: -140px; right: -80px;
  z-index: -1;
}
.dsc__hero::after {
  content: "";
  position: absolute;
  width: 360px; height: 360px;
  border-radius: 50%;
  background: rgba(102,187,106,.2);
  filter: blur(80px);
  bottom: -160px; left: -90px;
  z-index: -1;
}
.dsc__eyebrow {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 9px 18px;
  border-radius: 50px;
  background: rgba(255,255,255,.1);
  border: 1px solid rgba(255,255,255,.2);
  backdrop-filter: blur(10px);
  color: #d6f5df;
  font-size: .76rem; font-weight: 700;
  letter-spacing: 1.4px; text-transform: uppercase;
  margin-bottom: 22px;
}
.dsc__eyebrow i {
  width: 8px; height: 8px; border-radius: 50%;
  background: #66bb6a;
  box-shadow: 0 0 12px #66bb6a;
}
.dsc__title {
  margin: 0 0 20px;
  font-size: clamp(2.6rem, 6vw, 4.6rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -2.5px;
  color: #fff;
}
.dsc__title span { color: #29b6f6; }
.dsc__intro {
  max-width: 620px;
  margin: 0 auto;
  font-size: 1.08rem;
  line-height: 1.85;
  color: rgba(255,255,255,.82);
}

/* wave */
.dsc__wave {
  position: absolute;
  left: 0; bottom: -1px;
  width: 100%; height: 90px;
  pointer-events: none;
}
.dsc__wave svg { display: block; width: 100%; height: 100%; }
.dsc__wave use { animation: dscWave 24s cubic-bezier(.55,.5,.45,.5) infinite; }
.dsc__wave use:nth-child(1) { fill: rgba(41,182,246,.3); animation-duration: 10s; animation-delay: -2s; }
.dsc__wave use:nth-child(2) { fill: rgba(102,187,106,.35); animation-duration: 15s; animation-delay: -3s; }
.dsc__wave use:nth-child(3) { fill: #f4faf5; animation-duration: 22s; animation-delay: -4s; }

/* main grid (overlaps hero) */
.dsc__main {
  position: relative;
  z-index: 2;
  max-width: 1250px;
  margin: -110px auto 0;
  padding: 0 6% 40px;
  display: grid;
  grid-template-columns: .9fr 1.1fr;
  gap: 30px;
  align-items: start;
}

/* info side */
.dsc__info { display: flex; flex-direction: column; gap: 18px; }
.dsc__item {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 22px 24px;
  background: #fff;
  border: 1px solid #e3f0e5;
  border-radius: 22px;
  box-shadow: 0 12px 34px rgba(16,59,36,.09);
  text-decoration: none;
  transition: transform .35s ease, box-shadow .35s ease, border-color .35s ease;
}
a.dsc__item:hover, .dsc__item:hover {
  transform: translateY(-5px);
  border-color: #2e7d32;
  box-shadow: 0 20px 44px rgba(16,59,36,.16);
}
.dsc__icon {
  flex-shrink: 0;
  width: 56px; height: 56px;
  border-radius: 16px;
  background: #e8f5e9;
  color: #2e7d32;
  font-size: 1.4rem;
  display: flex; align-items: center; justify-content: center;
  transition: all .35s ease;
}
.dsc__item:hover .dsc__icon { background: #2e7d32; color: #fff; }
.dsc__item-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.dsc__item-label {
  font-size: .72rem; font-weight: 700;
  letter-spacing: 1.2px; text-transform: uppercase;
  color: #2e7d32;
}
.dsc__item-value {
  font-size: 1rem; font-weight: 600;
  line-height: 1.5;
  color: #103b24;
  overflow-wrap: anywhere;
}

.dsc__social {
  padding: 22px 24px;
  background: linear-gradient(160deg, #103b24 0%, #1b5e30 100%);
  border-radius: 22px;
  box-shadow: 0 16px 40px rgba(16,59,36,.25);
}
.dsc__social h4 {
  margin: 0 0 14px;
  font-size: .78rem; font-weight: 700;
  letter-spacing: 1.4px; text-transform: uppercase;
  color: #a5e3ae;
}
.dsc__social-links { display: flex; flex-wrap: wrap; gap: 10px; }
.dsc__social-links a {
  padding: 10px 18px;
  border-radius: 50px;
  background: rgba(255,255,255,.1);
  border: 1px solid rgba(255,255,255,.22);
  color: #fff;
  font-size: .86rem; font-weight: 600;
  text-decoration: none;
  transition: all .3s ease;
}
.dsc__social-links a:hover { background: #fff; color: #103b24; transform: translateY(-3px); }

/* form side */
.dsc__form {
  padding: 42px;
  background: #fff;
  border: 1px solid #e3f0e5;
  border-radius: 28px;
  box-shadow: 0 30px 70px rgba(16,59,36,.16);
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.dsc__form h2 {
  margin: 0;
  font-size: 1.7rem; font-weight: 800;
  letter-spacing: -.6px;
  color: #103b24;
}
.dsc__form-sub { margin: -10px 0 4px; font-size: .95rem; color: #6b7b72; }

.dsc__field { display: flex; flex-direction: column; gap: 8px; }
.dsc__label { font-size: .8rem; font-weight: 700; letter-spacing: .3px; color: #103b24; }
.dsc__input {
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid #dcebdf;
  border-radius: 14px;
  background: #f7fbf8;
  font-family: inherit;
  font-size: .95rem;
  color: #1f2d25;
  outline: none;
  transition: border-color .25s ease, background .25s ease, box-shadow .25s ease;
}
.dsc__input::placeholder { color: #9aaca1; }
.dsc__input:hover { border-color: #b9d9bf; }
.dsc__input:focus {
  border-color: #2e7d32;
  background: #fff;
  box-shadow: 0 0 0 4px rgba(46,125,50,.14);
}
textarea.dsc__input { min-height: 140px; resize: vertical; line-height: 1.6; }

.dsc__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 17px 30px;
  border: none;
  border-radius: 50px;
  background: #2e7d32;
  color: #fff;
  font-family: inherit;
  font-size: 1rem; font-weight: 700;
  cursor: pointer;
  box-shadow: 0 12px 30px rgba(46,125,50,.3);
  transition: all .3s ease;
}
.dsc__btn:hover:not(:disabled) {
  background: #256428;
  transform: translateY(-3px);
  box-shadow: 0 16px 36px rgba(46,125,50,.4);
}
.dsc__btn:disabled { opacity: .75; cursor: not-allowed; }
.dsc__btn-arrow { font-size: 1.2rem; transition: transform .3s ease; }
.dsc__btn:hover:not(:disabled) .dsc__btn-arrow { transform: translateX(5px); }
.dsc__spin {
  width: 18px; height: 18px;
  border: 3px solid rgba(255,255,255,.4);
  border-top-color: #fff;
  border-radius: 50%;
  animation: dscSpin .8s linear infinite;
}

.dsc__status {
  display: flex; align-items: center; gap: 12px;
  padding: 14px 18px;
  border-radius: 14px;
  font-size: .92rem; font-weight: 600;
  animation: dscIn .4s ease both;
}
.dsc__status--ok { background: #e8f5e9; color: #1b5e20; border: 1px solid #b7dfba; }
.dsc__status--err { background: #fdecea; color: #a12a1f; border: 1px solid #f3b9b2; }

/* map */
.dsc__map-wrap { max-width: 1250px; margin: 0 auto; padding: 20px 6% 100px; }
.dsc__map {
  position: relative;
  height: 440px;
  border-radius: 28px;
  overflow: hidden;
  border: 6px solid #fff;
  box-shadow: 0 30px 70px rgba(16,59,36,.18);
  background: #e8f5e9;
}
.dsc__map iframe { display: block; width: 100%; height: 100%; border: 0; }

@keyframes dscWave {
  0% { transform: translate3d(-90px,0,0); }
  100% { transform: translate3d(85px,0,0); }
}
@keyframes dscSpin { to { transform: rotate(360deg); } }
@keyframes dscIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 992px) {
  .dsc__hero { padding: 90px 6% 170px; }
  .dsc__main { grid-template-columns: 1fr; margin-top: -100px; }
  .dsc__form { order: -1; }
  .dsc__map { height: 380px; }
}
@media (max-width: 576px) {
  .dsc__hero { padding: 80px 5% 150px; }
  .dsc__title { letter-spacing: -1.5px; }
  .dsc__main { padding: 0 5% 30px; }
  .dsc__form { padding: 28px 22px; border-radius: 22px; }
  .dsc__item { padding: 18px; gap: 14px; }
  .dsc__icon { width: 48px; height: 48px; }
  .dsc__map-wrap { padding: 10px 5% 70px; }
  .dsc__map { height: 320px; border-radius: 22px; }
  .dsc__wave { height: 60px; }
}
@media (prefers-reduced-motion: reduce) {
  .dsc *, .dsc *::before, .dsc *::after { animation: none !important; transition: none !important; }
}
`;

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    body: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // { type: "ok" | "err", message }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
  // 1. Save to Rails backend
  const backendRes = await fetch(API.messages, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message: formData }),
  });

  if (!backendRes.ok) {
    throw new Error("Failed to save message to backend");
  }

  const backendData = await backendRes.json();

  console.log("Message saved successfully:", backendData);

      // 2️⃣ Send via EmailJS
      await emailjs.send(
        "service_j5p3tlq",
        "template_tcs49wb",
        {
          from_name: formData.name,
          reply_to: formData.email,
          message: formData.body,
        },
        "ed3AitMYT32tPJrHC"
      );

      setStatus({ type: "ok", message: "Message sent successfully!" });
      setFormData({ name: "", email: "", body: "" });
    } catch (err) {
      console.error("Error:", err);
      setStatus({
        type: "err",
        message: "Failed to send message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dsc">
      <style>{css}</style>

      {/* ── HERO ── */}
      <header className="dsc__hero">
       
        <h1 className="dsc__title">
          Contact <span>Us</span>
        </h1>
        <p className="dsc__intro">
          We’d love to hear from you! Please fill out the form below or use our
          contact details to reach us directly.
        </p>

        <div className="dsc__wave">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 24 150 28"
            preserveAspectRatio="none"
          >
            <defs>
              <path
                id="dsc-wave"
                d="M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18v44h-352z"
              />
            </defs>
            <g>
              <use href="#dsc-wave" x="48" y="0" />
              <use href="#dsc-wave" x="48" y="4" />
              <use href="#dsc-wave" x="48" y="7" />
            </g>
          </svg>
        </div>
      </header>

      {/* ── FORM + INFO ── */}
      <div className="dsc__main">
        {/* Contact Info */}
        <div className="dsc__info">
          <a className="dsc__item" href="tel:+2349044444811">
            <span className="dsc__icon">☎</span>
            <span className="dsc__item-text">
              <span className="dsc__item-label">Phone</span>
              <span className="dsc__item-value">+2349044444811</span>
            </span>
          </a>

          <a
            className="dsc__item"
            href="mailto:desirespecialisthospital@gmail.com"
          >
            <span className="dsc__icon">✉</span>
            <span className="dsc__item-text">
              <span className="dsc__item-label">Email</span>
              <span className="dsc__item-value">
                desirespecialisthospital@gmail.com
              </span>
            </span>
          </a>

          <div className="dsc__item">
            <span className="dsc__icon">⌖</span>
            <span className="dsc__item-text">
              <span className="dsc__item-label">Address</span>
              <span className="dsc__item-value">
                93 Adeoyo-Oje Road, Yemetu St, Ibadan 200284, Oyo
              </span>
            </span>
          </div>

          <div className="dsc__item">
            <span className="dsc__icon">◷</span>
            <span className="dsc__item-text">
              <span className="dsc__item-label">Business Hours</span>
              <span className="dsc__item-value">Monday – Sunday: 24/7</span>
            </span>
          </div>

          <div className="dsc__social">
            <h4>Follow Us</h4>
            <div className="dsc__social-links">
              <a href="#">Facebook</a>
              <a href="#">Instagram</a>
              <a href="#">Twitter</a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className="dsc__form" onSubmit={handleSubmit}>
          <h2>Send us a message</h2>
          <p className="dsc__form-sub">We’ll get back to you as soon as we can.</p>

          <div className="dsc__field">
            <label className="dsc__label" htmlFor="dsc-name">Full name</label>
            <input
              id="dsc-name"
              className="dsc__input"
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="dsc__field">
            <label className="dsc__label" htmlFor="dsc-email">Email</label>
            <input
              id="dsc-email"
              className="dsc__input"
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="dsc__field">
            <label className="dsc__label" htmlFor="dsc-body">Message</label>
            <textarea
              id="dsc-body"
              className="dsc__input"
              name="body"
              placeholder="Your Message"
              value={formData.body}
              onChange={handleChange}
              required
              rows="5"
            ></textarea>
          </div>

          {status && (
            <div
              className={`dsc__status ${
                status.type === "ok" ? "dsc__status--ok" : "dsc__status--err"
              }`}
              role="status"
            >
              <span>{status.type === "ok" ? "✅" : "❌"}</span>
              {status.message}
            </div>
          )}

          <button type="submit" className="dsc__btn" disabled={loading}>
            {loading ? (
              <>
                <span className="dsc__spin"></span> Sending...
              </>
            ) : (
              <>
                Send Message <span className="dsc__btn-arrow">→</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* ── MAP ── */}
      <div className="dsc__map-wrap">
        <div className="dsc__map">
          <iframe
            title="DÉSÍRE Specialist Hospital location"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3956.6360282238834!2d3.9059198!3d7.3946175!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10398dd28bc5e49b%3A0x53a154ec71094526!2sDesire%20Specialist%20Hospital!5e0!3m2!1sen!2sng!4v1755079529791!5m2!1sen!2sng"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
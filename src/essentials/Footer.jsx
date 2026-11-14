import React from 'react';
import { Link } from 'react-router-dom';
import './footer.css';
export default function Footer() {
    return (
        <footer className="footer-section">
            <div className="footer-main">
                <div className="footer-container">
                    {/* BRAND */}
                    <div className="footer-brand">
                    <Link to="/" className="footer-logo">
    <span className="footer-logo-icon">
        <img
            src="/images/hospital7.png"
            alt="DÉSÍRE Specialist Hospital"
        />
    </span>

    <span>
        DÉSÍRE
        <small>SPECIALIST HOSPITAL</small>
    </span>
</Link>
                        <p className="footer-description">
                            Delivering exceptional healthcare through
                            compassion, medical expertise, and a commitment
                            to improving lives. Your health will always be
                            our priority.
                        </p>
                        <div className="footer-social">
                            <a href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook">
                                f
                            </a>
                            <a href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram">
                                ◎
                            </a>
                            <a href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Twitter">
                                𝕏
                            </a>
                        </div>
                    </div>
                    {/* QUICK LINKS */}
                    <div className="footer-column">
                        <h4>Explore</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/services">Our Services</Link></li>
                            <li><Link to="/doctors">Our Doctors</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>
                    {/* SERVICES */}
                    <div className="footer-column">
                        <h4>Our Specialties</h4>
                        <ul>
                            <li><Link to="/services">Orthopedic Surgery</Link></li>
                            <li><Link to="/services">Trauma Care</Link></li>
                            <li><Link to="/services">Internal Medicine</Link></li>
                            <li><Link to="/services">Neurology</Link></li>
                            <li><Link to="/services">Cardiology</Link></li>
                        </ul>
                    </div>
                    {/* CONTACT */}
                    <div className="footer-column footer-contact">
                        <h4>Get In Touch</h4>
                        <div className="footer-contact-item">
                            <span className="contact-icon">📍</span>
                            <p>
                                93 Adeoyo-Oje Road, Yemetu St,
                                Ibadan 200284, Oyo State, Nigeria.
                            </p>
                        </div>
                        <div className="footer-contact-item">
                            <span className="contact-icon">☎</span>
                            <a href="tel:+2349044444811">
                                +234 904 444 4811
                            </a>
                        </div>
                        <div className="footer-contact-item">
                            <span className="contact-icon">✉</span>
                            <a href="mailto:desirespecialisthospital@gmail.com">
                                desirespecialisthospital@gmail.com
                            </a>
                        </div>
                    </div>
                </div>
                {/* APPOINTMENT CTA */}
                <div className="footer-cta">
                    <div>
                        <span className="footer-cta-label">
                            YOUR HEALTH MATTERS
                        </span>
                        <h3>
                            Your wellbeing deserves
                            <span> exceptional care.</span>
                        </h3>
                    </div>
                    <Link to="/book" className="footer-cta-button">
                        Book an Appointment
                        <span>↗</span>
                    </Link>
                </div>
            </div>
            {/* BOTTOM BAR */}
            <div className="footer-bottom">
                <div className="footer-bottom-inner">
                    <p>
                        © {new Date().getFullYear()} DÉSÍRE Specialist Hospital.
                        All rights reserved.
                    </p>
                   
                </div>
            </div>
        </footer>
    );
}
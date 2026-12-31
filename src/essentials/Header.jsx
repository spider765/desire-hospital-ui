import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './header.css';
import API from '../Services/api'; // adjust the path if needed

export default function Header() {
const location = useLocation();
const [isAdmin, setIsAdmin] = useState(false);
const [menuOpen, setMenuOpen] = useState(false);

useEffect(() => {
    fetch(`${API.admin}/me`, {
        credentials: "include"
    })
        .then(res => {
            if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
            return res.json();
        })
        .then(data => setIsAdmin(Boolean(data.logged_in)))
        .catch(err => console.error("Failed to check admin status", err));
}, []);
useEffect(() => {
    setMenuOpen(false);
}, [location.pathname]);
const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Contact', path: '/contact' },
    ...(isAdmin ? [{ name: 'Admin Panel', path: '/Destinysec190' }] : [])
];
return (
    <header className="floating-header">
        <nav className="glass-navbar">
            {/* Logo */}
            <Link className="hospital-brand" to="/">
                <img
                    src="/images/hospital7.png"
                    alt="DÉSÍRE Specialist Hospital"
                />
               
            </Link>
            {/* Desktop Navigation */}
            <div className={`navbar-content ${menuOpen ? 'menu-open' : ''}`}>
                <ul className="navbar-links">
                    {navLinks.map(link => (
                        <li key={link.path}>
                            <Link
                                className={`glass-nav-link ${
                                    location.pathname === link.path ? 'active-link' : ''
                                }`}
                                to={link.path}
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>
                {/* Appointment Button */}
                <Link
                    to="/book"
                    className="appointment-button"
                >
                    Book Appointment
                    <span className="appointment-arrow">↗</span>
                </Link>
            </div>
            {/* Mobile Menu Toggle */}
            <button
                className={`mobile-menu-toggle ${menuOpen ? 'is-open' : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={menuOpen}
                type="button"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>
        </nav>
    </header>
);

}
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    const toggleMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMenu = () => {
        setIsMobileMenuOpen(false);
    };

    // Sticky Header Logic
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Update logic to match original JS: 
    // original JS changed background and padding on scroll. 
    // In React we can use conditional classes or inline styles.
    // Assuming CSS classes handle the transition based on a 'scrolled' class if we added it, 
    // but the original CSS 'header' class has fixed styles. 
    // The original JS manually changed style properties. Let's replicate or improve.
    // Improve: Add 'scrolled' class to header.

    const headerStyle = isScrolled ? {
        backgroundColor: 'rgba(11, 27, 50, 0.95)',
        padding: '0',
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
    } : {};

    // Helper to determine active class
    const isActive = (path) => {
        // Handle root path
        if (location.pathname === '/' && path === '/') return 'active';
        // Handle other paths
        if (location.pathname.startsWith(path) && path !== '/') return 'active';
        return '';
    };

    return (
        <header className="header" style={headerStyle}>
            <div className="container header-container">
                <div className="logo">
                    <Link to="/" onClick={closeMenu}>Auto<span>Consult</span></Link>
                </div>
                <nav className="nav">
                    <ul className={`nav-list ${isMobileMenuOpen ? 'active' : ''}`}>
                        <li><Link to="/" className={`nav-link ${isActive('/')}`} onClick={closeMenu}>Home</Link></li>
                        <li><Link to="/services.html" className={`nav-link ${isActive('/services')}`} onClick={closeMenu}>Services</Link></li>
                        <li><Link to="/about.html" className={`nav-link ${isActive('/about')}`} onClick={closeMenu}>About</Link></li>
                        <li><Link to="/cases.html" className={`nav-link ${isActive('/cases')}`} onClick={closeMenu}>Case Studies</Link></li>
                        <li><Link to="/contact.html" className={`nav-link ${isActive('/contact')}`} onClick={closeMenu}>Contact</Link></li>
                        <li className="nav-item-cta">
                            <Link to="/contact.html" className="btn btn-primary nav-cta-btn" onClick={closeMenu}>Free Consultation</Link>
                        </li>
                    </ul>
                    <div className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;

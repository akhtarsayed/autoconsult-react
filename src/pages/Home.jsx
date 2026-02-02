import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <>
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <h1>Driving Automotive Excellence</h1>
                    <p>Strategic consulting for manufacturers, dealerships, and visionary leaders in the automotive industry.</p>
                    <div className="hero-btns">
                        <Link to="/services.html" className="btn btn-primary">Our Services</Link>
                        <a href="#about-placeholder" className="btn btn-secondary">Learn More</a>
                        {/* Note: In-page anchors logic might need adjustment in React, usually ref or element scroll */}
                    </div>
                </div>
            </section>

            {/* Features / Value Prop */}
            <section className="section-padding features">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>Why Choose AutoConsult?</h2>
                        <div className="divider"></div>
                    </div>
                    <div className="services-grid">
                        <div className="service-card">
                            <div className="icon-box">
                                {/* SVG Icon: Strategy */}
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6z"></path>
                                    <path d="M16 2v4"></path>
                                    <path d="M8 2v4"></path>
                                    <circle cx="12" cy="14" r="3"></circle>
                                </svg>
                            </div>
                            <h3>Strategic Consulting</h3>
                            <p>Market analysis and strategic planning to position your automotive business for sustainable growth.</p>
                            <Link to="/services.html" className="link-arrow">Read More &rarr;</Link>
                        </div>
                        <div className="service-card">
                            <div className="icon-box">
                                {/* SVG Icon: Operations */}
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="3"></circle>
                                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                                </svg>
                            </div>
                            <h3>Operational Excellence</h3>
                            <p>Optimizing supply supply chains, manufacturing processes, and dealership operations for peak efficiency.</p>
                            <Link to="/services.html" className="link-arrow">Read More &rarr;</Link>
                        </div>
                        <div className="service-card">
                            <div className="icon-box">
                                {/* SVG Icon: Digital */}
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                                </svg>
                            </div>
                            <h3>Digital Transformation</h3>
                            <p>Leveraging AI, data analytics, and modern tech stacks to drive innovation.</p>
                            <Link to="/services.html" className="link-arrow">Read More &rarr;</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding cta-section text-center">
                <div className="container">
                    <h2>Ready to Accelerate Your Business?</h2>
                    <p>Join the leading automotive companies optimizing their future with AutoConsult.</p>
                    <Link to="/contact.html" className="btn btn-light">Schedule Your Strategy Session</Link>
                </div>
            </section>
        </>
    );
};

export default Home;

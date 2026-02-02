import React from 'react';
import { Link } from 'react-router-dom';

const Cases = () => {
    return (
        <>
            <header className="page-header">
                <div className="container">
                    <h1>Success Stories</h1>
                    <p>Real results for real automotive businesses.</p>
                </div>
            </header>

            {/* Case Studies */}
            <section className="section-padding">
                <div className="container">
                    <div className="case-grid">

                        {/* Case 1 */}
                        <div className="case-card">
                            <div className="case-img">
                                <img src="assets/images/service-operations.png" alt="Manufacturing Assembly" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div className="case-content">
                                <span className="case-tag">Manufacturing</span>
                                <h3>Optimizing Assembly Line Output for EV Manufacturer</h3>
                                <p>We reduced downtime by 30% and improved throughput by 15% through lean process re-engineering.</p>
                                <Link to="#" className="link-arrow" style={{ marginTop: '1rem' }}>Read Case Study &rarr;</Link>
                            </div>
                        </div>

                        {/* Case 2 */}
                        <div className="case-card">
                            <div className="case-img">
                                <img src="assets/images/hero-car.jpg" alt="Dealership Showroom" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div className="case-content">
                                <span className="case-tag">Retail / Dealership</span>
                                <h3>Digital Sales Transformation for Regional Dealer Group</h3>
                                <p>Implemented a unified CRM and digital showroom, increasing online lead conversion by 40% in Q1.</p>
                                <Link to="#" className="link-arrow" style={{ marginTop: '1rem' }}>Read Case Study &rarr;</Link>
                            </div>
                        </div>

                        {/* Case 3 */}
                        <div className="case-card">
                            <div className="case-img">
                                <img src="assets/images/service-digital.png" alt="Global Logistics" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div className="case-content">
                                <span className="case-tag">Supply Chain</span>
                                <h3>Global Logistics Optimization</h3>
                                <p>Streamlined parts procurement for a Tier-1 supplier, cutting logistics costs by 12% annually.</p>
                                <Link to="#" className="link-arrow" style={{ marginTop: '1rem' }}>Read Case Study &rarr;</Link>
                            </div>
                        </div>

                        {/* Case 4 */}
                        <div className="case-card">
                            <div className="case-img">
                                <img src="assets/images/service-strategy.png" alt="Strategic Roadmap" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div className="case-content">
                                <span className="case-tag">Strategy</span>
                                <h3>Market Entry Strategy for Autonomous Tech Startup</h3>
                                <p>Developed a comprehensive roadmap for entering the European market, securing series B funding.</p>
                                <Link to="#" className="link-arrow" style={{ marginTop: '1rem' }}>Read Case Study &rarr;</Link>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section-padding testimonial-section">
                <div className="container">
                    <div className="text-center">
                        <h2>What Our Clients Say</h2>
                        <div className="divider"></div>
                    </div>
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <div className="testimonial-card">
                            <p>"AutoConsult brought a level of expertise and industry insight that we hadn't found elsewhere. Their strategic guidance was instrumental in our recent expansion."</p>
                            <span className="client-name">James Carter</span>
                            <span className="client-role">CEO, Carter Automotive Group</span>
                        </div>
                        <div className="testimonial-card">
                            <p>"The team's operational audit revealed inefficiencies we had completely overlooked. The ROI on their consulting services was achieved effectively driven within 6 months."</p>
                            <span className="client-name">Elena Rodriguez</span>
                            <span className="client-role">VP of Operations, Nova Parts</span>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Cases;

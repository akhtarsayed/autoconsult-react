import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
    return (
        <>
            <header className="page-header">
                <div className="container">
                    <h1>Our Consulting Services</h1>
                    <p>Tailored solutions to drive your automotive business forward.</p>
                </div>
            </header>

            <section className="section-padding">
                <div className="container">

                    {/* Service 1 */}
                    <div className="service-detail">
                        <div className="detail-content">
                            <h2>Strategic Consulting</h2>
                            <p>In a rapidly evolving market, clear direction is essential. We help you define your vision and execute it with precision.</p>
                            <ul>
                                <li>Market Entry Strategy</li>
                                <li>Brand Positioning</li>
                                <li>Mergers & Acquisitions support</li>
                                <li>Sustainability Roadmap</li>
                            </ul>
                        </div>
                        <div className="detail-image">
                            <img src="assets/images/service-strategy.png" alt="Strategic Consulting Meeting" />
                        </div>
                    </div>

                    {/* Service 2 */}
                    <div className="service-detail">
                        <div className="detail-image">
                            <img src="assets/images/service-operations.png" alt="Automotive Factory Operations" />
                        </div>
                        <div className="detail-content">
                            <h2>Operational Excellence</h2>
                            <p>Efficiency is the engine of profitability. We optimize every layer of your operation, from supply chain to showroom floor.</p>
                            <ul>
                                <li>Lean Manufacturing</li>
                                <li>Supply Chain Optimization</li>
                                <li>Inventory Management</li>
                                <li>Quality Assurance Systems</li>
                            </ul>
                        </div>
                    </div>

                    {/* Service 3 */}
                    <div className="service-detail">
                        <div className="detail-content">
                            <h2>Digital Transformation</h2>
                            <p>Embrace the future of mobility with cutting-edge digital solutions that enhance customer experience and operational agility.</p>
                            <ul>
                                <li>Data Analytics & BI</li>
                                <li>CRM Implementation</li>
                                <li>E-commerce Solutions</li>
                                <li>Connected Car Strategies</li>
                            </ul>
                        </div>
                        <div className="detail-image">
                            <img src="assets/images/service-digital.png" alt="Digital Dashboard Analytics" />
                        </div>
                    </div>

                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding cta-section text-center">
                <div className="container">
                    <h2>Need a Custom Solution?</h2>
                    <p>Contact us today to discuss your specific challenges and goals.</p>
                    <Link to="/contact.html" className="btn btn-light">Get in Touch</Link>
                </div>
            </section>
        </>
    );
};

export default Services;

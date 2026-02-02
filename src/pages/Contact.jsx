import React, { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: 'Consultation',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Validation logic - HTML5 required provides basic, but we can add more here.
        if (formData.name && formData.email && formData.message) {
            alert(`Thank you, ${formData.name}! We have received your message regarding "${formData.subject}". We will contact you at ${formData.email} shortly.`);
            // Reset form
            setFormData({
                name: '',
                email: '',
                subject: 'Consultation',
                message: ''
            });
        }
    };

    return (
        <>
            <header className="page-header">
                <div className="container">
                    <h1>Contact Us</h1>
                    <p>Let's discuss how we can accelerate your business.</p>
                </div>
            </header>

            <section className="section-padding">
                <div className="container">
                    <div className="contact-layout">

                        {/* Contact Form */}
                        <div className="contact-form-wrapper">
                            <h2>Send us a Message</h2>
                            <p style={{ marginBottom: '2rem' }}>Fill out the form below and our team will get back to you within 24 hours.</p>

                            <form id="contact-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="name" className="form-label">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        className="form-control"
                                        required
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email" className="form-label">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        className="form-control"
                                        required
                                        placeholder="john@company.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="subject" className="form-label">Subject</label>
                                    <select
                                        id="subject"
                                        name="subject"
                                        className="form-control"
                                        value={formData.subject}
                                        onChange={handleChange}
                                    >
                                        <option value="Consultation">General Consultation</option>
                                        <option value="Strategy">Strategic Planning</option>
                                        <option value="Operations">Operations Optimization</option>
                                        <option value="Other">Other Inquiry</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="message" className="form-label">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        className="form-control"
                                        required
                                        placeholder="How can we help you?"
                                        value={formData.message}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary">Send Message</button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className="contact-info-wrapper">
                            <div className="contact-info-box">
                                <div className="info-item">
                                    <h3>Address</h3>
                                    <p>123 Automotive Blvd, Suite 400<br />Detroit, MI 48201<br />USA</p>
                                </div>
                                <div className="info-item">
                                    <h3>Email</h3>
                                    <p><a href="mailto:info@autoconsult.com">info@autoconsult.com</a></p>
                                </div>
                                <div className="info-item">
                                    <h3>Phone</h3>
                                    <p><a href="tel:+13135550123">+1 (313) 555-0123</a></p>
                                </div>
                                <div className="info-item">
                                    <h3>Office Hours</h3>
                                    <p>Mon - Fri: 9:00 AM - 6:00 PM EST</p>
                                </div>
                            </div>

                            <div className="map-container" style={{ overflow: 'hidden', padding: 0 }}>
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2948.8!2d-83.0457!3d42.3314!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDE5JzUzLjAiTiA4M8KwMDInNDQuNSJX!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Google Map"
                                >
                                </iframe>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
};

export default Contact;

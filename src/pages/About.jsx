import React from 'react';

const About = () => {
    return (
        <>
            <header className="page-header">
                <div className="container">
                    <h1>About AutoConsult</h1>
                    <p>Dedicated to the future of the automotive industry.</p>
                </div>
            </header>

            <section className="section-padding">
                <div className="container">

                    <div className="about-story">
                        <h2>Our Mission</h2>
                        <p>Founded by industry veterans, AutoConsult was born from a passion for automotive innovation. We bridge the gap between traditional manufacturing excellence and the digital future. Our mission is to empower automotive businesses to navigate change with confidence and speed.</p>
                    </div>

                    <div className="text-center">
                        <h2>Our Leadership Team</h2>
                        <div className="divider"></div>
                    </div>

                    <div className="team-grid">
                        {/* Member 1 */}
                        <div className="team-card">
                            <div className="team-img">
                                <img src="assets/images/team-alex.png" alt="Dr. Alex Sterling" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div className="team-info">
                                <h3>Dr. Alex Sterling</h3>
                                <span>Partner & Lead Strategist</span>
                                <p>PhD in Mechanical Engineering with 15 years at top-tier manufacturers.</p>
                            </div>
                        </div>
                        {/* Member 2 */}
                        <div className="team-card">
                            <div className="team-img">
                                <img src="assets/images/team-sarah.png" alt="Sarah Jenkins" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div className="team-info">
                                <h3>Sarah Jenkins</h3>
                                <span>Head of Operations</span>
                                <p>Lean Six Sigma Master Black Belt specializing in supply chain efficiency.</p>
                            </div>
                        </div>
                        {/* Member 3 */}
                        <div className="team-card">
                            <div className="team-img">
                                <img src="assets/images/team-michael.jpg" alt="Michael Ross" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div className="team-info">
                                <h3>Michael Ross</h3>
                                <span>Digital Innovation Director</span>
                                <p>Former CTO of a leading EV startup, expert in connected car tech.</p>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
};

export default About;

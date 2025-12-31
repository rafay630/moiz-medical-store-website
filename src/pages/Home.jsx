import './Home.css';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-modern">
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-text">
                            <div className="hero-badge">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                                Fast & Reliable Service
                            </div>
                            <h1 className="hero-title">
                                Your Trusted
                                <span className="highlight"> Healthcare Partner</span>
                            </h1>
                            <p className="hero-description">
                                Moiz & Sons Pharmacy is your destination for quality medicines,
                                compassionate care, and professional pharmaceutical services in Nazimabad, Karachi.
                            </p>
                            <div className="hero-cta">
                                <Link to="/upload-prescription" className="btn btn-primary btn-lg">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                    </svg>
                                    Upload Prescription
                                </Link>
                                <Link to="/contact" className="btn btn-outline btn-lg">
                                    Contact Us
                                </Link>
                            </div>
                        </div>

                        <div className="hero-visual">
                            <div className="stat-card">
                                <div className="stat-icon">🏥</div>
                                <div className="stat-number">25+</div>
                                <div className="stat-label">Years of Excellence</div>
                            </div>

                            <div className="stat-card stat-card-sm">
                                <div className="stat-number">10K+</div>
                                <div className="stat-label">Happy Customers</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-value">5000+</div>
                            <div className="stat-name">Medicines Available</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">98%</div>
                            <div className="stat-name">Customer Satisfaction</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">24/7</div>
                            <div className="stat-name">WhatsApp Support</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">100%</div>
                            <div className="stat-name">Genuine Products</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="services-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Our Services</h2>
                        <p>Comprehensive healthcare solutions for you and your family</p>
                    </div>

                    <div className="services-grid">
                        <div className="service-card">
                            <div className="service-icon">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <h3>Prescription Medicines</h3>
                            <p>Upload your prescription and get your medicines delivered to your doorstep</p>
                            <Link to="/upload-prescription" className="service-link">
                                Upload Now
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>

                        <div className="service-card">
                            <div className="service-icon">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                            </div>
                            <h3>OTC Medicines</h3>
                            <p>Browse our wide selection of over-the-counter medicines and healthcare products</p>
                            <Link to="/shop" className="service-link">
                                Shop Now
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>

                        <div className="service-card">
                            <div className="service-icon">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3>Healthcare Consultation</h3>
                            <p>Get professional advice from our experienced pharmacists</p>
                            <Link to="/contact" className="service-link">
                                Contact Us
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>

                        <div className="service-card">
                            <div className="service-icon">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3>Fast Delivery</h3>
                            <p>Quick and reliable delivery across Karachi within 24 hours</p>
                            <Link to="/checkout" className="service-link">
                                Order Now
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Section */}
            <section className="trust-section">
                <div className="container">
                    <div className="trust-content">
                        <div className="trust-text">
                            <h2>Your Health, Our Responsibility</h2>
                            <p>
                                Since 1995, Moiz & Sons Pharmacy has been serving the Nazimabad community
                                with dedication and care. We're committed to providing authentic medicines,
                                professional service, and healthcare you can trust.
                            </p>
                            <div className="trust-features">
                                <div className="trust-feature">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>100% Genuine Products</span>
                                </div>
                                <div className="trust-feature">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>Licensed Pharmacists</span>
                                </div>
                                <div className="trust-feature">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>Secure & Confidential</span>
                                </div>
                                <div className="trust-feature">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>Fast Delivery</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card">
                        <h2>Need Medicines? Upload Your Prescription Now</h2>
                        <p>Get your medicines delivered within 24 hours across Karachi</p>
                        <Link to="/upload-prescription" className="btn btn-primary btn-lg">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                            Upload Prescription
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;

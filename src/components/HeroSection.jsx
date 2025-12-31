import PropTypes from 'prop-types';
import './HeroSection.css';

function HeroSection({ title, subtitle, primaryCTA, secondaryCTA, backgroundImage }) {
    return (
        <section className="hero-section" style={{ backgroundImage: `url(${backgroundImage})` }}>
            <div className="hero-overlay"></div>
            <div className="container">
                <div className="hero-content">
                    <h1 className="hero-title fade-in">{title}</h1>
                    <p className="hero-subtitle fade-in">{subtitle}</p>

                    <div className="hero-cta-group fade-in">
                        {primaryCTA && (
                            <a href={primaryCTA.link} className="btn btn-primary btn-lg">
                                {primaryCTA.text}
                            </a>
                        )}
                        {secondaryCTA && (
                            <a href={secondaryCTA.link} className="btn btn-outline btn-lg">
                                {secondaryCTA.text}
                            </a>
                        )}
                    </div>

                    {/* Trust Indicators */}
                    <div className="hero-trust-badges fade-in">
                        <div className="trust-badge">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            <span>Licensed Pharmacy</span>
                        </div>
                        <div className="trust-badge">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            <span>Fast Delivery</span>
                        </div>
                        <div className="trust-badge">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            <span>Secure Payment</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

HeroSection.propTypes = {
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string.isRequired,
    primaryCTA: PropTypes.shape({
        text: PropTypes.string.isRequired,
        link: PropTypes.string.isRequired
    }),
    secondaryCTA: PropTypes.shape({
        text: PropTypes.string.isRequired,
        link: PropTypes.string.isRequired
    }),
    backgroundImage: PropTypes.string
};

export default HeroSection;

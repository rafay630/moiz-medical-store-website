import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import logo from '../assets/logo.png';

function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const toggleSearch = () => {
        setSearchOpen(!searchOpen);
    };

    return (
        <header className="header-modern">
            <div className="container">
                <div className="header-wrapper">
                    {/* Logo - Redirects to Google Maps Location */}
                    <a href="https://maps.google.com/?q=D-52,+Rizvia+Society,+Nazimabad+No.1,+Karachi,+Pakistan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="logo-modern">
                        <img src={logo} alt="Moiz & Sons Pharmacy Location" className="logo-img" />
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="nav-modern">
                        <Link to="/" className="nav-item">Home</Link>
                        <Link to="/shop" className="nav-item">Medicines</Link>
                        <Link to="/upload-prescription" className="nav-item">Upload Prescription</Link>
                        <Link to="/contact" className="nav-item">Contact</Link>
                    </nav>

                    {/* Right Section */}
                    <div className="header-actions">
                        {/* Search */}
                        <div className={`search-box ${searchOpen ? 'active' : ''}`}>
                            <input
                                type="text"
                                placeholder="Search medicines..."
                                className="search-input"
                            />
                            <button className="search-btn" onClick={toggleSearch}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                        </div>

                        {/* WhatsApp Direct Chat */}
                        <a
                            href="https://wa.me/923332808876"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="whatsapp-chat-btn"
                            title="Chat on WhatsApp"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            <span>Chat</span>
                        </a>

                        {/* Language/Contact */}
                        <a href="tel:03332808876" className="contact-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            <span>0333-2808876</span>
                        </a>

                        {/* CTA Button */}
                        <Link to="/upload-prescription" className="cta-btn">
                            Order Now
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="mobile-toggle"
                        onClick={toggleMobileMenu}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <nav className="nav-mobile-modern">
                        <Link to="/" className="nav-item-mobile" onClick={toggleMobileMenu}>Home</Link>
                        <Link to="/shop" className="nav-item-mobile" onClick={toggleMobileMenu}>Medicines</Link>
                        <Link to="/upload-prescription" className="nav-item-mobile" onClick={toggleMobileMenu}>Upload Prescription</Link>
                        <Link to="/contact" className="nav-item-mobile" onClick={toggleMobileMenu}>Contact</Link>
                        <a href="tel:03332808876" className="nav-item-mobile" onClick={toggleMobileMenu}>
                            📞 0333-2808876
                        </a>
                    </nav>
                )}
            </div>
        </header>
    );
}

export default Header;

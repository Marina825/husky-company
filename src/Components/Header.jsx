import React, { useState, useEffect } from "react";
import imageHeader1 from "../images/imageHeader.svg";
import imageHeader2 from "../images/imageHeader1.jpg";
import imageHeader3 from "../images/imageHeader2.jpg";
import imageHeader4 from "../images/imageHeader3.jpg";
import logo from "../images/Logo.svg";
import "../styles/header.css";


function Header({ refs }) {
  const images = [imageHeader1, imageHeader2, imageHeader3, imageHeader4];
  const [current, setCurrent] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [typingComplete, setTypingComplete] = useState(false);

  const fullText = `Husky Cleaning provides professional power washing, gutter cleaning
and repair, and window cleaning services across Toronto. Our team
brings a sparkling finish to every home, making spaces shine for
every season. We also offer festive decoration services during
Christmas, adding a touch of magic to your property. Quick,
reliable, and safe — we ensure your property looks its best all year
round.`;

  useEffect(() => {
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setTypedText(fullText.slice(0, index + 1));
      index++;
      if (index === fullText.length) {
        clearInterval(timer);
        setTypingComplete(true);
      }
    }, 30);

    return () => clearInterval(timer);
  }, []);

  const handleScroll = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="header">
      {/* Desktop nav */}
      <div className="header-list">
        <img src={logo} className="logo-header" alt="logo" />
        <div className="nav-links">
          <a onClick={() => handleScroll(refs.aboutUsRef)}>About Us</a>
          <a onClick={() => handleScroll(refs.servicesRef)}>Our Services</a>
          <a onClick={() => handleScroll(refs.galleryRef)}>Our Gallery</a>
          <a onClick={() => handleScroll(refs.keyServicesRef)}>Our Key Services</a>
          <a onClick={() => handleScroll(refs.contactRef)}>Contact Us</a>
        </div>
        <button
          onClick={() => handleScroll(refs.contactRef)}
          className="book-service-btn desktop-btn"
        >
          Book Service
        </button>
        <button
          className="burger-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <button className="close-btn" onClick={() => setMobileMenuOpen(false)}>×</button>
          <div className="mobile-menu-inner">
            <a onClick={() => { handleScroll(refs.aboutUsRef); setMobileMenuOpen(false); }}>About Us</a>
            <a onClick={() => { handleScroll(refs.servicesRef); setMobileMenuOpen(false); }}>Our Services</a>
            <a onClick={() => { handleScroll(refs.galleryRef); setMobileMenuOpen(false); }}>Our Gallery</a>
            <a onClick={() => { handleScroll(refs.keyServicesRef); setMobileMenuOpen(false); }}>Our Key Services</a>
            <a onClick={() => { handleScroll(refs.contactRef); setMobileMenuOpen(false); }}>Contact Us</a>
            <button
              className="mobile-book"
              onClick={() => { handleScroll(refs.contactRef); setMobileMenuOpen(false); }}
            >
              Book Service
            </button>
          </div>
        </div>
      )}

      {/* Header image + text */}
      <div className="textImageHeader">
        <img src={images[current]} className="image-header" alt={`slide-${current}`} />
        <div className="text-overlay">
          <div className="text-content-wrapper">
            <div className="text-container">
              <div className="main-text">Husky Cleaning</div>
              <div className="typing-text-wrapper">
                <div className="typing-text">{typedText}<span className="cursor">|</span></div>
              </div>
              <div className="sub-text">Professional cleaning service in Toronto</div>
            </div>
            <div className={`header-cta ${typingComplete ? 'visible' : ''}`}>
              <button
                className="book-service-btn overlay-btn"
                onClick={() => handleScroll(refs.contactRef)}
              >
                Book Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
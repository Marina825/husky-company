import { forwardRef } from "react";
import logoAboutUs from "../images/iconPerson.svg";
import "../styles/aboutUs.css";

const AboutUs = forwardRef((props, ref) => {
  return (
    <div className="aboutUs" ref={ref}>
      <img src={logoAboutUs} className="logoAboutUs" alt="logo" />

      <div className="title-aboutUs">About Us</div>

      <div className="text-aboutUs">
        <span className="highlight">Husky Cleaning YR Inc.</span> is a professional
        cleaning service in Toronto, created for those who value cleanliness,
        order, and attention to detail.
      </div>

      <div className="text-aboutUs">
        We’re a small but energetic team that puts heart into every project. Our
        services are designed for homeowners, businesses, and property managers
        looking for a reliable and honest contractor.
      </div>

      <div className="text-aboutUs">
        We work as if we’re doing it for ourselves — with care, quality, and
        without rushing. We don’t just clean windows or remove debris from
        gutters — we help bring back the freshness and neatness your home
        deserves.
      </div>

      <div className="text-aboutUs">
        Every client for us is unique. That’s why we carefully listen to your
        needs, offer transparent pricing, and always strive for long-term
        cooperation. Our mission is not just to deliver services but to make
        your home or business a cleaner, safer, and more comfortable place to
        live and work.
      </div>
    </div>
  );
});

export default AboutUs;

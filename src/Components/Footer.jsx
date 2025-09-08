import phones from "../images/phones.svg";
import facebook from "../images/facebook.svg";
import FAQ from "../images/FAQ.svg";
import "../styles/footer.css";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">HUSKY Cleaning</div>
        <div className="footer-right">
          {/* Телефон */}
          <a href="tel:+16476284081">
            <img src={phones} alt="phones" />
          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/share/19gAD2WLQ2/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={facebook} alt="facebook" />
          </a>

          {/* Почта */}
          <a href="mailto:Y3670010@gmail.com">
            <img src={FAQ} alt="email" />
          </a>
        </div>
      </div>
    </footer>
  );
}


export default Footer;

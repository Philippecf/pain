import logo from "../assets/logo-pain-hexagone.jpg";
import "../styles/Footer.css";
import logoinstagram from "../assets/logo-instagram.png";
import logofacebook from "../assets/logo-facebook.png";
import logox from "../assets/logo-x.png";
import logoyoutube from "../assets/logo-youtube.png";

export default function Footer() {
  return (
    <footer className="footer">
        <a href="/">
        <img src={logo} alt="Logo-pain-hexagone" className="logo-pain" />
        </a>
        <div className="url-reseaux">
        <a href="https://www.instagram.com/">
            <img src={logoinstagram} alt="logo-instagram" />
        </a>
          <a href="https://www.facebook.com/">
            <img src={logofacebook} alt="logo-facebook" />
        </a>
        <a href="https://x.com/">
            <img src={logox} alt="logo-x" />
        </a>
        <a href="https://www.youtube.com">
            <img src={logoyoutube} alt="logo-youtube" />
        </a>
      </div>
      
    </footer>
  );
}



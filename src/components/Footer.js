import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">Pacem Health</div>
          </div>
          <div className="footer-links">
            <div className="footer-column">
              <h4>Products</h4>
              <Link href="#healthcare-it">Healthcare IT</Link>
              <Link href="#clinical-solutions">Clinical Solutions</Link>
              <Link href="#imaging-systems">Imaging Systems</Link>
              <Link href="#patient-monitoring">Patient Monitoring</Link>
            </div>
            <div className="footer-column">
              <h4>Services</h4>
              <Link href="#core-health">Core Health</Link>
              <Link href="#advanced-systems">Advanced Systems</Link>
            </div>
            <div className="footer-column">
              <h4>Support</h4>
              <Link href="#technical-support">Technical Support</Link>
              <Link href="#documentation">Documentation</Link>
              <Link href="#contact-support">Contact Support</Link>
              <Link href="#service-requests">Service Requests</Link>
            </div>
            <div className="footer-column">
              <h4>Shop</h4>
              <Link href="#parts-accessories">Parts & Accessories</Link>
              <Link href="#software">Software</Link>
              <Link href="#special-offers">Special Offers</Link>
              <Link href="#order-support">Order Support</Link>
            </div>
            <div className="footer-column">
              <h4>About</h4>
              <Link href="#company">Company</Link>
              <Link href="#careers">Careers</Link>
              <Link href="#news-media">News & Media</Link>
              <Link href="#contact-us">Contact Us</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-legal">
            <Link href="#privacy">Privacy Policy</Link>
            <Link href="#terms">Terms of Service</Link>
            <Link href="#cookies">Cookie Settings</Link>
            <Link href="#accessibility">Accessibility</Link>
          </div>
          <div className="footer-social">
            <Link href="#linkedin" aria-label="LinkedIn">
              <i className="fab fa-linkedin"></i>
            </Link>
            <Link href="#twitter" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </Link>
            <Link href="#youtube" aria-label="YouTube">
              <i className="fab fa-youtube"></i>
            </Link>
          </div>
          <div className="footer-copyright">
            <p>&copy; 2025 Pacem Health Inc. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

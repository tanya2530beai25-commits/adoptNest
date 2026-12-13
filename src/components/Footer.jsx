import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer>

            <div className="footer-container">

                <div className="footer-section">
                    <h2>🐾 adoptNest</h2>
                    <p>
                        AdoptNest is a simple platform created to help
                        rescued animals find caring and loving homes.
                    </p>
                </div>

                <div className="footer-section">
                    <h2>Quick Links</h2>
                    <Link to="/">Home</Link>
                    <Link to="/adopt">Adopt</Link>
                    <Link to="/rescue">Rescue</Link>
                    <Link to="/favorites">Favorites</Link>
                    <Link to="/my-requests">My Requests</Link>
                    <Link to="/about">About Us</Link>
                </div>

                <div className="footer-section">
                    <h2>Find Us</h2>
                    <p>📍 Chitkara University, Punjab, India</p>
                    <p>📞 +91 90344 00060</p>
                    <p>✉️ adoptNest@example.com</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>adoptNest © 2026. All Rights Reserved.</p>
            </div>

        </footer>
    );
}

export default Footer;

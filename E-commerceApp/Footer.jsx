import React from "react";
import "./footer.css";

function FooterNike() {
  return (
    <footer className="footer-nike">
      <div className="footer-content">

        {/* Newsletter Section */}
        <div className="footer-newsletter">
          <h4>Join Our Newsletter</h4>
          <p>Be the first to know about new arrivals, exclusive offers, and more.</p>
          <form>
            <input type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>

        {/* Links Section */}
        <div className="footer-links">
          <div className="link-column">
            <h5>About Us</h5>
            <a href="/">Our Story</a>
            <a href="/sustainability">Sustainability</a>
            <a href="/careers">Careers</a>
          </div>

          <div className="link-column">
            <h5>Support</h5>
            <a href="/help">Help Center</a>
            <a href="/shipping">Shipping</a>
            <a href="/returns">Returns</a>
          </div>

          <div className="link-column">
            <h5>Company</h5>
            <a href="/stores">Find a Store</a>
            <a href="/news">News</a>
            <a href="/investors">Investors</a>
          </div>

          <div className="link-column">
            <h5>Follow Us</h5>
            <a href="#" className="social">Instagram</a>
            <a href="#" className="social">Facebook</a>
            <a href="#" className="social">Twitter</a>
            <a href="#" className="social">YouTube</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 My Sneaker World. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default FooterNike;

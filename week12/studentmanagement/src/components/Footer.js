import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* About Section */}
        <div className="footer-section">
          <h3>About Us</h3>
          <p>
            Student Management System is a simple web application designed to
            manage student records efficiently. It helps students and
            administrators access information easily.
          </p>
        </div>

        {/* Contact Section */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@studentms.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Location: Hyderabad, India</p>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="footer-bottom">
        <p>© 2026 StudentMS | All Rights Reserved</p>
      </div>
    </footer>
  );
}

export default Footer;
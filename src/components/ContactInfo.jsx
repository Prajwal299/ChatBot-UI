import React from 'react';
import Chatbot from './Chatbot';

const ContactInfo = () => {
  // Function to handle button clicks (optional, can be customized)
  const handleButtonClick = (label) => {
    console.log(`Button clicked: ${label}`);
    // Add navigation or action logic here (e.g., navigate to a route or open a modal)
  };

  return (
    <div>
      {/* Head Section */}
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Connect with Us</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <style>
          {`
            :root {
              --bg: #ffffff;
              --line: #e2e8f0;
            }
            body {
              font-family: "Inter", "Frutiger", sans-serif;
              margin: 0;
              padding: 0;
              background: #fff;
              color: #111;
              overflow-x: hidden;
            }
            header {
              position: relative;
              top: 0;
              z-index: 50;
              background: var(--bg);
              border-bottom: 1px solid var(--line);
            }
            .brand {
              display: flex;
              align-items: center;
              justify-content: flex-start;
            }
            .brand__logo {
              height: 100px;
              width: auto;
              display: block;
              margin: 0;
              padding: 0px 60px;
            }
            .nav {
              position: relative;
              height: 100px;
              display: flex;
              align-items: center;
              justify-content: space-between;
            }
            .nav__list {
              display: flex;
              gap: 20px;
              align-items: center;
              height: 100%;
            }
            .nav__item {
              position: relative;
              display: flex;
              align-items: center;
            }
            .nav__link {
              padding: 10px 12px;
              font-weight: 300;
              color: #0b1324;
              text-decoration: none;
            }
            .nav__link:hover {
              text-decoration: underline;
              text-decoration-color: #e60000;
            }
            .nav__actions {
              display: flex;
              align-items: center;
              gap: 16px;
            }
            .contact-btn {
              display: flex;
              align-items: center;
              gap: 6px;
              border: 1px solid #000;
              padding: 6px 14px;
              border-radius: 2px;
              font-size: 14px;
              color: #000;
              text-decoration: none;
              transition: all 0.3s ease;
              font-weight: 300;
            }
            .contact-btn:hover {
              background: #f5f5f5;
            }
            .client-btn {
              background: #c00;
              color: #fff !important;
              padding: 6px 16px;
              border-radius: 0px;
              font-size: 14px;
              text-decoration: none;
              transition: background 0.3s ease;
              font-weight: 300;
              margin-right: 20px;
            }
            .client-btn:hover {
              background: #a00;
            }
            /* Button styles to match link appearance */
            .link-button {
              background: none;
              border: none;
              padding: 0;
              font: inherit;
              color: #555;
              text-decoration: none;
              cursor: pointer;
              font-size: 14px;
            }
            .link-button:hover {
              text-decoration: underline;
              text-decoration-color: #e60000;
            }
            .contact-info-link-button {
              background: none;
              border: none;
              padding: 0;
              font: inherit;
              font-weight: bold;
              text-decoration: none;
              color: #000;
              cursor: pointer;
            }
            .contact-info-link-button:hover {
              color: #c00;
            }
            .contact-section {
              display: flex;
              gap: 60px;
              padding: 60px 100px;
            }
            .contact-form {
              flex: 2;
            }
            .contact-form h1 {
              font-size: 42px;
              font-weight: 300;
              margin-bottom: 30px;
              border-left: 4px solid #c00;
              padding-left: 15px;
            }
            form {
              max-width: 700px;
            }
            label {
              display: block;
              margin: 20px 0 8px;
              font-size: 15px;
              font-weight: 400;
            }
            input,
            select,
            textarea {
              width: 100%;
              padding: 12px;
              font-size: 15px;
              border: 1px solid #ccc;
              border-radius: 2px;
              background: #fff;
              box-sizing: border-box;
            }
            .radio-group {
              display: flex;
              gap: 20px;
              margin: 10px 0 20px;
            }
            .form-row {
              display: flex;
              gap: 20px;
            }
            .form-row > div {
              flex: 1;
            }
            textarea {
              height: 120px;
              resize: vertical;
            }
            .legal-note {
              margin: 30px 0;
              font-size: 13px;
              color: #444;
            }
            .legal-note input {
              width: auto;
              margin-right: 10px;
            }
            .submit-btn {
              background: #c00;
              color: #fff;
              padding: 12px 30px;
              font-size: 15px;
              border: none;
              cursor: pointer;
            }
            .submit-btn:hover {
              background: #a00;
            }
            .contact-info {
              flex: 1;
              background: #fafafa;
              padding: 30px;
            }
            .contact-info h2 {
              font-size: 28px;
              margin-bottom: 20px;
              font-weight: 400;
            }
            .contact-info p {
              font-size: 14px;
              line-height: 1.6;
              margin-bottom: 20px;
            }
            .site-footer {
              background: #f9f8f4;
              font-family: Arial, Helvetica, sans-serif;
              color: #333;
              padding: 50px 80px 30px;
              font-size: 14px;
            }
            .footer-top {
              display: flex;
              justify-content: space-between;
              margin-bottom: 40px;
            }
            .footer-col {
              flex: 1;
              min-width: 180px;
            }
            .footer-col h4 {
              font-size: 15px;
              font-weight: bold;
              margin-bottom: 12px;
              color: #444;
            }
            .footer-col ul {
              list-style: none;
              padding: 0;
              margin: 0;
            }
            .footer-col ul li {
              margin-bottom: 8px;
            }
            .footer-middle {
              margin-top: 20px;
            }
            .footer-middle p {
              font-size: 14px;
              color: #444;
              margin: 10px 0;
            }
            .footer-middle hr {
              border: none;
              border-top: 1px solid #ccc;
              margin: 15px 0;
            }
            .footer-links {
              list-style: none;
              padding: 0;
              margin: 0;
              display: flex;
              flex-wrap: wrap;
              font-size: 13px;
            }
            .footer-links li {
              display: inline-flex;
              align-items: center;
              margin-right: 10px;
            }
            .footer-links li::after {
              content: "|";
              margin-left: 10px;
              color: #888;
            }
            .footer-links li:last-child::after {
              content: "";
            }
            .footer-bottom {
              font-size: 12px;
              color: #555;
              margin-top: 20px;
            }
            .footer-bottom .disclaimer {
              margin-bottom: 15px;
              line-height: 1.5;
            }
            .footer-bottom .copyright {
              margin-top: 10px;
              font-size: 13px;
              color: #444;
            }
            .hamburger {
              display: none;
            }
            #menu-toggle {
              display: none;
            }
            .drawer {
              max-height: 0;
              overflow: hidden;
              transition: max-height 0.3s ease-out;
              background: #fff;
            }
            #menu-toggle:checked ~ .drawer {
              max-height: 100vh;
              border-top: 1px solid #e2e8f0;
            }
            .drawer__nav {
              padding: 10px 20px;
            }
            .drawer__link {
              display: block;
              padding: 16px 0;
              color: #333;
              font-weight: 500;
              font-size: 16px;
              border-bottom: 1px solid #e2e8f0;
            }
            .drawer__link:last-child {
              border-bottom: none;
            }
            .drawer__buttons {
              margin-top: 20px;
              padding-top: 20px;
              border-top: 1px solid #e2e8f0;
            }
            .drawer__btn {
              display: block;
              text-align: center;
              padding: 12px;
              font-size: 15px;
              font-weight: 500;
              text-decoration: none;
              border-radius: 2px;
              margin-bottom: 10px;
            }
            .drawer__btn--contact {
              border: 1px solid #000;
              color: #000;
              background: #fff;
            }
            .drawer__btn--client {
              background: #c00;
              color: #fff !important;
            }
            @media (max-width: 800px) {
              .nav {
                padding: 0 15px;
              }
              .brand__logo {
                height: 80px;
                padding: 0 15px 0 0;
              }
              .nav__list {
                display: none;
              }
              .hamburger {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 40px;
                height: 40px;
                border: 1px solid #ccc;
                border-radius: 4px;
                cursor: pointer;
              }
              .nav__actions {
                display: none;
              }
              .contact-section {
                flex-direction: column;
                padding: 40px 20px;
                gap: 40px;
              }
              .contact-form h1 {
                font-size: 32px;
              }
              .form-row {
                flex-direction: column;
                gap: 0;
              }
              .site-footer {
                padding: 40px 20px;
              }
              .footer-top {
                flex-direction: column;
                gap: 20px;
              }
              .fgrid {
                grid-template-columns: 1fr;
              }
            }
          `}
        </style>
      </head>
      {/* Body Content */}
      <header>
        <div className="nav flex between">
          <div className="brand">
            <a href="/">
              <img
                src="assets/NewLogo.png"
                alt="Stoic & Salamander Global Corporation Logo"
                className="brand__logo"
              />
            </a>
          </div>
          <nav className="nav__list">
            <div className="nav__item">
              <a className="nav__link" href="AboutUs.html">
                About Us
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="ourfirm.html">
                Our Firm
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="Carreers.html">
                Careers
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="Sustanability.html">
                Sustainability & Impact
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="Media.html">
                Media
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <a href="contact.html" className="contact-btn">
              Contact
            </a>
            <button className="client-btn" onClick={() => handleButtonClick('Client logins')}>
              Client logins
            </button>
          </div>
          <label htmlFor="menu-toggle" className="hamburger">
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </label>
        </div>
        <input type="checkbox" id="menu-toggle" />
        <div className="drawer">
          <nav className="drawer__nav">
            <a className="drawer__link" href="AboutUs.html">
              About Us
            </a>
            <a className="drawer__link" href="ourfirm.html">
              Our Firm
            </a>
            <a className="drawer__link" href="Carreers.html">
              Careers
            </a>
            <a className="drawer__link" href="Sustanability.html">
              Sustainability & Impact
            </a>
            <a className="drawer__link" href="Media.html">
              Media
            </a>
            <div className="drawer__buttons">
              <a href="contact.html" className="drawer__btn drawer__btn--contact">
                Contact
              </a>
              <button className="drawer__btn drawer__btn--client" onClick={() => handleButtonClick('Client logins')}>
                Client logins
              </button>
            </div>
          </nav>
        </div>
      </header>
      <main>
        <section className="contact-section">
          <div className="contact-form">
            <h1>Connect with us</h1>
            <form>
              <label>Salutation *</label>
              <div className="radio-group">
                <label>
                  <input type="radio" name="salutation" />
                  Mrs/Ms
                </label>
                <label>
                  <input type="radio" name="salutation" />
                  Mr
                </label>
              </div>
              <label>First name *</label>
              <input type="text" required />
              <label>Last name *</label>
              <input type="text" required />
              <div className="form-row">
                <div>
                  <label>Phone prefix *</label>
                  <select required>
                    <option value="">Select</option>
                    <option value="+91">+91 (India)</option>
                    <option value="+44">+44 (UK)</option>
                    <option value="+1">+1 (USA)</option>
                  </select>
                </div>
                <div>
                  <label>Phone *</label>
                  <input type="tel" required />
                </div>
              </div>
              <label>Email *</label>
              <input type="email" required />
              <label>Country/Region *</label>
              <select required>
                <option value="">Select</option>
                <option>India</option>
                <option>United Kingdom</option>
                <option>United States</option>
              </select>
              <label>Tell us more about your needs (Optional)</label>
              <textarea></textarea>
              <div className="legal-note">
                <label>
                  <input type="checkbox" required />
                  Legal confirmation * <br />
                  I agree to Stoic contacting me by phone or email for marketing purposes. I acknowledge the legal note and understand that I can revoke my consent at any time.
                </label>
              </div>
              <button type="submit" className="submit-btn">
                Submit
              </button>
            </form>
          </div>
          <div className="contact-info">
            <h2>Meet us</h2>
            <button
              className="contact-info-link-button"
              onClick={() => handleButtonClick('Find a branch near you')}
            >
              Find a branch near you →
            </button>
            <p>
              Stoic Wealth Management services are designed to help grow and protect the assets of high net worth individuals.
            </p>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-col">
            <h4>Capabilities</h4>
            <ul>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Enterprise Business Systems')}
                >
                  Enterprise Business Systems
                </button>
              </li>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Cloud & ERP Solutions')}
                >
                  Cloud & ERP Solutions
                </button>
              </li>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Data Management')}
                >
                  Data Management
                </button>
              </li>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Enterprise Business Systems')}
                >
                  Enterprise Business Systems
                </button>
              </li>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Business Consulting')}
                >
                  Business Consulting
                </button>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>About us</h4>
            <ul>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Our firm')}
                >
                  Our firm
                </button>
              </li>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Careers')}
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Corporate Governance')}
                >
                  Corporate Governance
                </button>
              </li>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Our History')}
                >
                  Our History
                </button>
              </li>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Sustainability and Impact')}
                >
                  Sustainability and Impact
                </button>
              </li>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Cyber Security at Stoic and Salamander')}
                >
                  Cyber Security at Stoic and Salamander
                </button>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Careers</h4>
            <ul>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Overview')}
                >
                  Overview
                </button>
              </li>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Life at Stoic & Salamander')}
                >
                  Life at Stoic & Salamander
                </button>
              </li>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Search jobs')}
                >
                  Search jobs
                </button>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Global Locations')}
                >
                  Global Locations
                </button>
              </li>
              <li>
                <button
                  className="link-button"
                  onClick={() => handleButtonClick('Stoic & Salamander India Offices')}
                >
                  Stoic & Salamander India Offices
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-middle">
          <p><strong>Global Solutions,</strong> Stoic Approach.</p>
          <hr />
          <ul className="footer-links">
            <li>
              <button
                className="link-button"
                onClick={() => handleButtonClick('Information on Stoic and Salamander Global Corporation Pvt. Ltd.')}
              >
                Information on Stoic and Salamander Global Corporation Pvt. Ltd.
              </button>
            </li>
            <li>
              <button
                className="link-button"
                onClick={() => handleButtonClick('Terms of use')}
              >
                Terms of use
              </button>
            </li>
            <li>
              <button
                className="link-button"
                onClick={() => handleButtonClick('Privacy statement')}
              >
                Privacy statement
              </button>
            </li>
            <li>
              <button
                className="link-button"
                onClick={() => handleButtonClick('Report fraudulent mail')}
              >
                Report fraudulent mail
              </button>
            </li>
            <li>
              <button
                className="link-button"
                onClick={() => handleButtonClick('Privacy Settings')}
              >
                Privacy Settings
              </button>
            </li>
          </ul>
        </div>
        <div className="footer-bottom">
          <p className="disclaimer">
            The products, services, information and/or materials contained within these web pages may not be available for residents of certain jurisdictions. Please consult the sales restrictions relating to the products or services in question for further information.
          </p>
          <p className="disclaimer">
            Copying, editing, modifying, distributing, sharing, linking or any other use (whether for commercial purposes or otherwise) of this material, other than personal viewing, without Stoic and Salamander's prior written permission is strictly prohibited.
          </p>
          <p className="copyright">
            © Stoic and Salamander Global Corporation Pvt. Ltd. 2019 - 2025. All rights reserved.
          </p>
        </div>
        <Chatbot/>
      </footer>
    </div>
  );
};

export default ContactInfo;
import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { faInstagramSquare } from "@fortawesome/free-brands-svg-icons";

function Footer() {
  return (
    <footer className="site-footer py-4">
      <Container>
        <Row className="gy-4">

          {/* Company Information */}
          <Col xs={12} sm={6} lg={3}>
            <h5 className="footer-heading">
              B. Neighborly Lawn Services
            </h5>

            <p>
              Reliable service. Honest pricing. Beautiful results.
            </p>

            <p>
              Proudly serving Kalispell, Montana and surrounding
              communities.
            </p>
          </Col>

          {/* Quick Links */}
          <Col xs={12} sm={6} lg={3}>
            <h5 className="footer-heading">Quick Links</h5>

            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/faq">FAQ</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </Col>

          {/* Services */}
          <Col xs={12} sm={6} lg={3}>
            <h5 className="footer-heading">Our Services</h5>

            <ul className="footer-links">
              <li>
                <Link to="/services">Lawn Mowing</Link>
              </li>
              <li>
                <Link to="/services">Lawn Maintenance</Link>
              </li>
              <li>
                <Link to="/services">Seasonal Yard Cleanup</Link>
              </li>
            </ul>
          </Col>

          {/* Contact Information */}
          <Col xs={12} sm={6} lg={3}>
            <h5 className="footer-heading">Get In Touch</h5>

            <div className="footer-contact-links">

              <a href="tel:+14062858751">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="phone-icon"
                />
                <span>(406) 285-8751</span>
              </a>

              <a href="mailto:b.neighborlylawnservices@gmail.com">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="email-icon"
                />
                <span>Email Us</span>
              </a>

              <a
                href="https://www.instagram.com/b.neighborlylawns/"
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon
                  icon={faInstagramSquare}
                  className="instagram-icon"
                />
                <span>@b.neighborlylawns</span>
              </a>

            </div>

            <Link
              to="/request-a-quote"
              className="footer-quote-btn mt-3"
            >
              Request a Free Quote
            </Link>
          </Col>

        </Row>

        {/* Copyright */}
        <hr className="footer-divider" />

        <div className="footer-copyright text-center">
          &copy; {new Date().getFullYear()} B. Neighborly Lawn
          Services. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
import React from "react";
import { Container } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { faInstagramSquare } from "@fortawesome/free-brands-svg-icons";

function ContactPage() {
  return (
    <Container className="contact-page py-5">
      <h1 className="fw-bold text-center mb-3">
        Contact Us
      </h1>

      <p className="text-center text-muted mb-5">
        Have a question or interested in receiving a free quote?
        We'd love to hear from you!
      </p>

      <div className="contact-list">

        {/* Phone */}
        <a
          href="tel:+14062858751"
          className="contact-item"
        >
          <FontAwesomeIcon
            icon={faPhone}
            className="phone-icon"
            size="2x"
          />
          <span>(406) 285-8751</span>
        </a>

        {/* Email */}
        <a
          href="mailto:b.neighborlylawnservices@gmail.com"
          className="contact-item"
        >
          <FontAwesomeIcon
            icon={faEnvelope}
            className="email-icon"
            size="2x"
          />
          <span>b.neighborlylawnservices@gmail.com</span>
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/b.neighborlylawns/"
          target="_blank"
          rel="noreferrer"
          className="contact-item"
        >
          <FontAwesomeIcon
            icon={faInstagramSquare}
            className="instagram-icon"
            size="2x"
          />
          <span>@b.neighborlylawns</span>
        </a>

      </div>
    </Container>
  );
}

export default ContactPage;
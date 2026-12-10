import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope as faEnvelopeSolid, faPhone  } from "@fortawesome/free-solid-svg-icons";
import { faInstagramSquare } from "@fortawesome/free-brands-svg-icons"; 


function Footer() {
  return (
    <footer className="bg-light border-top border-dark py-5">
      <div className="container">
        <div className="row">
          {/* FAQ Section */}
          {/* FAQ Section */}
          <div className="footer-faq-section col-12 col-md-6 text-center text-md-start mb-4 mb-md-0">
            <h3 className="fw-bold mb-3">Frequently Asked Questions</h3>

            <h5 className="fw-semibold">
              Why Choose B. Neighborly Lawn Services?
            </h5>
            <p className="mb-3 text-muted">
              We believe maintaining a beautiful yard should be simple and
              stress-free. At B. Neighborly Lawn Services, we provide reliable,
              professional lawn care with attention to detail, honest pricing,
              and a commitment to customer satisfaction.
            </p>

            <h5 className="fw-semibold">How Much Do Your Services Cost?</h5>
            <p className="text-muted">
              Every property is different, which is why we offer personalized
              pricing based on the size of your property and your specific
              service needs. Contact us today for a free, no-obligation quote.
            </p>
          </div>

          {/* Contact Info Section */}
          <div className="footer-contact-section col-12 col-md-6 text-center text-md-start">
            <h3 className="fw-bold mb-3">Contact Info</h3>
            <p className="mb-2 text-muted">
              <a
                href="tel:+14062858751"
                className="text-decoration-none text-dark"
              >
                <FontAwesomeIcon
                  icon={faPhone}
                  className="phone-icon me-2"
                  size="2x"
                />
                (406) 285-8751
              </a>
            </p>
            <p className="mb-2 text-muted">
              <a href="mailto:b.neighborlylawnservices@gmail.com">
                <FontAwesomeIcon
                  icon={faEnvelopeSolid}
                  className="fa-solid email-icon"
                  size="2x"
                />
              </a>
              {/* <strong>Email: </strong> Add a space */}
              <a
                href="mailto:b.neighborlylawnservices@gmail.com"
                className="text-decoration-none text-dark"
              >
                b.neighborlylawnservices@gmail.com
              </a>
            </p>
            <p className="text-muted">
              <a
                href="https://www.instagram.com/b.neighborlylawns/"
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon
                  icon={faInstagramSquare}
                  className="fa-brands fa-instagram instagram-icon"
                  size="2x"
                />
              </a>
              {/* <strong>Instagram: </strong> Add a space */}
              <a
                href="https://instagram.com/b.neighborlylawns"
                target="_blank"
                rel="noreferrer"
                className="text-decoration-none text-dark"
              >
                @b.neighborlylawns
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckCircle,
  faCalendarCheck,
  faDollarSign,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";

// Each service has its own object in this array
// Simply add another object to this array if you want to add a service

const services = [
  {
    title: "Lawn Maintenance",
    service: "Lawn Mowing",
    description:
      "Enjoy a beautiful, well-maintained lawn without sacrificing your free time. We provide reliable lawn maintenance tailored to your property's needs.",
    image: `${process.env.PUBLIC_URL}/images/lawn-maintenance.jpg`,
    alt: "Beautifully maintained residential lawn",
    features: [
      "Lawn mowing",
      "String trimming",
      "Weeding",
      "Leaf removal",
    ],
    disabled: false,
  },
  {
    title: "Snow Shoveling",
    service: "Snow Shoveling",
    description:
      "Keep your property accessible throughout the winter months with dependable snow clearing services.",
    image: `${process.env.PUBLIC_URL}/images/snow-shoveling.jpg`,
    alt: "Freshly cleared residential driveway",
    features: [
      "Driveway clearing",
      "Walkway clearing",
      "Optional salt application",
    ],
    disabled: false,
  },
  {
    title: "Gutter Cleaning",
    service: "Gutter Cleaning",
    description:
      "Help protect your home from clogged gutters and potential water damage with seasonal gutter maintenance.",
    image: `${process.env.PUBLIC_URL}/images/gutter-cleaning.jpg`,
    alt: "Residential gutter cleaning",
    features: [
      "Leaf and debris removal",
      "Gutter cleaning",
      "Seasonal maintenance",
    ],
    disabled: true,
  },
];

function ServicePage() {
  return (
    <div className="services-page">

      {/* Page Header */}
      <section className="services-hero text-center py-5">
        <Container>
          <p className="hero-label">
            PROFESSIONAL • RELIABLE • LOCAL
          </p>

          <h1 className="display-4 fw-bold">
            Our Services
          </h1>

          <p className="lead text-muted mb-0">
            Professional property maintenance in Kalispell,
            Montana and surrounding communities.
          </p>
        </Container>
      </section>

      {/* Individual Services */}
      <section className="py-5">
        <Container>
          {services.map((item, index) => (
            <div className="service-section" key={item.service}>
              <Row className="align-items-center g-5">

                {/* Service Image */}
                <Col
                  md={6}
                  className={index % 2 === 0 ? "" : "order-md-2"}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="service-image"
                    loading="lazy"
                  />
                </Col>

                {/* Service Description */}
                <Col
                  md={6}
                  className={index % 2 === 0 ? "" : "order-md-1"}
                >
                  {item.disabled && (
                    <span className="service-coming-soon">
                      Coming Soon
                    </span>
                  )}

                  <h2 className="service-title fw-bold">
                    {item.title}
                  </h2>

                  <p className="service-description text-muted">
                    {item.description}
                  </p>

                  <h5 className="fw-bold mt-4">
                    What's Included
                  </h5>

                  <ul className="service-feature-list">
                    {item.features.map((feature) => (
                      <li key={feature}>
                        <FontAwesomeIcon
                          icon={faCheckCircle}
                          className="service-check-icon"
                        />

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {item.disabled ? (
                    <Button variant="secondary" disabled>
                      Coming Soon
                    </Button>
                  ) : (
                    <Link
                      to="/request-a-quote"
                      state={{ selectedService: item.service }}
                      className="home-quote-btn"
                    >
                      Request a Free Quote
                    </Link>
                  )}
                </Col>

              </Row>
            </div>
          ))}
        </Container>
      </section>

      {/* Service Benefits */}
      <section className="home-benefits py-5">
        <Container>
          <h2 className="text-center fw-bold mb-5">
            Quality Service. Every Time.
          </h2>

          <Row className="text-center g-4">
            <Col md={4}>
              <FontAwesomeIcon
                icon={faCalendarCheck}
                className="benefit-icon"
              />

              <h5 className="fw-bold mt-3">
                Dependable Scheduling
              </h5>

              <p className="text-muted">
                Consistent service you can count on.
              </p>
            </Col>

            <Col md={4}>
              <FontAwesomeIcon
                icon={faDollarSign}
                className="benefit-icon"
              />

              <h5 className="fw-bold mt-3">
                Honest Pricing
              </h5>

              <p className="text-muted">
                Personalized pricing based on your property's
                specific needs.
              </p>
            </Col>

            <Col md={4}>
              <FontAwesomeIcon
                icon={faHandshake}
                className="benefit-icon"
              />

              <h5 className="fw-bold mt-3">
                Personal Service
              </h5>

              <p className="text-muted">
                A locally owned business that takes pride
                in every property.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Final Call to Action */}
      <section className="home-cta text-center py-5">
        <Container>
          <h2 className="display-5 fw-bold">
            Let Us Take Care of the Hard Work.
          </h2>

          <p className="lead">
            Get personalized pricing for your property
            with a free, no-obligation quote.
          </p>

          <Link
            to="/request-a-quote"
            className="home-quote-btn"
          >
            Get My Free Quote
          </Link>
        </Container>
      </section>

    </div>
  );
}

export default ServicePage;
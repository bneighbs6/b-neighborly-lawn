import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import MessageCard from "../Components/MessageCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMapMarkerAlt,
  faShieldAlt,
  faDollarSign,
  faCalendarCheck,
  faCheckCircle,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";
import "bootstrap/dist/css/bootstrap.min.css";

function HomePage() {
  const [selectedService, setSelectedService] = useState("");

  const handleServiceSelection = (service) => {
    setSelectedService(service);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="home-hero py-5">
        <Container>
          <Row className="align-items-center g-4">
            <Col md={6}>
              <p className="hero-label">
                LOCALLY OWNED • KALISPELL, MT
              </p>

              <h1 className="display-4 fw-bold hero-title">
                A Beautiful Yard. Without the Work.
              </h1>

              <p className="lead text-muted">
                Reliable, professional lawn care in Kalispell,
                Montana and surrounding communities.
              </p>

              <Link to="/request-a-quote" className="home-quote-btn">
                Request a Free Quote
              </Link>

              <a
                href="tel:+14062858751"
                className="hero-phone"
              >
                Call (406) 285-8751
              </a>
            </Col>

            <Col md={6}>
              <img
                src={`${process.env.PUBLIC_URL}/images/lawn-hero.jpg`}
                alt="Beautifully maintained residential lawn"
                className="hero-image"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Trust Bar */}
      <section className="home-trust-bar py-4">
        <Container>
          <Row className="text-center g-4">
            <Col xs={12} md={4}>
              <FontAwesomeIcon
                icon={faMapMarkerAlt}
                className="trust-icon"
              />
              <h5 className="mt-2 mb-0">Locally Owned</h5>
            </Col>

            <Col xs={12} md={4}>
              <FontAwesomeIcon
                icon={faShieldAlt}
                className="trust-icon"
              />
              <h5 className="mt-2 mb-0">Reliable Service</h5>
            </Col>

            <Col xs={12} md={4}>
              <FontAwesomeIcon
                icon={faDollarSign}
                className="trust-icon"
              />
              <h5 className="mt-2 mb-0">Honest Pricing</h5>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Services Section */}
      <section className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold">Our Services</h2>
            <p className="text-muted">
              Professional outdoor maintenance for every season.
            </p>
          </div>

          <Row className="g-4">
            <Col md={4} className="d-flex">
              <MessageCard
                title="Lawn Mowing Services"
                subject="Enjoy a clean, well-maintained lawn without the hassle."
                service="Lawn Mowing"
                onSelectService={handleServiceSelection}
                disabled={false}
              />
            </Col>

            <Col md={4} className="d-flex">
              <MessageCard
                title="Snow Shoveling Services"
                subject="Keep your driveway and walkways clear throughout the winter."
                service="Snow Shoveling"
                onSelectService={handleServiceSelection}
                disabled={false}
              />
            </Col>

            <Col md={4} className="d-flex">
              <MessageCard
                title="Gutter Cleaning Services"
                subject="Protect your home from clogged gutters and potential water damage."
                service="Gutter Cleaning"
                onSelectService={handleServiceSelection}
                disabled={true}
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Why Choose Us Section */}
      <section className="home-benefits py-5">
        <Container>
          <h2 className="fw-bold text-center mb-5">
            Why Choose B. Neighborly?
          </h2>

          <Row className="g-4 text-center">
            <Col sm={6} lg={3}>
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

            <Col sm={6} lg={3}>
              <FontAwesomeIcon
                icon={faCheckCircle}
                className="benefit-icon"
              />
              <h5 className="fw-bold mt-3">
                Attention to Detail
              </h5>
              <p className="text-muted">
                We take pride in getting the little things right.
              </p>
            </Col>

            <Col sm={6} lg={3}>
              <FontAwesomeIcon
                icon={faDollarSign}
                className="benefit-icon"
              />
              <h5 className="fw-bold mt-3">
                Straightforward Pricing
              </h5>
              <p className="text-muted">
                Personalized quotes based on your property's needs.
              </p>
            </Col>

            <Col sm={6} lg={3}>
              <FontAwesomeIcon
                icon={faHandshake}
                className="benefit-icon"
              />
              <h5 className="fw-bold mt-3">
                Personal Service
              </h5>
              <p className="text-muted">
                A local business that cares about its customers.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* How It Works Section */}
      <section className="py-5">
        <Container>
          <h2 className="fw-bold text-center mb-5">
            Getting Started Is Easy
          </h2>

          <Row className="g-4 text-center">
            <Col md={4}>
              <div className="step-number">1</div>
              <h5 className="fw-bold mt-3">
                Request a Quote
              </h5>
              <p className="text-muted">
                Tell us about your property and service needs.
              </p>
            </Col>

            <Col md={4}>
              <div className="step-number">2</div>
              <h5 className="fw-bold mt-3">
                Get Your Pricing
              </h5>
              <p className="text-muted">
                Receive a personalized, no-obligation quote.
              </p>
            </Col>

            <Col md={4}>
              <div className="step-number">3</div>
              <h5 className="fw-bold mt-3">
                Enjoy Your Yard
              </h5>
              <p className="text-muted">
                Let us take care of the hard work.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Final Call to Action */}
      <section className="home-cta text-center py-5">
        <Container>
          <h2 className="display-5 fw-bold">
            Your Yard. Your Time. Our Job.
          </h2>

          <p className="lead">
            Spend more time enjoying your property and less
            time maintaining it.
          </p>

          <Link to="/request-a-quote" className="home-quote-btn">
            Get My Free Quote
          </Link>
        </Container>
      </section>
    </>
  );
}

export default HomePage;
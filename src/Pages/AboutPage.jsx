import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faShieldAlt,
  faAward,
  faHandshake,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";

const companyValues = [
  {
    icon: faCalendarCheck,
    title: "Reliability",
    description:
      "Showing up, communicating clearly, and following through on our commitments.",
  },
  {
    icon: faShieldAlt,
    title: "Integrity",
    description:
      "Honest communication, straightforward pricing, and doing what's right for our customers.",
  },
  {
    icon: faAward,
    title: "Quality",
    description:
      "Taking pride in every property we maintain, regardless of the size of the job.",
  },
  {
    icon: faHandshake,
    title: "Community",
    description:
      "Building lasting relationships and treating our customers like neighbors, not numbers.",
  },
];

function AboutPage() {
  return (
    <div className="about-page">

      {/* Page Header */}
      <section className="about-hero text-center py-5">
        <Container>
          <p className="hero-label">
            LOCALLY OWNED • COMMUNITY FOCUSED
          </p>

          <h1 className="display-4 fw-bold">
            About B. Neighborly
          </h1>

          <p className="lead text-muted mb-0">
            More than lawn care. A commitment to our
            neighbors and community.
          </p>
        </Container>
      </section>

      {/* Our Story */}
      <section className="about-story py-5">
        <Container>
          <Row className="align-items-center g-5">

            {/* Owner Image */}
            <Col md={5}>
              <img
                src={`${process.env.PUBLIC_URL}/images/owner.jpg`}
                alt="Brett Neighbors, owner and founder of B. Neighborly Lawn Services"
                className="about-owner-image"
              />
            </Col>

            {/* Company Story */}
            <Col md={7}>
              <p className="hero-label">
                OUR STORY
              </p>

              <h2 className="about-section-title fw-bold">
                Built on Hard Work and Neighborly Values.
              </h2>

              <p className="about-description">
                B. Neighborly Lawn Services was founded by
                Brett Neighbors with a simple goal: to provide
                dependable, high-quality property maintenance
                throughout the Flathead Valley.
              </p>

              <p className="about-description">
                We believe great service starts with showing up,
                communicating honestly, and taking pride in
                every job. Maintaining your property shouldn't
                be another source of stress in your busy life.
              </p>

              <p className="about-description">
                Whether we're maintaining your lawn during the
                summer or clearing your driveway during the
                winter, our goal is to make your life a little
                easier while keeping your property looking
                its best.
              </p>

              <div className="about-owner-signature">
                <h5 className="fw-bold mb-1">
                  Brett Neighbors
                </h5>

                <p className="text-muted mb-0">
                  Owner & Founder
                </p>
              </div>
            </Col>

          </Row>
        </Container>
      </section>

      {/* Mission Statement */}
      <section className="about-mission text-center py-5">
        <Container>
          <h2 className="fw-bold mb-4">
            Our Mission
          </h2>

          <p className="about-mission-text mb-0">
            To provide reliable, high-quality outdoor
            maintenance that gives our customers more time
            to enjoy their homes, families, and the community
            they live in.
          </p>
        </Container>
      </section>

      {/* Company Values */}
      <section className="about-values py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="about-section-title fw-bold">
              What We Stand For
            </h2>

            <p className="text-muted">
              The values behind every job we take on.
            </p>
          </div>

          <Row className="g-4 text-center">
            {companyValues.map((value) => (
              <Col sm={6} lg={3} key={value.title}>
                <div className="about-value-item">
                  <FontAwesomeIcon
                    icon={value.icon}
                    className="benefit-icon"
                  />

                  <h5 className="fw-bold mt-3">
                    {value.title}
                  </h5>

                  <p className="text-muted mb-0">
                    {value.description}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Local Community */}
      <section className="about-community text-center py-5">
        <Container>
          <FontAwesomeIcon
            icon={faMapMarkerAlt}
            className="about-community-icon mb-3"
          />

          <h2 className="about-section-title fw-bold">
            Proud to Call the Flathead Valley Home
          </h2>

          <p className="about-community-text text-muted">
            B. Neighborly Lawn Services proudly serves
            Kalispell, Montana and surrounding communities.
            As a locally owned business, we understand the
            importance of maintaining your property through
            Montana's changing seasons.
          </p>

          <Link
            to="/services"
            className="home-quote-btn"
          >
            Explore Our Services
          </Link>
        </Container>
      </section>

      {/* Final Call to Action */}
      <section className="home-cta text-center py-5">
        <Container>
          <h2 className="display-5 fw-bold">
            Let's Be Neighbors.
          </h2>

          <p className="lead">
            Experience the difference of working with a
            local business that cares.
          </p>

          <Link
            to="/request-a-quote"
            className="home-quote-btn"
          >
            Request a Free Quote
          </Link>
        </Container>
      </section>

    </div>
  );
}

export default AboutPage;

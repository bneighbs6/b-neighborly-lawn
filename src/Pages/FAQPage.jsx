// FAQPage.jsx
import React from "react";
import { Container } from "react-bootstrap";

function FAQPage() {
  return (
    <Container className="py-5">
      <h1 className="fw-bold text-center mb-5">
        Frequently Asked Questions
      </h1>

      <div className="mb-4">
        <h4 className="fw-semibold">
          Why Choose B. Neighborly Lawn Services?
        </h4>
        <p className="text-muted">
          We believe maintaining a beautiful yard should be simple and
          stress-free. At B. Neighborly Lawn Services, we provide reliable,
          professional lawn care with attention to detail, honest pricing,
          and a commitment to customer satisfaction.
        </p>
      </div>

      <div className="mb-4">
        <h4 className="fw-semibold">
          How Much Do Your Services Cost?
        </h4>
        <p className="text-muted">
          Every property is different, which is why we offer personalized
          pricing based on the size of your property and your specific
          service needs. Contact us today for a free, no-obligation quote.
        </p>
      </div>

      <div className="mb-4">
        <h4 className="fw-semibold">
          What Areas Do You Serve?
        </h4>
        <p className="text-muted">
          B. Neighborly Lawn Services proudly serves Kalispell, Montana,
          and the surrounding communities. If you're unsure whether
          your property falls within our service area, contact us
          and we'll be happy to help.
        </p>
      </div>
    </Container>
  );
}

export default FAQPage;
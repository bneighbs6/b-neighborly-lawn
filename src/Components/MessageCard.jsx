import React from "react";
import { Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function MessageCard({ title, subject, service, disabled = false }) {
  return (
    <Card className="home-page-card h-100 shadow-sm text-center">
      <Card.Body className="d-flex flex-column justify-content-between">
        <div>
          <h2 className="fs-4 fw-bold">{title}</h2>
          <p className="text-muted">{subject}</p>
        </div>

        <p className="mt-4 mb-0">
          {disabled ? (
            <Button variant="secondary" disabled>
              Coming Soon
            </Button>
          ) : (
            <>
              <Button
                as={Link}
                to="/request-a-quote"
                state={{ selectedService: service }}
                variant="primary"
                style={{
                  backgroundColor: "#003f85",
                  border: "none",
                }}
              >
                Request a Quote
              </Button>
              {" "}for professional {service.toLowerCase()}.
            </>
          )}
        </p>
      </Card.Body>
    </Card>
  );
}

export default MessageCard;
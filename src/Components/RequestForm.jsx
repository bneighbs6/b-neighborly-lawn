import React, { useEffect, useState } from "react";
import {
  Button,
  Dropdown,
  Form,
  Card,
  Container,
  Row,
  Col,
} from "react-bootstrap";
import { useLocation } from "react-router-dom";

const initialFormState = {
  full_name: "",
  email: "",
  street_address: "",
  zip_code: "",
  choose_service: "",
  salt_application: "",
  request: "",
};

function RequestForm() {
  const location = useLocation();

  const requestedService = location.state?.selectedService;

  const selectedService = ["Lawn Mowing", "Snow Shoveling"].includes(
    requestedService
  )
    ? requestedService
    : "";

  const [form, setForm] = useState({
    ...initialFormState,
    choose_service: selectedService,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Automatically select the service passed from MessageCard
  useEffect(() => {
    setForm((prevForm) => ({
      ...prevForm,
      choose_service: selectedService,
      salt_application: "",
    }));
  }, [selectedService, location.key]);

  // Handle standard form inputs
  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  }

  // Handle service selection
  function handleServiceSelection(service) {
    setForm((prevForm) => ({
      ...prevForm,
      choose_service: service,
      salt_application: "",
    }));
  }

  // Handle salt application selection
  function handleSaltSelection(choice) {
    setForm((prevForm) => ({
      ...prevForm,
      salt_application: choice,
    }));
  }

  // Handle form submission
  async function handleSubmit(e) {
    e.preventDefault();

    if (isSubmitting) return;

    if (!form.choose_service) {
      alert("Please select a service before submitting.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        "https://formspree.io/f/mqakqbqb",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      if (response.ok) {
        alert(
          "Your form has been submitted. You will receive an email within 24 hours."
        );

        setForm({ ...initialFormState });
      } else {
        alert(
          "There was a problem with your submission. Please try again."
        );
      }
    } catch (error) {
      console.error("Form submission error:", error);

      alert(
        "Unable to submit your request. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="request-form-page bg-light py-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={10} lg={8}>
            <Card className="home-page-card p-4 shadow-sm">
              <Card.Body>
                <h2 className="text-center mb-4 fw-bold">
                  Request a Quote
                </h2>

                <Form onSubmit={handleSubmit}>

                  {/* Full Name */}
                  <Form.Group
                    className="mb-3"
                    controlId="fullName"
                  >
                    <Form.Label>Full Name</Form.Label>

                    <Form.Control
                      type="text"
                      name="full_name"
                      required
                      value={form.full_name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      autoComplete="name"
                    />
                  </Form.Group>

                  {/* Email Address */}
                  <Form.Group
                    className="mb-3"
                    controlId="emailAddress"
                  >
                    <Form.Label>Email Address</Form.Label>

                    <Form.Control
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      autoComplete="email"
                    />
                  </Form.Group>

                  {/* Street Address */}
                  <Form.Group
                    className="mb-3"
                    controlId="streetAddress"
                  >
                    <Form.Label>Street Address</Form.Label>

                    <Form.Control
                      type="text"
                      name="street_address"
                      required
                      value={form.street_address}
                      onChange={handleChange}
                      placeholder="Enter your street address"
                      autoComplete="street-address"
                    />
                  </Form.Group>

                  {/* Zip Code */}
                  <Form.Group
                    className="mb-3"
                    controlId="zipCode"
                  >
                    <Form.Label>Zip Code</Form.Label>

                    <Form.Control
                      type="text"
                      name="zip_code"
                      required
                      value={form.zip_code}
                      onChange={handleChange}
                      placeholder="Enter your zip code"
                      autoComplete="postal-code"
                      inputMode="numeric"
                    />
                  </Form.Group>

                  {/* Service Selection */}
                  <Form.Group className="mb-3">
                    <Form.Label>Choose a Service</Form.Label>

                    <Dropdown onSelect={handleServiceSelection}>
                      <Dropdown.Toggle
                        id="service-dropdown"
                        variant="primary"
                        style={{
                          backgroundColor: "#003f85",
                          border: "none",
                        }}
                      >
                        {form.choose_service || "* Choose a Service"}
                      </Dropdown.Toggle>

                      <Dropdown.Menu>
                        <Dropdown.Item disabled>
                          * Choose a Service
                        </Dropdown.Item>

                        <Dropdown.Item eventKey="Lawn Mowing">
                          Lawn Mowing
                        </Dropdown.Item>

                        <Dropdown.Item eventKey="Snow Shoveling">
                          Snow Shoveling
                        </Dropdown.Item>

                        <Dropdown.Item
                          eventKey="Gutter Cleaning"
                          disabled
                        >
                          Gutter Cleaning (Coming Soon)
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </Form.Group>

                  {/* Conditional Salt Application */}
                  {form.choose_service === "Snow Shoveling" && (
                    <Form.Group className="mb-3">
                      <Form.Label>Salt Application</Form.Label>

                      <Dropdown onSelect={handleSaltSelection}>
                        <Dropdown.Toggle
                          id="salt-dropdown"
                          variant="secondary"
                        >
                          {form.salt_application ||
                            "Select Salt Application"}
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                          <Dropdown.Item disabled>
                            Select Salt Application
                          </Dropdown.Item>

                          <Dropdown.Item eventKey="Yes">
                            Yes
                          </Dropdown.Item>

                          <Dropdown.Item eventKey="No">
                            No
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </Form.Group>
                  )}

                  {/* Additional Request Information */}
                  <Form.Group
                    className="mb-4"
                    controlId="requestDetails"
                  >
                    <Form.Label>
                      Tell us what you're looking for
                    </Form.Label>

                    <Form.Control
                      as="textarea"
                      rows={3}
                      required
                      name="request"
                      value={form.request}
                      onChange={handleChange}
                      placeholder="e.g. 'Please mow my lawn twice a month May–October.'"
                    />
                  </Form.Group>

                  {/* Submit Button */}
                  <div className="text-center">
                    <Button
                      variant="primary"
                      type="submit"
                      disabled={isSubmitting}
                      style={{
                        backgroundColor: "#003f85",
                        border: "none",
                      }}
                    >
                      {isSubmitting ? "Submitting..." : "Submit Request"}
                    </Button>
                  </div>

                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default RequestForm;
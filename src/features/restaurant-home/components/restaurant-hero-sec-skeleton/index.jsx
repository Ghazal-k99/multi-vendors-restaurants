import React from "react";
import { Col, Row, Stack } from "react-bootstrap";
import "./style.css";

export function RestaurantHeroSecSkeleton() {
  return (
    <Row className="hero-container justify-content-center align-items-center w-100 m-0 p-0">
    
      <Col md={6} className="hero-text-col d-flex flex-column justify-content-end align-items-center">
        <Stack gap={4} className="hero-text container justify-content-center align-items-start">
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-details" />

          <Stack direction="horizontal" gap={2}>
            <div className="skeleton skeleton-icon" />
            <div className="skeleton skeleton-location" />
          </Stack>

          <Stack direction="horizontal" gap={3}>
            <div className="skeleton skeleton-rating-text" />
            <div className="skeleton skeleton-stars" />
            <div className="skeleton skeleton-rating-number" />
          </Stack>

          <div className="skeleton skeleton-button" />
        </Stack>
      </Col>

  
      <Col md={6} className="hero-img-col p-0 m-0 pb-5 d-flex justify-content-center">
        <div className="skeleton skeleton-image" />
      </Col>
    </Row>
  );
}

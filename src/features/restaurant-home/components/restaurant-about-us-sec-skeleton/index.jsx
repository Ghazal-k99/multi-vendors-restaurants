import React from "react";
import { Stack } from "react-bootstrap";
import "./style.css";

export function RestaurantAboutUsSecSkeleton() {
  return (
    <Stack direction="column" className="about-us-container text-center">
      <div className="skeleton skeleton-about-title" />

      <div className="about-us-text mx-auto">
        <div className="skeleton skeleton-line w-100" />
        <div className="skeleton skeleton-line w-100" />
        <div className="skeleton skeleton-line w-100" />
        <div className="skeleton skeleton-line w-100" />
      </div>
    </Stack>
  );
}

import React, { useState } from "react";
import { FilterToggleButton } from "../../../../shared/components/filter-toggle-button";
import { Stack } from "react-bootstrap";
import { useRestaurantStore } from "../../store/restaurant.js"; 
import "./style.css";

export function ToggleButtonListSec({ activeView = "View as Cards", setActiveView, activeSort, setActiveSort }) {
  const [activeDownload, setActiveDownload] = useState(null);

  const { currentRestaurant } = useRestaurantStore();

  const handleDownloadMenu = () => {
    const menuUrl = currentRestaurant?.settings?.menu;
    if (menuUrl) {
      window.open(menuUrl, "_blank");
    } else {
      console.warn("Menu URL not available");
    }
  };

  return (
    <Stack direction="horizontal" className="toggle-button-list-container container justify-content-center align-items-center w-100">

      {/* Stack 1 — View */}
      <Stack direction="horizontal" className="view-selector">
        <FilterToggleButton
          label="View as Cards"
          isActive={activeView === "View as Cards"}
          onClick={() => setActiveView("View as Cards")}
        />

        <FilterToggleButton
          label="View as List"
          isActive={activeView === "View as List"}
          onClick={() => setActiveView("View as List")}
        />
      </Stack>

      {/* Stack 2 — Sorting */}
      <Stack direction="horizontal" className="sort-type">
        <FilterToggleButton
          label="Sort by Name"
          isActive={activeSort === "Sort by Name"}
          onClick={() => setActiveSort(activeSort === "Sort by Name" ? null : "Sort by Name")}
        />

        <FilterToggleButton
          label="Sort by Price"
          isActive={activeSort === "Sort by Price"}
          onClick={() => setActiveSort(activeSort === "Sort by Price" ? null : "Sort by Price")}
        />
      </Stack>

      {/* Stack 3 — Download */}
      <Stack direction="horizontal" className="download-menu">
        <FilterToggleButton
          label="Download Menu"
          isActive={activeDownload === "Download Menu"}
          onClick={handleDownloadMenu}
        />
      </Stack>

    </Stack>
  );
}

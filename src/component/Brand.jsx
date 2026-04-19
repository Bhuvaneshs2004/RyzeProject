import React from "react";
import "../Styles/Brand.css";
import HorizontalScroll from "./HorizontalScroll";

export default function MyComponent() {
  return (
    <div className="BrandOuter">
      <div className="BrandScrollArea">
        <HorizontalScroll />
      </div>
    </div>
  );
}
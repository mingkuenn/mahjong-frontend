import React, { useCallback } from "react";
import { Button } from "../ui/button";

export const Tile = React.memo(function Tile({ index }: { index: number }) {
  // 10 columns = 0%, 11.11%, ..., 100%
  // Using (100 / (cols - 1)) is more accurate for backgroundPosition percentages
  const xPercent = (index % 10) * (100 / 9);
  const yPercent = Math.floor(index / 10) * (100 / 3);

  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "80 / 129",
        backgroundImage: "url(/hand_ui.png)",
        backgroundSize: "1000% 400%", // 10 cols, 4 rows
        backgroundPosition: `${xPercent}% ${yPercent}%`,
      }}
      className=" object-contain"
    />
  );
});

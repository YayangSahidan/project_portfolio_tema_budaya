import React from "react";

interface FlowerBulletProps {
  className?: string;
}

/**
 * Small 4-petal coral Patrakomala accent icon used across breadcrumbs,
 * skill items, polaroid corners, project frames, and contact rows.
 */
export function FlowerBullet({
  className = "w-3.5 h-3.5 text-coral shrink-0",
}: FlowerBulletProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9.6 8.4C8.4 5.4 6.2 3.2 4.2 4.2C2.4 5.2 4.8 8.2 8.2 9.4Z"
        fill="currentColor"
      />
      <path
        d="M10.8 8.4C12 5.2 14.4 2.8 16.2 4.2C17.8 5.4 14.8 8.4 11.4 9.6Z"
        fill="currentColor"
      />
      <path
        d="M8.6 10.6C5.4 11.6 3.2 14 4.6 15.8C6 17.4 8.6 14.6 9.8 11.4Z"
        fill="currentColor"
      />
      <path
        d="M11.2 10.6C14.2 11.4 16.6 13.8 15.2 15.8C13.8 17.6 11.2 14.4 10.2 11.4Z"
        fill="currentColor"
      />
      <circle cx="10" cy="10" r="1.9" fill="currentColor" />
    </svg>
  );
}

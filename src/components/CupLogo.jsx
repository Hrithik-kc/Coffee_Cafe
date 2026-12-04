/**
 * Shared vector Coffee Cup & Rising Steam emblem for ROAST & STEAM.
 * Used across Navbar, Footer, and the scrollytelling preloader.
 */
export default function CupLogo({ className = "h-8 w-8" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Rising twin steam wisps */}
      <path
        d="M54 45C46 33 59 22 57 10C62 20 51 32 54 45Z"
        fill="#F3C68F"
      />
      <path
        d="M57 48C56 38 69 30 67 20C72 29 61 38 57 48Z"
        fill="#D49A5A"
      />
      {/* Rim & espresso surface */}
      <path
        d="M27 56C27 51.5 41.5 49 55 49C68.5 49 80 51.5 82 55.5C74 52.5 64 51.5 55 51.5C43 51.5 32 53 27 56Z"
        fill="#F3C68F"
      />
      <ellipse cx="55" cy="57.5" rx="22" ry="4.2" fill="#8C5324" />
      {/* Cup body & sculpted shading */}
      <path
        d="M27 58C27 77 38 89 55 89C72 89 83 77 83 58C77 62 67 63.5 55 63.5C43 63.5 33 62 27 58Z"
        stroke="#F7F3EC"
        strokeWidth="2.8"
      />
      <path
        d="M55 89C72 89 83 77 83 58C77 62 69 64 62 64C62 76 54 85 45 87.5C48.2 88.5 51.5 89 55 89Z"
        fill="#F3C68F"
      />
      {/* Cup handle */}
      <path
        d="M82 62.5C92 61 97 67 94 74.5C91.5 80.8 83 83.5 76 83"
        stroke="#F3C68F"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      {/* Saucer crescent */}
      <path
        d="M15 86C15 95 34 102 58 102C84 102 104 94 104 85C104 79 95 75 83 73.5C87 77 87 82 80 86.5C71 92 48 94 33 90.5C22 88 18 83.5 19 80C16.4 81.8 15 83.8 15 86Z"
        fill="#D49A5A"
      />
    </svg>
  );
}

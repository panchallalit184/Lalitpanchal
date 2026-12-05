interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-7 h-7' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="16.5" stroke="#D85B91" strokeWidth="1.25" fill="#FFF5F8" />
      <path
        d="M18 8.5C15.5 12.2 14.5 15.8 14.5 19.2C14.5 22.3 16.1 24.5 18 25.5C19.9 24.5 21.5 22.3 21.5 19.2C21.5 15.8 20.5 12.2 18 8.5Z"
        fill="#F8C8DC"
        stroke="#D85B91"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M18 25.5C14.5 24.7 11.1 22.2 9.5 18.2C12.8 17.5 15.8 18.6 18 21.3C20.2 18.6 23.2 17.5 26.5 18.2C24.9 22.2 21.5 24.7 18 25.5Z"
        fill="#D85B91"
        fillOpacity="0.18"
        stroke="#D85B91"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="27.8" r="1.2" fill="#D85B91" />
    </svg>
  );
}

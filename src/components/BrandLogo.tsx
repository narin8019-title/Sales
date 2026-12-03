interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'w-11 h-11' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label="S&F ไก่นำโชค"
      className={`rounded-full shrink-0 select-none ${className}`}
    >
      <circle cx="50" cy="50" r="48" fill="#F8E527" stroke="#C0000D" strokeWidth="4" />
      <circle cx="50" cy="50" r="41" fill="none" stroke="#A20513" strokeWidth="1.5" strokeDasharray="3 2" />
      <text
        x="50"
        y="61"
        textAnchor="middle"
        fill="#A20513"
        fontFamily="serif"
        fontWeight="900"
        fontSize="36"
        letterSpacing="-1"
      >
        S&amp;F
      </text>
    </svg>
  );
}

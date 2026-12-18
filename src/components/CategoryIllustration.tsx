interface CategoryIllustrationProps {
  categoryId: string;
  className?: string;
}

export function TiletDivider({ className = 'w-full h-3' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 12"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="0" y1="6" x2="128" y2="6" stroke="#1B4332" strokeOpacity="0.2" strokeWidth="1" />
      <path
        d="M142 6L148 1.5L154 6L148 10.5L142 6Z"
        stroke="#A47E3B"
        strokeWidth="1.1"
        fill="#A47E3B"
        fillOpacity="0.18"
      />
      <path
        d="M154 6L160 1.5L166 6L160 10.5L154 6Z"
        stroke="#1B4332"
        strokeWidth="1.1"
        fill="#1B4332"
        fillOpacity="0.15"
      />
      <path
        d="M166 6L172 1.5L178 6L172 10.5L166 6Z"
        stroke="#A47E3B"
        strokeWidth="1.1"
        fill="#A47E3B"
        fillOpacity="0.18"
      />
      <line x1="192" y1="6" x2="320" y2="6" stroke="#1B4332" strokeOpacity="0.2" strokeWidth="1" />
    </svg>
  );
}

export function CategoryIllustration({
  categoryId,
  className = 'h-8 w-8',
}: CategoryIllustrationProps) {
  switch (categoryId) {
    case 'breakfast':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="26" r="16" fill="#FAF6EE" stroke="#1B4332" strokeWidth="1.75" />
          <circle cx="24" cy="26" r="12" stroke="#A47E3B" strokeWidth="0.9" strokeDasharray="2 2" />
          {/* Sunny egg & golden fetira */}
          <path d="M16 27C16 22 20 19 25 20C30 21 33 25 32 29C31 32 25 33 20 32C17 31 16 29 16 27Z" fill="#FFFDF7" stroke="#1B4332" strokeWidth="1.4" />
          <circle cx="25" cy="26" r="4" fill="#D99B26" />
          <path d="M18 11C18 9 20 8 20 6M24 10C24 8 26 7 26 5M30 11C30 9 32 8 32 6" stroke="#A47E3B" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'vegetables':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M10 24C10 33 16 39 24 39C32 39 38 33 38 24H10Z" fill="#FAF6EE" stroke="#1B4332" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M16 24C16 18 20 13 24 13C24 18 21 22 16 24Z" fill="#2D6A4F" fillOpacity="0.25" stroke="#1B4332" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M32 24C32 18 28 13 24 13C24 18 27 22 32 24Z" fill="#2D6A4F" fillOpacity="0.25" stroke="#1B4332" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="24" cy="20" r="4" fill="#C85A32" fillOpacity="0.8" stroke="#1B4332" strokeWidth="1.3" />
          <path d="M18 39H30" stroke="#A47E3B" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );

    case 'burgers':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M11 22C11 15 16.5 11 24 11C31.5 11 37 15 37 22H11Z" fill="#E8C688" stroke="#1B4332" strokeWidth="1.75" strokeLinejoin="round" />
          <circle cx="19" cy="16" r="1" fill="#1B4332" />
          <circle cx="24" cy="14.5" r="1" fill="#1B4332" />
          <circle cx="29" cy="16.5" r="1" fill="#1B4332" />
          <path d="M9 26C11 24.5 13 27.5 15 26C17 24.5 19 27.5 21 26C23 24.5 25 27.5 27 26C29 24.5 31 27.5 33 26C35 24.5 37 27.5 39 26" stroke="#2D6A4F" strokeWidth="1.75" strokeLinecap="round" />
          <rect x="10" y="29" width="28" height="4.5" rx="2.25" fill="#7C4A2D" stroke="#1B4332" strokeWidth="1.5" />
          <path d="M12 33.5H36V36C36 37.65 34.65 39 33 39H15C13.35 39 12 37.65 12 36V33.5Z" fill="#E8C688" stroke="#1B4332" strokeWidth="1.75" />
        </svg>
      );

    case 'fish':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M36 24C31 17 22 15 14 20L8 15V33L14 28C22 33 31 31 36 24Z"
            fill="#FAF6EE"
            stroke="#1B4332"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="29.5" cy="22.5" r="1.5" fill="#1B4332" />
          <path d="M23 19.5C21 22.5 21 25.5 23 28.5" stroke="#A47E3B" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16 24H20" stroke="#1B4332" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="38" cy="34" r="4.5" fill="#E8C688" stroke="#1B4332" strokeWidth="1.4" />
          <path d="M38 30V38M34 34H42" stroke="#1B4332" strokeWidth="1" />
        </svg>
      );

    case 'juices':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M16 14H32L29.5 40H18.5L16 14Z" fill="#FAF6EE" stroke="#1B4332" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M17.4 25H30.6L30 31.5H18L17.4 25Z" fill="#E09F3E" fillOpacity="0.6" />
          <path d="M18 31.5H30L29.5 39.2H18.5L18 31.5Z" fill="#C85A32" fillOpacity="0.55" />
          <path d="M25 14L29 6L34 7" stroke="#1B4332" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15" cy="14" r="4.5" fill="#E8C688" stroke="#1B4332" strokeWidth="1.4" />
        </svg>
      );

    case 'sandwiches':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M9 28L24 12L39 28H9Z" fill="#E8C688" stroke="#1B4332" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M10 32H38" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" />
          <path d="M10 36H38" stroke="#1B4332" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M24 8V14" stroke="#A47E3B" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="24" cy="7.5" r="2" fill="#A47E3B" />
        </svg>
      );

    case 'soups':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M9 23H39C39 32 32.5 38 24 38C15.5 38 9 32 9 23Z" fill="#FAF6EE" stroke="#1B4332" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M15 38H33" stroke="#A47E3B" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M31 23L38 14" stroke="#1B4332" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M17 17C17 14.5 19.5 14 19.5 11.5M24 16C24 13.5 26.5 13 26.5 10.5" stroke="#A47E3B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'pizza':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M24 39L10 14C19 10.5 29 10.5 38 14L24 39Z" fill="#FAF6EE" stroke="#1B4332" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M10 14C19 10.5 29 10.5 38 14" stroke="#C88A3B" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="21" cy="21" r="2.2" fill="#C85A32" fillOpacity="0.8" />
          <circle cx="27" cy="23" r="2" fill="#C85A32" fillOpacity="0.8" />
          <circle cx="24" cy="29" r="2" fill="#2D6A4F" fillOpacity="0.75" />
        </svg>
      );

    case 'baroc-special-foods':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Traditional clay Shekla pot over embers */}
          <path d="M13 22H35C35 30 30.5 35 24 35C17.5 35 13 30 13 22Z" fill="#5A3928" fillOpacity="0.85" stroke="#1B4332" strokeWidth="1.75" />
          <path d="M11 22H37" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
          <path d="M17 38H31" stroke="#A47E3B" strokeWidth="2" strokeLinecap="round" />
          <path d="M19 20C20 17 22 15 24 14M29 20C28 17 26 15 24 14" stroke="#2D6A4F" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M18 11C18 9 20 8.5 20 6.5M24 10C24 8 26 7.5 26 5.5M30 11C30 9 32 8.5 32 6.5" stroke="#C85A32" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'fasting-dishes':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Ethiopian Mesob woven injera platter */}
          <circle cx="24" cy="24" r="15" fill="#FAF6EE" stroke="#1B4332" strokeWidth="1.75" />
          <circle cx="24" cy="24" r="11.5" stroke="#A47E3B" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="24" cy="18.5" r="2.7" fill="#D99B26" />
          <circle cx="19" cy="26.5" r="2.7" fill="#2D6A4F" />
          <circle cx="29" cy="26.5" r="2.7" fill="#C85A32" />
          <circle cx="24" cy="24" r="2.2" fill="#E8C688" stroke="#1B4332" strokeWidth="1" />
        </svg>
      );

    case 'hot-beverages':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Ethiopian Jebena clay coffee pot & finjal cup */}
          <circle cx="20" cy="29" r="8.5" fill="#2B2623" stroke="#1B4332" strokeWidth="1.5" />
          <path d="M18 20.5V11L20 8L22 11V20.5" fill="#2B2623" stroke="#1B4332" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M13 24C10 24 9 29 12 31" stroke="#1B4332" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M27 25L33 19" stroke="#1B4332" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M32 32H41C41 36 39 38.5 36.5 38.5C34 38.5 32 36 32 32Z" fill="#FAF6EE" stroke="#1B4332" strokeWidth="1.5" />
          <path d="M30 40H43" stroke="#A47E3B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'soft-drinks':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M20 9H28V14L31 19V39H17V19L20 14V9Z" fill="#FAF6EE" stroke="#1B4332" strokeWidth="1.75" strokeLinejoin="round" />
          <rect x="17" y="23" width="14" height="8" fill="#1B4332" fillOpacity="0.14" />
          <path d="M19 9H29" stroke="#A47E3B" strokeWidth="2" strokeLinecap="round" />
          <circle cx="22" cy="18" r="1" fill="#A47E3B" />
          <circle cx="26" cy="20" r="1" fill="#A47E3B" />
        </svg>
      );

    case 'beer':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M15 16H31V37C31 38.65 29.65 40 28 40H18C16.35 40 15 38.65 15 37V16Z" fill="#E8B84B" fillOpacity="0.55" stroke="#1B4332" strokeWidth="1.75" />
          <path d="M31 20H35C36.65 20 38 21.35 38 23V29C38 30.65 36.65 32 35 32H31" stroke="#1B4332" strokeWidth="1.75" />
          <path d="M14 16C14 13 16.5 11 19.5 11.5C20.5 9.5 24 9 26 11C29 10.5 32 12.5 32 16H14Z" fill="#FFFDF8" stroke="#1B4332" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case 'wine':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M15 11H21V18L24 22V39H12V22L15 18V11Z" fill="#1B4332" fillOpacity="0.18" stroke="#1B4332" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M28 16H38V21C38 24.5 35.8 27 33 27C30.2 27 28 24.5 28 21V16Z" fill="#7D2434" fillOpacity="0.7" stroke="#1B4332" strokeWidth="1.6" />
          <path d="M33 27V39M29 39H37" stroke="#1B4332" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    default:
      // Whisky, Vodka, Spirits, By the Glass
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M14 16H34L31.5 39H16.5L14 16Z" fill="#FAF6EE" stroke="#1B4332" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M15.4 27H32.6L31.5 38.5H16.5L15.4 27Z" fill="#C88A3B" fillOpacity="0.45" />
          <rect x="20" y="23" width="7" height="7" rx="1.2" transform="rotate(14 23.5 26.5)" stroke="#1B4332" strokeWidth="1.2" fill="#FFFFFF" fillOpacity="0.7" />
        </svg>
      );
  }
}

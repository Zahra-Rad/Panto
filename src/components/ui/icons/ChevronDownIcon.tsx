interface ChevronDownIconProps {
  className?: string;
}

export function ChevronDownIcon({ className = 'h-4 w-4' }: ChevronDownIconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

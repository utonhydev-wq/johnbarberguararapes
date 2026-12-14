import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function WhatsAppIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12.031 2C6.508 2 2.025 6.482 2.025 12.005c0 1.763.46 3.485 1.335 5.004L2 22l5.12-1.342a9.97 9.97 0 0 0 4.911 1.294h.004c5.522 0 10.005-4.482 10.005-10.004A9.946 9.946 0 0 0 19.107 4.93 9.939 9.939 0 0 0 12.031 2Zm5.875 14.13c-.246.693-1.43 1.326-1.99 1.409-.511.076-1.158.108-1.868-.118-.431-.137-.985-.32-1.694-.626-2.98-1.287-4.926-4.294-5.075-4.492-.148-.198-1.21-1.61-1.21-3.071 0-1.461.766-2.18 1.038-2.478.272-.298.594-.372.792-.372.198 0 .396.002.569.01.183.009.428-.07.67.51.247.594.841 2.056.915 2.205.075.148.124.321.025.52-.099.198-.149.321-.297.495-.148.173-.312.387-.445.52-.149.148-.304.309-.13.606.173.297.768 1.268 1.65 2.054 1.133 1.01 2.088 1.324 2.385 1.473.297.148.47.124.644-.075.173-.198.742-.866.94-1.163.198-.297.396-.248.668-.148.272.099 1.733.817 2.03.966.297.148.495.222.569.346.074.124.074.718-.172 1.411Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.2" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.35" cy="6.65" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MapPinIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 21.25s-6.75-5.6-6.75-11a6.75 6.75 0 1 1 13.5 0c0 5.4-6.75 11-6.75 11Z" />
      <circle cx="12" cy="10.25" r="2.4" />
    </svg>
  );
}

export function GoogleStarIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="m12 3.2 2.66 5.39 5.95.87-4.3 4.2 1.01 5.92L12 16.78l-5.32 2.8 1.01-5.92-4.3-4.2 5.95-.87L12 3.2Z" />
    </svg>
  );
}

export function SunIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.75v2M12 19.25v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.75 12h2M19.25 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

export function MoonIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M20.2 14.35A8.5 8.5 0 0 1 9.65 3.8a8.5 8.5 0 1 0 10.55 10.55Z" />
    </svg>
  );
}

export function ChatBubbleIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5c-1.18 0-2.3-.27-3.3-.75L4 19.75l1.36-4.54A7.46 7.46 0 0 1 4.5 11.5 7.5 7.5 0 0 1 12 4h.5A7.5 7.5 0 0 1 20 11.5Z" />
      <path d="M8.75 10.75h6.5M8.75 13.75h4.25" />
    </svg>
  );
}

export function PlusIcon({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M8 3.25v9.5M3.25 8h9.5" />
    </svg>
  );
}

export function CloseIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function MenuIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function SearchIcon({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.8-3.8" />
    </svg>
  );
}

export function SendIcon({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M21 3 10 14" />
      <path d="m21 3-6.5 18-3.8-7.7L3 9.5 21 3Z" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M6 14 14 6M7.5 6H14v6.5" />
    </svg>
  );
}

export function CheckMarkIcon({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="m3.5 8.25 3 3 6-6.5" />
    </svg>
  );
}

/**
 * Authorial minimalist vector line-art of crossed straight razors & barber shears
 * for refined editorial framing without stock imagery.
 */
export function EditorialBarberLineArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle architectural concentric guides */}
      <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 5" opacity="0.45" />
      <circle cx="120" cy="120" r="82" stroke="currentColor" strokeWidth="0.75" opacity="0.3" />
      <line x1="120" y1="6" x2="120" y2="26" stroke="currentColor" strokeWidth="0.85" opacity="0.55" />
      <line x1="120" y1="214" x2="120" y2="234" stroke="currentColor" strokeWidth="0.85" opacity="0.55" />
      <line x1="6" y1="120" x2="26" y2="120" stroke="currentColor" strokeWidth="0.85" opacity="0.55" />
      <line x1="214" y1="120" x2="234" y2="120" stroke="currentColor" strokeWidth="0.85" opacity="0.55" />

      {/* Minimalist crossed barber shears & straight razor line-art */}
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.65">
        {/* Straight razor blade */}
        <path d="M72 64 L148 140 L141 147 L69 75 C66 72 66 67 69 64 Z" />
        {/* Straight razor handle */}
        <path d="M148 140 L174 166 C178 170 176 177 170 177 C167 177 165 176 163 174 L141 147" />
        <circle cx="145" cy="144" r="2" fill="currentColor" />

        {/* Crossed shear blade */}
        <path d="M168 64 L92 140" />
        <path d="M172 70 L98 144" />
        <circle cx="84" cy="154" r="9" />
        <circle cx="101" cy="167" r="9" />
      </g>
    </svg>
  );
}

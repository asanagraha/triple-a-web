type IconProps = {
  className?: string;
};

function baseSvgProps(className?: string) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className,
  };
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function ArrowDown({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export function CheckMark({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

export function ChevronRight({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function Shield({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M12 2l8 4v6c0 5.2-3.4 9.2-8 11-4.6-1.8-8-5.8-8-11V6l8-4z" />
    </svg>
  );
}

export function Scale({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M14 3v18M10 7h4M10 17h4" />
      <path d="M3 21h18" />
    </svg>
  );
}

export function Globe({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 4 5.6 4 9s-1.5 6.4-4 9c-2.5-2.6-4-5.6-4-9s1.5-6.4 4-9z" />
    </svg>
  );
}

export function Phone({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function Mail({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function Clock({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

export function MapPin({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function Search({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function User({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function Calendar({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

export function FileText({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

export function WhatsApp({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.13L2.3 21.7l4.7-1.23A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.13 15.06l-.3-.18-2.79.73.75-2.72-.19-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.1 3.6c-.2 0-.52.07-.8.37-.27.3-1.04 1.01-1.04 2.46s1.06 2.86 1.2 3.06c.16.2 2.05 3.13 4.97 4.39.7.3 1.24.48 1.66.61.7.22 1.34.19 1.85.12.56-.08 1.72-.7 1.97-1.38.24-.68.24-1.26.17-1.38-.07-.12-.27-.2-.56-.34-.3-.15-1.72-.85-1.99-.95-.27-.1-.46-.15-.66.15-.2.3-.76.95-.93 1.14-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.74-1.64-2.03-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.19.05-.36-.02-.5-.08-.15-.66-1.58-.9-2.16-.24-.57-.48-.49-.66-.5h-.56Z" />
    </svg>
  );
}

export {
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle2,

  ClipboardList,
  Compass,
  Download,
  FileCheck2,
  Globe2,
  Landmark,
  Layers,
  Lock,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Users,
  Video,
} from "lucide-react";

export function ChevronDown({ className }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

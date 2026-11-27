import { cva, type VariantProps } from "class-variance-authority";
import {
  ChartNoAxesCombined,
  CheckCircle2,
  Info,
  MessageCircle,
  ShieldAlert,
  Workflow,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const NOTICE_ICONS = {
  info: Info,
  message: MessageCircle,
  warning: ShieldAlert,
  workflow: Workflow,
  chart: ChartNoAxesCombined,
  success: CheckCircle2,
} as const;

const noticeVariants = cva(
  "flex rounded-xl border text-left text-[#1d1d1f] sm:gap-4",
  {
    variants: {
      variant: {
        info: "border-[#d2d2d7] bg-[#fafafa]",
        warning: "border-[#eddcb5] bg-[#fffaf0]",
        success: "border-[#c9e4d2] bg-[#f6fbf7]",
      },
      size: {
        default: "gap-3 p-5 sm:p-6",
        compact: "gap-3 rounded-lg p-4",
      },
    },
    defaultVariants: {
      variant: "info",
      size: "default",
    },
  },
);

const iconVariants = cva(
  "flex shrink-0 items-center justify-center rounded-lg",
  {
    variants: {
      variant: {
        info: "bg-[#eaf3ff] text-[#0066cc]",
        warning: "bg-[#fff0d6] text-[#926100]",
        success: "bg-[#e8f5ec] text-[#237a3d]",
      },
      size: {
        default: "h-8 w-8",
        compact: "h-7 w-7",
      },
    },
    defaultVariants: {
      variant: "info",
      size: "default",
    },
  },
);

type NoticeProps = {
  icon?: keyof typeof NOTICE_ICONS;
  title: string;
  children: ReactNode;
  className?: string;
} & VariantProps<typeof noticeVariants>;

export function Notice({
  variant = "info",
  size = "default",
  icon = "info",
  title,
  children,
  className,
}: NoticeProps) {
  const Icon = NOTICE_ICONS[icon];

  return (
    <div
      role={variant === "warning" ? "alert" : "note"}
      className={cn(noticeVariants({ variant, size }), className)}
    >
      <span className={cn(iconVariants({ variant, size }))}>
        <Icon
          className={size === "compact" ? "h-3.5 w-3.5" : "h-4 w-4"}
          aria-hidden="true"
        />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[#1d1d1f]">{title}</p>
        <div className="mt-2 text-sm leading-relaxed text-[#6e6e73]">
          {children}
        </div>
      </div>
    </div>
  );
}

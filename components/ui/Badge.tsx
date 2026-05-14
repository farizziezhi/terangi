import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  variant?: "success" | "warning" | "danger" | "info" | "default" | "accent";
  children: React.ReactNode;
  className?: string;
}

/**
 * Informational Badge — soft, transparent variants by default per design.md.
 * Functional variants (success/warning/danger) keep readable contrast for
 * accessibility-critical states.
 */
export function Badge({
  variant = "default",
  children,
  className,
}: BadgeProps) {
  const variants = {
    default: "bg-transparent text-graphite border-cloud-canvas",
    accent: "bg-amethyst text-ink border-amethyst",
    info: "bg-sky-blue/40 text-ink border-sky-blue",
    success: "bg-success/10 text-success border-success/20",
    warning: "bg-warning/10 text-warning border-warning/20",
    danger: "bg-danger/10 text-danger border-danger/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-medium rounded-badge border",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

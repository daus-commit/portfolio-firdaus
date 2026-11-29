import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Circle,
  FolderGit2,
  GitPullRequest,
  Home,
  LibraryBig,
  Mail,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { useLockBody } from "@/hooks/use-lock-body";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  id?: string;
  items: any[];
  children?: React.ReactNode;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const ICONS: Record<string, LucideIcon> = {
  "/": Home,
  "/projects": FolderGit2,
  "/casestudies": LibraryBig,
  "/experience": Briefcase,
  "/contributions": GitPullRequest,
  "/skills": Sparkles,
  "/contact": Mail,
};

const RADIUS = 118; // px; ring + 52px items fit a 320px-wide phone

export function MobileNav({ id, items, children, onClose }: MobileNavProps) {
  useLockBody();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const links = [{ title: "Home", href: "/" }, ...items];

  // Move focus into the menu when it opens.
  React.useEffect(() => {
    const first =
      containerRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
    first?.focus();
  }, []);

  // Close on Escape and keep Tab focus inside the menu.
  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    // Ignore keys from portalled children (e.g. the theme dropdown), which
    // bubble through the React tree but handle their own Escape/Tab.
    if (!containerRef.current?.contains(event.target as Node)) return;

    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key !== "Tab" || !containerRef.current) return;

    const focusable = Array.from(
      containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <motion.div
      id={id}
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      onKeyDown={handleKeyDown}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-14 bg-background/85 backdrop-blur-md md:hidden"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative h-[300px] w-[300px]">
        {/* glow + dashed ring */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/0.18),transparent_65%)]"
        />
        <motion.div
          aria-hidden
          initial={{ scale: reduceMotion ? 1 : 0.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: reduceMotion ? 1 : 0.3, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute left-1/2 top-1/2 -ml-[118px] -mt-[118px] h-[236px] w-[236px] rounded-full border-2 border-dashed border-primary/40"
        />

        <nav>
          {links.map((item, i) => {
            const angle = -Math.PI / 2 + (i * 2 * Math.PI) / links.length;
            const x = Math.round(Math.cos(angle) * RADIUS);
            const y = Math.round(Math.sin(angle) * RADIUS);
            const Icon = ICONS[item.href] ?? Circle;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <motion.div
                key={item.href}
                className="absolute left-1/2 top-1/2 -ml-[26px] -mt-[26px]"
                initial={
                  reduceMotion
                    ? { x, y, opacity: 0 }
                    : { x: 0, y: 0, scale: 0.2, opacity: 0 }
                }
                animate={{ x, y, scale: 1, opacity: 1 }}
                exit={
                  reduceMotion
                    ? { opacity: 0, transition: { duration: 0.15 } }
                    : { x: 0, y: 0, scale: 0.2, opacity: 0, transition: { duration: 0.18 } }
                }
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: reduceMotion ? 0 : i * 0.04,
                }}
              >
                <Link
                  href={item.disabled ? "#" : item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    active
                      ? "border-primary-foreground/80 bg-primary text-primary-foreground shadow-[0_0_22px_hsl(var(--primary)/0.65)]"
                      : "border-border bg-popover text-popover-foreground hover:border-primary",
                    item.disabled && "cursor-not-allowed opacity-60"
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                  <span className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium text-muted-foreground">
                    {item.title}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </nav>

        {/* center close button */}
        <motion.button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          initial={{ scale: 0, rotate: reduceMotion ? 0 : -90 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: reduceMotion ? 0 : -90, transition: { duration: 0.18 } }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="absolute left-1/2 top-1/2 -ml-8 -mt-8 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_30px_hsl(var(--primary)/0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <X className="h-7 w-7" aria-hidden />
        </motion.button>
      </div>

      {children ? <div className="flex items-center gap-3">{children}</div> : null}
    </motion.div>
  );
}

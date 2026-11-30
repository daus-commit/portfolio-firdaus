"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { Icons } from "@/components/common/icons";
import { MobileNav } from "@/components/common/mobile-nav";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface MainNavProps {
  items?: any[];
  children?: React.ReactNode;
}

// 8 droplet directions for the bubble burst
const DROPLETS = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);

// What the bubble says when hovered for too long (cycles each time)
const GRUMBLES = [
  "Stop touching me!",
  "Hey! That tickles!",
  "Personal space, please!",
  "I'm fragile, you know…",
  "Click me or leave me alone!",
];
const ANNOY_DELAY_MS = 800;

// Animation variants for the navigation items
const navItemVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 * i,
      duration: 0.5,
      ease: "easeOut" as const,
    },
  }),
};

export function MainNav({ items, children }: MainNavProps) {
  // const segment = useSelectedLayoutSegment();

  const [showMobileMenu, setShowMobileMenu] = React.useState<boolean>(false);
  const pathname = usePathname();
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);
  // Whichever burger opened the menu (header or floating bubble) gets focus back.
  const openerRef = React.useRef<HTMLButtonElement | null>(null);
  const [scrolled, setScrolled] = React.useState(false);
  const reduceMotion = useReducedMotion();
  const [popping, setPopping] = React.useState(false);
  const [popKey, setPopKey] = React.useState(0);
  const [annoyed, setAnnoyed] = React.useState(false);
  const [grumble, setGrumble] = React.useState(-1);
  const longPressed = React.useRef(false);
  const annoyTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  React.useEffect(() => {
    setShowMobileMenu(false);
  }, [pathname]);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMobileMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    openerRef.current = e.currentTarget;
    setShowMobileMenu((open) => !open);
  };

  const calmDown = () => {
    clearTimeout(annoyTimer.current);
    setAnnoyed(false);
  };

  const startAnnoyTimer = (isPress: boolean) => {
    clearTimeout(annoyTimer.current);
    annoyTimer.current = setTimeout(() => {
      longPressed.current = isPress;
      setGrumble((g) => (g + 1) % GRUMBLES.length);
      setAnnoyed(true);
    }, ANNOY_DELAY_MS);
  };

  // Mouse: annoyed by a long hover. Touch/pen have no hover, so a long press does it.
  const onBubbleEnter = (e: React.PointerEvent) =>
    e.pointerType === "mouse" && startAnnoyTimer(false);
  const onBubbleLeave = (e: React.PointerEvent) =>
    e.pointerType === "mouse" && calmDown();
  const onBubbleDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    longPressed.current = false;
    startAnnoyTimer(true);
  };
  const onBubbleUp = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    clearTimeout(annoyTimer.current);
    // Leave the message up long enough to read after the finger lifts.
    if (longPressed.current) annoyTimer.current = setTimeout(() => setAnnoyed(false), 1500);
  };

  React.useEffect(() => () => clearTimeout(annoyTimer.current), []);

  // Bubble unmounts at the top without a pointerleave; reset its mood.
  React.useEffect(() => {
    if (scrolled) return;
    clearTimeout(annoyTimer.current);
    setAnnoyed(false);
  }, [scrolled]);

  const popBubble = (e: React.MouseEvent<HTMLButtonElement>) => {
    // A long press only grumbles; it must not also burst the bubble.
    if (longPressed.current) {
      longPressed.current = false;
      return;
    }
    calmDown();
    openerRef.current = e.currentTarget;
    if (reduceMotion) return setShowMobileMenu(true);
    setPopping(true);
    setPopKey((k) => k + 1);
    // Let the burst play before the overlay covers it.
    setTimeout(() => {
      setPopping(false);
      setShowMobileMenu(true);
    }, 200);
  };

  const closeMobileMenu = React.useCallback(() => {
    setShowMobileMenu(false);
    // preventScroll: the header burger may be scrolled out of view.
    (openerRef.current ?? menuButtonRef.current)?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="flex gap-6 md:gap-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Link href="/" className="hidden items-center space-x-2 md:flex">
          <span className="text-2xl font-bold [font-family:Helvetica,Arial,sans-serif]">
            {siteConfig.authorName}
          </span>
        </Link>
      </motion.div>
      {items?.length ? (
        <nav className="hidden gap-6 md:flex items-center">
          {items?.map((item, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={navItemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href={item.disabled ? "#" : item.href}
                className={cn(
                  "flex items-center text-lg font-medium transition-colors hover:text-foreground/80 sm:text-sm",
                  pathname === item.href || pathname.startsWith(`${item.href}/`)
                    ? "text-foreground"
                    : "text-foreground/60",
                  item.disabled && "cursor-not-allowed opacity-80"
                )}
              >
                {item.title}
              </Link>
            </motion.div>
          ))}
        </nav>
      ) : null}
      <motion.button
        ref={menuButtonRef}
        type="button"
        className="flex items-center space-x-2 md:hidden"
        onClick={openMobileMenu}
        aria-expanded={showMobileMenu}
        aria-controls="mobile-nav"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {showMobileMenu ? (
          <Icons.close aria-hidden="true" />
        ) : (
          <Icons.menu aria-hidden="true" />
        )}
        <span className="font-bold">Menu</span>
      </motion.button>
      {/* Floating bubble burger once the header has scrolled away */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 380, damping: 18 }}
            className="fixed left-4 top-4 z-50 h-12 w-12"
          >
            <motion.button
              type="button"
              onClick={popBubble}
              onPointerEnter={onBubbleEnter}
              onPointerLeave={onBubbleLeave}
              onPointerDown={onBubbleDown}
              onPointerUp={onBubbleUp}
              onPointerCancel={onBubbleUp}
              onContextMenu={(e) => e.preventDefault()}
              aria-label="Open menu"
              aria-expanded={showMobileMenu}
              aria-controls="mobile-nav"
              // Popped while the menu is open; springs back when it closes.
              // Annoyed: shakes in short fits, like it's squirming away.
              animate={
                popping || showMobileMenu
                  ? { scale: 1.5, opacity: 0, x: 0, transition: { duration: 0.2, ease: "easeOut" } }
                  : annoyed && !reduceMotion
                    ? {
                        scale: 1,
                        opacity: 1,
                        x: [0, -3, 3, -2, 2, 0],
                        transition: {
                          x: { duration: 0.4, repeat: Infinity, repeatDelay: 0.5 },
                          default: { type: "spring", stiffness: 380, damping: 18 },
                        },
                      }
                    : { scale: 1, opacity: 1, x: 0, transition: { type: "spring", stiffness: 380, damping: 18 } }
              }
              className="block h-12 w-12 select-none rounded-full [-webkit-touch-callout:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {/* inner span floats so it doesn't fight the button's pop transform */}
              <motion.span
                // Scales listed so hover/tap have a resting value to return to.
                animate={{
                  scale: 1,
                  scaleX: 1,
                  scaleY: 1,
                  ...(reduceMotion ? {} : { y: [0, -4, 0] }),
                }}
                transition={{
                  default: { duration: 0.35, ease: "easeOut" },
                  y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                }}
                // Soap-bubble jiggle: squash and stretch, settle slightly bigger.
                whileHover={
                  reduceMotion
                    ? { scale: 1.06 }
                    : {
                        scaleX: [1, 1.14, 0.96, 1.08, 1.06],
                        scaleY: [1, 0.9, 1.1, 1.03, 1.06],
                        transition: { duration: 0.6, ease: "easeOut" },
                      }
                }
                whileTap={{ scale: 0.9 }}
                className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-primary/30 bg-primary/15 text-foreground shadow-[0_6px_20px_hsl(var(--primary)/0.25),inset_0_-4px_10px_hsl(var(--primary)/0.2)] backdrop-blur-md transition-[box-shadow,border-color] duration-300 hover:border-primary/60 hover:shadow-[0_8px_28px_hsl(var(--primary)/0.45),inset_0_-4px_12px_hsl(var(--primary)/0.3)]"
              >
                {/* bubble sheen */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute left-2 top-1.5 h-3 w-5 -rotate-12 rounded-full bg-white/50 blur-[1px] transition-all duration-500 group-hover:translate-x-1.5 group-hover:translate-y-0.5 group-hover:bg-white/75 motion-reduce:transition-none"
                />
                <Icons.menu aria-hidden="true" className="h-5 w-5" />
              </motion.span>
            </motion.button>

            {/* speech bubble after a long hover; decorative, so hidden from screen readers */}
            <AnimatePresence>
              {annoyed && !showMobileMenu && (
                <div aria-hidden className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2">
                  <motion.div
                    key={grumble}
                    initial={{ opacity: 0, scale: 0.6, x: -8 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.8, x: -4, transition: { duration: 0.12 } }}
                    transition={{ type: "spring", stiffness: 420, damping: 16 }}
                    className="relative origin-left whitespace-nowrap rounded-2xl border border-primary/40 bg-popover px-3 py-1.5 text-xs font-semibold text-popover-foreground shadow-lg"
                  >
                    {/* tail pointing at the bubble */}
                    <span className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-b border-l border-primary/40 bg-popover" />
                    {GRUMBLES[grumble]}
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* burst droplets, replayed on each pop via key */}
            {popKey > 0 &&
              DROPLETS.map((angle) => (
                <motion.span
                  key={`${popKey}-${angle}`}
                  aria-hidden
                  initial={{ x: 0, y: 0, scale: 1, opacity: 0.9 }}
                  animate={{
                    x: Math.cos(angle) * 34,
                    y: Math.sin(angle) * 34,
                    scale: 0.3,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="pointer-events-none absolute left-1/2 top-1/2 -ml-1 -mt-1 h-2 w-2 rounded-full border border-primary/60 bg-primary/30"
                />
              ))}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showMobileMenu && items && (
          <MobileNav id="mobile-nav" items={items} onClose={closeMobileMenu}>
            {children}
          </MobileNav>
        )}
      </AnimatePresence>
    </div>
  );
}

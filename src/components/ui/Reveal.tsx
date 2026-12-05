"use client";

import {
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

const hidden = ["opacity-0", "translate-y-4"];
const animated = ["transition-all", "duration-slow", "ease-calm"];

/**
 * Fades content up once as it scrolls into view. The server HTML is fully
 * visible; nothing changes without JavaScript, with reduced motion, or for
 * content that is already on screen.
 */
export function Reveal({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">): ReactNode {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    node.classList.add(...hidden);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.classList.add(...animated);
        node.classList.remove(...hidden);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      node.classList.remove(...hidden, ...animated);
    };
  }, []);

  return <div ref={ref} className={cn(className)} {...props} />;
}

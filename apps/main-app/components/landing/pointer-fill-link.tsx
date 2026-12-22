"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

const WORKSPACE_ZONE_PREFIXES = [
  "/dashboard",
  "/batches",
  "/attendance",
  "/students",
  "/fees",
];

function isCrossZoneHref(href: string) {
  return WORKSPACE_ZONE_PREFIXES.some(
    (prefix) => href === prefix || href.startsWith(`${prefix}/`)
  );
}

interface PointerFillLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "cobalt";
  className?: string;
}

export function PointerFillLink({
  href,
  children,
  variant = "primary",
  className = "",
}: PointerFillLinkProps) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const [isFilled, setIsFilled] = useState(false);

  const getCoords = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return "50% 50%";
    return `${Math.round(e.clientX - rect.left)}px ${Math.round(e.clientY - rect.top)}px`;
  };

  const handleEnter = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none)").matches
    ) {
      return;
    }
    const at = getCoords(e);
    setIsFilled(true);
    if (fillRef.current) {
      gsap.set(fillRef.current, { clipPath: `circle(0% at ${at})` });
      gsap.to(fillRef.current, {
        clipPath: `circle(155% at ${at})`,
        duration: 0.48,
        ease: "power3.out",
        overwrite: true,
      });
    }
  };

  const handleLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none)").matches
    ) {
      return;
    }
    const at = getCoords(e);
    setIsFilled(false);
    if (fillRef.current) {
      gsap.to(fillRef.current, {
        clipPath: `circle(0% at ${at})`,
        duration: 0.4,
        ease: "power3.out",
        overwrite: true,
      });
    }
  };

  const baseStyles =
    variant === "cobalt"
      ? "bg-[#4C6FFF] bg-gradient-to-r from-[#5B77FF] to-[#3552F2] text-white shadow-sm shadow-[#4C6FFF]/25"
      : variant === "primary"
      ? "bg-[#111315] text-white shadow-sm"
      : `bg-white border border-[#E5E9F0] ${
          isFilled ? "text-white border-[#111315]" : "text-[#111315]"
        }`;

  const inkStyles =
    variant === "cobalt"
      ? "bg-[#111315]"
      : variant === "primary"
      ? "bg-[#3552F2]"
      : "bg-[#111315]";

  const sharedClassName = `btn-fill h-11 px-6 rounded-full text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer select-none ${baseStyles} ${className}`;

  if (isCrossZoneHref(href)) {
    return (
      <a
        ref={btnRef}
        href={href}
        onPointerEnter={handleEnter}
        onPointerLeave={handleLeave}
        className={sharedClassName}
      >
        <span ref={fillRef} className={`btn-fill__ink z-0 ${inkStyles}`} aria-hidden="true" />
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </a>
    );
  }

  return (
    <Link
      ref={btnRef}
      href={href}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      className={sharedClassName}
    >
      <span ref={fillRef} className={`btn-fill__ink z-0 ${inkStyles}`} aria-hidden="true" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </Link>
  );
}

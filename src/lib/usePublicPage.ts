import { useEffect, useLayoutEffect } from "react";
import { anchorTargetId } from "@/lib/hashTarget";

/**
 * Shared behaviour for the public pages (landing and Wild Workers).
 *
 * 1. Shared links such as /#platform land on the right section. The app shell
 *    uses smooth scrolling, so a public page lands instantly and then once
 *    more after web fonts settle, unless the reader has already moved.
 * 2. Elements marked [data-reveal] inside the .px wrapper fade up when they
 *    enter the viewport. Reduced motion shows them at once.
 */
export function usePublicPage() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    const previousRestoration = window.history.scrollRestoration;
    root.style.scrollBehavior = "auto";
    window.history.scrollRestoration = "manual";

    const hash = window.location.hash;
    if (!hash) {
      window.scrollTo(0, 0);
      return () => {
        root.style.scrollBehavior = previousBehavior;
        window.history.scrollRestoration = previousRestoration;
      };
    }

    const id = anchorTargetId(hash);
    const target = () => document.getElementById(id);
    const land = () => target()?.scrollIntoView({ block: "start", behavior: "instant" });
    land();
    const landedY = window.scrollY;

    let settled = false;
    void document.fonts?.ready.then(() => {
      requestAnimationFrame(() => {
        if (settled || window.location.hash !== hash) return;
        if (Math.abs(window.scrollY - landedY) > 2) return;
        land();
      });
    });
    return () => {
      settled = true;
      root.style.scrollBehavior = previousBehavior;
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".px [data-reveal]"));
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

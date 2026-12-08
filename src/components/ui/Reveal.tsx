"use client";
import { useEffect } from "react";

/** Un seul observateur pour tous les éléments marqués data-reveal. */
export function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      // Ce qui est déjà à l'écran (ou au-dessus) ne doit pas disparaître pour réapparaître.
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
      else io.observe(el);
    });
    document.documentElement.classList.add("js");
    return () => io.disconnect();
  }, []);
  return null;
}

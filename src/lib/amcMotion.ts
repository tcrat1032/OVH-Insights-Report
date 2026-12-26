/** Scroll-in effects for the AMC page. Without JavaScript, or with reduced motion on, everything is simply visible. */
export function initAmcMotion(root: HTMLElement): () => void {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
  root.classList.add("amc-motion");
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    }),
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  items.forEach((el) => {
    const i = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
    el.style.transitionDelay = `${Math.min(i, 5) * 80}ms`;
    io.observe(el);
  });
  return () => io.disconnect();
}

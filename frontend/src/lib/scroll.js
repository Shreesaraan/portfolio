export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
};

export const onAnchor = (id) => (e) => {
  e.preventDefault();
  scrollToId(id);
  window.history.replaceState(null, "", `#${id}`);
};

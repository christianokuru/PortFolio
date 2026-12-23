// Smooth, weighted scrolling for mouse wheels and trackpads.
// Phones keep their native touch scrolling, so they never download it, and people who ask
// their system for reduced motion get normal scrolling.
export default defineNuxtPlugin((nuxtApp) => {
  const wanted =
    matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!wanted) return;

  nuxtApp.hook("app:mounted", async () => {
    const { default: Lenis } = await import("lenis");
    setLenis(new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: { offset: -80 }, autoRaf: true }));
  });
});

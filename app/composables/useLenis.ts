import type Lenis from "lenis";

// Shared handle so other components (e.g. the phone menu) can pause scrolling. Browser only.
let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

export const useLenis = () => instance;

import { ScrollSmoother } from "gsap/ScrollSmoother";

let smootherInstance: ScrollSmoother | null = null;

export const setSmoother = (instance: ScrollSmoother | null) => {
  smootherInstance = instance;
};

export const getSmoother = (): ScrollSmoother | null => {
  return smootherInstance;
};

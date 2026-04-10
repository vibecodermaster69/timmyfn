// Animation utilities following Emil Kowalski principles
import { useReducedMotion } from 'framer-motion';

// Spring configurations
export const springConfigs = {
  // Snappy for interactive elements
  snappy: { type: 'spring' as const, stiffness: 400, damping: 30 },
  // Slower ambient animations
  ambient: { type: 'spring' as const, stiffness: 120, damping: 20 },
  // Quick response
  quick: { type: 'spring' as const, stiffness: 500, damping: 35 },
  // Gentle
  gentle: { type: 'spring' as const, stiffness: 200, damping: 25 },
};

// Standard animation variants
export const fadeInScale = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.96 },
};

export const slideUp = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export const slideIn = {
  initial: { opacity: 0, x: -12 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 12 },
};

// Stagger children configuration (max 8 items staggered, then instant)
export const getStaggerContainer = (itemCount: number) => ({
  animate: {
    transition: {
      staggerChildren: itemCount <= 8 ? 0.04 : 0,
    },
  },
});

export const staggerItem = {
  initial: { opacity: 0, scale: 0.96, y: 4 },
  animate: { opacity: 1, scale: 1, y: 0 },
};

// Hover micro-interactions
export const cardHover = {
  scale: 1.01,
  transition: springConfigs.snappy,
};

export const buttonTap = {
  scale: 0.97,
};

export const iconHover = {
  rotate: 3,
  x: 2,
  transition: { duration: 0.15 },
};

// Duration constants (in seconds)
export const durations = {
  interactive: 0.15,
  pageTransition: 0.3,
  ambient: 0.6,
  chart: 0.8,
  countUp: 1,
};

// Hook to get motion-safe animations
export function useMotionSafe() {
  const shouldReduceMotion = useReducedMotion();
  
  const getVariant = <T extends object>(variant: T): T | {} => {
    return shouldReduceMotion ? {} : variant;
  };
  
  const getTransition = (transition: object) => {
    return shouldReduceMotion ? { duration: 0 } : transition;
  };
  
  return {
    shouldReduceMotion,
    getVariant,
    getTransition,
    fadeInScale: getVariant(fadeInScale),
    slideUp: getVariant(slideUp),
    slideIn: getVariant(slideIn),
    springSnappy: getTransition(springConfigs.snappy),
    springAmbient: getTransition(springConfigs.ambient),
  };
}

// Utility to create animate on mount props
export function getAnimateOnMount(shouldReduceMotion: boolean | null) {
  if (shouldReduceMotion) {
    return {
      initial: false,
      animate: { opacity: 1 },
    };
  }
  return {
    initial: 'initial',
    animate: 'animate',
    exit: 'exit',
  };
}

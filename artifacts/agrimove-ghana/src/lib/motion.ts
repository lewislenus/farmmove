const easeOutQuint = [0.22, 1, 0.36, 1] as const;

export const viewport = {
  once: true,
  amount: 0.2,
};

export const sectionStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.06,
    },
  },
};

export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 28,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: easeOutQuint,
    },
  },
};

export const fadeUpFast = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.5,
      ease: easeOutQuint,
    },
  },
};

export const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -26,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: easeOutQuint,
    },
  },
};

export const fadeRight = {
  hidden: {
    opacity: 0,
    x: 26,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: easeOutQuint,
    },
  },
};

export const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.94,
    filter: "blur(12px)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: easeOutQuint,
    },
  },
};

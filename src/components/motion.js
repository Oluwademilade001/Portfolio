export const isMobile = () => window.innerWidth <= 768;

export const fadeLeft = () => ({
  initial: {
    opacity: 0,
    x: isMobile() ? 0 : -80,
    y: isMobile() ? 60 : 0,
  },
  whileInView: {
    opacity: 1,
    x: 0,
    y: 0,
  },
});

export const fadeRight = () => ({
  initial: {
    opacity: 0,
    x: isMobile() ? 0 : 80,
    y: isMobile() ? 60 : 0,
  },
  whileInView: {
    opacity: 1,
    x: 0,
    y: 0,
  },
});

export const fadeUp = {
  initial: {
    opacity: 0,
    y: 60,
  },
  whileInView: {
    opacity: 1,
    y: 0,
  },
};
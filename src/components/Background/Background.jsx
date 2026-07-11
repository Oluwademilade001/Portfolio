import "./Background.css";
import { motion, useMotionValue, useSpring } from "framer-motion";

function Background() {
  const mouseX = useMotionValue(window.innerWidth / 2);
  const mouseY = useMotionValue(window.innerHeight / 2);

  const x = useSpring(mouseX, {
    stiffness: 50,
    damping: 20,
  });

  const y = useSpring(mouseY, {
    stiffness: 50,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX - 250);
    mouseY.set(e.clientY - 250);
  };

  return (
    <div
      className="background"
      onMouseMove={handleMouseMove}
    >
      <div className="bg-gradient"></div>

      <div className="aurora aurora-1"></div>
      <div className="aurora aurora-2"></div>

      <motion.div
        className="mouse-glow"
        style={{
          left: x,
          top: y,
        }}
      />

      <div className="grid"></div>

      <div className="noise"></div>

      <div className="vignette"></div>
    </div>
  );
}

export default Background;
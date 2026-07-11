import "./Hero.css";
import profile from "../../assets/profile.jpg";

import HeroWeb from "../HeroWeb/HeroWeb";
import { motion, useMotionValue} from "framer-motion";

function Hero() {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateYValue = (x / rect.width - 0.5) * 10;
    const rotateXValue = -(y / rect.height - 0.5) * 10;

    rotateX.set(rotateXValue);
    rotateY.set(rotateYValue);
  };

  const resetRotation = () => {
    rotateX.set(0);
    rotateY.set(0);
  };
  return (
    <section className="hero" id="hero">
      <div className="hero-container">
        {/* LEFT */}

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8}}
        >
          <p className="hero-tag">DEVELOPER • FOREX TRADER • WEB3 BUILDER</p>

          <h1 className="hero-title">
            Turning Ideas
            <br />
            Into Code.
            <br />
            <span>And Knowledge Into Growth.</span>
          </h1>

          <p className="hero-description">
            From crafting seamless web experiences to studying the forex markets
            and exploring Web3 innovation, I'm committed to building skills,
            products, and opportunities that last.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">View Projects</button>

            <button className="secondary-btn">Contact Me</button>
          </div>
        </motion.div>

        {/* RIGHT */}

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1}}
        >
          <div className="hero-visual">
            <HeroWeb />

            <div className="sparkle s1"></div>
            <div className="sparkle s2"></div>
            <div className="sparkle s3"></div>
            <div className="sparkle s4"></div>
            <div className="sparkle s5"></div>
            <div className="sparkle s6"></div>

            <motion.div
              className="profile-wrapper"
              style={{
                rotateX,
                rotateY,
                transformPerspective: 1000,
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={resetRotation}
            >
              <img src={profile} alt="Profile" />
              <div className="orbit-ring"></div>
              <div className="profile-shine"></div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;

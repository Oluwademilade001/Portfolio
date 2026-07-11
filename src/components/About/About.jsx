import "./About.css";
import aboutImage from "../../assets/about.jpg";
import { fadeRight } from "../motion";
import { fadeLeft } from "../motion";

import { motion } from "framer-motion";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* LEFT */}
        <motion.div
          className="about-left"
          {...fadeLeft()}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-image-wrapper">
            <div className="glass-shadow"></div>

            <div className="glass-back"></div>

            <div className="about-image-card">
              <div className="glass-highlight"></div>

              <img src={aboutImage} alt="About Me" />
            </div>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          {...fadeRight()}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-tag">ABOUT</p>
          <p className="about-text">
            I'm Web Dev, a developer, Web3 builder, and a trader passionate
            about creating modern digital experiences and exploring
            decentralized technologies. I enjoy building products that combine
            clean design, strong functionality, and real-world impact while
            continuously improving my skills across software engineering,
            blockchain, and financial markets.
          </p>

          <p className="about-text">
            Beyond development, I believe in continuous learning, meaningful
            collaboration, and building communities that inspire innovation.
            Every project I work on is another opportunity to solve problems,
            create value, and leave something better than I found it.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default About;

import "./Techstack.css";
import { fadeUp } from "../motion";

import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaLaravel,
  FaPhp,
} from "react-icons/fa";

import { SiMysql, SiSolidity } from "react-icons/si";

import { motion } from "framer-motion";

function Skills() {
  return (
    <section className="skills" id="techstack">
      <div className="skills-container">
        <motion.div
          className="skills-heading"
          {...fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-tag">TECH STACK</p>
        </motion.div>

        <div className="skills-grid">
          {/* Frontend */}

          <motion.div
            className="skill-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="skill-label frontend">Frontend</div>

            <ul>
              <li>
                <FaHtml5 /> HTML5
              </li>

              <li>
                <FaCss3Alt /> CSS3
              </li>

              <li>
                <FaJs /> JavaScript
              </li>

              <li>
                <FaReact /> React
              </li>
            </ul>
          </motion.div>

          {/* Backend */}

          <motion.div
            className="skill-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
          >
            <div className="skill-label backend">Backend</div>

            <ul>
              <li>
                <FaLaravel /> Laravel
              </li>

              <li>
                <FaPhp /> PHP
              </li>

              <li>
                <SiMysql /> MySQL
              </li>
            </ul>
          </motion.div>

          {/* Exploring */}

          <motion.div
            className="skill-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="skill-label exploring">Exploring</div>

            <ul>
              <li>
                <SiSolidity /> Solidity
              </li>

              <li>📜 Smart Contracts</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Skills;

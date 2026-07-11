import "./Contact.css";

import { FaXTwitter, FaTelegram, FaGithub, FaDiscord } from "react-icons/fa6";
import { fadeUp } from "../motion";

import { motion } from "framer-motion";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <motion.div
          className="contact-heading"
          {...fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-tag">CONTACT</p>

          <h2 className="contact-title">Let's Build Something Together</h2>

          <p className="contact-text">
            Whether you're looking for a developer, collaborating on a Web3
            project, or simply want to connect, I'm always open to meaningful
            conversations and exciting opportunities.
          </p>
        </motion.div>

        {/* Socials */}
        <motion.div
          className="social-grid"
          {...fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <a href="https://x.com/web_dev001" className="social-card">
            <FaXTwitter />
            <span>X</span>
          </a>

          <a href="https://t.me/web001dev" className="social-card">
            <FaTelegram />
            <span>Telegram</span>
          </a>

          <a href="https://github.com/WebDev001-web" className="social-card">
            <FaGithub />
            <span>GitHub</span>
          </a>

          <a href="https://discord.com/users/1218376483739930746" className="social-card">
            <FaDiscord />
            <span>Discord</span>
          </a>
        </motion.div>

        <div className="contact-divider"></div>

        <div className="contact-footer">
          <p>Designed and built by Web Dev🕸️</p>

          <span>© 2026 • All Rights Reserved</span>
        </div>
      </div>
    </section>
  );
}

export default Contact;

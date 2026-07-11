import "./ForexJourney.css";
import forexImage from "../../assets/Forex Journey.jpg";

import { fadeLeft } from "../motion";
import { fadeRight } from "../motion";

import { motion } from "framer-motion";

function ForexJourney() {
  return (
    <section className="forex" id="forex">
      <div className="forex-container">
        {/* Left */}

        <motion.div
          className="forex-left"
          {...fadeLeft()}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-tag">FOREX</p>

          <h2 className="forex-title">My Journey</h2>

          <p className="forex-text">
            It all began in November 2025 with one goal to achieve financial
            freedom. I entered the markets with ambition, and along the way
            experienced both rewarding highs and difficult setbacks that
            strengthened my discipline, patience, and commitment to becoming a
            better trader.
          </p>

          <p className="forex-text">
            One of the toughest moments came when I blew my live trading
            account, leaving me in debt. It was a challenging period that forced
            me to rethink my approach, improve my risk management, and develop
            the mental resilience required to succeed in trading. Rather than
            giving up, I took responsibility, worked my way out of debt, and
            used every setback as an opportunity to learn and grow.
          </p>

          <p className="forex-text">
            Today, I'm in a much stronger position continuously exploring the
            financial markets, refining my strategies, and connecting with
            influential traders. Every challenge has shaped the trader I'm
            becoming, and I'm committed to continuous learning, consistency, and
            long-term success.
          </p>

          <h3 className="pair-heading">Pairs I Trade</h3>

          <div className="pair-list">
            <div className="pair-pill">
              <span>XAUUSD</span>
            </div>

            <div className="pair-pill">
              <span>USDCHF</span>
            </div>

            <div className="pair-pill">
              <span>BTCUSD</span>
            </div>

            <div className="pair-pill">
              <span>VIX</span>
            </div>

            <div className="pair-pill">
              <span>STEP INDEX</span>
            </div>
          </div>
        </motion.div>

        {/* Right */}

        <motion.div
          className="forex-right"
          {...fadeRight()}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="forex-image-wrapper">
            <div className="forex-glow"></div>

            <div className="forex-back-card"></div>

            <div className="forex-image-card">
              <div className="forex-light"></div>

              <img src={forexImage} alt="Forex Journey" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ForexJourney;

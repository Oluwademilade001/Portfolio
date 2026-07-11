import "./Navbar.css";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { HiOutlineX } from "react-icons/hi";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", id: "hero" },
    { name: "About", id: "about" },
    { name: "Tech Stack", id: "techstack" },
    { name: "Projects", id: "project" },
    { name: "Forex Journey", id: "forex" },
    { name: "Contact", id: "contact" },
  ];
  return (
    <>
      {/* Navbar */}
      <motion.header
        className={`navbar ${scrolled ? "scrolled" : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.5,
        }}
      >
        <div className="nav-container">
          <div className="logo">
            Web Dev<span>🕸️</span>
          </div>

          {/* Desktop Navigation */}
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.name}</a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button className="menu-btn" onClick={() => setMenuOpen(true)}>
            <RxHamburgerMenu />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              className="mobile-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: 0.35,
                ease: "easeInOut",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-btn" onClick={() => setMenuOpen(false)}>
                <HiOutlineX />
              </button>

              <ul>
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>

              <p className="mobile-footer">
                Developer • Forex Trader • Web3 Builder
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;

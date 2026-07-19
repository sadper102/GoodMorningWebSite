"use client";

import React, { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""} glass`}>
      <div className={styles.container}>
        {/* Styled Storefront Logo */}
        <div className={styles.logoWrapper} onClick={() => scrollToSection("hero")}>
          <div className={styles.storeLogo}>
            <div className={styles.logoSun}></div>
            <span className={styles.logoText}>Good Morning</span>
          </div>
          <span className={styles.logoPhone}>☎ 065-098-9542</span>
        </div>

        {/* Desktop Links */}
        <div className={styles.navLinks}>
          <button onClick={() => scrollToSection("story")} className={styles.link}>เรื่องราว</button>
          <button onClick={() => scrollToSection("menu")} className={styles.link}>เมนูแนะนำ</button>
          <button onClick={() => scrollToSection("gallery")} className={styles.link}>แกลเลอรี</button>
          <button onClick={() => scrollToSection("reviews")} className={styles.link}>รีวิวลูกค้า</button>
          <button onClick={() => scrollToSection("faq")} className={styles.link}>คำถามที่พบบ่อย</button>
          <button onClick={() => scrollToSection("contact")} className={styles.link}>ติดต่อเรา</button>
        </div>

        <div className={styles.actions}>
          {/* Mobile Menu Toggle */}
          <button 
            className={`${styles.burger} ${mobileMenuOpen ? styles.burgerActive : ""}`} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Links Panel */}
      <div className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.mobileMenuOpen : ""} glass`}>
        <button onClick={() => scrollToSection("story")} className={styles.mobileLink}>เรื่องราว</button>
        <button onClick={() => scrollToSection("menu")} className={styles.mobileLink}>เมนูแนะนำ</button>
        <button onClick={() => scrollToSection("gallery")} className={styles.mobileLink}>แกลเลอรี</button>
        <button onClick={() => scrollToSection("reviews")} className={styles.mobileLink}>รีวิวลูกค้า</button>
        <button onClick={() => scrollToSection("faq")} className={styles.mobileLink}>คำถามที่พบบ่อย</button>
        <button onClick={() => scrollToSection("contact")} className={styles.mobileLink}>ติดต่อเรา</button>
      </div>
    </nav>
  );
}

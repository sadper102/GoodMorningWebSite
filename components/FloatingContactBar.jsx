"use client";

import React from "react";
import styles from "./FloatingContactBar.module.css";

export default function FloatingContactBar() {
  return (
    <div className={styles.floatingBar}>
      <a href="tel:0650989542" className={`${styles.actionBtn} ${styles.callBtn}`}>
        <span className={styles.icon}>📞</span>
        <span>โทรสั่งอาหาร</span>
      </a>

      <a 
        href="https://food.grab.com" 
        target="_blank" 
        rel="noreferrer" 
        className={`${styles.actionBtn} ${styles.grabBtn}`}
      >
        <span className={styles.icon}>🛵</span>
        <span>GrabFood</span>
      </a>

      <a 
        href="https://line.me" 
        target="_blank" 
        rel="noreferrer" 
        className={`${styles.actionBtn} ${styles.linemanBtn}`}
      >
        <span className={styles.icon}>🟢</span>
        <span>LINE MAN</span>
      </a>
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import styles from "./StoreStatusBadge.module.css";

export default function StoreStatusBadge() {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const checkStatus = () => {
      // Check Thailand Local Time (UTC+7)
      const now = new Date();
      const utcHours = now.getUTCHours();
      const thaiHours = (utcHours + 7) % 24;

      // Operating hours: 07:00 - 16:00
      if (thaiHours >= 7 && thaiHours < 16) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Recheck every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`${styles.badge} ${isOpen ? styles.openBadge : styles.closedBadge}`}>
      <span className={styles.dot}>{isOpen ? "🟢" : "🔴"}</span>
      <span>{isOpen ? "เปิดให้บริการอยู่ตอนนี้ (07:00 - 16:00 น.)" : "ร้านปิดแล้วขณะนี้ (เปิดให้บริการ 07:00 น.)"}</span>
    </div>
  );
}

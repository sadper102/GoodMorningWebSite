"use client";

import React, { useState } from "react";
import styles from "./FaqSection.module.css";

const FAQS = [
  {
    id: 1,
    question: "ร้าน Good Morning By Aom ตั้งอยู่ที่ไหน และจอดรถได้ที่ไหนบ้าง?",
    answer: "ร้านตั้งอยู่ริมถนนฉลองกรุง แขวงลำปลาทิว เขตลาดกระบัง กรุงเทพมหานคร (ใกล้กับสถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง - สจล.) สามารถนำรถยนต์มาจอดได้ริมถนนใหญ่หน้าร้าน หรือเข้าจอดในจุดจอดรถใกล้เคียงได้สะดวกครับ"
  },
  {
    id: 2,
    question: "ร้านเปิด-ปิดกี่โมง และหยุดวันไหนบ้าง?",
    answer: "ร้านเปิดให้บริการทุกวัน ตั้งแต่เวลา 07:00 น. ถึง 16:00 น. ไม่มีวันหยุดประจำสัปดาห์ครับ เพื่อเสิร์ฟอาหารเช้าร้อนๆ และอาหารจานเดียวมื้อกลางวันและบ่ายให้แก่ลูกค้าทุกท่าน"
  },
  {
    id: 3,
    question: "มีบริการเดลิเวอรี่สั่งไปส่งที่บ้านผ่านแอปพลิเคชันใดบ้าง?",
    answer: "ลูกค้าสามารถสั่งอาหารของร้าน Good Morning ไปส่งตรงถึงบ้านได้ผ่านแอปพลิเคชัน GrabFood, LINE MAN และ ShopeeFood โดยค้นหาชื่อร้าน 'Good Morning By Aom' ได้ทันทีครับ"
  },
  {
    id: 4,
    question: "เมนูเด่นซิกเนเจอร์ที่ไม่ควรพลาดเมื่อมาที่ร้านมีอะไรบ้าง?",
    answer: "เมนูซิกเนเจอร์อันดับหนึ่งคือ 'ข้าวคลุกกะปิสูตรเสวย' ที่ให้เครื่องเคียงล้นจาน, 'ราดหน้าฮ่องเต้ทะเลก้ามปูอ่อน' นำเสนอเส้นเหนียวนุ่มและน้ำราดหน้าเข้มข้น และ 'ข้าวกะเพราถาดรวมมิตร' รสเด็ดจัดจ้านคั่วแห้งๆ ครับ"
  },
  {
    id: 5,
    question: "มีช่องทางการติดต่อร้านโดยตรงหรือจองจานอาหารไว้ล่วงหน้าได้อย่างไร?",
    answer: "ลูกค้าสามารถโทรติดต่อสอบถามเส้นทางหรือโทรสั่งอาหารจองไว้ล่วงหน้าได้ที่เบอร์โทรศัพท์ 065-098-9542 หรือแอดไลน์ของทางร้านได้ที่ไอดี Line: @goodmorningstore ครับ"
  }
];

export default function FaqSection() {
  const [openId, setOpenId] = useState(null);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className={`${styles.faqSection} section-padding`}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.subtitle}>FAQ</span>
          <h2 className={styles.title}>คำถามที่พบบ่อย (FAQ)</h2>
          <div className={styles.divider}></div>
          <p className={styles.desc}>
            รวบรวมข้อสงสัยเบื้องต้นเกี่ยวกับตำแหน่งที่ตั้ง เวลาเปิดให้บริการ และเมนูอาหารแนะนำของร้านกู๊ดมอร์นิ่ง
          </p>
        </div>

        <div className={styles.accordion}>
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id} 
                className={`${styles.accordionItem} ${isOpen ? styles.activeItem : ""}`}
              >
                <button 
                  className={styles.questionBtn} 
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.questionText}>{faq.question}</span>
                  <span className={styles.toggleIcon}>{isOpen ? "−" : "+"}</span>
                </button>
                <div 
                  className={styles.answerWrapper}
                  style={{ maxHeight: isOpen ? "200px" : "0" }}
                >
                  <div className={styles.answerContent}>
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

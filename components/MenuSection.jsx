"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "./MenuSection.module.css";

const MENU_ITEMS = [
  // SIGNATURES
  {
    id: "khao-khluk-kapi",
    name: "ข้าวคลุกกะปิเสวยเครื่องเคียงล้น",
    category: "signature",
    price: 79,
    description: "ข้าวหอมมะลิคลุกกะปิหอมๆ แท้จากระนอง เสิร์ฟพร้อมหมูหวานสูตรเด็ด ไข่เจียวหั่นฝอย กุนเชียงทอด มะม่วงน้ำดอกไม้ซอย หอมแดง แตงกวา และพริกขี้หนูสวน",
    tag: "แนะนำต้องลอง",
    image: "/images/khao-khluk-kapi.jpg"
  },
  {
    id: "rad-na-hongte",
    name: "ราดหน้าฮ่องเต้ทะเลก้ามปูอ่อน",
    category: "signature",
    price: 120,
    description: "ราดหน้ายอดผักฮ่องเต้ เส้นใหญ่ผัดไฟแรงหอมกลิ่นกระทะ น้ำราดหน้ารสชาติเข้มข้นกลมกล่อม เสิร์ฟพร้อมกุ้งสด หมึกชิ้นโต และก้ามปูม้าอ่อนรสหวาน",
    tag: "เมนูขึ้นชื่อ",
    image: "/images/rad-na.jpg"
  },
  {
    id: "namphrik-plathu",
    name: "ชุดน้ำพริกปลาทูแม่กลอง & ผักเคียง",
    category: "signature",
    price: 99,
    description: "น้ำพริกกะปิรสจัดจ้านหอมมะนาวแป้น แท้ตำสดๆ คู่อัญชัน เสิร์ฟพร้อมปลาทูแม่กลองทอดตัวโตเนื้อแน่น ผักสดลวก และผักทอดชุบไข่ชื่นใจ",
    tag: "ชุดสุดคุ้ม",
    image: "/images/namphrik-plathu.jpg"
  },
  // SINGLE DISHES
  {
    id: "kaprao-tad",
    name: "ข้าวกะเพราถาดรวมมิตรไข่ดาว",
    category: "single-dish",
    price: 89,
    description: "กะเพราผัดแห้งๆ รสจัดจ้าน เผ็ดร้อนด้วยพริกแห้งและพริกขี้หนู ใส่ทั้งหมูสับ หมูกรอบ และปลาหมึก เสิร์ฟบนถาดพร้อมข้าวสวยร้อนๆ และไข่ดาวเยิ้มๆ",
    tag: "แซ่บจัดจ้าน",
    image: "/images/kaprao-tad.jpg"
  },
  {
    id: "pad-thai-goong",
    name: "ผัดไทยกุ้งสดเส้นจันท์เหนียวนุ่ม",
    category: "single-dish",
    price: 85,
    description: "ผัดไทยเส้นจันท์เหนียวนุ่ม ผัดเคลือบด้วยซอสมะขามเปียกสูตรโบราณ รสเปรี้ยวหวานกลมกล่อม เสิร์ฟคู่กับกุ้งแม่น้ำสดตัวโตและผักเคียงครบครัน",
    tag: "ต่างชาติชอบ",
    image: "/images/pad-thai.jpg"
  },
  // SHARING
  {
    id: "moo-ping",
    name: "หมูปิ้งโบราณสูตรกะทิสด (5 ไม้)",
    category: "sharing",
    price: 60,
    description: "เนื้อหมูหมักนุ่มละมุน ย่างด้วยเตาถ่านหอมกรุ่น ชุ่มฉ่ำด้วยหัวกะทิสดแท้ รสชาติหวานเค็มกำลังดี เสิร์ฟพร้อมน้ำจิ้มแจ่วมะขามเปียกรสเด็ด",
    tag: "ทานเล่นสุดฟิน",
    image: "/images/moo-ping.jpg"
  },
  {
    id: "kai-jeaw-poo",
    name: "ไข่เจียวเนื้อปูม้าฟูหนานุ่ม",
    category: "sharing",
    price: 120,
    description: "ไข่เจียวเจียวร้อนๆ ฟูกรอบนอกนุ่มใน อัดแน่นด้วยเนื้อปูม้าแกะสดๆ รสชาติหวานมัน เสิร์ฟคู่กับซอสพริกศรีราชาสูตรดั้งเดิม",
    tag: "กับข้าวยอดนิยม",
    image: "/images/kai-jeaw.jpg"
  },
  // DRINKS
  {
    id: "cha-thai",
    name: "ชาไทยเย็นสูตรโบราณเข้มข้น",
    category: "drinks",
    price: 45,
    description: "ชาไทยคั่วบดละเอียดสูตรดั้งเดิม ต้มดึงกลิ่นชาหอมเข้มข้น ชงสดแก้วต่อแก้ว หวานมันกลมกล่อม ท็อปด้วยนมข้นจืดเนื้อละมุน",
    tag: "ชื่นใจยามเช้า",
    image: "/images/cha-thai.jpg"
  },
  {
    id: "nam-lamyai",
    name: "น้ำลำไยสดเนื้อล้นสีทอง",
    category: "drinks",
    price: 50,
    description: "น้ำลำไยต้มสูตรโบราณ หวานธรรมชาติหอมใบเตยอ่อนๆ อัดแน่นด้วยเนื้อลำไยคว้านเม็ดสีทองคำคัดพิเศษ เคี้ยวหนึบกรอบหวานฉ่ำสะใจ",
    tag: "ดับร้อนได้ดี",
    image: "/images/nam-lamyai.jpg"
  }
];

const CATEGORIES = [
  { id: "all", label: "ทั้งหมด" },
  { id: "signature", label: "เมนูแนะนำ" },
  { id: "single-dish", label: "อาหารจานเดียว" },
  { id: "sharing", label: "กับข้าว / ทานเล่น" },
  { id: "drinks", label: "เครื่องดื่มเย็น" }
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [animating, setAnimating] = useState(false);

  const handleCategoryChange = (catId) => {
    if (catId === activeCategory) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveCategory(catId);
      setAnimating(false);
    }, 250);
  };

  const filteredItems = activeCategory === "all" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="section-padding">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.subtitle}>Our Specials</span>
          <h2 className={styles.title}>เมนูแนะนำ ประจำร้าน กู๊ดมอร์นิ่ง</h2>
          <div className={styles.divider}></div>
          <p className={styles.desc}>
            คัดสรรวัตถุดิบสดใหม่ ปรุงรสตามสูตรดั้งเดิมจานต่อจาน พร้อมเสิร์ฟความอร่อยร้อนๆ ส่งตรงจากครัวถึงโต๊ะคุณ
          </p>
        </div>

        {/* Category Tabs */}
        <div className={styles.tabContainer}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`${styles.tab} ${activeCategory === cat.id ? styles.activeTab : ""}`}
              onClick={() => handleCategoryChange(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className={`${styles.menuGrid} ${animating ? styles.fade : ""}`}>
          {filteredItems.map((item) => (
            <div key={item.id} className={`${styles.card} glass`}>
              <div className={styles.imageWrapper}>
                {item.tag && <span className={styles.tag}>{item.tag}</span>}
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className={styles.image}
                  priority={item.id === "khao-khluk-kapi" || item.id === "rad-na-hongte"}
                />
              </div>
              <div className={styles.content}>
                <div className={styles.nameRow}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <span className={styles.price}>{item.price} ฿</span>
                </div>
                <p className={styles.itemDesc}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

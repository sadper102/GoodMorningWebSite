"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "./Gallery.module.css";

const GALLERY_IMAGES = [
  { id: 1, src: "/images/khao-khluk-kapi.jpg", alt: "ข้าวคลุกกะปิเสวยเครื่องแน่น", title: "ข้าวคลุกกะปิเสวย" },
  { id: 2, src: "/images/rad-na.jpg", alt: "ราดหน้าฮ่องเต้ทะเลก้ามปูอ่อน", title: "ราดหน้าฮ่องเต้ทะเล" },
  { id: 3, src: "/images/namphrik-plathu.jpg", alt: "ชุดน้ำพริกปลาทูแม่กลอง", title: "ชุดน้ำพริกปลาทูแม่กลอง" },
  { id: 4, src: "/images/kaprao-tad.jpg", alt: "ข้าวกะเพราถาดรวมมิตร", title: "ข้าวกะเพราถาดรวมมิตร" },
  { id: 5, src: "/images/pad-thai.jpg", alt: "ผัดไทยกุ้งสดเส้นจันท์", title: "ผัดไทยกุ้งสดเส้นจันท์" },
  { id: 6, src: "/images/hero-storefront.jpg", alt: "บรรยากาศหน้าร้าน กู๊ดมอร์นิ่ง", title: "หน้าร้านกู๊ดมอร์นิ่ง" }
];

export default function Gallery() {
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const openLightbox = (index) => {
    setActiveImageIndex(index);
    document.body.style.overflow = "hidden"; // Prevent scrolling
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
    document.body.style.overflow = "auto"; // Re-enable scrolling
  };

  const showPrev = (e) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
  };

  const showNext = (e) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className={`${styles.gallerySection} section-padding`}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.subtitle}>Gallery</span>
          <h2 className={styles.title}>ภาพความอร่อย & บรรยากาศร้าน</h2>
          <div className={styles.divider}></div>
          <p className={styles.desc}>
            ชมภาพอาหารปรุงร้อนสีสันน่าทานและบรรยากาศอันอบอุ่นของร้านกู๊ดมอร์นิ่ง
          </p>
        </div>

        {/* Responsive Grid */}
        <div className={styles.grid}>
          {GALLERY_IMAGES.map((img, index) => (
            <div 
              key={img.id} 
              className={styles.gridItem} 
              onClick={() => openLightbox(index)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={styles.image}
              />
              <div className={styles.overlay}>
                <span className={styles.searchIcon}>🔍</span>
                <span className={styles.imgTitle}>{img.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImageIndex !== null && (
        <div className={styles.lightbox} onClick={closeLightbox}>
          <button className={styles.closeBtn} onClick={closeLightbox} aria-label="Close lightbox">✕</button>
          
          <button className={`${styles.navBtn} ${styles.prevBtn}`} onClick={showPrev} aria-label="Previous photo">
            ‹
          </button>
          
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.lightboxImageWrapper}>
              <Image
                src={GALLERY_IMAGES[activeImageIndex].src}
                alt={GALLERY_IMAGES[activeImageIndex].alt}
                fill
                sizes="90vw"
                className={styles.lightboxImage}
              />
            </div>
            <p className={styles.lightboxCaption}>
              {GALLERY_IMAGES[activeImageIndex].alt}
            </p>
          </div>
          
          <button className={`${styles.navBtn} ${styles.nextBtn}`} onClick={showNext} aria-label="Next photo">
            ›
          </button>
        </div>
      )}
    </section>
  );
}

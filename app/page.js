"use client";

import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import MenuSection from "@/components/MenuSection";
import Gallery from "@/components/Gallery";
import FaqSection from "@/components/FaqSection";
import StoreStatusBadge from "@/components/StoreStatusBadge";
import FloatingContactBar from "@/components/FloatingContactBar";
import styles from "./page.module.css";

const REVIEWS = [
  {
    id: 1,
    name: "คุณเมย์ รัตนากร",
    rating: 5,
    text: "ข้าวคลุกกะปิอร่อยมากก! เครื่องเคียงล้นจาน มะม่วงซอยเปรี้ยวหวานเข้ากับกะปิหอมๆ ส่วนราดหน้าฮ่องเต้ทะเลก็ยอดเยี่ยม น้ำราดเหนียวข้นกลมกล่อม ก้ามปูอ่อนทานง่ายมาก แนะนำเลย!",
    avatar: "👩‍💼"
  },
  {
    id: 2,
    name: "คุณเอกชัย วิวัฒน์",
    rating: 5,
    text: "รสชาติกะเพราคั่วพริกแห้งของที่นี่เผ็ดร้อนสะใจถึงเครื่องกะเพราแท้ๆ เลยครับ ตัวร้านสะอาดและตกแต่งด้วยโทนเหลืองน้ำเงินสะดุดตาดีมากครับ พนักงานบริการเป็นกันเองและรวดเร็ว",
    avatar: "👨‍💻"
  },
  {
    id: 3,
    name: "คุณกิ๊ฟ ณิชาภา",
    rating: 5,
    text: "ชุดน้ำพริกปลาทูแม่กลองเสิร์ฟมาสวยงามมาก ปลาทูทอดกรอบเนื้อแน่น น้ำพริกกะปิตำสดๆ รสจัดจ้าน ทานคู่กับชาไทยเย็นโบราณหวานมันกำลังดี ประทับใจความเป็นโฮมเมดทุกจานเลยค่ะ",
    avatar: "👩‍🎨"
  }
];

export default function Home() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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

  // Structured Data for SEO
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Good Morning By Aom (กู๊ดมอร์นิ่ง)",
    "image": "/images/hero-storefront.jpg",
    "@id": "https://good-morning-website.vercel.app/#restaurant",
    "url": "https://good-morning-website.vercel.app",
    "telephone": "065-098-9542",
    "priceRange": "$$",
    "menu": "https://good-morning-website.vercel.app/#menu",
    "servesCuisine": "Thai",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "ถนนฉลองกรุง แขวงลำปลาทิว",
      "addressLocality": "เขตลาดกระบัง",
      "addressRegion": "กรุงเทพมหานคร",
      "postalCode": "10520",
      "addressCountry": "TH"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 13.8189538,
      "longitude": 100.7389679
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
      ],
      "opens": "07:00",
      "closes": "16:00"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "ร้าน Good Morning By Aom ตั้งอยู่ที่ไหน และจอดรถได้ที่ไหนบ้าง?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "ร้านตั้งอยู่ริมถนนฉลองกรุง แขวงลำปลาทิว เขตลาดกระบัง กรุงเทพมหานคร (ใกล้กับสถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง - สจล.) สามารถนำรถยนต์มาจอดได้ริมถนนใหญ่หน้าร้าน หรือเข้าจอดในจุดจอดรถใกล้เคียงได้สะดวกครับ"
        }
      },
      {
        "@type": "Question",
        "name": "ร้านเปิด-ปิดกี่โมง และหยุดวันไหนบ้าง?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "ร้านเปิดให้บริการทุกวัน ตั้งแต่เวลา 07:00 น. ถึง 16:00 น. ไม่มีวันหยุดประจำสัปดาห์ครับ เพื่อเสิร์ฟอาหารเช้าร้อนๆ และอาหารจานเดียวมื้อกลางวันและบ่ายให้แก่ลูกค้าทุกท่าน"
        }
      },
      {
        "@type": "Question",
        "name": "มีบริการเดลิเวอรี่สั่งไปส่งที่บ้านผ่านแอปพลิเคชันใดบ้าง?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "ลูกค้าสามารถสั่งอาหารของร้าน Good Morning ไปส่งตรงถึงบ้านได้ผ่านแอปพลิเคชัน GrabFood, LINE MAN และ ShopeeFood โดยค้นหาชื่อร้าน 'Good Morning By Aom' ได้ทันทีครับ"
        }
      }
    ]
  };

  return (
    <>
      {/* Schema Markup for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Navbar />
      
      <main className={styles.main}>
        {/* HERO SECTION */}
        <section id="hero" className={styles.hero}>
          <div className={`${styles.heroContainer} container`}>
            <div className={styles.heroTextCol}>
              <div style={{ marginBottom: "16px" }}>
                <StoreStatusBadge />
              </div>
              <span className={styles.heroTagline}>กู๊ดมอร์นิ่ง (Good Morning)</span>
              <h1 className={styles.heroTitle}>
                อร่อยปรุงร้อนสดใหม่ <br />
                <span>อาหารไทยจานเดียวรสเลิศ</span>
              </h1>
              <p className={styles.heroDesc}>
                เสิร์ฟความอบอุ่นในทุกคำด้วยเมนูเด็ดอย่างข้าวคลุกกะปิเสวยเครื่องแน่นล้นจาน, ราดหน้าฮ่องเต้ทะเลก้ามปูอ่อน และกะเพราคั่วพริกแห้งรสจัดจ้าน ปรุงสดร้อนๆ จานต่อจานด้วยหัวใจ
              </p>
              <div className={styles.heroActions}>
                <button 
                  className={styles.primaryBtn}
                  onClick={() => scrollToSection("menu")}
                >
                  ดูเมนูอร่อย
                </button>
                <button 
                  className={styles.secondaryBtn}
                  onClick={() => scrollToSection("contact")}
                >
                  ติดต่อเรา
                </button>
              </div>
            </div>
            
            <div className={styles.heroImageCol}>
              <div className={styles.heroImgFrame}>
                <Image
                  src="/images/hero-storefront.jpg"
                  alt="ร้านอาหาร Good Morning By Aom บรรยากาศหน้าร้านสีเหลืองน้ำเงินเด่นชัด"
                  width={600}
                  height={500}
                  priority
                  className={styles.heroImg}
                />
              </div>
              <div className={styles.heroBadgeFloating}>
                <span className={styles.floatingEmoji}>☀️</span>
                <div className={styles.floatingBadgeText}>
                  <h4>อิ่มอร่อย ปลอดภัย</h4>
                  <p>โทรสั่งกลับบ้าน: 065-098-9542</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* POPULAR MENU (Menu Showcase) */}
        <MenuSection />

        {/* ABOUT/STORY SECTION */}
        <section id="story" className={`${styles.storySection} section-padding`}>
          <div className={`${styles.storyContainer} container`}>
            <div className={styles.storyImageCol}>
              <div className={styles.storyImgWrapper} style={{ borderColor: "var(--color-yellow)" }}>
                <Image
                  src="/images/khao-khluk-kapi.jpg"
                  alt="ข้าวคลุกกะปิเสวยเครื่องเคียงล้นจาน ฝีมือประณีตสูตรโบราณ"
                  width={500}
                  height={600}
                  className={styles.storyImg}
                  loading="lazy"
                />
              </div>
              <div className={styles.storyBadge} style={{ backgroundColor: "var(--color-accent)", borderColor: "var(--color-yellow)" }}>
                <span className={styles.badgeNumber} style={{ color: "var(--color-yellow)" }}>100%</span>
                <span className={styles.badgeText}>ปรุงสดใหม่ทุกจาน</span>
              </div>
            </div>

            <div className={styles.storyTextCol}>
              <span className={styles.sectionSubtitle}>Our Story</span>
              <h2 className={styles.sectionTitle}>เสน่ห์อาหารจานเดียว รสฝีมือดั้งเดิม</h2>
              <div className={styles.sectionDivider} style={{ backgroundColor: "var(--color-yellow)" }}></div>
              
              <p className={styles.storyParagraph}>
                ที่ร้าน <strong>กู๊ดมอร์นิ่ง (Good Morning)</strong> เรายินดีต้อนรับลูกค้าทุกท่านด้วยอาหารจานเดียวสไตล์ไทยแท้ที่รสชาติคุ้นลิ้น สะอาด และคุ้มค่า ร้านสีเหลือง-น้ำเงินสดใสของเราเป็นจุดเริ่มต้นวันใหม่ที่ดีเยี่ยมของครอบครัวและคนทำงานย่านนี้
              </p>
              
              <p className={styles.storyParagraph}>
                ทุกๆ จาน ไม่ว่าจะเป็น <strong>ข้าวคลุกกะปิเสวย</strong> ที่คัดกะปิอย่างดีคลุกข้าวหอมเรียงเม็ดสวยงาม หรือ <strong>ราดหน้าฮ่องเต้</strong> ที่ใช้ผักคะน้าฮ่องเต้กรอบหวานคัดพิเศษและอาหารทะเลสดๆ ได้รับการเอาใจใส่ปรุงรสอย่างพิถีพิถันจากแม่ครัวของเรา เพื่อให้คุณอิ่มอร่อยและพึงพอใจในทุกมื้อ
              </p>

              <div className={styles.storyFeatures}>
                <div className={styles.featureItem}>
                  <div className={styles.featureIcon} style={{ backgroundColor: "var(--color-accent-light)", color: "var(--color-accent)" }}>🍤</div>
                  <div className={styles.featureText}>
                    <h4>Fresh Ingredients</h4>
                    <p>คัดสรรเนื้อสัตว์ ผักสด และอาหารทะเลคุณภาพเยี่ยมสดใหม่วันต่อวัน</p>
                  </div>
                </div>
                <div className={styles.featureItem}>
                  <div className={styles.featureIcon} style={{ backgroundColor: "var(--color-accent-light)", color: "var(--color-accent)" }}>🍳</div>
                  <div className={styles.featureText}>
                    <h4>Traditional Recipes</h4>
                    <p>สูตรน้ำพริกกะปิตำสด ซอสราดหน้าโบราณ และกะเพราคั่วพริกแห้งเข้มข้น</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SIGNATURE DISHES HIGHLIGHT */}
        <section id="signatures" className={`${styles.signaturesSection} section-padding`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionSubtitle}>Signature Dishes</span>
              <h2 className={styles.sectionTitle}>3 เมนูเด็ดห้ามพลาด (Signature)</h2>
              <div className={styles.sectionDivider} style={{ backgroundColor: "var(--color-yellow)" }}></div>
              <p className={styles.sectionDesc}>
                หากคุณได้มาเยือนที่ร้าน Good Morning นี่คือสามจานพิเศษยอดนิยมที่ได้รับเสียงชื่นชมมากที่สุด
              </p>
            </div>

            <div className={styles.sigContainer}>
              {/* Sig 1 */}
              <div className={styles.sigRow}>
                <div className={styles.sigImgCol}>
                  <Image 
                    src="/images/khao-khluk-kapi.jpg" 
                    alt="ข้าวคลุกกะปิสูตรเสวยเครื่องเคียงล้น" 
                    width={500} 
                    height={380} 
                    className={styles.sigImage}
                    loading="lazy"
                  />
                </div>
                <div className={styles.sigTextCol}>
                  <span className={styles.sigBadge}>Signature No.1</span>
                  <h3>ข้าวคลุกกะปิเสวยเครื่องเคียงล้น</h3>
                  <p className={styles.sigDesc}>
                    ข้าวหอมมะลิเม็ดสวย คลุกเคล้ากับกะปิแท้อย่างดีจากระนองจนหอมกลมกล่อม เสิร์ฟเคียงข้างด้วยกุนเชียงทอดเกรดพรีเมียม หมูหวานรสชาติเข้มข้นกลมกล่อม ไข่ฝอยเนื้อนุ่ม มะม่วงซอยรสเปรี้ยวชื่นใจ หอมแดง แตงกวา และพริกขี้หนูสวนสดสีสันน่าทาน
                  </p>
                  <span className={styles.sigPrice}>79 ฿</span>
                </div>
              </div>

              {/* Sig 2 */}
              <div className={`${styles.sigRow} ${styles.sigRowReverse}`}>
                <div className={styles.sigImgCol}>
                  <Image 
                    src="/images/rad-na.jpg" 
                    alt="ราดหน้าฮ่องเต้ทะเลก้ามปูอ่อน" 
                    width={500} 
                    height={380} 
                    className={styles.sigImage}
                    loading="lazy"
                  />
                </div>
                <div className={styles.sigTextCol}>
                  <span className={styles.sigBadge}>Signature No.2</span>
                  <h3>ราดหน้าฮ่องเต้ทะเลก้ามปูอ่อน</h3>
                  <p className={styles.sigDesc}>
                    เส้นใหญ่เหนียวนุ่มผัดไฟแรงสูงหอมกลิ่นกระทะไหม้ที่เป็นเอกลักษณ์ ราดด้วยน้ำซุปรสเด็ดเหนียวข้นกำลังดี อัดแน่นด้วยผักคะน้าฮ่องเต้กรอบหวาน และคลังทะเลสดๆ ทั้งกุ้งแม่น้ำตัวโต ปลาหมึกเนื้อเด้ง พร้อมก้ามปูม้าชิ้นโตแกะเปลือกทานง่าย
                  </p>
                  <span className={styles.sigPrice}>120 ฿</span>
                </div>
              </div>

              {/* Sig 3 */}
              <div className={styles.sigRow}>
                <div className={styles.sigImgCol}>
                  <Image 
                    src="/images/namphrik-plathu.jpg" 
                    alt="ชุดน้ำพริกปลาทูแม่กลอง" 
                    width={500} 
                    height={380} 
                    className={styles.sigImage}
                    loading="lazy"
                  />
                </div>
                <div className={styles.sigTextCol}>
                  <span className={styles.sigBadge}>Signature No.3</span>
                  <h3>ชุดน้ำพริกปลาทูแม่กลอง & ผักเคียง</h3>
                  <p className={styles.sigDesc}>
                    ชุดคุณค่าโฮมเมดสไตล์ครอบครัว น้ำพริกกะปิหอมมะนาวแป้นสดแท้ รสชาติเปรี้ยว เค็ม เผ็ด นัวกลมกล่อมอย่างลงตัว จัดจานพร้อมปลาทูแม่กลองตัวโตทอดใหม่เนื้อเหลืองกรอบน่ากิน ชะอมชุบไข่ มะเขือยาวชุบแป้งทอด และผักเคียงตามฤดูกาล
                  </p>
                  <span className={styles.sigPrice}>99 ฿</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY SECTION */}
        <Gallery />

        {/* TESTIMONIALS SECTION */}
        <section id="reviews" className={`${styles.reviewsSection} section-padding`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionSubtitle}>Testimonials</span>
              <h2 className={styles.sectionTitle}>รีวิวจากลูกค้าคนสำคัญ</h2>
              <div className={styles.sectionDivider} style={{ backgroundColor: "var(--color-yellow)" }}></div>
            </div>

            <div className={styles.reviewsGrid}>
              {REVIEWS.map((review) => (
                <div key={review.id} className={`${styles.reviewCard} glass`}>
                  <div className={styles.reviewHeader}>
                    <div className={styles.reviewAvatar}>{review.avatar}</div>
                    <div className={styles.reviewMeta}>
                      <h4 className={styles.reviewerName}>{review.name}</h4>
                      <span className={styles.reviewerVerify}>✓ รีวิวที่ได้รับการรับรอง</span>
                    </div>
                  </div>
                  <div className={styles.stars}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className={styles.reviewText}>"{review.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LOCATION & MAPS SECTION */}
        <section id="location" className={`${styles.locationSection} section-padding`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionSubtitle}>Find Us</span>
              <h2 className={styles.sectionTitle}>แผนที่และการเดินทางมาที่ร้าน</h2>
              <div className={styles.sectionDivider} style={{ backgroundColor: "var(--color-yellow)" }}></div>
            </div>
            
            <div className={styles.locationWrapper}>
              <div className={styles.mapFrameCol}>
                <iframe
                  title="แผนที่ที่ตั้งร้านอาหาร Good Morning By Aom ลาดกระบัง"
                  src="https://maps.google.com/maps?q=13.8189538,100.7389679&z=16&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className={styles.mapIframe}
                ></iframe>
              </div>
              <div className={styles.locationInfoCol}>
                <h3>การเดินทางมาที่ร้าน</h3>
                <p>
                  ร้าน Good Morning By Aom ตั้งอยู่ริมถนนฉลองกรุง แขวงลำปลาทิว เขตลาดกระบัง สังเกตป้ายร้านสีเหลือง-น้ำเงินสดใสชัดเจน สามารถเดินทางมาได้ง่ายๆ จากสถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง (สจล.) โดยขับรถตรงมาทางฉลองกรุง ร้านจะตั้งอยู่บริเวณริมถนนสายหลัก
                </p>
                <div className={styles.locationButtons}>
                  <a
                    href="https://maps.app.goo.gl/ovZZsq8ymhp2NLrf7"
                    target="_blank"
                    rel="noreferrer"
                    className={styles.mapLinkBtn}
                  >
                    📍 เปิดเส้นทางบน Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <FaqSection />

        {/* CONTACT SECTION */}
        <section id="contact" className={`${styles.contactSection} section-padding`}>
          <div className={`${styles.contactContainer} container`}>
            <div className={styles.contactInfo}>
              <span className={styles.sectionSubtitle}>Contact Us</span>
              <h2 className={styles.sectionTitle}>แวะมาลิ้มลองอาหารอร่อยได้ทุกวัน</h2>
              <div className={styles.sectionDivider} style={{ backgroundColor: "var(--color-yellow)" }}></div>
              
              <div className={styles.infoList}>
                <div className={styles.infoItem}>
                  <span className={styles.infoIcon}>📍</span>
                  <div className={styles.infoText}>
                    <h4>ที่ตั้งร้าน</h4>
                    <p>ถนนฉลองกรุง แขวงลำปลาทิว เขตลาดกระบัง กรุงเทพมหานคร (ป้ายร้านสีเหลือง-น้ำเงินเด่นชัด)</p>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <span className={styles.infoIcon}>🕒</span>
                  <div className={styles.infoText}>
                    <h4>เวลาเปิดทำการ</h4>
                    <p>เปิดให้บริการทุกวัน: 07:00 น. - 16:00 น. (ปรุงสดร้อนๆ ทุกวันไม่มีวันหยุด)</p>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <span className={styles.infoIcon}>📞</span>
                  <div className={styles.infoText}>
                    <h4>ติดต่อสั่งซื้อกลับบ้าน/สอบถามข้อมูล</h4>
                    <p style={{ fontSize: "1.1rem", fontWeight: "700", color: "var(--color-accent)" }}>โทร: 065-098-9542 | LINE: @goodmorningstore</p>
                  </div>
                </div>
              </div>

              <div className={styles.socials}>
                <a href="https://facebook.com" className={styles.socialLink} aria-label="Facebook">Facebook Page</a>
                <a href="https://line.me" className={styles.socialLink} aria-label="Line">Line @goodmorning</a>
              </div>
            </div>
            
            <div className={styles.contactSideImg}>
              <Image 
                src="/images/hero-storefront.jpg" 
                alt="บรรยากาศหน้าร้านจริง กู๊ดมอร์นิ่ง สีสันสดใสดึงดูดตา" 
                width={500} 
                height={350} 
                className={styles.contactImg}
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.footerContainer} container`}>
          <div className={styles.footerBrand}>
            <h3>Good Morning (กู๊ดมอร์นิ่ง)</h3>
            <p>ร้านอาหารจานเดียวยอดนิยมย่านลาดกระบัง เสิร์ฟความอร่อยร้อนฉ่า ปรุงสดใหม่เคียงคู่ความใส่ใจของครอบครัวในทุกๆ วัน</p>
          </div>
          <div className={styles.footerLinks}>
            <button onClick={() => scrollToSection("hero")}>หน้าแรก</button>
            <button onClick={() => scrollToSection("menu")}>เมนูแนะนำ</button>
            <button onClick={() => scrollToSection("story")}>เรื่องราว</button>
            <button onClick={() => scrollToSection("gallery")}>แกลเลอรี</button>
            <button onClick={() => scrollToSection("faq")}>คำถามที่พบบ่อย</button>
            <button onClick={() => scrollToSection("contact")}>ติดต่อเรา</button>
          </div>
        </div>
        <div className={styles.copyright}>
          <p>© {new Date().getFullYear()} Good Morning By Aom. All Rights Reserved. Call: 065-098-9542.</p>
        </div>
      </footer>

      <FloatingContactBar />
    </>
  );
}

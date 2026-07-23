import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  variable: "--font-serif",
  weight: ["400", "600", "700"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Good Morning By Aom | ร้านอาหารจานเดียวรสเลิศ ลาดกระบัง (ข้าวคลุกกะปิ & ราดหน้าฮ่องเต้)",
  description: "ยินดีต้อนรับสู่ร้าน กู๊ดมอร์นิ่ง บาย ออม (Good Morning By Aom) ร้านอาหารจานเดียวรสชาติเด็ดดั้งเดิมย่านลาดกระบัง ริมถนนฉลองกรุง เมนูขึ้นชื่อ: ข้าวคลุกกะปิเครื่องเคียงล้นจาน, ราดหน้าฮ่องเต้ทะเลก้ามปูอ่อน ปรุงร้อนสดใหม่ทุกจาน",
  keywords: "Good Morning By Aom, กู๊ดมอร์นิ่ง ลาดกระบัง, ร้านอาหารลาดกระบัง, ข้าวคลุกกะปิ ลาดกระบัง, ราดหน้าทะเล ลาดกระบัง, กะเพราถาด ลาดกระบัง, ร้านอร่อยฉลองกรุง, อาหารจานเดียว ลาดกระบัง",
  authors: [{ name: "Chef Aom" }],
  metadataBase: new URL("https://good-morning-by-aom.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Good Morning By Aom | ร้านอาหารจานเดียวรสเลิศ ลาดกระบัง (ข้าวคลุกกะปิ & ราดหน้าฮ่องเต้)",
    description: "ยินดีต้อนรับสู่ร้าน กู๊ดมอร์นิ่ง บาย ออม (Good Morning By Aom) ร้านอาหารจานเดียวรสชาติเด็ดดั้งเดิมย่านลาดกระบัง ริมถนนฉลองกรุง เมนูขึ้นชื่อ: ข้าวคลุกกะปิเครื่องเคียงล้นจาน, ราดหน้าฮ่องเต้ทะเลก้ามปูอ่อน ปรุงร้อนสดใหม่ทุกจาน",
    url: "https://good-morning-by-aom.vercel.app",
    siteName: "Good Morning By Aom",
    images: [
      {
        url: "/images/hero-storefront.jpg",
        width: 1200,
        height: 630,
        alt: "ร้านอาหาร Good Morning By Aom ลาดกระบัง",
      },
    ],
    locale: "th_TH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Good Morning By Aom | ร้านอาหารจานเดียวรสเลิศ ลาดกระบัง",
    description: "ร้านอาหารจานเดียวยอดนิยมย่านลาดกระบัง ริมถนนฉลองกรุง เมนูเด็ดข้าวคลุกกะปิเสวยเครื่องล้น ราดหน้าฮ่องเต้ทะเลก้ามปูอ่อน ปรุงร้อนสดใหม่ทุกวัน",
    images: ["/images/hero-storefront.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="th" className={`${playfair.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  );
}

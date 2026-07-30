/* ================================================================
   SITE CONFIG
   ไฟล์เดียวที่ต้องแก้ก่อนเปิดเว็บไซต์จริง — เปลี่ยน LINE ID,
   เบอร์โทร, อีเมล, ที่อยู่ร้าน และเวลาทำการที่นี่ที่เดียว
   ปุ่ม LINE ทุกปุ่มในเว็บไซต์จะดึงค่าจากที่นี่โดยอัตโนมัติ
================================================================ */
const SITE_CONFIG = {
  // เปลี่ยน @YOUR_LINE_ID เป็น LINE Official Account ID จริง
  lineOfficialUrl: "https://line.me/R/ti/p/@YOUR_LINE_ID",
  lineOfficialId: "@YOUR_LINE_ID",
  lineDisplayName: "Ray & Co, Vision Lab",
  lineWelcomeMessage: "สวัสดีครับ/ค่ะ สนใจสอบถามข้อมูลจาก Ray & Co, Vision Lab",

  phoneNumber: "0X-XXX-XXXX",
  emailAddress: "hello@rayandco.example",
  storeAddress: "ที่อยู่ร้าน — โปรดแก้ไขข้อมูลจริงก่อนเปิดใช้งาน",
  openingHours: "เวลาทำการ — โปรดแก้ไขข้อมูลจริงก่อนเปิดใช้งาน",

  // ใช้สร้างแผนที่ Google Maps แบบฝัง (Visit Us) — ใส่ที่อยู่จริงหรือชื่อสถานที่
  storeMapQuery: "Bangkok, Thailand",

  // TikTok ของร้าน — เปลี่ยน @YOUR_TIKTOK เป็นชื่อบัญชีจริง
  tiktokHandle: "@YOUR_TIKTOK",
  tiktokUrl: "https://www.tiktok.com/@YOUR_TIKTOK"
};

/* แสดง/ซ่อน Section รีวิว — เปลี่ยนเป็น false เพื่อซ่อนจนกว่าจะมีรีวิวจริง */
const SHOW_MOCK_REVIEWS = true;

/* แสดง/ซ่อน Section แบรนด์ที่จำหน่าย — เปลี่ยนเป็น false จนกว่าจะแก้
   รายชื่อใน js/brands.js ให้ตรงกับแบรนด์ที่ร้านคุณเป็นตัวแทนจริง */
const SHOW_AUTHORIZED_BRANDS = true;

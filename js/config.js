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
  openingHours: "เวลาทำการ — โปรดแก้ไขข้อมูลจริงก่อนเปิดใช้งาน"
};

/* แสดง/ซ่อน Section รีวิว — เปลี่ยนเป็น false เพื่อซ่อนจนกว่าจะมีรีวิวจริง */
const SHOW_MOCK_REVIEWS = true;

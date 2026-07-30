ใส่ภาพนายแบบ/นางแบบสวมแว่นสำหรับ Hero Section ในโฟลเดอร์นี้

แนะนำ:
- แนวตั้ง สัดส่วนประมาณ 4:5
- โทนภาพสว่าง สะอาด แบบแฟชั่น

หลังใส่รูปแล้ว เปิดไฟล์ index.html ค้นหาคำว่า "hero-photo-frame"
แล้วแก้ attribute src ของ <img> ในส่วนนั้น เช่น:
  <img src="assets/images/hero/hero-model.jpg" alt="...">

---
มีภาพแคมเปญที่สร้างผ่าน Canva เตรียมไว้ให้แล้ว ตรงตามสีธีมเว็บไซต์
(ขาว/ดำ/ทอง ตามธีมล่าสุด — ⚠️ ภาพที่ลิงก์ไว้เดิมยังเป็นโทนส้ม อาจต้องสร้างใหม่ให้ตรงกับทอง) เปิดแก้ไขหรือดาวน์โหลดได้ที่:
  แก้ไข:  https://www.canva.com/d/X4LZXOCHGPRnRq8
  ดูอย่างเดียว: https://www.canva.com/d/7kSERIV-EApy9p7

วิธีใช้:
1. เปิดลิงก์ด้านบน กด Download เลือกไฟล์ JPG/PNG คุณภาพสูง
2. เซฟไฟล์ลงโฟลเดอร์นี้ ตั้งชื่อ campaign-poster.jpg
3. เปิด index.html ค้นหาคำว่า "hero-photo-frame" แล้วเปลี่ยน src เป็น
   assets/images/hero/campaign-poster.jpg
4. (ถ้าต้องการ) ใช้ภาพเดียวกันเป็น Open Graph/social image ได้ที่
   index.html ค้นหาคำว่า og:image และ twitter:image แล้วอัปโหลดไฟล์
   ขึ้นเว็บจริงเพื่อใช้เป็น URL แทน placeholder

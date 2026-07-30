/* ================================================================
   LINE UTILITIES
   ฟังก์ชันกลางสำหรับปุ่ม LINE ทุกจุดในเว็บไซต์ — ไม่ต้องแก้ไฟล์นี้
   เว้นแต่ต้องการเปลี่ยนข้อความ Template หรือเชื่อมต่อ Analytics จริง
================================================================ */

/* ---- ANALYTICS ------------------------------------------------
   trackLineClick(source, itemName?)
   เตรียมโครงสร้างไว้เชื่อมต่อ Google Analytics / GTM / Meta Pixel
   ในเวอร์ชันนี้ยัง log ผ่าน console เท่านั้น (ไม่มี Tracking ID จริง)
------------------------------------------------------------------ */
function trackLineClick(source, itemName){
  const payload = { event: "line_click", source, itemName: itemName || null, ts: Date.now() };
  console.log("[trackLineClick]", payload);
  // ตัวอย่างการเชื่อมต่อในอนาคต:
  // if (window.gtag) gtag('event', source, { item_name: itemName });
  // if (window.dataLayer) dataLayer.push(payload);
  // if (window.fbq) fbq('trackCustom', source, payload);
}

/* ---- MESSAGE TEMPLATES ------------------------------------------
   createLineMessage — สร้างข้อความสำหรับส่งต่อใน LINE ตาม Context
-------------------------------------------------------------------- */
function createLineMessage({ type, productName, collectionName, serviceName, branchName, dateStr, timeStr, note, name } = {}){
  if (type === "product") {
    return `สวัสดีครับ/ค่ะ สนใจแว่นรุ่น ${productName || ""}${collectionName ? " จากคอลเลกชัน " + collectionName : ""} จากเว็บไซต์ Ray & Co ต้องการสอบถามรายละเอียด สีที่มี และราคาเพิ่มเติม`;
  }
  if (type === "trial") {
    return `สวัสดีครับ/ค่ะ ต้องการนัดทดลองแว่นรุ่น ${productName || ""} ที่ร้าน Ray & Co, Vision Lab`;
  }
  if (type === "appointment") {
    return `สวัสดีครับ/ค่ะ ต้องการนัดหมายกับ Ray & Co, Vision Lab\n\nชื่อ: ${name || "-"}\nบริการ: ${serviceName || "-"}\nสาขา: ${branchName || "-"}\nวันที่สะดวก: ${dateStr || "-"}\nเวลาที่สะดวก: ${timeStr || "-"}\nหมายเหตุ: ${note || "-"}\n\nกรุณาติดต่อกลับเพื่อยืนยันนัดหมาย ขอบคุณครับ/ค่ะ`;
  }
  return SITE_CONFIG.lineWelcomeMessage;
}

/* ---- TOAST + CLIPBOARD ------------------------------------------- */
function showToast(msg){
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2600);
}

async function copyToClipboard(text){
  try{
    await navigator.clipboard.writeText(text);
    return true;
  }catch(e){
    try{
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      return true;
    }catch(e2){ return false; }
  }
}

/* ---- OPEN LINE -----------------------------------------------------
   openLine({ source, itemName, message })
   คัดลอกข้อความ (ถ้ามี) → แจ้งเตือนด้วย Toast → เปิด LINE ในแท็บใหม่
   พร้อม track เหตุการณ์เสมอ
------------------------------------------------------------------------ */
async function openLine({ source, itemName, message }){
  trackLineClick(source, itemName);
  if (message) {
    const ok = await copyToClipboard(message);
    if (ok) showToast("คัดลอกข้อความแล้ว กรุณาส่งข้อความนี้ให้ทีมงานใน LINE");
  }
  window.open(SITE_CONFIG.lineOfficialUrl, "_blank", "noopener,noreferrer");
}

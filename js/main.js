/* ================================================================
   MAIN
   การ Render เนื้อหาแบบ Dynamic (สินค้า/รีวิว) และ Interaction ทั้งหมด
   ของหน้าเว็บ ไฟล์นี้อ่านค่าจาก config.js, products.js, reviews.js
   และใช้ฟังก์ชันจาก line-utils.js — ต้องโหลดไฟล์เหล่านั้นก่อนไฟล์นี้
   เสมอ (ดูลำดับ <script> ใน index.html)
================================================================ */

/* ประกาศไว้บนสุด เพราะฟังก์ชันตกแต่งด้านล่าง (เช่น initCardTilt ที่ถูก
   เรียกตอน Render การ์ดสินค้า) ต้องใช้ค่านี้ตั้งแต่ตอนโหลดหน้า */
const reducedMotionMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
const fineHoverMQ = window.matchMedia("(hover:hover) and (pointer:fine)");

/* ---- ปุ่ม LINE ทั่วไปทุกจุดในหน้า (header, hero, floating, footer ฯลฯ) ---- */
document.querySelectorAll("[data-line-cta]").forEach(el => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    const source = el.getAttribute("data-source") || "line_click_unknown";
    openLine({ source, message: SITE_CONFIG.lineWelcomeMessage });
  });
});

/* ---- RENDER PRODUCT CARDS (Product Showcase + Best Sellers) ----
   ใช้ฟังก์ชันเดียวกันสร้างการ์ดทั้งสอง Section เพื่อไม่ให้โครงสร้าง
   HTML ของการ์ดสินค้าเพี้ยนไปคนละแบบ
------------------------------------------------------------------------ */
function formatTHB(amount){
  return new Intl.NumberFormat("th-TH").format(amount);
}

function buildProductCard(p, { rank } = {}){
  const card = document.createElement("article");
  card.className = "eyewear-card";
  card.dataset.category = p.category || "";
  card.innerHTML = `
    ${rank ? `<span class="eyewear-rank">0${rank}</span>` : ""}
    <span class="eyewear-label">${p.label}</span>
    <div class="eyewear-media"><img src="${p.image}" alt="แว่นตารุ่น ${p.name} จากคอลเลกชัน ${p.collection}" loading="lazy"></div>
    <h3>${p.name}</h3>
    <div class="eyewear-spec">${p.spec}</div>
    ${p.description ? `<p class="eyewear-desc">${p.description}</p>` : ""}
    ${typeof p.price === "number" ? `<div class="eyewear-price">฿${formatTHB(p.price)}</div>` : ""}
    ${p.popularityNote ? `<p class="eyewear-popularity">${p.popularityNote}</p>` : ""}
    <div class="eyewear-actions">
      <button class="btn btn-outline" data-detail-btn aria-label="ดูรายละเอียดแว่นรุ่น ${p.name}">ดูรายละเอียด</button>
      <a href="#" class="btn btn-line" data-product-line-btn aria-label="สอบถามแว่นรุ่น ${p.name} ผ่าน LINE — เปิดแท็บใหม่">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3C6.48 3 2 6.58 2 11c0 3.86 3.4 7.1 8 7.84V21l3.2-2.28c.6.07 1.2.11 1.8.11 5.52 0 10-3.58 10-8s-4.48-8-10-8z" fill="currentColor"/></svg>
        สอบถามผ่าน LINE
      </a>
    </div>
  `;
  card.querySelector("[data-detail-btn]").addEventListener("click", () => {
    showToast(`${p.name} — ${p.spec}`);
  });
  card.querySelector("[data-product-line-btn]").addEventListener("click", (e) => {
    e.preventDefault();
    const message = createLineMessage({ type: "product", productName: p.name, collectionName: p.collection });
    openLine({ source: "line_click_eyewear_detail", itemName: p.name, message });
  });
  initCardTilt(card);
  return card;
}

/* Product Showcase — full catalog with category tabs */
const eyewearGrid = document.getElementById("eyewearGrid");
PRODUCTS.forEach(p => eyewearGrid.appendChild(buildProductCard(p)));

const catalogTabs = document.getElementById("catalogTabs");
if (catalogTabs){
  catalogTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".catalog-tab");
    if (!btn) return;
    catalogTabs.querySelectorAll(".catalog-tab").forEach(t => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    const filter = btn.dataset.filter;
    eyewearGrid.querySelectorAll(".eyewear-card").forEach(card => {
      const show = filter === "all" || card.dataset.category === filter;
      card.style.display = show ? "" : "none";
    });
  });
}

/* Best Sellers — same product data, filtered + ranked */
const bestsellerGrid = document.getElementById("bestsellerGrid");
if (bestsellerGrid){
  PRODUCTS.filter(p => p.bestSeller).forEach((p, i) => {
    bestsellerGrid.appendChild(buildProductCard(p, { rank: i + 1 }));
  });
}

/* ---- RENDER REVIEWS (mock, toggleable via SHOW_MOCK_REVIEWS in config.js) ---- */
const reviewsSection = document.getElementById("reviews");
const reviewsGrid = document.getElementById("reviewsGrid");
if (SHOW_MOCK_REVIEWS) {
  MOCK_REVIEWS.forEach(r => {
    const card = document.createElement("div");
    card.className = "review-card";
    card.innerHTML = `
      <div class="review-stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
      <p class="quote">"${r.quote}"</p>
      <div class="review-person">
        <div class="review-avatar"></div>
        <div>
          <div class="rname">${r.name}</div>
          <div class="rmeta">${r.meta}</div>
        </div>
      </div>
    `;
    reviewsGrid.appendChild(card);
  });
} else {
  reviewsSection.style.display = "none";
}

/* ---- RENDER CORE VALUES ---- */
const valuesGrid = document.getElementById("valuesGrid");
if (valuesGrid){
  CORE_VALUES.forEach(v => {
    const item = document.createElement("div");
    item.className = "value-item";
    item.innerHTML = `
      <h3>${v.title}</h3>
      <span class="value-th">${v.th}</span>
      <p>${v.desc}</p>
    `;
    valuesGrid.appendChild(item);
  });
}

/* ---- RENDER AUTHORIZED BRANDS ----
   ซ่อน Section ทั้งหมดถ้า SHOW_AUTHORIZED_BRANDS เป็น false (js/config.js)
   จนกว่าจะแก้รายชื่อใน js/brands.js ให้ตรงกับความจริง
------------------------------------------------------------------------ */
const brandsSection = document.querySelector(".brands-section");
const brandsGrid = document.getElementById("brandsGrid");
if (brandsGrid){
  if (typeof SHOW_AUTHORIZED_BRANDS !== "undefined" && !SHOW_AUTHORIZED_BRANDS){
    if (brandsSection) brandsSection.style.display = "none";
  } else {
    AUTHORIZED_BRANDS.forEach(name => {
      const cell = document.createElement("div");
      cell.className = "brand-cell";
      cell.textContent = name;
      brandsGrid.appendChild(cell);
    });
  }
}

/* ---- RENDER SHOWROOM GALLERY ---- */
const showroomGrid = document.getElementById("showroomGrid");
if (showroomGrid){
  SHOWROOM_IMAGES.forEach(s => {
    const fig = document.createElement("figure");
    fig.className = "showroom-item";
    fig.innerHTML = `
      <img src="${s.image}" alt="${s.caption} — Ray & Co, Vision Lab" loading="lazy">
      <figcaption>${s.caption}</figcaption>
    `;
    showroomGrid.appendChild(fig);
  });
}

/* ---- RENDER TIKTOK PLACEHOLDER GRID ----
   ยังไม่มี Embed คลิปจริง (ต้องมี URL คลิปจริงก่อน) — ตอนนี้แสดงเป็น
   การ์ดตัวอย่างที่กดแล้วพาไปหน้าโปรไฟล์ TikTok ตาม tiktokUrl ใน config.js
------------------------------------------------------------------------ */
const tiktokGrid = document.getElementById("tiktokGrid");
if (tiktokGrid){
  const placeholderCount = 4;
  for (let i = 0; i < placeholderCount; i++){
    const cell = document.createElement("a");
    cell.className = "tiktok-cell";
    cell.href = SITE_CONFIG.tiktokUrl;
    cell.target = "_blank";
    cell.rel = "noopener noreferrer";
    cell.setAttribute("aria-label", "ดูคลิปบน TikTok — เปิดแท็บใหม่");
    cell.innerHTML = `
      <span class="tiktok-play" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
      </span>
      <span class="tiktok-placeholder-label">แทนที่ด้วยคลิปจริง</span>
    `;
    tiktokGrid.appendChild(cell);
  }
}
const tiktokFollowBtn = document.getElementById("tiktokFollowBtn");
if (tiktokFollowBtn) tiktokFollowBtn.href = SITE_CONFIG.tiktokUrl;

/* ---- RENDER FAQ ACCORDION (native <details>/<summary> — ไม่ต้องใช้ JS toggle) ---- */
const faqList = document.getElementById("faqList");
if (faqList){
  FAQ_ITEMS.forEach((item, i) => {
    const details = document.createElement("details");
    details.className = "faq-item";
    if (i === 0) details.open = true;
    details.innerHTML = `
      <summary>${item.q}</summary>
      <p>${item.a}</p>
    `;
    faqList.appendChild(details);
  });
}

/* ---- VISIT US — populate map + address/hours/phone from SITE_CONFIG ---- */
const visitMapFrame = document.getElementById("visitMapFrame");
if (visitMapFrame){
  visitMapFrame.src = `https://www.google.com/maps?q=${encodeURIComponent(SITE_CONFIG.storeMapQuery)}&output=embed`;
}
const visitAddress = document.getElementById("visitAddress");
const visitHours = document.getElementById("visitHours");
const visitPhone = document.getElementById("visitPhone");
if (visitAddress) visitAddress.textContent = SITE_CONFIG.storeAddress;
if (visitHours) visitHours.textContent = SITE_CONFIG.openingHours;
if (visitPhone) visitPhone.textContent = SITE_CONFIG.phoneNumber;

/* ---- HEADER SCROLL STATE ---- */
const header = document.getElementById("siteHeader");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 8);
}, { passive: true });

/* ---- MOBILE DRAWER ---- */
const drawer = document.getElementById("mobileDrawer");
const hamburgerBtn = document.getElementById("hamburgerBtn");
function openDrawer(){ drawer.classList.add("open"); hamburgerBtn.setAttribute("aria-expanded", "true"); }
function closeDrawer(){ drawer.classList.remove("open"); hamburgerBtn.setAttribute("aria-expanded", "false"); }
hamburgerBtn.addEventListener("click", openDrawer);
document.querySelectorAll("[data-drawer-close]").forEach(el => el.addEventListener("click", closeDrawer));

/* ---- APPOINTMENT FORM → build message → copy → open LINE ---- */
document.getElementById("apptForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("apptName").value.trim();
  const serviceName = document.getElementById("apptService").value;
  const branchName = document.getElementById("apptBranch").value;
  const dateStr = document.getElementById("apptDate").value;
  const timeStr = document.getElementById("apptTime").value;
  const note = document.getElementById("apptNote").value.trim();

  const message = createLineMessage({ type: "appointment", name, serviceName, branchName, dateStr, timeStr, note });
  openLine({ source: "line_click_appointment", itemName: serviceName, message });
});

/* ---- FLOATING LINE BUTTON — stop pulse after first interaction ---- */
const floatingBtn = document.getElementById("floatingLineBtn");
floatingBtn.addEventListener("mouseenter", () => floatingBtn.classList.remove("pulse"), { once: true });
floatingBtn.addEventListener("click", () => floatingBtn.classList.remove("pulse"));

/* ---- MOBILE STICKY CTA ----
   ซ่อนอัตโนมัติเมื่อคีย์บอร์ดมือถือเปิด (ตรวจจากความสูง viewport ที่หดลง)
   และเมื่อ scroll ถึง Footer เพื่อไม่ให้บัง Footer / ฟอร์ม
------------------------------------------------------------------------ */
const stickyCta = document.getElementById("mobileStickyCta");
if (window.visualViewport){
  let baseHeight = window.visualViewport.height;
  window.visualViewport.addEventListener("resize", () => {
    const shrink = baseHeight - window.visualViewport.height;
    stickyCta.classList.toggle("hide", shrink > 120);
  });
}
const footerEl = document.querySelector(".site-footer");
if ("IntersectionObserver" in window){
  new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) stickyCta.classList.add("hide");
    });
  }, { threshold: 0.05 }).observe(footerEl);
}

/* ---- SCROLL-TRIGGERED LINE INVITE POPUP ----
   แสดงครั้งเดียวหลังผู้ใช้ scroll ผ่าน Hero ปิดได้ และจดจำสถานะ
   ด้วย sessionStorage เพื่อไม่แสดงซ้ำในเซสชันเดียวกัน
------------------------------------------------------------------------ */
const lineInvite = document.getElementById("lineInvite");
const INVITE_KEY = "lineInviteShown";
function maybeShowInvite(){
  if (sessionStorage.getItem(INVITE_KEY)) return;
  if (window.scrollY > window.innerHeight * 1.2) {
    lineInvite.classList.add("show");
    sessionStorage.setItem(INVITE_KEY, "1");
    window.removeEventListener("scroll", maybeShowInvite);
  }
}
window.addEventListener("scroll", maybeShowInvite, { passive: true });
document.getElementById("inviteDismiss").addEventListener("click", () => lineInvite.classList.remove("show"));
document.getElementById("inviteLater").addEventListener("click", () => lineInvite.classList.remove("show"));

/* ---- SCROLL REVEAL ----
   แต่ละ Section จะค่อยๆ ปรากฏขึ้นเมื่อเลื่อนมาถึงครั้งแรก (ครั้งเดียว)
   ให้ความรู้สึกพรีเมียมโดยไม่ต้องมี Animation เยอะเกินไป
------------------------------------------------------------------------ */
if ("IntersectionObserver" in window){
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add("in-view");
        drawIconsIn(entry.target);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
} else {
  // ไม่มี IntersectionObserver รองรับ — แสดงเนื้อหาทั้งหมดทันที
  document.querySelectorAll(".reveal").forEach(el => { el.classList.add("in-view"); drawIconsIn(el); });
}

/* ---- SCROLLSPY NAV ----
   ไฮไลต์เมนูที่ตรงกับ Section ที่กำลังมองอยู่ ช่วยบอกตำแหน่งผู้ใช้
   บนหน้าเดียวที่ยาว (Collections / Eyewear / Vision Lab / Reviews / Contact)
------------------------------------------------------------------------ */
const navLinks = document.querySelectorAll('nav.main-nav a[href^="#"]');
const spySections = Array.from(navLinks)
  .map(a => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);
if (spySections.length && "IntersectionObserver" in window){
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const link = document.querySelector(`nav.main-nav a[href="#${entry.target.id}"]`);
      if (!link) return;
      if (entry.isIntersecting){
        navLinks.forEach(a => a.classList.remove("active"));
        link.classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
  spySections.forEach(sec => spyObserver.observe(sec));
}

/* ---- BACK TO TOP ---- */
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > window.innerHeight);
}, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---- HERO — subtle cursor-driven parallax on decorative shapes ----
   เฉพาะอุปกรณ์ที่มีเมาส์ (desktop) และเมื่อผู้ใช้ไม่ได้ตั้งค่า Reduce Motion
------------------------------------------------------------------------ */
const heroVisual = document.querySelector(".hero-visual");
if (heroVisual && fineHoverMQ.matches && !reducedMotionMQ.matches){
  const decoEls = heroVisual.querySelectorAll(".hero-deco-block, .hero-reticle");
  heroVisual.addEventListener("mousemove", (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    decoEls.forEach((el, i) => {
      const strength = 10 + i * 4;
      el.style.transform = `translate(${relX * strength}px, ${relY * strength}px)`;
    });
  });
  heroVisual.addEventListener("mouseleave", () => {
    decoEls.forEach(el => { el.style.transform = ""; });
  });
}

/* ---- Populate contact / footer details from SITE_CONFIG ---- */
document.getElementById("qrLineId").textContent = "LINE ID: " + SITE_CONFIG.lineOfficialId;
document.getElementById("footerLineId").textContent = SITE_CONFIG.lineOfficialId;
document.getElementById("footerPhone").textContent = "โทร: " + SITE_CONFIG.phoneNumber;
document.getElementById("footerEmail").textContent = SITE_CONFIG.emailAddress;
document.getElementById("footerAddress").textContent = SITE_CONFIG.storeAddress;
document.getElementById("footerHours").textContent = SITE_CONFIG.openingHours;

/* ================================================================
   DECORATIVE ENHANCEMENTS
   ตกแต่งและ Animation เพิ่มเติม — ทุกอย่างเช็ค prefers-reduced-motion
   และอุปกรณ์ที่รองรับ (hover:hover + pointer:fine) ก่อนทำงานเสมอ
   (reducedMotionMQ / fineHoverMQ ถูกประกาศไว้บนสุดของไฟล์นี้แล้ว)
================================================================ */

/* ---- HERO ENTRANCE — fade + rise in once on load ---- */
window.requestAnimationFrame(() => {
  setTimeout(() => {
    document.querySelectorAll(".hero-enter").forEach(el => el.classList.add("in"));
  }, 60);
});

/* ---- ICON DRAW-IN ----
   เตรียม stroke-dasharray/offset ให้ไอคอนเส้น (Trust Features, LINE
   Benefits) ทันทีที่โหลดหน้า แล้วค่อย "ลาก" เส้นให้ปรากฏเมื่อ Section
   นั้นเลื่อนเข้ามาในจอ (เรียกจาก revealObserver ด้านบน)
------------------------------------------------------------------------ */
function setupIconDraw(container){
  const icons = container.querySelectorAll(".trust-icon, .benefit-item svg");
  icons.forEach(svg => {
    const shapes = svg.querySelectorAll("path, circle, rect, line, polyline, polygon");
    shapes.forEach(shape => {
      try{
        const length = shape.getTotalLength();
        if (length){
          shape.style.strokeDasharray = length;
          shape.style.strokeDashoffset = length;
        }
      }catch(e){ /* shape ไม่รองรับ getTotalLength — ข้ามไป แสดงผลปกติ */ }
    });
  });
}
function drawIconsIn(container){
  container.querySelectorAll(".trust-icon, .benefit-item svg").forEach(svg => {
    svg.querySelectorAll("path, circle, rect, line, polyline, polygon").forEach(shape => {
      shape.style.strokeDashoffset = 0;
    });
  });
}
if (!reducedMotionMQ.matches){
  setupIconDraw(document);
}

/* ---- PRODUCT CARD TILT ----
   เอียงการ์ดสินค้าตามตำแหน่งเมาส์เล็กน้อย (เดสก์ท็อปเท่านั้น)
   ให้ความรู้สึกเหมือนหยิบจับสินค้าจริง โดยไม่ทำให้ตัวหนังสือเบลอ
------------------------------------------------------------------------ */
function initCardTilt(card){
  if (!fineHoverMQ.matches || reducedMotionMQ.matches) return;
  const maxTilt = 6; // องศา
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = relX * maxTilt * 2;
    const rotateX = relY * -maxTilt * 2;
    card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
}

/* ---- SPOTLIGHT GLOW — Vision Lab Experience (dark section) ----
   จุดสว่างสีส้มจางๆ ตามเมาส์ ให้บรรยากาศพรีเมียมแบบ Studio โดยไม่มี
   Gradient ฉูดฉาดและไม่แข่งกับตัวหนังสือ
------------------------------------------------------------------------ */
const darkSection = document.querySelector(".dark-section");
const spotlight = document.querySelector(".spotlight-glow");
if (darkSection && spotlight && fineHoverMQ.matches && !reducedMotionMQ.matches){
  darkSection.addEventListener("mousemove", (e) => {
    const rect = darkSection.getBoundingClientRect();
    spotlight.style.setProperty("--sx", `${e.clientX - rect.left}px`);
    spotlight.style.setProperty("--sy", `${e.clientY - rect.top}px`);
    spotlight.classList.add("active");
  });
  darkSection.addEventListener("mouseleave", () => spotlight.classList.remove("active"));
}

/* ================================================================
   PRODUCT DATA
   เพิ่ม / ลบ / แก้ไขรุ่นแว่นได้ที่นี่ — เว็บไซต์จะสร้าง Card ให้อัตโนมัติ
   ทั้งใน Product Showcase (ตามหมวด) และ Best Sellers (กรองจาก bestSeller)

   image: ใส่ path รูปในโฟลเดอร์ assets/images/products/
          เช่น "assets/images/products/ray-noir.jpg"
          (ตอนนี้ใช้รูปตัวอย่างจาก Unsplash ไปก่อน)

   category: "signature" | "sunglasses" | "optical" — ใช้กรองแท็บใน
             Product Showcase ต้องตรงกับค่านี้เป๊ะๆ
   price: หน่วยบาท ลบทิ้งได้ถ้าไม่ต้องการโชว์ราคา
   bestSeller: true จะให้ไปโชว์ใน Section "สินค้าขายดี" ด้วย
   popularityNote: ข้อความเชิงคุณภาพแทนตัวเลขยอดขายที่แต่งขึ้น
             (เช่น "ลูกค้าเลือกมากที่สุด") — ใส่เฉพาะเมื่อเป็นความจริง
================================================================ */
const PRODUCTS = [
  {
    name: "Ray Noir",
    slug: "ray-noir",
    collection: "Ray Noir",
    category: "signature",
    label: "New",
    spec: "ACETATE · SQUARE · 51-19",
    description: "กรอบเต็มทรงเหลี่ยม ดำเงางาม บุคลิกหนักแน่นมีสไตล์",
    price: 7900,
    bestSeller: true,
    popularityNote: "ลูกค้าเลือกมากที่สุดในหมวดซิกเนเจอร์",
    image: "https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Aurum Round",
    slug: "aurum-round",
    collection: "Ray Noir",
    category: "signature",
    label: "Signature",
    spec: "TITANIUM · ROUND · 50-20",
    description: "ทรงกลมคลาสสิก ตัดกับกรอบโทนทองเข้ม ดีไซน์ที่ไม่มีวันตกยุค",
    price: 9500,
    bestSeller: true,
    popularityNote: "รุ่นยอดนิยมของคอลเลกชันซิกเนเจอร์",
    image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Studio Angular",
    slug: "studio-angular",
    collection: "Ray Noir",
    category: "signature",
    label: "Limited",
    spec: "METAL · GEOMETRIC · 52-17",
    description: "เส้นสายเรขาคณิต โดดเด่นแบบมีขอบเขต เหมาะกับผู้ที่กล้าแสดงออก",
    price: 8200,
    bestSeller: false,
    image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Horizon Wrap",
    slug: "horizon-wrap",
    collection: "Atelier Light",
    category: "sunglasses",
    label: "Sport",
    spec: "TR90 · WRAP · 54-18",
    description: "ทรงสปอร์ตโค้งรับใบหน้า เลนส์กันแดดเข้ม ใส่สบายกระชับ",
    price: 5200,
    bestSeller: false,
    image: "https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Obsidian Sun",
    slug: "obsidian-sun",
    collection: "Ray Noir",
    category: "sunglasses",
    label: "Classic",
    spec: "ACETATE · PILOT · 55-16",
    description: "เลนส์ดำเข้ม ทรงคลาสสิก เหมาะกับทุกโอกาส",
    price: 4500,
    bestSeller: true,
    popularityNote: "ขายดีต่อเนื่องในหมวดแว่นกันแดด",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Flex Shield",
    slug: "flex-shield",
    collection: "Atelier Light",
    category: "sunglasses",
    label: "Active",
    spec: "TR90 · SHIELD · 56-15",
    description: "น้ำหนักเบา ยืดหยุ่นสูง เหมาะกับไลฟ์สไตล์แอคทีฟ",
    price: 6300,
    bestSeller: false,
    image: "https://images.unsplash.com/photo-1556306535-38febf6782c7?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Atelier Slim",
    slug: "atelier-slim",
    collection: "Atelier Light",
    category: "optical",
    label: "Bestseller",
    spec: "TITANIUM · OVAL · 49-18",
    description: "ทรงบางเบา เหมาะกับผู้ที่ใส่แว่นสายตาตลอดวัน",
    price: 3800,
    bestSeller: true,
    popularityNote: "รุ่นที่ลูกค้าใส่ทำงานทุกวันเลือกมากที่สุด",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Heritage Round",
    slug: "heritage-round",
    collection: "Heritage Tortoise",
    category: "optical",
    label: "Classic",
    spec: "ACETATE · ROUND · 48-20",
    description: "ลายกระดองเต่า ทรงกลม คลาสสิกไม่มีวันเอาต์",
    price: 3500,
    bestSeller: false,
    image: "https://images.unsplash.com/photo-1556306535-38febf6782c7?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Mono Slim",
    slug: "mono-slim",
    collection: "Atelier Light",
    category: "optical",
    label: "Minimal",
    spec: "ACETATE · SLIM · 50-19",
    description: "ทรงเรียบบาง สีดำด้าน มินิมอลแต่มีเอกลักษณ์",
    price: 3200,
    bestSeller: false,
    image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?q=80&w=600&auto=format&fit=crop"
  }
];

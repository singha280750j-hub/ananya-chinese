# Chinese Speaking Academy

ตัวแอป React จากไฟล์ต้นฉบับที่ผู้ใช้ให้มา โดยคง `src/ChineseSpeakingAcademy.jsx` ไว้เหมือนเดิมทุก byte และเพิ่มเพียงตัวครอบ/ไฟล์ build สำหรับเปิดเป็นเว็บแอปและติดตั้งแบบ PWA

## เริ่มใช้งาน
1. ติดตั้ง Node.js รุ่น LTS
2. เปิด terminal ในโฟลเดอร์นี้
3. รัน `npm install`
4. รัน `npm run dev` แล้วเปิด URL ที่ Vite แสดง
5. สร้างไฟล์ production ด้วย `npm run build` (ผลลัพธ์อยู่ใน `dist/`)

## ทำให้เป็นแอปบน Android
Deploy โฟลเดอร์ `dist/` ไปยังโฮสต์ที่ให้บริการ HTTPS (เช่น Vercel/Netlify) จากนั้นเปิด URL ใน Chrome Android → เมนู ⋮ → Add to Home screen / Install app

## หมายเหตุ
- ระบบ progress/คำศัพท์เก็บใน localStorage ของเบราว์เซอร์เครื่องนั้น ไม่ได้ sync ข้ามอุปกรณ์
- AI chat จะพยายามเรียก Gemini API แต่ fallback เป็น tutor ในเครื่องเมื่อไม่มี key/เรียกไม่สำเร็จ; ไม่ควรใส่ API key ฝั่ง client ที่เผยแพร่สาธารณะ ควรย้ายการเรียก API ไป backend/proxy ที่เก็บ secret
- Speech recognition ขึ้นกับเบราว์เซอร์และสิทธิ์ไมโครโฟน; เสียง TTS ใช้ speechSynthesis ของอุปกรณ์
- ยังไม่ได้ deploy URL สาธารณะให้ เพราะต้องมีบัญชี/สิทธิ์ hosting ของเจ้าของแอป

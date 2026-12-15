import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  BookOpen, Mic, MessageSquare, Award, BarChart2, Settings, 
  Volume2, Play, RotateCcw, CheckCircle2, XCircle, ChevronRight, 
  ChevronLeft, Flame, Star, Search, Bookmark, BookmarkCheck, 
  Sparkles, HelpCircle, AlertCircle, RefreshCw, Send, Sliders,
  Layers, Headphones, Target, ShieldAlert, Check, ArrowRight,
  GraduationCap, Compass, Clock, Trophy, Trash2
} from 'lucide-react';

// ============================================================================
// VERIFIED CURRICULUM DATA (LEVEL 0 - LEVEL 8) & 100 CORE WORDS
// ============================================================================

const LEVELS_DATA = [
  {
    id: 0,
    code: "LEVEL 0",
    title: "เตรียมความพร้อมสู่ภาษาจีนกลาง",
    subtitle: "เข้าใจกลไกภาษาจีน ตัวอักษร พินอิน และความต่างจากภาษาไทย",
    xpReward: 100,
    type: "foundation",
    sections: [
      {
        heading: "1. ภาษาจีนกลาง (普通话 Pǔtōnghuà) ทำงานอย่างไร?",
        body: "ภาษาจีนไม่มีการผันคำกริยาตามกาลเวลา (ไม่มีอดีต-อนาคตแบบภาษาอังกฤษ) และไม่มีการเปลี่ยนรูปคำนามตามพหูพจน์ โครงสร้างประโยคพื้นฐานเหมือนภาษาไทยเป๊ะ คือ ประธาน + กริยา + กรรม เช่น 我爱你 (Wǒ ài nǐ) = ฉัน รัก เธอ",
        example: { hanzi: "我喝水", pinyin: "Wǒ hē shuǐ", thai: "ฉัน ดื่ม น้ำ (โครงสร้างตรงกับภาษาไทย 100%)" }
      },
      {
        heading: "2. ตัวอักษรจีน (汉字 Hànzì) vs พินอิน (拼音 Pīnyīn)",
        body: "ตัวอักษรจีน (เช่น 你好) คือตัวเขียนจริงที่ใช้สื่อสาร แต่ตัวอักษรจีนไม่ได้บอกเสียงอ่านตรงตัวเหมือน ก-ฮ คนจีนจึงคิดค้นระบบ 'พินอิน' (ใช้อักษรโรมัน + เครื่องหมายวรรณยุกต์) เพื่อถอดเสียงอ่านให้คนเรียนออกเสียงได้แม่นยำ",
        example: { hanzi: "你好", pinyin: "Nǐ hǎo", thai: "สวัสดี (พินอินช่วยให้เราอ่านออกเสียงได้ตั้งแต่ยังไม่จำตัวจีน)" }
      },
      {
        heading: "3. ส่วนประกอบของ 1 พยางค์ในภาษาจีน",
        body: "ทุกพยางค์ในภาษาจีนประกอบด้วย 3 ส่วน: พยัญชนะต้น (Initial) + สระ (Final) + วรรณยุกต์ (Tone) เช่น คำว่า mā (妈 แม่) มาจาก พยัญชนะ m + สระ a + เสียงวรรณยุกต์ที่ 1 (เสียงสามัญสูง)",
        example: { hanzi: "妈", pinyin: "mā", thai: "แม่ (m + a + เสียง 1)" }
      },
      {
        heading: "4. ข้อควรระวังสำหรับคนไทย",
        body: "อย่าใช้ตัวอักษรไทยสะกดแทนพินอินทั้งหมด เพราะภาษาจีนมีเสียงพยัญชนะกลุ่มม้วนลิ้น (zh, ch, sh, r) และเสียงสระปากจู๋ (ü) ที่ไม่มีในภาษาไทย การฝึกวางตำแหน่งลิ้นและริมฝีปากตั้งแต่วันแรกจะทำให้สำเนียงเหมือนเจ้าของภาษา",
        example: { hanzi: "谢谢", pinyin: "Xièxie", thai: "ขอบคุณ (เสียง x ออกเสียงโดยเอาปลายลิ้นแตะหลังฟันล่าง ฉีกยิ้มเล็กน้อย)" }
      }
    ],
    quiz: [
      {
        q: "พินอิน (Pinyin) มีหน้าที่หลักคืออะไร?",
        options: ["ใช้เขียนแทนตัวอักษรจีนในเอกสารราชการ", "ใช้กำกับเสียงอ่านของตัวอักษรจีนให้ถูกต้อง", "ใช้แปลความหมายเป็นภาษาอังกฤษ"],
        answer: 1,
        explanation: "พินอินคือระบบสัทอักษรที่ใช้อักษรโรมันและเครื่องหมายวรรณยุกต์เพื่อบอกเสียงอ่านของตัวอักษรจีน"
      },
      {
        q: "โครงสร้างประโยคพื้นฐานของภาษาจีนเหมือนภาษาใด?",
        options: ["ภาษาไทย (ประธาน + กริยา + กรรม)", "ภาษาญี่ปุ่น (ประธาน + กรรม + กริยา)", "ภาษาอาหรับ"],
        answer: 0,
        explanation: "ภาษาจีนเรียงลำดับ ประธาน + กริยา + กรรม เหมือนภาษาไทย เช่น 我吃饭 (ฉัน กิน ข้าว)"
      }
    ]
  },
  {
    id: 1,
    code: "LEVEL 1",
    title: "PINYIN MASTER — เจาะลึกสัทศาสตร์พินอิน",
    subtitle: "พยัญชนะต้น 21 เสียง สระ และกฎการออกเสียงที่คนไทยมักพลาด",
    xpReward: 200,
    type: "pinyin",
    initialsGroups: [
      {
        groupName: "กลุ่มริมฝีปาก (Labials)",
        desc: "ใช้ริมฝีปากบนและล่างประกบกัน",
        items: [
          { char: "b", sample: "bā", hanzi: "八", thaiApprox: "ป (ไม่พ่นลม)", mouthTip: "เม้มริมฝีปากแล้วปล่อยเสียง 'ปา' สั้นๆ ไม่มีลมพุ่งออกมา" },
          { char: "p", sample: "pà", hanzi: "怕", thaiApprox: "พ (พ่นลมแรง)", mouthTip: "เม้มริมฝีปากแล้วพ่นลมออกมาแรงๆ คล้ายเสียง 'พา' ที่มีลมดันกระดาษปลิว" },
          { char: "m", sample: "mā", hanzi: "妈", thaiApprox: "ม", mouthTip: "เหมือนเสียง ม ในภาษาไทย ออกเสียงขึ้นจมูกเล็กน้อย" },
          { char: "f", sample: "fā", hanzi: "发", thaiApprox: "ฟ", mouthTip: "ฟันบนแตะริมฝีปากล่างเบาๆ แล้วพ่นลมออกเหมือน ฟ ในภาษาไทย" }
        ]
      },
      {
        groupName: "กลุ่มปลายลิ้นแตะปุ่มเหงือก (Alveolars)",
        desc: "ปลายลิ้นแตะบริเวณปุ่มเหงือกหลังฟันบน",
        items: [
          { char: "d", sample: "dà", hanzi: "大", thaiApprox: "ต (ไม่พ่นลม)", mouthTip: "ปลายลิ้นแตะหลังฟันบน ออกเสียง 'ตา' แบบไม่พ่นลม" },
          { char: "t", sample: "tā", hanzi: "他", thaiApprox: "ท (พ่นลมแรง)", mouthTip: "ปลายลิ้นแตะหลังฟันบนแล้วพ่นลมออกแรงๆ คล้าย 'ทา'" },
          { char: "n", sample: "nà", hanzi: "那", thaiApprox: "น", mouthTip: "เหมือนเสียง น ในภาษาไทย" },
          { char: "l", sample: "lā", hanzi: "拉", thaiApprox: "ล", mouthTip: "เหมือนเสียง ล ในภาษาไทย" }
        ]
      },
      {
        groupName: "กลุ่มโคนลิ้น (Velars)",
        desc: "ยกโคนลิ้นขึ้นแตะเพดานอ่อนด้านใน",
        items: [
          { char: "g", sample: "gē", hanzi: "哥", thaiApprox: "ก (ไม่พ่นลม)", mouthTip: "โคนลิ้นแตะเพดานอ่อน ออกเสียง 'เกอ' ไม่พ่นลม" },
          { char: "k", sample: "kě", hanzi: "渴", thaiApprox: "ค (พ่นลมแรง)", mouthTip: "โคนลิ้นแตะเพดานอ่อน พ่นลมออกจากลำคอแรงๆ คล้าย 'เคอ'" },
          { char: "h", sample: "hē", hanzi: "喝", thaiApprox: "ฮ (เสียดสีในลำคอ)", mouthTip: "พ่นลมเสียดสีผ่านโคนลิ้นและเพดานอ่อน เสียงทุ้มลึกกว่า ฮ ไทยเล็กน้อย" }
        ]
      },
      {
        groupName: "กลุ่มหน้าลิ้น (Palatals) — จุดที่คนไทยมักออกเสียงผิด",
        desc: "ฉีกยิ้มเล็กน้อย ปลายลิ้นกดหลังฟันล่าง กลางลิ้นยกแตะเพดานแข็ง",
        items: [
          { char: "j", sample: "jī", hanzi: "鸡", thaiApprox: "จ (ลิ้นแบน ฉีกยิ้ม)", mouthTip: "ปลายลิ้นแตะหลังฟันล่าง ฉีกมุมปากออกคล้ายยิ้ม ออกเสียง 'จี' ใสๆ ไม่ม้วนลิ้น" },
          { char: "q", sample: "qī", hanzi: "七", thaiApprox: "ช (พ่นลม ฉีกยิ้ม)", mouthTip: "วางลิ้นเหมือน j แต่พ่นลมแรง ออกเสียง 'ชี' แหลมใส" },
          { char: "x", sample: "xī", hanzi: "西", thaiApprox: "ซ/ศ (ฉีกยิ้ม)", mouthTip: "ปลายลิ้นแตะหลังฟันล่าง พ่นลมเสียดสีออกเสียงระหว่าง ซ กับ ช ('ซี')" }
        ]
      },
      {
        groupName: "กลุ่มปลายลิ้นส่วนหน้า (Dental Sibilants)",
        desc: "ปลายลิ้นแตะหลังฟันบนหรือฟันล่างตรงๆ ห้ามม้วนลิ้น",
        items: [
          { char: "z", sample: "zì", hanzi: "字", thaiApprox: "จ+ซ (ไม่พ่นลม)", mouthTip: "ปลายลิ้นแตะหลังฟันบน ออกเสียง 'จือ' แบบกักลมแล้วปล่อยสั้นๆ" },
          { char: "c", sample: "cì", hanzi: "次", thaiApprox: "ช+ซ (พ่นลม)", mouthTip: "ปลายลิ้นแตะหลังฟันบน พ่นลมเสียง 'ชือ' เสียดสีไรฟัน" },
          { char: "s", sample: "sì", hanzi: "四", thaiApprox: "ซ", mouthTip: "เหมือนเสียง ซ ในภาษาไทย ปลายลิ้นอยู่หลังฟัน ออกเสียง 'ซือ'" }
        ]
      },
      {
        groupName: "กลุ่มม้วนลิ้น (Retroflexes) — ไม่มีในภาษาไทย",
        desc: "ม้วนปลายลิ้นขึ้นแตะกึ่งกลางเพดานแข็ง",
        items: [
          { char: "zh", sample: "zhī", hanzi: "知", thaiApprox: "จร (ม้วนลิ้น ไม่พ่นลม)", mouthTip: "ม้วนปลายลิ้นขึ้นแตะเพดานแข็ง ออกเสียง 'จรือ' ทุ้มๆ ไม่พ่นลม" },
          { char: "ch", sample: "chī", hanzi: "吃", thaiApprox: "ชร (ม้วนลิ้น พ่นลม)", mouthTip: "ม้วนปลายลิ้นขึ้นแตะเพดานแข็ง แล้วพ่นลมออกแรงๆ เสียง 'ชรือ'" },
          { char: "sh", sample: "shī", hanzi: "师", thaiApprox: "ษร (ม้วนลิ้น)", mouthTip: "ม้วนปลายลิ้นขึ้นใกล้เพดานแข็ง พ่นลมเสียดสีคล้ายเสียง 'ชู่' เวลาบอกให้เงียบ" },
          { char: "r", sample: "rì", hanzi: "日", thaiApprox: "ย+ร (ม้วนลิ้น ก้อง)", mouthTip: "ม้วนปลายลิ้นขึ้นเหมือน sh แต่สั่นเส้นเสียงในลำคอ ออกเสียงคล้าย 'ยรือ' ไม่รัวลิ้น" }
        ]
      }
    ],
    finalsList: [
      { final: "a", sample: "ā", hanzi: "啊", desc: "อ้าปากกว้าง ออกเสียง 'อา' ชัดเจน" },
      { final: "o", sample: "ō", hanzi: "喔", desc: "ห่อปากกลมเล็กน้อย ออกเสียง 'โอ/อัว' สั้น" },
      { final: "e", sample: "ē", hanzi: "鹅", desc: "ริมฝีปากคลายตัวไม่อ้ากว้าง ออกเสียง 'เออ' ลึกในลำคอ" },
      { final: "i", sample: "yī", hanzi: "一", desc: "ฉีกมุมปาก ออกเสียง 'อี' (หากตามหลัง z,c,s,zh,ch,sh,r จะออกเสียง 'อือ')" },
      { final: "u", sample: "wū", hanzi: "乌", desc: "ทำปากจู๋ยื่นไปข้างหน้า ออกเสียง 'อู'" },
      { final: "ü", sample: "yú", hanzi: "鱼", desc: "ทำปากจู๋เหมือนพูด 'อู' แต่พยายามออกเสียง 'อี' (จะได้เสียง อวี)" },
      { final: "ai", sample: "ài", hanzi: "爱", desc: "ประสมเสียง อ้า + อี = อาย" },
      { final: "ei", sample: "bēi", hanzi: "杯", desc: "ประสมเสียง เออ + อี = เอย" },
      { final: "ao", sample: "hǎo", hanzi: "好", desc: "ประสมเสียง อา + โอ = เอา" },
      { final: "ou", sample: "kǒu", hanzi: "口", desc: "ประสมเสียง โอ + อู = โอว" },
      { final: "an", sample: "ān", hanzi: "安", desc: "สระ อา + ตัวสะกด n (ปลายลิ้นแตะเหงือกบน) = อัน" },
      { final: "ang", sample: "áng", hanzi: "昂", desc: "สระ อา + ตัวสะกด ng (โคนลิ้นยกขึ้นเสียงก้องขึ้นจมูก) = อาง" }
    ],
    specialRules: [
      {
        rule: "กฎสระ ü เมื่ออยู่กับ j, q, x",
        detail: "เมื่อ j, q, x ประสมกับสระ ü จะตัดจุดสองจุดด้านบนออกเขียนเป็น ju, qu, xu แต่ยังคงออกเสียง 'อวี' เหมือนเดิม! เช่น 去 (qù) อ่านว่า ชวี่ (ไม่ใช่อ่านว่า คู่)",
        example: "去 (qù) = ไป | 鱼 (yú) = ปลา"
      },
      {
        rule: "กฎการย่อรูปสระ iou -> iu, uei -> ui, uen -> un",
        detail: "เมื่อมีพยัญชนะต้นนำหน้า จะเขียนย่อรูปเพื่อความกระชับ เช่น 六 (liù) อ่านออกเสียงเต็มว่า liòu (ลิ่ว) หรือ 对 (duì) อ่านออกเสียงเต็มว่า duèi (ตุ้ย)",
        example: "六 (liù) = หก | 对 (duì) = ถูกต้อง"
      },
      {
        rule: "สระ i หลังกลุ่ม z, c, s และ zh, ch, sh, r",
        detail: "ในพยางค์ zi, ci, si และ zhi, chi, shi, ri ตัว i ไม่ได้ออกเสียง 'อี' แต่ทำหน้าที่ลากเสียงพยัญชนะต้นให้ยาวขึ้นคล้ายสระ 'อือ'",
        example: "四 (sì) = สี่ (อ่าน ซื่อ) | 吃 (chī) = กิน (อ่าน ชรือ)"
      }
    ],
    quiz: [
      {
        q: "พินอินคำว่า 去 (qù) ออกเสียงอย่างไรจึงจะถูกต้อง?",
        options: ["คู่ (สระอู)", "ชวี่ (ทำปากจู๋ออกเสียง อวี)", "คิว"],
        answer: 1,
        explanation: "เมื่อ q ประสมกับ ü จะละจุดสองจุดเขียนเป็น qu แต่ยังคงออกเสียงสระ ü (อวี) จึงอ่านว่า ชวี่"
      },
      {
        q: "พยัญชนะชุดใดที่ต้อง 'ม้วนปลายลิ้นขึ้น' เวลาออกเสียง?",
        options: ["j, q, x", "z, c, s", "zh, ch, sh, r"],
        answer: 2,
        explanation: "zh, ch, sh, r เป็นพยัญชนะม้วนลิ้น (Retroflex) ส่วน j, q, x ต้องฉีกยิ้มปลายลิ้นแตะหลังฟันล่าง"
      }
    ]
  },
  {
    id: 2,
    code: "LEVEL 2",
    title: "MASTER THE FOUR TONES — วรรณยุกต์จีนและกฎเปลี่ยนเสียง",
    subtitle: "ควบคุมระดับเสียงสูง-ต่ำ 4 เสียง + เสียงเบา และกฎ Tone Sandhi",
    xpReward: 200,
    type: "tones",
    tones: [
      {
        num: 1,
        mark: "ˉ",
        syllable: "mā",
        hanzi: "妈",
        meaning: "แม่",
        pitchDesc: "เสียงสูงคงที่ (ระดับ 55)",
        thaiCompare: "คล้ายเสียงสามัญที่ดึงให้สูงขึ้นและลากเรียบสม่ำเสมอ ไม่ตก",
        svgPath: "M 15 20 L 105 20"
      },
      {
        num: 2,
        mark: "ˊ",
        syllable: "má",
        hanzi: "麻",
        meaning: "ป่าน / ชา",
        pitchDesc: "เสียงไต่ขึ้นสูง (ระดับ 35)",
        thaiCompare: "คล้ายเสียงจัตวาในภาษาไทย หรือเวลาถามด้วยความสงสัยว่า 'ห๊ะ?'",
        svgPath: "M 15 55 Q 60 45 105 20"
      },
      {
        num: 3,
        mark: "ˇ",
        syllable: "mǎ",
        hanzi: "马",
        meaning: "ม้า",
        pitchDesc: "เสียงต่ำกดลึกแล้วตวัดขึ้น (ระดับ 214)",
        thaiCompare: "กดเสียงให้ต่ำที่สุดในลำคอ (คล้ายเสียงเอกต่ำๆ) แล้วตวัดปลายขึ้นเล็กน้อยเมื่ออยู่ท้ายประโยค",
        svgPath: "M 15 65 Q 50 92 105 42"
      },
      {
        num: 4,
        mark: "ˋ",
        syllable: "mà",
        hanzi: "骂",
        meaning: "ดุ / ด่า",
        pitchDesc: "เสียงตกกระแทกสั้น (ระดับ 51)",
        thaiCompare: "คล้ายเสียงโทที่กระแทกจากจุดสูงสุดลงต่ำอย่างรวดเร็วและเด็ดขาด",
        svgPath: "M 15 20 L 105 88"
      },
      {
        num: 0,
        mark: "·",
        syllable: "ma",
        hanzi: "吗",
        meaning: "ไหม (คำลงท้ายคำถาม)",
        pitchDesc: "เสียงเบา (Neutral Tone)",
        thaiCompare: "ออกเสียงสั้น เบา และไม่เน้นน้ำหนัก ขึ้นอยู่กับเสียงพยางค์ก่อนหน้า",
        svgPath: "M 45 55 L 70 55"
      }
    ],
    sandhiRules: [
      {
        title: "1. กฎเสียง 3 ชนเสียง 3 (3 + 3 → 2 + 3)",
        formula: "nǐ (3) + hǎo (3) → ní hǎo (2 + 3)",
        explanation: "เมื่อคำเสียงที่ 3 สองคำอยู่ติดกัน คำหน้าจะเปลี่ยนเสียงอ่านเป็นเสียงที่ 2 อัตโนมัติ (แต่เวลาเขียนพินอินยังคงรูปเครื่องหมายเสียง 3 ไว้ตามเดิม)",
        example: { hanzi: "你好", written: "nǐ hǎo", spoken: "ní hǎo", meaning: "สวัสดี" }
      },
      {
        title: "2. กฎการเปลี่ยนเสียงของคำว่า 不 (bù = ไม่)",
        formula: "bù (4) + เสียง 4 → bú (2) + เสียง 4",
        explanation: "โดยปกติ 不 อ่านว่า bù (เสียง 4) แต่ถ้าตามด้วยคำเสียงที่ 4 จะเปลี่ยนเสียงอ่านเป็น bú (เสียง 2) ทันที เช่น ไม่ใช่ ไม่พูดว่า bù shì แต่พูดว่า bú shì",
        example: { hanzi: "不是", written: "bù shì", spoken: "bú shì", meaning: "ไม่ใช่" }
      },
      {
        title: "3. กฎการเปลี่ยนเสียงของเลข 一 (yī = หนึ่ง)",
        formula: "yī + เสียง 1/2/3 → yì | yī + เสียง 4 → yí",
        explanation: "เมื่อนับเลขโดดๆ อ่าน yī (เสียง 1) แต่เมื่อนำหน้าคำอื่น: ถ้าตามด้วยเสียง 4 จะอ่าน yí (เช่น 一个 yí gè) ถ้าตามด้วยเสียง 1, 2, 3 จะอ่าน yì (เช่น 一起 yìqǐ)",
        example: { hanzi: "一个", written: "yī gè", spoken: "yí gè", meaning: "หนึ่งอัน / หนึ่งคน" }
      }
    ],
    listeningDrill: [
      { target: "mā", hanzi: "妈", tone: 1, meaning: "แม่" },
      { target: "má", hanzi: "麻", tone: 2, meaning: "ป่าน" },
      { target: "mǎ", hanzi: "马", tone: 3, meaning: "ม้า" },
      { target: "mà", hanzi: "骂", tone: 4, meaning: "ดุ" },
      { target: "bā", hanzi: "八", tone: 1, meaning: "แปด" },
      { target: "bá", hanzi: "拔", tone: 2, meaning: "ถอน" },
      { target: "bǎ", hanzi: "把", tone: 3, meaning: "จับ/กำ" },
      { target: "bà", hanzi: "爸", tone: 4, meaning: "พ่อ" }
    ],
    quiz: [
      {
        q: "คำว่า 你好 (nǐ hǎo) เวลาพูดจริงพยางค์แรก (你) ออกเสียงเป็นวรรณยุกต์ใด?",
        options: ["เสียงที่ 1 (nī)", "เสียงที่ 2 (ní)", "เสียงที่ 4 (nì)"],
        answer: 1,
        explanation: "ตามกฎ Tone Sandhi เสียง 3 เจอเสียง 3 ตัวหน้าจะเปลี่ยนเป็นเสียงที่ 2 จึงออกเสียงว่า ní hǎo"
      },
      {
        q: "คำว่า 不是 (ไม่ + ใช่) ออกเสียงอย่างไรให้เป็นธรรมชาติ?",
        options: ["bù shì", "bú shì", "bū shì"],
        answer: 1,
        explanation: "คำว่า 不 (bù) เมื่อตามด้วยเสียงที่ 4 (shì) จะเปลี่ยนเป็นเสียงที่ 2 อ่านว่า bú shì"
      }
    ]
  },
  {
    id: 3,
    code: "LEVEL 3",
    title: "FIRST 100 WORDS — คลังคำศัพท์ 100 คำแรก",
    subtitle: "คำศัพท์พื้นฐาน 12 หมวดหมู่ที่ใช้บ่อยที่สุดในชีวิตประจำวัน",
    xpReward: 250,
    type: "vocab_intro",
    quiz: [
      {
        q: "คำว่า 谢谢 (Xièxie) แปลว่าอะไร?",
        options: ["ขอโทษ", "ขอบคุณ", "ลาก่อน"],
        answer: 1,
        explanation: "谢谢 (Xièxie) แปลว่า ขอบคุณ ส่วน ขอโทษ คือ 对不起 (Duìbuqǐ)"
      },
      {
        q: "คำว่า 多少钱 (Duōshao qián) ใช้ถามเรื่องใด?",
        options: ["กี่โมงแล้ว", "ราคาเท่าไหร่", "อายุเท่าไหร่"],
        answer: 1,
        explanation: "多少 (duōshao) = เท่าไหร่ และ 钱 (qián) = เงิน รวมกันแปลว่า ราคาเท่าไหร่"
      }
    ]
  },
  {
    id: 4,
    code: "LEVEL 4",
    title: "BUILD YOUR FIRST SENTENCE — สร้างประโยคจากศูนย์",
    subtitle: "เข้าใจโครงสร้างไวยากรณ์พื้นฐานและฝึกเรียงประโยคด้วยตัวเอง",
    xpReward: 300,
    type: "sentences",
    sentences: [
      {
        id: "s1",
        hanzi: "我是学生。",
        pinyin: "Wǒ shì xuésheng.",
        thai: "ฉันเป็นนักเรียน",
        words: [
          { hanzi: "我", pinyin: "Wǒ", meaning: "ฉัน" },
          { hanzi: "是", pinyin: "shì", meaning: "เป็น / คือ" },
          { hanzi: "学生", pinyin: "xuésheng", meaning: "นักเรียน" }
        ],
        grammar: "โครงสร้าง A 是 B ใช้บอกสถานะหรืออาชีพ เหมือนคำว่า 'เป็น/คือ' ในภาษาไทย โดยคำว่า 是 ไม่ต้องผันรูปตามประธาน"
      },
      {
        id: "s2",
        hanzi: "我喜欢吃饭。",
        pinyin: "Wǒ xǐhuan chīfàn.",
        thai: "ฉันชอบกินข้าว",
        words: [
          { hanzi: "我", pinyin: "Wǒ", meaning: "ฉัน" },
          { hanzi: "喜欢", pinyin: "xǐhuan", meaning: "ชอบ" },
          { hanzi: "吃饭", pinyin: "chīfàn", meaning: "กินข้าว" }
        ],
        grammar: "คำว่า 喜欢 (xǐhuan = ชอบ) สามารถวางหน้าคำนามหรือคำกริยาได้ทันทีโดยไม่ต้องมีคำเชื่อม"
      },
      {
        id: "s3",
        hanzi: "你叫什么名字？",
        pinyin: "Nǐ jiào shénme míngzi?",
        thai: "คุณชื่ออะไร?",
        words: [
          { hanzi: "你", pinyin: "Nǐ", meaning: "คุณ" },
          { hanzi: "叫", pinyin: "jiào", meaning: "ชื่อว่า / เรียกว่า" },
          { hanzi: "什么", pinyin: "shénme", meaning: "อะไร" },
          { hanzi: "名字", pinyin: "míngzi", meaning: "ชื่อ" }
        ],
        grammar: "คำแสดงคำถามในภาษาจีน (เช่น 什么 อะไร) จะวางไว้ในตำแหน่งเดียวกับคำตอบ ไม่ต้องย้ายไปไว้ต้นประโยคเหมือนภาษาอังกฤษ"
      },
      {
        id: "s4",
        hanzi: "你会说中文吗？",
        pinyin: "Nǐ huì shuō Zhōngwén ma?",
        thai: "คุณพูดภาษาจีนได้ไหม?",
        words: [
          { hanzi: "你", pinyin: "Nǐ", meaning: "คุณ" },
          { hanzi: "会", pinyin: "huì", meaning: "สามารถ / เป็น (ทักษะที่เรียนรู้)" },
          { hanzi: "说", pinyin: "shuō", meaning: "พูด" },
          { hanzi: "中文", pinyin: "Zhōngwén", meaning: "ภาษาจีน" },
          { hanzi: "吗", pinyin: "ma", meaning: "ไหม" }
        ],
        grammar: "เติม 吗 (ma) ไว้ท้ายประโยคบอกเล่า จะเปลี่ยนเป็นประโยคคำถาม 'ใช่หรือไม่ / ได้ไหม' ทันที"
      },
      {
        id: "s5",
        hanzi: "我想去学校。",
        pinyin: "Wǒ xiǎng qù xuéxiào.",
        thai: "ฉันอยากไปโรงเรียน",
        words: [
          { hanzi: "我", pinyin: "Wǒ", meaning: "ฉัน" },
          { hanzi: "想", pinyin: "xiǎng", meaning: "อยาก / คิดถึง" },
          { hanzi: "去", pinyin: "qù", meaning: "ไป" },
          { hanzi: "学校", pinyin: "xuéxiào", meaning: "โรงเรียน" }
        ],
        grammar: "想 (xiǎng) เมื่อตามด้วยคำกริยา (去 = ไป) จะแปลว่า 'อยากจะ...' เป็นโครงสร้างที่ใช้บ่อยมากในชีวิตประจำวัน"
      }
    ],
    quiz: [
      {
        q: "ถ้าต้องการถามว่า 'คุณชอบดื่มชาไหม?' ควรวางคำว่า 吗 ไว้ที่ใด?",
        options: ["ต้นประโยค (吗你喜欢喝茶？)", "ท้ายประโยค (你喜欢喝茶吗？)", "หลังประธาน (你吗喜欢喝茶？)"],
        answer: 1,
        explanation: "吗 (ma) เป็นคำเสริมน้ำเสียงแสดงคำถาม ต้องวางไว้ท้ายประโยคเสมอ"
      }
    ]
  },
  {
    id: 5,
    code: "LEVEL 5",
    title: "DAILY CONVERSATION — บทสนทนาสถานการณ์จริง",
    subtitle: "ฝึกโต้ตอบในร้านอาหาร ร้านกาแฟ ซื้อของ ถามทาง และที่ทำงาน",
    xpReward: 350,
    type: "dialogues",
    scenarios: [
      {
        id: "d1",
        title: "1. ทักทายและแนะนำตัว",
        context: "พบเพื่อนร่วมงานหรือเพื่อนใหม่ชาวจีนครั้งแรก",
        lines: [
          { speaker: "A", hanzi: "你好！我叫大卫，你叫什么名字？", pinyin: "Nǐ hǎo! Wǒ jiào Dàwèi, nǐ jiào shénme míngzi?", thai: "สวัสดี! ฉันชื่อเดวิด คุณชื่ออะไร?" },
          { speaker: "B", hanzi: "你好！我叫小美。很高兴认识你。", pinyin: "Nǐ hǎo! Wǒ jiào Xiǎoměi. Hěn gāoxìng rènshi nǐ.", thai: "สวัสดี! ฉันชื่อเสี่ยวเหม่ย ยินดีที่ได้รู้จักคุณ" },
          { speaker: "A", hanzi: "我也很高兴认识你。你是泰国人吗？", pinyin: "Wǒ yě hěn gāoxìng rènshi nǐ. Nǐ shì Tàiguórén ma?", thai: "ฉันก็ยินดีที่ได้รู้จักคุณเช่นกัน คุณเป็นคนไทยใช่ไหม?" },
          { speaker: "B", hanzi: "对，我是泰国人。", pinyin: "Duì, wǒ shì Tàiguórén.", thai: "ใช่ ฉันเป็นคนไทย" }
        ]
      },
      {
        id: "d2",
        title: "2. สั่งเครื่องดื่มและอาหาร",
        context: "สั่งกาแฟและอาหารกลางวันในร้านที่ประเทศจีน",
        lines: [
          { speaker: "พนักงาน", hanzi: "你好，请问你要喝点什么？", pinyin: "Nǐ hǎo, qǐngwèn nǐ yào hē diǎn shénme?", thai: "สวัสดีครับ ขอถามหน่อยว่าคุณต้องการดื่มอะไรครับ?" },
          { speaker: "คุณ", hanzi: "我要一杯冰美式咖啡，谢谢。", pinyin: "Wǒ yào yì bēi bīng Měishì kāfēi, xièxie.", thai: "ฉันเอาอเมริกาโนเย็น 1 แก้ว ขอบคุณ" },
          { speaker: "พนักงาน", hanzi: "好的，还要别的吗？", pinyin: "Hǎo de, hái yào biéde ma?", thai: "ได้ครับ ยังต้องการอย่างอื่นอีกไหมครับ?" },
          { speaker: "คุณ", hanzi: "不要了，一共多少钱？", pinyin: "Bú yào le, yígòng duōshao qián?", thai: "ไม่เอาแล้ว ทั้งหมดราคาเท่าไหร่?" }
        ]
      },
      {
        id: "d3",
        title: "3. ซื้อของและต่อราคา",
        context: "เลือกซื้อของฝากและสอบถามราคา",
        lines: [
          { speaker: "คุณ", hanzi: "老板，这个多少钱？", pinyin: "Lǎobǎn, zhège duōshao qián?", thai: "เถ้าแก่ อันนี้ราคาเท่าไหร่?" },
          { speaker: "เจ้าของร้าน", hanzi: "这个五十块钱。", pinyin: "Zhège wǔshí kuài qián.", thai: "อันนี้ 50 หยวน" },
          { speaker: "คุณ", hanzi: "太贵了，便宜一点可以吗？", pinyin: "Tài guì le, piányi yìdiǎn kěyǐ ma?", thai: "แพงเกินไปแล้ว ลดราคาหน่อยได้ไหม?" },
          { speaker: "เจ้าของร้าน", hanzi: "好吧，四十块给你。", pinyin: "Hǎo ba, sìshí kuài gěi nǐ.", thai: "ก็ได้ 40 หยวนให้คุณ" }
        ]
      },
      {
        id: "d4",
        title: "4. ถามทางและเดินทาง",
        context: "ถามทางไปสถานีรถไฟใต้ดิน",
        lines: [
          { speaker: "คุณ", hanzi: "请问，地铁站在哪里？", pinyin: "Qǐngwèn, dìtiězhàn zài nǎlǐ?", thai: "ขอโทษนะครับ สถานีรถไฟใต้ดินอยู่ที่ไหน?" },
          { speaker: "คนท้องถิ่น", hanzi: "一直往前走，然后往左拐就到了。", pinyin: "Yìzhí wǎng qián zǒu, ránhòu wǎng zuǒ guǎi jiù dào le.", thai: "เดินตรงไปข้างหน้าเรื่อยๆ จากนั้นเลี้ยวซ้ายก็ถึงแล้ว" },
          { speaker: "คุณ", hanzi: "走过去要多长时间？", pinyin: "Zǒu guòqù yào duō cháng shíjiān?", thai: "เดินไปใช้เวลานานเท่าไหร่?" },
          { speaker: "คนท้องถิ่น", hanzi: "大概五分钟。", pinyin: "Dàgài wǔ fēnzhōng.", thai: "ประมาณ 5 นาที" }
        ]
      },
      {
        id: "d5",
        title: "5. สนทนาในที่ทำงานและโทรศัพท์",
        context: "ติดต่อประสานงานเบื้องต้น",
        lines: [
          { speaker: "A", hanzi: "喂，你好！请问王经理在吗？", pinyin: "Wéi, nǐ hǎo! Qǐngwèn Wáng jīnglǐ zài ma?", thai: "ฮัลโหล สวัสดีครับ ขอเรียนสายผู้จัดการหวังอยู่ไหมครับ?" },
          { speaker: "B", hanzi: "他现在在开会，请稍等一下。", pinyin: "Tā xiànzài zài kāihuì, qǐng shāoděng yíxià.", thai: "ตอนนี้เขากำลังประชุมอยู่ กรุณารอสักครู่" },
          { speaker: "A", hanzi: "好的，没关系，我下午再打给他。", pinyin: "Hǎo de, méi guānxi, wǒ xiàwǔ zài dǎ gěi tā.", thai: "ได้ครับ ไม่เป็นไร ตอนบ่ายฉันค่อยโทรหาเขาใหม่" }
        ]
      }
    ],
    quiz: [
      {
        q: "หากต้องการต่อรองราคาว่า 'แพงเกินไปแล้ว ลดหน่อยได้ไหม?' ต้องพูดอย่างไร?",
        options: ["太好了，谢谢你。", "太贵了，便宜一点可以吗？", "我不知道多少钱。"],
        answer: 1,
        explanation: "太贵了 (tài guì le) = แพงเกินไปแล้ว, 便宜一点 (piányi yìdiǎn) = ถูกลงหน่อย"
      }
    ]
  },
  {
    id: 6,
    code: "LEVEL 6",
    title: "THINK IN CHINESE — ฝึกคิดและตอบเป็นภาษาจีนทันที",
    subtitle: "ดูสถานการณ์ ตอบคำถามโดยไม่พึ่งคำแปล และสร้างประโยคจากภาพในหัว",
    xpReward: 400,
    type: "think",
    prompts: [
      {
        sceneEmoji: "☕🥐",
        sceneTitle: "สถานการณ์ที่ 1: เช้าวันจันทร์ที่ร้านกาแฟ",
        cueThai: "คุณเดินเข้าร้านกาแฟ พนักงานถามว่า '你要喝什么？' (คุณอยากดื่มอะไร?) จงตอบเป็นภาษาจีนด้วยเสียงพูดหรือพิมพ์ประโยค",
        hints: ["我要一杯咖啡 (ฉันเอากาแฟ 1 แก้ว)", "我想喝冰茶 (ฉันอยากดื่มชาเย็น)"],
        targetSample: "我要一杯咖啡",
        targetPinyin: "Wǒ yào yì bēi kāfēi"
      },
      {
        sceneEmoji: "🚕🗺️",
        sceneTitle: "สถานการณ์ที่ 2: ขึ้นแท็กซี่ไปสนามบิน",
        cueThai: "คนขับแท็กซี่ถามว่า '你去哪里？' (คุณจะไปไหน?) จงตอบว่า 'ฉันจะไปสนามบิน'",
        hints: ["我去机场 (Wǒ qù jīchǎng)"],
        targetSample: "我去机场",
        targetPinyin: "Wǒ qù jīchǎng"
      },
      {
        sceneEmoji: "🍜🌶️",
        sceneTitle: "สถานการณ์ที่ 3: สั่งอาหารไม่ใส่เผ็ด",
        cueThai: "คุณสั่งก๋วยเตี๋ยว 1 ชาม และต้องการบอกว่า 'ไม่เอาเผ็ด'",
        hints: ["我要一碗面条，不要辣 (Wǒ yào yì wǎn miàntiáo, bú yào là)"],
        targetSample: "我要一碗面条，不要辣",
        targetPinyin: "Wǒ yào yì wǎn miàntiáo, bú yào là"
      }
    ],
    quiz: [
      {
        q: "เมื่อได้ยินคำถามว่า '你去哪里？' (Nǐ qù nǎlǐ?) ความหมายที่คนถามต้องการรู้คืออะไร?",
        options: ["คุณมาจากที่ไหน", "คุณกำลังจะไปที่ไหน", "คุณกินข้าวหรือยัง"],
        answer: 1,
        explanation: "去 (qù) แปลว่า ไป และ 哪里 (nǎlǐ) แปลว่า ที่ไหน"
      }
    ]
  },
  {
    id: 7,
    code: "LEVEL 7",
    title: "REAL CONVERSATION — สนทนาสดกับ AI เจ้าของภาษา",
    subtitle: "จำลองสถานการณ์จริงกับตัวละคร AI พร้อมแก้ไวยากรณ์ทีละประโยค",
    xpReward: 450,
    type: "ai_bridge",
    quiz: [
      {
        q: "ในการฝึกสนทนาจริง หากนึกคำศัพท์ไม่ออกควรทำอย่างไร?",
        options: ["หยุดพูดทันที", "ใช้ประโยคสั้นๆ ที่รู้ เช่น 我不知道 (ฉันไม่รู้) หรือ 请再说一遍 (กรุณาพูดอีกครั้ง)", "พูดภาษาไทยปนไปเลย"],
        answer: 1,
        explanation: "การเอาตัวรอดด้วยประโยคพื้นฐานอย่าง 请再说一遍 (Qǐng zài shuō yí biàn) ช่วยให้บทสนทนาดำเนินต่อได้จริง"
      }
    ]
  },
  {
    id: 8,
    code: "LEVEL 8",
    title: "ADVANCED SPEAKING — เล่าเรื่อง แสดงความเห็น & เชื่อมโยง HSK",
    subtitle: "การเชื่อมประโยคซับซ้อน การเล่าประสบการณ์ และแนวทางเตรียมสอบ HSK",
    xpReward: 500,
    type: "advanced",
    topics: [
      {
        title: "โครงสร้างเชื่อมเหตุและผล: 因为...所以... (เพราะว่า...ดังนั้น...)",
        hanzi: "因为今天下雨，所以我不想出去。",
        pinyin: "Yīnwèi jīntiān xiàyǔ, suǒyǐ wǒ bù xiǎng chūqù.",
        thai: "เพราะว่าวันนี้ฝนตก ดังนั้นฉันจึงไม่อยากออกไปข้างนอก",
        hskTag: "เทียบเท่าระดับ HSK 2"
      },
      {
        title: "โครงสร้างแสดงความเห็น: 我觉得... (ฉันรู้สึกว่า / ฉันคิดว่า...)",
        hanzi: "我觉得学习汉语很有意思，但是汉字有点难。",
        pinyin: "Wǒ juéde xuéxí Hànyǔ hěn yǒu yìsi, dànshì Hànzì yǒudiǎn nán.",
        thai: "ฉันคิดว่าการเรียนภาษาจีนน่าสนใจมาก แต่อักษรจีนยากนิดหน่อย",
        hskTag: "เทียบเท่าระดับ HSK 2-3"
      },
      {
        title: "การเล่าประสบการณ์ในอดีตด้วย 过 (guò): เคย...",
        hanzi: "我去过北京，那里的烤鸭非常好吃。",
        pinyin: "Wǒ qù guo Běijīng, nàlǐ de kǎoyā fēicháng hǎochī.",
        thai: "ฉันเคยไปปักกิ่ง เป็ดปักกิ่งที่นั่นอร่อยมากๆ",
        hskTag: "เทียบเท่าระดับ HSK 2"
      }
    ],
    hskDisclaimer: "หมายเหตุสำคัญ: เนื้อหาในหลักสูตรนี้ครอบคลุมทักษะการฟังและการพูดที่สอดคล้องกับมาตรฐานคำศัพท์และไวยากรณ์ HSK ระดับ 1–3 เพื่อเป็นพื้นฐานในการเตรียมตัวสอบ อย่างไรก็ตาม การผ่านบทเรียนในแอปพลิเคชันนี้ไม่ได้เป็นการรับรองผลการสอบ HSK อย่างเป็นทางการ ผู้เรียนควรฝึกทำข้อสอบการอ่านและการเขียนเพิ่มเติมตามเกณฑ์ของสถาบันขงจื่อ (Hanban / Chinese Testing International)",
    quiz: [
      {
        q: "คำเชื่อมใดใช้คู่กับ 因为 (yīnwèi = เพราะว่า) เพื่อบอกผลลัพธ์?",
        options: ["但是 (dànshì = แต่)", "所以 (suǒyǐ = ดังนั้น)", "或者 (huòzhě = หรือว่า)"],
        answer: 1,
        explanation: "因为...所以... (yīnwèi... suǒyǐ...) เป็นโครงสร้างคู่กัน แปลว่า เพราะว่า...ดังนั้น..."
      }
    ]
  }
];

// 100 VERIFIED CORE CHINESE WORDS ACROSS 12 CATEGORIES
const VOCAB_100 = [
  // 1. คำทักทาย (Greetings)
  { id: 1, cat: "คำทักทาย", hanzi: "你好", pinyin: "nǐ hǎo", thai: "สวัสดี", example: "你好，很高兴认识你。", exPinyin: "Nǐ hǎo, hěn gāoxìng rènshi nǐ.", exThai: "สวัสดี ยินดีที่ได้รู้จักคุณ" },
  { id: 2, cat: "คำทักทาย", hanzi: "您好", pinyin: "nín hǎo", thai: "สวัสดี (สุภาพ/ผู้ใหญ่)", example: "老师，您好！", exPinyin: "Lǎoshī, nín hǎo!", exThai: "คุณครู สวัสดีครับ/ค่ะ!" },
  { id: 3, cat: "คำทักทาย", hanzi: "早上好", pinyin: "zǎoshang hǎo", thai: "สวัสดีตอนเช้า", example: "大家早上好！", exPinyin: "Dàjiā zǎoshang hǎo!", exThai: "สวัสดีตอนเช้าทุกคน!" },
  { id: 4, cat: "คำทักทาย", hanzi: "谢谢", pinyin: "xièxie", thai: "ขอบคุณ", example: "谢谢你的帮助。", exPinyin: "Xièxie nǐ de bāngzhù.", exThai: "ขอบคุณสำหรับความช่วยเหลือของคุณ" },
  { id: 5, cat: "คำทักทาย", hanzi: "不客气", pinyin: "bú kèqi", thai: "ไม่เป็นไร / ด้วยความยินดี", example: "不客气，这是我应该做的。", exPinyin: "Bú kèqi, zhè shì wǒ yīnggāi zuò de.", exThai: "ไม่เป็นไร นี่เป็นสิ่งที่ฉันควรทำ" },
  { id: 6, cat: "คำทักทาย", hanzi: "对不起", pinyin: "duìbuqǐ", thai: "ขอโทษ", example: "对不起，我迟到了。", exPinyin: "Duìbuqǐ, wǒ chídào le.", exThai: "ขอโทษ ฉันมาสายแล้ว" },
  { id: 7, cat: "คำทักทาย", hanzi: "没关系", pinyin: "méi guānxi", thai: "ไม่เป็นไร (ตอบรับคำขอโทษ)", example: "没关系，请坐吧。", exPinyin: "Méi guānxi, qǐng zuò ba.", exThai: "ไม่เป็นไร เชิญนั่งเถอะ" },
  { id: 8, cat: "คำทักทาย", hanzi: "再见", pinyin: "zàijiàn", thai: "ลาก่อน / พบกันใหม่", example: "明天见，再见！", exPinyin: "Míngtiān jiàn, zàijiàn!", exThai: "พรุ่งนี้เจอกัน ลาก่อน!" },

  // 2. แนะนำตัว (Introduction)
  { id: 9, cat: "แนะนำตัว", hanzi: "我", pinyin: "wǒ", thai: "ฉัน / ผม", example: "我是泰国人。", exPinyin: "Wǒ shì Tàiguórén.", exThai: "ฉันเป็นคนไทย" },
  { id: 10, cat: "แนะนำตัว", hanzi: "你", pinyin: "nǐ", thai: "คุณ / เธอ", example: "你好吗？", exPinyin: "Nǐ hǎo ma?", exThai: "คุณสบายดีไหม?" },
  { id: 11, cat: "แนะนำตัว", hanzi: "他", pinyin: "tā", thai: "เขา (ผู้ชาย)", example: "他是我的朋友。", exPinyin: "Tā shì wǒ de péngyou.", exThai: "เขาเป็นเพื่อนของฉัน" },
  { id: 12, cat: "แนะนำตัว", hanzi: "她", pinyin: "tā", thai: "เธอ / หล่อน (ผู้หญิง)", example: "她是汉语老师。", exPinyin: "Tā shì Hànyǔ lǎoshī.", exThai: "เธอเป็นครูสอนภาษาจีน" },
  { id: 13, cat: "แนะนำตัว", hanzi: "叫", pinyin: "jiào", thai: "ชื่อว่า / เรียกว่า", example: "我叫安娜。", exPinyin: "Wǒ jiào Ānnà.", exThai: "ฉันชื่อแอนนา" },
  { id: 14, cat: "แนะนำตัว", hanzi: "名字", pinyin: "míngzi", thai: "ชื่อ", example: "你的名字很好听。", exPinyin: "Nǐ de míngzi hěn hǎotīng.", exThai: "ชื่อของคุณไพเราะมาก" },
  { id: 15, cat: "แนะนำตัว", hanzi: "泰国", pinyin: "Tàiguó", thai: "ประเทศไทย", example: "我喜欢泰国菜。", exPinyin: "Wǒ xǐhuan Tàiguócài.", exThai: "ฉันชอบอาหารไทย" },
  { id: 16, cat: "แนะนำตัว", hanzi: "中国", pinyin: "Zhōngguó", thai: "ประเทศจีน", example: "我想去中国旅游。", exPinyin: "Wǒ xiǎng qù Zhōngguó lǚyóu.", exThai: "ฉันอยากไปเที่ยวประเทศจีน" },

  // 3. ตัวเลข (Numbers)
  { id: 17, cat: "ตัวเลข", hanzi: "一", pinyin: "yī", thai: "หนึ่ง (1)", example: "我有一个问题。", exPinyin: "Wǒ yǒu yí gè wèntí.", exThai: "ฉันมีคำถาม 1 ข้อ" },
  { id: 18, cat: "ตัวเลข", hanzi: "二", pinyin: "èr", thai: "สอง (2)", example: "现在两点钟。", exPinyin: "Xiànzài liǎng diǎnzhōng.", exThai: "ตอนนี้เวลาบ่ายสองโมง (ใช้ 两 บอกจำนวน)" },
  { id: 19, cat: "ตัวเลข", hanzi: "三", pinyin: "sān", thai: "สาม (3)", example: "我有三本书。", exPinyin: "Wǒ yǒu sān běn shū.", exThai: "ฉันมีหนังสือ 3 เล่ม" },
  { id: 20, cat: "ตัวเลข", hanzi: "四", pinyin: "sì", thai: "สี่ (4)", example: "四月很热。", exPinyin: "Sìyuè hěn rè.", exThai: "เดือนเมษายนร้อนมาก" },
  { id: 21, cat: "ตัวเลข", hanzi: "五", pinyin: "wǔ", thai: "ห้า (5)", example: "五个人。", exPinyin: "Wǔ gè rén.", exThai: "คน 5 คน" },
  { id: 22, cat: "ตัวเลข", hanzi: "六", pinyin: "liù", thai: "หก (6)", example: "六点起床。", exPinyin: "Liù diǎn qǐchuáng.", exThai: "ตื่นนอนตอน 6 โมง" },
  { id: 23, cat: "ตัวเลข", hanzi: "七", pinyin: "qī", thai: "เจ็ด (7)", example: "一个星期有七天。", exPinyin: "Yí gè xīngqī yǒu qī tiān.", exThai: "หนึ่งสัปดาห์มี 7 วัน" },
  { id: 24, cat: "ตัวเลข", hanzi: "八", pinyin: "bā", thai: "แปด (8)", example: "八月去北京。", exPinyin: "Bāyuè qù Běijīng.", exThai: "เดือนสิงหาคมไปปักกิ่ง" },
  { id: 25, cat: "ตัวเลข", hanzi: "九", pinyin: "jiǔ", thai: "เก้า (9)", example: "九块钱。", exPinyin: "Jiǔ kuài qián.", exThai: "เงิน 9 หยวน" },
  { id: 26, cat: "ตัวเลข", hanzi: "十", pinyin: "shí", thai: "สิบ (10)", example: "十分钟。", exPinyin: "Shí fēnzhōng.", exThai: "สิบนาที" },
  { id: 27, cat: "ตัวเลข", hanzi: "百", pinyin: "bǎi", thai: "ร้อย (100)", example: "一百块。", exPinyin: "Yìbǎi kuài.", exThai: "หนึ่งร้อยหยวน" },

  // 4. วัน เวลา (Time & Days)
  { id: 28, cat: "วัน เวลา", hanzi: "今天", pinyin: "jīntiān", thai: "วันนี้", example: "今天天气很好。", exPinyin: "Jīntiān tiānqì hěn hǎo.", exThai: "วันนี้อากาศดีมาก" },
  { id: 29, cat: "วัน เวลา", hanzi: "明天", pinyin: "míngtiān", thai: "พรุ่งนี้", example: "明天见！", exPinyin: "Míngtiān jiàn!", exThai: "พรุ่งนี้เจอกัน!" },
  { id: 30, cat: "วัน เวลา", hanzi: "昨天", pinyin: "zuótiān", thai: "เมื่อวาน", example: "昨天我去了学校。", exPinyin: "Zuótiān wǒ qù le xuéxiào.", exThai: "เมื่อวานฉันไปโรงเรียนมา" },
  { id: 31, cat: "วัน เวลา", hanzi: "现在", pinyin: "xiànzài", thai: "ตอนนี้ / ปัจจุบัน", example: "现在几点了？", exPinyin: "Xiànzài jǐ diǎn le?", exThai: "ตอนนี้กี่โมงแล้ว?" },
  { id: 32, cat: "วัน เวลา", hanzi: "点", pinyin: "diǎn", thai: "โมง / นาฬิกา", example: "现在八点。", exPinyin: "Xiànzài bā diǎn.", exThai: "ตอนนี้แปดโมง" },
  { id: 33, cat: "วัน เวลา", hanzi: "分钟", pinyin: "fēnzhōng", thai: "นาที", example: "等我五分钟。", exPinyin: "Děng wǒ wǔ fēnzhōng.", exThai: "รอฉัน 5 นาที" },
  { id: 34, cat: "วัน เวลา", hanzi: "星期", pinyin: "xīngqī", thai: "สัปดาห์ / วันในสัปดาห์", example: "今天星期一。", exPinyin: "Jīntiān xīngqī yī.", exThai: "วันนี้วันจันทร์" },
  { id: 35, cat: "วัน เวลา", hanzi: "年", pinyin: "nián", thai: "ปี", example: "新年快乐！", exPinyin: "Xīnnián kuàilè!", exThai: "สวัสดีปีใหม่!" },

  // 5. ครอบครัว (Family)
  { id: 36, cat: "ครอบครัว", hanzi: "爸爸", pinyin: "bàba", thai: "พ่อ", example: "我爸爸是医生。", exPinyin: "Wǒ bàba shì yīshēng.", exThai: "พ่อของฉันเป็นหมอ" },
  { id: 37, cat: "ครอบครัว", hanzi: "妈妈", pinyin: "māma", thai: "แม่", example: "妈妈做的菜很好吃。", exPinyin: "Māma zuò de cài hěn hǎochī.", exThai: "อาหารที่แม่ทำอร่อยมาก" },
  { id: 38, cat: "ครอบครัว", hanzi: "哥哥", pinyin: "gēge", thai: "พี่ชาย", example: "我哥哥在北京工作。", exPinyin: "Wǒ gēge zài Běijīng gōngzuò.", exThai: "พี่ชายของฉันทำงานที่ปักกิ่ง" },
  { id: 39, cat: "ครอบครัว", hanzi: "姐姐", pinyin: "jiějie", thai: "พี่สาว", example: "姐姐喜欢看书。", exPinyin: "Jiějie xǐhuan kànshū.", exThai: "พี่สาวชอบอ่านหนังสือ" },
  { id: 40, cat: "ครอบครัว", hanzi: "弟弟", pinyin: "dìdi", thai: "น้องชาย", example: "弟弟今年十岁。", exPinyin: "Dìdi jīnnián shí suì.", exThai: "น้องชายปีนี้อายุ 10 ขวบ" },
  { id: 41, cat: "ครอบครัว", hanzi: "妹妹", pinyin: "mèimei", thai: "น้องสาว", example: "我妹妹很可爱。", exPinyin: "Wǒ mèimei hěn kě'ài.", exThai: "น้องสาวของฉันน่ารักมาก" },
  { id: 42, cat: "ครอบครัว", hanzi: "朋友", pinyin: "péngyou", thai: "เพื่อน", example: "他是我的好朋友。", exPinyin: "Tā shì wǒ de hǎo péngyou.", exThai: "เขาเป็นเพื่อนสนิทของฉัน" },

  // 6. อาหาร (Food)
  { id: 43, cat: "อาหาร", hanzi: "米饭", pinyin: "mǐfàn", thai: "ข้าวสวย", example: "我要一碗米饭。", exPinyin: "Wǒ yào yì wǎn mǐfàn.", exThai: "ฉันเอาข้าวสวย 1 ถ้วย" },
  { id: 44, cat: "อาหาร", hanzi: "面条", pinyin: "miàntiáo", thai: "ก๋วยเตี๋ยว / บะหมี่", example: "我喜欢吃面条。", exPinyin: "Wǒ xǐhuan chī miàntiáo.", exThai: "ฉันชอบกินก๋วยเตี๋ยว" },
  { id: 45, cat: "อาหาร", hanzi: "鸡肉", pinyin: "jīròu", thai: "เนื้อไก่", example: "这个鸡肉很好吃。", exPinyin: "Zhège jīròu hěn hǎochī.", exThai: "เนื้อไก่นี้อร่อยมาก" },
  { id: 46, cat: "อาหาร", hanzi: "鸡蛋", pinyin: "jīdàn", thai: "ไข่ไก่", example: "早上我吃了一个鸡蛋。", exPinyin: "Zǎoshang wǒ chī le yí gè jīdàn.", exThai: "ตอนเช้าฉันกินไข่ไก่ไป 1 ฟอง" },
  { id: 47, cat: "อาหาร", hanzi: "水果", pinyin: "shuǐguǒ", thai: "ผลไม้", example: "多吃水果对身体好。", exPinyin: "Duō chī shuǐguǒ duì shēntǐ hǎo.", exThai: "กินผลไม้เยอะๆ ดีต่อสุขภาพ" },
  { id: 48, cat: "อาหาร", hanzi: "苹果", pinyin: "píngguǒ", thai: "แอปเปิ้ล", example: "我想买五个苹果。", exPinyin: "Wǒ xiǎng mǎi wǔ gè píngguǒ.", exThai: "ฉันอยากซื้อแอปเปิ้ล 5 ลูก" },
  { id: 49, cat: "อาหาร", hanzi: "好吃", pinyin: "hǎochī", thai: "อร่อย", example: "中国菜真好吃！", exPinyin: "Zhōngguócài zhēn hǎochī!", exThai: "อาหารจีนอร่อยจริงๆ!" },
  { id: 50, cat: "อาหาร", hanzi: "辣", pinyin: "là", thai: "เผ็ด", example: "我不吃辣。", exPinyin: "Wǒ bù chī là.", exThai: "ฉันไม่กินเผ็ด" },

  // 7. เครื่องดื่ม (Drinks)
  { id: 51, cat: "เครื่องดื่ม", hanzi: "水", pinyin: "shuǐ", thai: "น้ำ", example: "请给我一杯水。", exPinyin: "Qǐng gěi wǒ yì bēi shuǐ.", exThai: "กรุณาเอาน้ำให้ฉัน 1 แก้ว" },
  { id: 52, cat: "เครื่องดื่ม", hanzi: "茶", pinyin: "chá", thai: "ชา", example: "中国人喜欢喝茶。", exPinyin: "Zhōngguórén xǐhuan hē chá.", exThai: "คนจีนชอบดื่มชา" },
  { id: 53, cat: "เครื่องดื่ม", hanzi: "咖啡", pinyin: "kāfēi", thai: "กาแฟ", example: "我每天早上喝咖啡。", exPinyin: "Wǒ měitiān zǎoshang hē kāfēi.", exThai: "ฉันดื่มกาแฟทุกเช้า" },
  { id: 54, cat: "เครื่องดื่ม", hanzi: "牛奶", pinyin: "niúnǎi", thai: "นมวัว", example: "孩子喜欢喝牛奶。", exPinyin: "Háizi xǐhuan hē niúnǎi.", exThai: "เด็กๆ ชอบดื่มนม" },
  { id: 55, cat: "เครื่องดื่ม", hanzi: "果汁", pinyin: "guǒzhī", thai: "น้ำผลไม้", example: "我要一杯橙汁。", exPinyin: "Wǒ yào yì bēi chéngzhī.", exThai: "ฉันเอาน้ำส้ม 1 แก้ว" },
  { id: 56, cat: "เครื่องดื่ม", hanzi: "冰", pinyin: "bīng", thai: "น้ำแข็ง / เย็น", example: "我要冰水。", exPinyin: "Wǒ yào bīngshuǐ.", exThai: "ฉันเอาน้ำเย็น" },

  // 8. สถานที่ (Places)
  { id: 57, cat: "สถานที่", hanzi: "家", pinyin: "jiā", thai: "บ้าน / ครอบครัว", example: "我想回家。", exPinyin: "Wǒ xiǎng huí jiā.", exThai: "ฉันอยากกลับบ้าน" },
  { id: 58, cat: "สถานที่", hanzi: "学校", pinyin: "xuéxiào", thai: "โรงเรียน", example: "我们的学校很大。", exPinyin: "Wǒmen de xuéxiào hěn dà.", exThai: "โรงเรียนของพวกเราใหญ่มาก" },
  { id: 59, cat: "สถานที่", hanzi: "医院", pinyin: "yīyuàn", thai: "โรงพยาบาล", example: "他在医院工作。", exPinyin: "Tā zài yīyuàn gōngzuò.", exThai: "เขาทำงานที่โรงพยาบาล" },
  { id: 60, cat: "สถานที่", hanzi: "饭店", pinyin: "fàndiàn", thai: "ร้านอาหาร / โรงแรม", example: "这家饭店很有名。", exPinyin: "Zhè jiā fàndiàn hěn yǒumíng.", exThai: "ร้านอาหารแห่งนี้มีชื่อเสียงมาก" },
  { id: 61, cat: "สถานที่", hanzi: "商店", pinyin: "shāngdiàn", thai: "ร้านค้า", example: "我去商店买东西。", exPinyin: "Wǒ qù shāngdiàn mǎi dōngxi.", exThai: "ฉันไปร้านค้าเพื่อซื้อของ" },
  { id: 62, cat: "สถานที่", hanzi: "机场", pinyin: "jīchǎng", thai: "สนามบิน", example: "去机场要一个小时。", exPinyin: "Qù jīchǎng yào yí gè xiǎoshí.", exThai: "ไปสนามบินใช้เวลา 1 ชั่วโมง" },
  { id: 63, cat: "สถานที่", hanzi: "卫生间", pinyin: "wèishēngjiān", thai: "ห้องน้ำ", example: "请问，卫生间在哪里？", exPinyin: "Qǐngwèn, wèishēngjiān zài nǎlǐ?", exThai: "ขอโทษครับ ห้องน้ำอยู่ที่ไหน?" },

  // 9. การเดินทาง (Transportation)
  { id: 64, cat: "การเดินทาง", hanzi: "出租车", pinyin: "chūzūchē", thai: "รถแท็กซี่", example: "我们坐出租车去吧。", exPinyin: "Wǒmen zuò chūzūchē qù ba.", exThai: "พวกเรานั่งแท็กซี่ไปกันเถอะ" },
  { id: 65, cat: "การเดินทาง", hanzi: "地铁", pinyin: "dìtiě", thai: "รถไฟใต้ดิน", example: "坐地铁很快。", exPinyin: "Zuò dìtiě hěn kuài.", exThai: "นั่งรถไฟใต้ดินเร็วมาก" },
  { id: 66, cat: "การเดินทาง", hanzi: "飞机", pinyin: "fēijī", thai: "เครื่องบิน", example: "我坐飞机去上海。", exPinyin: "Wǒ zuò fēijī qù Shànghǎi.", exThai: "ฉันนั่งเครื่องบินไปเซี่ยงไฮ้" },
  { id: 67, cat: "การเดินทาง", hanzi: "左边", pinyin: "zuǒbiān", thai: "ด้านซ้าย", example: "银行在左边。", exPinyin: "Yínháng zài zuǒbiān.", exThai: "ธนาคารอยู่ด้านซ้าย" },
  { id: 68, cat: "การเดินทาง", hanzi: "右边", pinyin: "yòubiān", thai: "ด้านขวา", example: "往右边走。", exPinyin: "Wǎng yòubiān zǒu.", exThai: "เดินไปทางขวา" },
  { id: 69, cat: "การเดินทาง", hanzi: "前面", pinyin: "qiánmiàn", thai: "ด้านหน้า", example: "前面就是车站。", exPinyin: "Qiánmiàn jiù shì chēzhàn.", exThai: "ข้างหน้าก็คือสถานีรถแล้ว" },

  // 10. การซื้อของ (Shopping)
  { id: 70, cat: "การซื้อของ", hanzi: "钱", pinyin: "qián", thai: "เงิน", example: "我没有带现金。", exPinyin: "Wǒ méiyǒu dài xiànjīn.", exThai: "ฉันไม่ได้พกเงินสด" },
  { id: 71, cat: "การซื้อของ", hanzi: "块", pinyin: "kuài", thai: "หยวน (หน่วยเงินภาษาพูด)", example: "一共二十块钱。", exPinyin: "Yígòng èrshí kuài qián.", exThai: "ทั้งหมด 20 หยวน" },
  { id: 72, cat: "การซื้อของ", hanzi: "贵", pinyin: "guì", thai: "แพง", example: "这件衣服太贵了。", exPinyin: "Zhè jiàn yīfu tài guì le.", exThai: "เสื้อตัวนี้แพงเกินไปแล้ว" },
  { id: 73, cat: "การซื้อของ", hanzi: "便宜", pinyin: "piányi", thai: "ราคาถูก", example: "这个很便宜。", exPinyin: "Zhège hěn piányi.", exThai: "อันนี้ถูกมาก" },
  { id: 74, cat: "การซื้อของ", hanzi: "买", pinyin: "mǎi", thai: "ซื้อ", example: "我想买水果。", exPinyin: "Wǒ xiǎng mǎi shuǐguǒ.", exThai: "ฉันอยากซื้อผลไม้" },
  { id: 75, cat: "การซื้อของ", hanzi: "卖", pinyin: "mài", thai: "ขาย", example: "这里卖手机吗？", exPinyin: "Zhèlǐ mài shǒujī ma?", exThai: "ที่นี่ขายโทรศัพท์มือถือไหม?" },
  { id: 76, cat: "การซื้อของ", hanzi: "东西", pinyin: "dōngxi", thai: "สิ่งของ", example: "我买了很多东西。", exPinyin: "Wǒ mǎi le hěn duō dōngxi.", exThai: "ฉันซื้อของเยอะแยะเลย" },

  // 11. คำกริยา (Common Verbs)
  { id: 77, cat: "คำกริยา", hanzi: "是", pinyin: "shì", thai: "เป็น / คือ / ใช่", example: "我是学生。", exPinyin: "Wǒ shì xuésheng.", exThai: "ฉันเป็นนักเรียน" },
  { id: 78, cat: "คำกริยา", hanzi: "有", pinyin: "yǒu", thai: "มี", example: "我有时间。", exPinyin: "Wǒ yǒu shíjiān.", exThai: "ฉันมีเวลา" },
  { id: 79, cat: "คำกริยา", hanzi: "去", pinyin: "qù", thai: "ไป", example: "你去哪儿？", exPinyin: "Nǐ qù nǎr?", exThai: "คุณไปไหน?" },
  { id: 80, cat: "คำกริยา", hanzi: "来", pinyin: "lái", thai: "มา", example: "请进来。", exPinyin: "Qǐng jìnlái.", exThai: "เชิญเข้ามา" },
  { id: 81, cat: "คำกริยา", hanzi: "吃", pinyin: "chī", thai: "กิน", example: "你吃饭了吗？", exPinyin: "Nǐ chīfàn le ma?", exThai: "คุณกินข้าวหรือยัง?" },
  { id: 82, cat: "คำกริยา", hanzi: "喝", pinyin: "hē", thai: "ดื่ม", example: "你想喝什么？", exPinyin: "Nǐ xiǎng hē shénme?", exThai: "คุณอยากดื่มอะไร?" },
  { id: 83, cat: "คำกริยา", hanzi: "看", pinyin: "kàn", thai: "ดู / มอง / อ่าน", example: "我看电影。", exPinyin: "Wǒ kàn diànyǐng.", exThai: "ฉันดูหนัง" },
  { id: 84, cat: "คำกริยา", hanzi: "听", pinyin: "tīng", thai: "ฟัง", example: "我喜欢听音乐。", exPinyin: "Wǒ xǐhuan tīng yīnyuè.", exThai: "ฉันชอบฟังเพลง" },
  { id: 85, cat: "คำกริยา", hanzi: "说", pinyin: "shuō", thai: "พูด", example: "请慢一点说。", exPinyin: "Qǐng màn yìdiǎn shuō.", exThai: "กรุณาพูดช้าลงหน่อย" },
  { id: 86, cat: "คำกริยา", hanzi: "学习", pinyin: "xuéxí", thai: "เรียน / ศึกษา", example: "我在学习汉语。", exPinyin: "Wǒ zài xuéxí Hànyǔ.", exThai: "ฉันกำลังเรียนภาษาจีน" },
  { id: 87, cat: "คำกริยา", hanzi: "工作", pinyin: "gōngzuò", thai: "ทำงาน / งาน", example: "你工作忙吗？", exPinyin: "Nǐ gōngzuò máng ma?", exThai: "งานของคุณยุ่งไหม?" },
  { id: 88, cat: "คำกริยา", hanzi: "喜欢", pinyin: "xǐhuan", thai: "ชอบ", example: "我喜欢你。", exPinyin: "Wǒ xǐhuan nǐ.", exThai: "ฉันชอบคุณ" },
  { id: 89, cat: "คำกริยา", hanzi: "想", pinyin: "xiǎng", thai: "อยาก / คิด / คิดถึง", example: "我想喝茶。", exPinyin: "Wǒ xiǎng hē chá.", exThai: "ฉันอยากดื่มชา" },
  { id: 90, cat: "คำกริยา", hanzi: "知道", pinyin: "zhīdào", thai: "รู้ / ทราบ", example: "我不知道。", exPinyin: "Wǒ bù zhīdào.", exThai: "ฉันไม่รู้" },

  // 12. คำถามทั่วไป (Questions)
  { id: 91, cat: "คำถามทั่วไป", hanzi: "什么", pinyin: "shénme", thai: "อะไร", example: "这是什么？", exPinyin: "Zhè shì shénme?", exThai: "นี่คืออะไร?" },
  { id: 92, cat: "คำถามทั่วไป", hanzi: "谁", pinyin: "shéi", thai: "ใคร", example: "他是谁？", exPinyin: "Tā shì shéi?", exThai: "เขาคือใคร?" },
  { id: 93, cat: "คำถามทั่วไป", hanzi: "哪里", pinyin: "nǎlǐ", thai: "ที่ไหน", example: "你住在哪里？", exPinyin: "Nǐ zhù zài nǎlǐ?", exThai: "คุณพักอยู่ที่ไหน?" },
  { id: 94, cat: "คำถามทั่วไป", hanzi: "几", pinyin: "jǐ", thai: "กี่ (จำนวนน้อยกว่า 10)", example: "你有几个孩子？", exPinyin: "Nǐ yǒu jǐ gè háizi?", exThai: "คุณมีลูกกี่คน?" },
  { id: 95, cat: "คำถามทั่วไป", hanzi: "多少", pinyin: "duōshao", thai: "เท่าไหร่", example: "这个多少钱？", exPinyin: "Zhège duōshao qián?", exThai: "อันนี้ราคาเท่าไหร่?" },
  { id: 96, cat: "คำถามทั่วไป", hanzi: "怎么", pinyin: "zěnme", thai: "อย่างไร / ยังไง", example: "这个字怎么读？", exPinyin: "Zhège zì zěnme dú?", exThai: "ตัวอักษรนี้อ่านว่าอย่างไร?" },
  { id: 97, cat: "คำถามทั่วไป", hanzi: "为什么", pinyin: "wèishénme", thai: "ทำไม", example: "你为什么学中文？", exPinyin: "Nǐ wèishénme xué Zhōngwén?", exThai: "ทำไมคุณถึงเรียนภาษาจีน?" },
  { id: 98, cat: "คำถามทั่วไป", hanzi: "吗", pinyin: "ma", thai: "ไหม (วางท้ายประโยค)", example: "你忙吗？", exPinyin: "Nǐ máng ma?", exThai: "คุณยุ่งไหม?" },
  { id: 99, cat: "คำถามทั่วไป", hanzi: "好", pinyin: "hǎo", thai: "ดี / ตกลง", example: "好，没问题！", exPinyin: "Hǎo, méi wèntí!", exThai: "ตกลง ไม่มีปัญหา!" },
  { id: 100, cat: "คำถามทั่วไป", hanzi: "很", pinyin: "hěn", thai: "มาก", example: "我很高兴。", exPinyin: "Wǒ hěn gāoxìng.", exThai: "ฉันดีใจมาก" }
];

const AI_PERSONAS = [
  {
    id: "waiter",
    name: "เสี่ยวหลง (พนักงานร้านอาหาร)",
    role: "พนักงานร้านอาหารจีนในปักกิ่ง",
    avatar: "🍜",
    levelHint: "ระดับเริ่มต้น",
    openingHanzi: "你好！欢迎光临，请问几位？你想吃点什么？",
    openingPinyin: "Nǐ hǎo! Huānyíng guānglín, qǐngwèn jǐ wèi? Nǐ xiǎng chī diǎn shénme?",
    openingThai: "สวัสดีครับ! ยินดีต้อนรับ ขอถามว่ามากี่ท่านครับ? คุณอยากทานอะไรดีครับ?",
    suggestions: [
      { hanzi: "我一个人，我要一碗面条。", pinyin: "Wǒ yí gè rén, wǒ yào yì wǎn miàntiáo.", thai: "ฉันมาคนเดียว ฉันเอาบะหมี่ 1 ชาม" },
      { hanzi: "你好，请给我菜单。", pinyin: "Nǐ hǎo, qǐng gěi wǒ càidān.", thai: "สวัสดี กรุณาเอาเมนูให้ฉันหน่อย" }
    ]
  },
  {
    id: "friend",
    name: "เสี่ยวเหม่ย (เพื่อนชาวจีน)",
    role: "เพื่อนใหม่ชาวจีนที่ชอบวัฒนธรรมไทย",
    avatar: "👋",
    levelHint: "ระดับเริ่มต้น",
    openingHanzi: "你好呀！我是小美，很高兴认识你！你叫什么名字？",
    openingPinyin: "Nǐ hǎo ya! Wǒ shì Xiǎoměi, hěn gāoxìng rènshi nǐ! Nǐ jiào shénme míngzi?",
    openingThai: "สวัสดีจ้า! ฉันชื่อเสี่ยวเหม่ย ยินดีที่ได้รู้จักนะ! เธอชื่ออะไรเหรอ?",
    suggestions: [
      { hanzi: "你好小美，我叫大卫，我是泰国人。", pinyin: "Nǐ hǎo Xiǎoměi, wǒ jiào Dàwèi, wǒ shì Tàiguórén.", thai: "สวัสดีเสี่ยวเหม่ย ฉันชื่อเดวิด ฉันเป็นคนไทย" },
      { hanzi: "很高兴认识你！我也很喜欢中国。", pinyin: "Hěn gāoxìng rènshi nǐ! Wǒ yě hěn xǐhuan Zhōngguó.", thai: "ยินดีที่ได้รู้จัก! ฉันก็ชอบประเทศจีนมาก" }
    ]
  },
  {
    id: "teacher",
    name: "เหล่าซือเฉิน (ครูสอนภาษาจีน)",
    role: "ครูใจดีที่คอยฝึกถาม-ตอบทีละขั้น",
    avatar: "🎓",
    levelHint: "ทุกระดับ",
    openingHanzi: "同学你好！今天我们练习说中文。你今天忙吗？",
    openingPinyin: "Tóngxué nǐ hǎo! Jīntiān wǒmen liànxí shuō Zhōngwén. Nǐ jīntiān máng ma?",
    openingThai: "สวัสดีนักเรียน! วันนี้เรามาฝึกพูดภาษาจีนกัน วันนี้คุณยุ่งไหม?",
    suggestions: [
      { hanzi: "老师好！我今天不太忙。", pinyin: "Lǎoshī hǎo! Wǒ jīntiān bú tài máng.", thai: "สวัสดีครับคุณครู! วันนี้ฉันไม่ค่อยยุ่งครับ" },
      { hanzi: "今天很忙，但是我想学习中文。", pinyin: "Jīntiān hěn máng, dànshì wǒ xiǎng xuéxí Zhōngwén.", thai: "วันนี้ยุ่งมาก แต่ฉันอยากเรียนภาษาจีน" }
    ]
  },
  {
    id: "hotel",
    name: "พนักงานต้อนรับโรงแรม",
    role: "เคาน์เตอร์เช็กอินโรงแรมในเซี่ยงไฮ้",
    avatar: "🏨",
    levelHint: "ระดับกลาง",
    openingHanzi: "您好！欢迎入住我们酒店，请问您有预订吗？",
    openingPinyin: "Nín hǎo! Huānyíng rùzhù wǒmen jiǔdiàn, qǐngwèn nín yǒu yùdìng ma?",
    openingThai: "สวัสดีค่ะ! ยินดีต้อนรับเข้าพักที่โรงแรมของเรา ขอทราบว่าคุณได้จองไว้ไหมคะ?",
    suggestions: [
      { hanzi: "你好，我有预订，我叫大卫。", pinyin: "Nǐ hǎo, wǒ yǒu yùdìng, wǒ jiào Dàwèi.", thai: "สวัสดี ฉันจองไว้แล้ว ฉันชื่อเดวิด" },
      { hanzi: "请问，早餐几点开始？", pinyin: "Qǐngwèn, zǎocān jǐ diǎn kāishǐ?", thai: "ขอถามหน่อย อาหารเช้าเริ่มกี่โมง?" }
    ]
  },
  {
    id: "stranger",
    name: "คนท้องถิ่น (ถามทาง)",
    role: "คนเดินถนนใจดีในเมือง",
    avatar: "🗺️",
    levelHint: "ระดับเริ่มต้น",
    openingHanzi: "你好，需要帮忙吗？你要去哪里？",
    openingPinyin: "Nǐ hǎo, xūyào bāngmáng ma? Nǐ yào qù nǎlǐ?",
    openingThai: "สวัสดี ต้องการความช่วยเหลือไหม? คุณกำลังจะไปที่ไหน?",
    suggestions: [
      { hanzi: "请问，地铁站在哪里？", pinyin: "Qǐngwèn, dìtiězhàn zài nǎlǐ?", thai: "ขอโทษครับ สถานีรถไฟใต้ดินอยู่ที่ไหน?" },
      { hanzi: "谢谢你，我想去机场。", pinyin: "Xièxie nǐ, wǒ xiǎng qù jīchǎng.", thai: "ขอบคุณครับ ฉันอยากไปสนามบิน" }
    ]
  }
];

// ============================================================================
// UTILITY FUNCTIONS: AUDIO (zh-CN TTS), SIMILARITY & STORAGE
// ============================================================================

const STORAGE_KEY = "csa_academy_state_v1";

const DEFAULT_STATE = {
  xp: 0,
  streak: 1,
  lastActiveDate: new Date().toISOString().split("T")[0],
  completedLevels: [],
  currentLevelId: 0,
  savedVocabIds: [1, 4, 9],
  srsProgress: {}, // { [vocabId]: { level: 0..4, nextReview: timestamp, wrongCount: 0 } }
  speakingHistory: [], // { id, target, recognized, score, timestamp }
  dailyStats: {
    date: new Date().toISOString().split("T")[0],
    spokenCount: 0,
    wordsReviewed: 0,
    aiTurns: 0
  },
  settings: {
    speechRate: 0.95,
    showPinyin: true,
    showThai: true,
    dailyGoalXp: 100
  }
};

function cleanChineseText(str) {
  return (str || "").replace(/[^一-龥]/g, "");
}

function evaluateCharacterMatch(targetHanzi, recognizedText) {
  const targetClean = cleanChineseText(targetHanzi);
  const recClean = cleanChineseText(recognizedText);

  if (!targetClean) return { score: 0, charResults: [], matchedCount: 0, total: 0 };
  if (!recClean) {
    return {
      score: 0,
      charResults: targetClean.split("").map((ch) => ({ char: ch, matched: false })),
      matchedCount: 0,
      total: targetClean.length
    };
  }

  const recChars = recClean.split("");
  let matchedCount = 0;
  const charResults = targetClean.split("").map((ch) => {
    const idx = recChars.indexOf(ch);
    if (idx !== -1) {
      recChars.splice(idx, 1);
      matchedCount++;
      return { char: ch, matched: true };
    }
    return { char: ch, matched: false };
  });

  const score = Math.round((matchedCount / targetClean.length) * 100);
  return { score, charResults, matchedCount, total: targetClean.length };
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Persistent User State
  const [userState, setUserState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const today = new Date().toISOString().split("T")[0];
        if (parsed.dailyStats?.date !== today) {
          parsed.dailyStats = { date: today, spokenCount: 0, wordsReviewed: 0, aiTurns: 0 };
        }
        return { ...DEFAULT_STATE, ...parsed, settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) } };
      }
    } catch (e) {
      console.error("Failed to load saved state:", e);
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch (e) {
      console.error("Failed to persist state:", e);
    }
  }, [userState]);

  // Navigation State
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard | learn | speak | vocab | ai | progress | settings
  const [selectedLevelId, setSelectedLevelId] = useState(userState.currentLevelId || 0);

  // Speaking Studio Target State (can be launched from any lesson/vocab)
  const [speakTarget, setSpeakTarget] = useState({
    hanzi: "你好，我叫大卫。",
    pinyin: "Nǐ hǎo, wǒ jiào Dàwèi.",
    thai: "สวัสดี ฉันชื่อเดวิด",
    tip: "ระวังเสียง 你好 (nǐ hǎo) ต้องเปลี่ยนเสียงพยางค์แรกเป็นเสียงที่ 2 (ní hǎo)"
  });

  // TTS Audio Engine State
  const [ttsState, setTtsState] = useState({ speakingText: "", supported: true, error: "" });
  const [zhVoice, setZhVoice] = useState(null);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setTtsState((prev) => ({ ...prev, supported: false, error: "เบราว์เซอร์นี้ไม่รองรับระบบสังเคราะห์เสียง (Web Speech TTS)" }));
      return;
    }
    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      const mandarin =
        voices.find((v) => v.lang === "zh-CN" && v.name.includes("Google")) ||
        voices.find((v) => v.lang === "zh-CN") ||
        voices.find((v) => v.lang.toLowerCase().startsWith("zh"));
      if (mandarin) setZhVoice(mandarin);
    };
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
  }, []);

  const speakChinese = (text, customRate = null) => {
    if (!text) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setTtsState({ speakingText: "", supported: false, error: "อุปกรณ์ไม่รองรับเสียงสังเคราะห์ภาษาจีน" });
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "zh-CN";
      if (zhVoice) utterance.voice = zhVoice;
      utterance.rate = customRate !== null ? customRate : userState.settings.speechRate;
      utterance.pitch = 1.0;

      utterance.onstart = () => setTtsState((prev) => ({ ...prev, speakingText: text, error: "" }));
      utterance.onend = () => setTtsState((prev) => ({ ...prev, speakingText: "" }));
      utterance.onerror = () => setTtsState((prev) => ({ ...prev, speakingText: "", error: "ไม่สามารถเล่นเสียงได้ กรุณาตรวจสอบระดับเสียงของอุปกรณ์" }));

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      setTtsState((prev) => ({ ...prev, speakingText: "", error: "เกิดข้อผิดพลาดในการโหลดเสียงภาษาจีน" }));
    }
  };

  // Helper: Award XP legitimately on real actions
  const awardXp = (amount) => {
    if (!amount || amount <= 0) return;
    const today = new Date().toISOString().split("T")[0];
    setUserState((prev) => {
      const isNewDay = prev.lastActiveDate !== today;
      return {
        ...prev,
        xp: prev.xp + amount,
        streak: isNewDay ? prev.streak + 1 : prev.streak,
        lastActiveDate: today
      };
    });
  };

  const openInSpeakingStudio = (hanzi, pinyin, thai, tip = "") => {
    setSpeakTarget({ hanzi, pinyin, thai, tip });
    setActiveTab("speak");
  };

  const toggleSaveVocab = (vocabId) => {
    setUserState((prev) => {
      const exists = prev.savedVocabIds.includes(vocabId);
      const updated = exists
        ? prev.savedVocabIds.filter((id) => id !== vocabId)
        : [...prev.savedVocabIds, vocabId];
      return { ...prev, savedVocabIds: updated };
    });
  };

  const learnerLevel = Math.floor(userState.xp / 250) + 1;
  const xpIntoCurrentLevel = userState.xp % 250;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-24 md:pb-10">
      {/* TOP HEADER */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div 
            onClick={() => setActiveTab("dashboard")}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold text-xl shadow-sm">
              汉
            </div>
            <div>
              <h1 className="font-bold text-slate-900 text-sm sm:text-base leading-tight tracking-tight">
                CHINESE SPEAKING ACADEMY
              </h1>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                เริ่มจากศูนย์ พูดภาษาจีนได้จริง ทีละขั้นตอน
              </p>
            </div>
          </div>

          {/* Gamification Status Pills */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 text-amber-700 px-2.5 py-1 rounded-full text-xs font-semibold" title="สถิติเรียนต่อเนื่อง">
              <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>{userState.streak} วัน</span>
            </div>
            <div className="flex items-center gap-1 bg-indigo-50 border border-indigo-200 text-indigo-700 px-2.5 py-1 rounded-full text-xs font-semibold" title="คะแนนประสบการณ์จริง">
              <Star className="w-3.5 h-3.5 fill-indigo-500 text-indigo-500" />
              <span>{userState.xp} XP</span>
            </div>
            <div className="hidden sm:flex items-center gap-1 bg-emerald-50 border border-emerald-200 text-emerald-700 px-2.5 py-1 rounded-full text-xs font-semibold">
              <Trophy className="w-3.5 h-3.5 text-emerald-600" />
              <span>Lv.{learnerLevel}</span>
            </div>
          </div>
        </div>
      </header>

      {/* DESKTOP TOP SUB-NAV */}
      <nav className="hidden md:block bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 flex gap-1 overflow-x-auto">
          {[
            { id: "dashboard", label: "หน้าหลัก", icon: Compass },
            { id: "learn", label: "ห้องเรียน (Lv.0-8)", icon: BookOpen },
            { id: "speak", label: "สตูดิโอฝึกพูด", icon: Mic },
            { id: "vocab", label: "คลังคำศัพท์ & ทบทวน", icon: Layers },
            { id: "ai", label: "สนทนากับ AI", icon: MessageSquare },
            { id: "progress", label: "สถิติการพัฒนา", icon: BarChart2 },
            { id: "settings", label: "ตั้งค่า", icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  active
                    ? "border-red-600 text-red-600"
                    : "border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* AUDIO ERROR BANNER IF ANY */}
      {ttsState.error && (
        <div className="max-w-5xl mx-auto px-4 pt-3">
          <div className="bg-amber-50 border border-amber-300 text-amber-900 rounded-xl p-3 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{ttsState.error}</span>
            </div>
            <button onClick={() => setTtsState((p) => ({ ...p, error: "" }))} className="text-amber-700 font-semibold ml-2">
              ปิด
            </button>
          </div>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="max-w-5xl mx-auto px-4 pt-5">
        {activeTab === "dashboard" && (
          <DashboardView
            userState={userState}
            learnerLevel={learnerLevel}
            xpIntoCurrentLevel={xpIntoCurrentLevel}
            onStartLevel={(lvlId) => {
              setSelectedLevelId(lvlId);
              setActiveTab("learn");
            }}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === "learn" && (
          <LearningRoomView
            levelId={selectedLevelId}
            setLevelId={setSelectedLevelId}
            userState={userState}
            setUserState={setUserState}
            speakChinese={speakChinese}
            ttsState={ttsState}
            awardXp={awardXp}
            openInSpeakingStudio={openInSpeakingStudio}
            onGoToAi={() => setActiveTab("ai")}
          />
        )}

        {activeTab === "speak" && (
          <SpeakingStudioView
            speakTarget={speakTarget}
            setSpeakTarget={setSpeakTarget}
            userState={userState}
            setUserState={setUserState}
            speakChinese={speakChinese}
            ttsState={ttsState}
            awardXp={awardXp}
          />
        )}

        {activeTab === "vocab" && (
          <VocabularyAndReviewView
            userState={userState}
            setUserState={setUserState}
            toggleSaveVocab={toggleSaveVocab}
            speakChinese={speakChinese}
            ttsState={ttsState}
            openInSpeakingStudio={openInSpeakingStudio}
            awardXp={awardXp}
          />
        )}

        {activeTab === "ai" && (
          <AiConversationView
            userState={userState}
            setUserState={setUserState}
            speakChinese={speakChinese}
            ttsState={ttsState}
            awardXp={awardXp}
          />
        )}

        {activeTab === "progress" && (
          <ProgressView
            userState={userState}
            learnerLevel={learnerLevel}
            onNavigate={setActiveTab}
            onStartLevel={(id) => {
              setSelectedLevelId(id);
              setActiveTab("learn");
            }}
          />
        )}

        {activeTab === "settings" && (
          <SettingsView
            userState={userState}
            setUserState={setUserState}
            speakChinese={speakChinese}
          />
        )}
      </main>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 px-1 py-1.5 shadow-lg">
        <div className="grid grid-cols-6 gap-0.5">
          {[
            { id: "dashboard", label: "หน้าหลัก", icon: Compass },
            { id: "learn", label: "บทเรียน", icon: BookOpen },
            { id: "speak", label: "ฝึกพูด", icon: Mic },
            { id: "vocab", label: "คำศัพท์", icon: Layers },
            { id: "ai", label: "คุย AI", icon: MessageSquare },
            { id: "progress", label: "สถิติ", icon: BarChart2 }
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center py-1 rounded-lg transition-colors ${
                  active ? "text-red-600 bg-red-50/70 font-semibold" : "text-slate-500"
                }`}
              >
                <Icon className="w-5 h-5 mb-0.5" />
                <span className="text-[10px] leading-none">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

// ============================================================================
// 1. DASHBOARD VIEW
// ============================================================================

function DashboardView({ userState, learnerLevel, xpIntoCurrentLevel, onStartLevel, onNavigate }) {
  const nextLevel = LEVELS_DATA.find((l) => !userState.completedLevels.includes(l.id)) || LEVELS_DATA[0];
  const courseProgressPct = Math.round((userState.completedLevels.length / LEVELS_DATA.length) * 100);

  const missions = [
    {
      id: "m_speak",
      title: "ฝึกพูดออกเสียง 5 ครั้ง",
      current: Math.min(userState.dailyStats.spokenCount, 5),
      target: 5,
      xp: 30
    },
    {
      id: "m_vocab",
      title: "ทบทวนคำศัพท์ 10 คำ",
      current: Math.min(userState.dailyStats.wordsReviewed, 10),
      target: 10,
      xp: 30
    },
    {
      id: "m_ai",
      title: "สนทนาโต้ตอบกับ AI 3 รอบ",
      current: Math.min(userState.dailyStats.aiTurns, 3),
      target: 3,
      xp: 40
    }
  ];

  return (
    <div className="space-y-6">
      {/* HERO CALL-TO-ACTION CARD */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 text-white rounded-2xl p-6 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 bg-white/10 text-amber-300 text-xs font-semibold px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>เส้นทางการเรียนของคุณ • {nextLevel.code}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
              {nextLevel.title}
            </h2>
            <p className="text-slate-300 text-sm">
              {nextLevel.subtitle}
            </p>
            <div className="pt-2">
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>ความคืบหน้าหลักสูตรทั้งหมด</span>
                <span>{userState.completedLevels.length} / {LEVELS_DATA.length} ระดับ ({courseProgressPct}%)</span>
              </div>
              <div className="w-full h-2.5 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-400 rounded-full transition-all duration-500"
                  style={{ width: `${courseProgressPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 shrink-0">
            <button
              onClick={() => onStartLevel(nextLevel.id)}
              className="w-full md:w-auto px-7 py-4 bg-red-600 hover:bg-red-500 active:scale-[0.99] text-white font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 text-base transition-all cursor-pointer"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>เริ่มเรียนต่อทันที</span>
            </button>
            <button
              onClick={() => onNavigate("speak")}
              className="w-full md:w-auto px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Mic className="w-4 h-4 text-amber-300" />
              <span>เข้าสตูดิโอฝึกพูด</span>
            </button>
          </div>
        </div>
      </div>

      {/* QUICK METRICS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500 mb-1">ระดับผู้เรียน</div>
          <div className="text-xl font-bold text-slate-900">Level {learnerLevel}</div>
          <div className="text-[11px] text-indigo-600 mt-1">{xpIntoCurrentLevel}/250 XP สู่ขั้นถัดไป</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500 mb-1">คำศัพท์ที่บันทึก/จำได้</div>
          <div className="text-xl font-bold text-slate-900">{userState.savedVocabIds.length} / 100 คำ</div>
          <div className="text-[11px] text-emerald-600 mt-1">คลังศัพท์พื้นฐาน HSK</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500 mb-1">ฝึกพูดสะสม</div>
          <div className="text-xl font-bold text-slate-900">{userState.speakingHistory.length} ครั้ง</div>
          <div className="text-[11px] text-slate-500 mt-1">วันนี้ฝึกแล้ว {userState.dailyStats.spokenCount} ครั้ง</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500 mb-1">สถิติต่อเนื่อง</div>
          <div className="text-xl font-bold text-amber-600">{userState.streak} วัน</div>
          <div className="text-[11px] text-slate-500 mt-1">ฝึกวันละนิดเก่งขึ้นทุกวัน</div>
        </div>
      </div>

      {/* DAILY MISSIONS & QUICK GUIDE */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <Target className="w-5 h-5 text-red-600" />
              <span>ภารกิจประจำวัน</span>
            </h3>
            <span className="text-xs text-slate-500">รับ XP เมื่อทำสำเร็จจริง</span>
          </div>
          <div className="space-y-3.5">
            {missions.map((m) => {
              const done = m.current >= m.target;
              const pct = Math.round((m.current / m.target) * 100);
              return (
                <div key={m.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className={`font-medium ${done ? "text-emerald-700 line-through" : "text-slate-800"}`}>
                      {m.title}
                    </span>
                    <span className="text-xs font-semibold text-indigo-600">
                      {done ? "สำเร็จแล้ว ✓" : `${m.current}/${m.target}`}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${done ? "bg-emerald-500" : "bg-red-500"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* QUICK USER GUIDE FOR BEGINNERS */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-3">
              <HelpCircle className="w-5 h-5 text-indigo-600" />
              <span>คู่มือเริ่มต้นสำหรับคนไม่มีพื้นฐาน (3 ขั้นตอน)</span>
            </h3>
            <ol className="space-y-2.5 text-sm text-slate-600">
              <li className="flex gap-2.5">
                <span className="w-6 h-6 rounded-full bg-red-100 text-red-700 font-bold text-xs flex items-center justify-center shrink-0">1</span>
                <span><strong>ปูพื้นฐานเสียง (Level 0–2):</strong> ฝึกอ่านพินอินและแยกวรรณยุกต์ 4 เสียงให้แม่นยำก่อนท่องจำ</span>
              </li>
              <li className="flex gap-2.5">
                <span className="w-6 h-6 rounded-full bg-red-100 text-red-700 font-bold text-xs flex items-center justify-center shrink-0">2</span>
                <span><strong>สะสมศัพท์และสร้างประโยค (Level 3–5):</strong> กดฟังเสียงช้า/ปกติ และกดปุ่ม "ฝึกพูด" ในทุกบทเรียน</span>
              </li>
              <li className="flex gap-2.5">
                <span className="w-6 h-6 rounded-full bg-red-100 text-red-700 font-bold text-xs flex items-center justify-center shrink-0">3</span>
                <span><strong>สนทนาจริงกับ AI (Level 6–8):</strong> ทดลองโต้ตอบในสถานการณ์จำลอง พร้อมให้ AI ช่วยแก้ประโยค</span>
              </li>
            </ol>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
            <button
              onClick={() => onNavigate("settings")}
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>ปรับความเร็วเสียงหรือซ่อนพินอินได้ที่หน้าตั้งค่า</span>
            </button>
          </div>
        </div>
      </div>

      {/* CURRICULUM ROADMAP */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5">
        <h3 className="font-bold text-slate-900 text-lg mb-4">แผนผังหลักสูตรทั้งหมด (LEVEL 0 — LEVEL 8)</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {LEVELS_DATA.map((lvl) => {
            const isCompleted = userState.completedLevels.includes(lvl.id);
            const isCurrent = nextLevel.id === lvl.id;
            return (
              <button
                key={lvl.id}
                onClick={() => onStartLevel(lvl.id)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isCompleted
                    ? "bg-emerald-50/40 border-emerald-200 hover:border-emerald-400"
                    : isCurrent
                    ? "bg-red-50/50 border-red-300 ring-2 ring-red-100"
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold tracking-wider uppercase text-red-600">
                      {lvl.code}
                    </span>
                    {isCompleted ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" /> ผ่านแล้ว
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">+{lvl.xpReward} XP</span>
                    )}
                  </div>
                  <div className="font-bold text-slate-900 text-sm mb-1">{lvl.title}</div>
                  <p className="text-xs text-slate-500 line-clamp-2">{lvl.subtitle}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>{isCompleted ? "ทบทวนบทเรียน" : "เข้าเรียนบทนี้"}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. LEARNING ROOM VIEW (LEVEL 0 - LEVEL 8)
// ============================================================================

function LearningRoomView({
  levelId,
  setLevelId,
  userState,
  setUserState,
  speakChinese,
  ttsState,
  awardXp,
  openInSpeakingStudio,
  onGoToAi
}) {
  const level = LEVELS_DATA.find((l) => l.id === levelId) || LEVELS_DATA[0];
  const isCompleted = userState.completedLevels.includes(level.id);

  // Quiz state per level
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Tone listening game state (for Level 2)
  const [toneChallenge, setToneChallenge] = useState(() => level.listeningDrill ? level.listeningDrill[0] : null);
  const [toneGuessResult, setToneGuessResult] = useState(null);

  // Sentence builder exercise state (for Level 4)
  const [builderIdx, setBuilderIdx] = useState(0);
  const [pickedWords, setPickedWords] = useState([]);
  const [builderFeedback, setBuilderFeedback] = useState(null);

  // Think in Chinese answer state (for Level 6)
  const [thinkInputs, setThinkInputs] = useState({});

  useEffect(() => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setToneGuessResult(null);
    setBuilderIdx(0);
    setPickedWords([]);
    setBuilderFeedback(null);
  }, [levelId]);

  const handleQuizSubmit = () => {
    if (!level.quiz) return;
    setQuizSubmitted(true);
    const allCorrect = level.quiz.every((item, idx) => quizAnswers[idx] === item.answer);
    if (allCorrect && !isCompleted) {
      setUserState((prev) => ({
        ...prev,
        completedLevels: [...prev.completedLevels, level.id],
        currentLevelId: Math.min(level.id + 1, LEVELS_DATA.length - 1)
      }));
      awardXp(level.xpReward);
    }
  };

  // Sentence Builder helpers
  const activeBuilderSentence = level.sentences ? level.sentences[builderIdx] : null;
  const shuffledBuilderWords = useMemo(() => {
    if (!activeBuilderSentence) return [];
    return [...activeBuilderSentence.words].sort((a, b) => a.pinyin.localeCompare(b.pinyin));
  }, [activeBuilderSentence]);

  const checkBuilderOrder = () => {
    if (!activeBuilderSentence) return;
    const built = pickedWords.map((w) => w.hanzi).join("");
    const target = activeBuilderSentence.words.map((w) => w.hanzi).join("");
    if (built === target) {
      setBuilderFeedback({ ok: true, msg: "ถูกต้อง! คุณเรียงโครงสร้างประโยคภาษาจีนได้สมบูรณ์แบบ" });
      speakChinese(activeBuilderSentence.hanzi);
      awardXp(15);
    } else {
      setBuilderFeedback({ ok: false, msg: `ยังไม่ตรง ลองสังเกตลำดับ: ประธาน + กริยา + กรรม (${activeBuilderSentence.pinyin})` });
    }
  };

  return (
    <div className="space-y-6">
      {/* LEVEL SELECTOR STRIP */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {LEVELS_DATA.map((l) => {
          const active = l.id === level.id;
          const done = userState.completedLevels.includes(l.id);
          return (
            <button
              key={l.id}
              onClick={() => setLevelId(l.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-all cursor-pointer flex items-center gap-1.5 ${
                active
                  ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                  : done
                  ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <span>{l.code}</span>
              {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
            </button>
          );
        })}
      </div>

      {/* LESSON HEADER */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">
            {level.code}
          </span>
          {isCompleted ? (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
              <CheckCircle2 className="w-4 h-4" /> เรียนจบระดับนี้แล้ว
            </span>
          ) : (
            <span className="text-xs font-semibold text-indigo-600">
              ทำแบบทดสอบท้ายบทผ่านรับ +{level.xpReward} XP
            </span>
          )}
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{level.title}</h2>
        <p className="text-sm text-slate-600 mt-1">{level.subtitle}</p>
      </div>

      {/* ==================== LEVEL 0: FOUNDATION ==================== */}
      {level.type === "foundation" && (
        <div className="space-y-4">
          {level.sections.map((sec, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <h3 className="font-bold text-slate-900 text-base">{sec.heading}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{sec.body}</p>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-2xl font-bold text-slate-900">{sec.example.hanzi}</div>
                  {userState.settings.showPinyin && (
                    <div className="text-sm font-semibold text-red-600">{sec.example.pinyin}</div>
                  )}
                  <div className="text-xs text-slate-600 mt-0.5">{sec.example.thai}</div>
                </div>
                <div className="flex items-center gap-2">
                  <AudioButtons
                    text={sec.example.hanzi}
                    speakChinese={speakChinese}
                    ttsState={ttsState}
                    onSpeakPractice={() => openInSpeakingStudio(sec.example.hanzi, sec.example.pinyin, sec.example.thai)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ==================== LEVEL 1: PINYIN MASTER ==================== */}
      {level.type === "pinyin" && (
        <div className="space-y-6">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-amber-900">
            <strong>หลักการสำคัญ:</strong> เสียงพินอินบางเสียงไม่มีในภาษาไทย กดฟังเสียงช้า (0.6x) และเสียงปกติ (1.0x) พร้อมดูตำแหน่งลิ้นและริมฝีปากในแต่ละตัวอักษร
          </div>

          {level.initialsGroups.map((grp, gIdx) => (
            <div key={gIdx} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">{grp.groupName}</h3>
                <p className="text-xs text-slate-500">{grp.desc}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {grp.items.map((item) => (
                  <div key={item.char} className="border border-slate-200 rounded-xl p-4 bg-slate-50/60 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-baseline justify-between">
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-2xl font-extrabold text-red-600">{item.char}</span>
                          <span className="text-sm font-semibold text-slate-800">ตัวอย่าง: {item.sample} ({item.hanzi})</span>
                        </div>
                        <span className="text-xs bg-white border border-slate-200 px-2 py-0.5 rounded-md text-slate-700 font-medium">
                          {item.thaiApprox}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        <strong>วิธีวางลิ้น/ปาก:</strong> {item.mouthTip}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-200/70">
                      <button
                        onClick={() => speakChinese(item.hanzi, 0.6)}
                        className="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg text-xs font-medium flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-amber-600" /> ช้า
                      </button>
                      <button
                        onClick={() => speakChinese(item.hanzi, 1.0)}
                        className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-medium flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> ปกติ
                      </button>
                      <button
                        onClick={() => openInSpeakingStudio(item.hanzi, item.sample, `${item.thaiApprox} — ${item.mouthTip}`)}
                        className="ml-auto px-2.5 py-1.5 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Mic className="w-3.5 h-3.5" /> ฝึกพูด
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* FINALS SECTION */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <h3 className="font-bold text-slate-900 text-base">สระเดี่ยว สระผสม และสระนาสิก (Finals 韵母)</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
              {level.finalsList.map((f) => (
                <div key={f.final} className="border border-slate-200 rounded-xl p-3.5 bg-slate-50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xl font-bold text-indigo-700">{f.final}</span>
                    <span className="text-sm font-semibold text-slate-700">{f.sample} ({f.hanzi})</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-3">{f.desc}</p>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => speakChinese(f.hanzi, 0.6)}
                      className="flex-1 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-medium hover:bg-slate-100 cursor-pointer"
                    >
                      ฟังช้า
                    </button>
                    <button
                      onClick={() => speakChinese(f.hanzi, 1.0)}
                      className="flex-1 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-medium hover:bg-indigo-500 cursor-pointer"
                    >
                      ฟังปกติ
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SPECIAL PINYIN RULES */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <h3 className="font-bold text-slate-900 text-base">กฎพิเศษในการเขียนและอ่านพินอิน (Special Pinyin Rules)</h3>
            {level.specialRules.map((sr, i) => (
              <div key={i} className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-100">
                <div className="font-bold text-indigo-950 text-sm">{sr.rule}</div>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">{sr.detail}</p>
                <div className="text-xs font-semibold text-indigo-700 mt-2">ตัวอย่าง: {sr.example}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== LEVEL 2: FOUR TONES & SANDHI ==================== */}
      {level.type === "tones" && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {level.tones.map((t) => (
              <div key={t.num} className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-red-100 text-red-700">
                      {t.num === 0 ? "เสียงเบา" : `เสียงที่ ${t.num}`}
                    </span>
                    <span className="text-lg font-bold text-slate-900">{t.hanzi}</span>
                  </div>
                  <div className="text-2xl font-extrabold text-center text-slate-900 my-1">{t.syllable}</div>
                  <div className="text-xs text-center text-slate-500 mb-2">ความหมาย: {t.meaning}</div>

                  {/* PITCH GRAPH SVG */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-2 my-2">
                    <svg viewBox="0 0 120 100" className="w-full h-20">
                      <line x1="10" y1="20" x2="110" y2="20" stroke="#e2e8f0" strokeDasharray="3 3" />
                      <line x1="10" y1="55" x2="110" y2="55" stroke="#e2e8f0" strokeDasharray="3 3" />
                      <line x1="10" y1="90" x2="110" y2="90" stroke="#e2e8f0" strokeDasharray="3 3" />
                      <text x="2" y="23" fontSize="8" fill="#94a3b8">สูง</text>
                      <text x="2" y="58" fontSize="8" fill="#94a3b8">กลาง</text>
                      <text x="2" y="93" fontSize="8" fill="#94a3b8">ต่ำ</text>
                      <path
                        d={t.svgPath}
                        fill="none"
                        stroke="#dc2626"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div className="text-xs font-semibold text-slate-800">{t.pitchDesc}</div>
                  <p className="text-[11px] text-slate-600 mt-1">{t.thaiCompare}</p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex gap-1.5">
                  <button
                    onClick={() => speakChinese(t.hanzi, 0.7)}
                    className="flex-1 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> ฟังเสียง
                  </button>
                  <button
                    onClick={() => openInSpeakingStudio(t.hanzi, t.syllable, `${t.meaning} (${t.pitchDesc})`)}
                    className="px-2.5 py-1.5 bg-red-50 text-red-700 rounded-lg text-xs font-semibold cursor-pointer"
                    title="ฝึกออกเสียงวรรณยุกต์นี้"
                  >
                    <Mic className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* INTERACTIVE TONE LISTENING DRILL */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <Headphones className="w-5 h-5 text-indigo-600" />
                  <span>แบบฝึกฟังแยกแยะวรรณยุกต์ (Listening Discrimination)</span>
                </h3>
                <p className="text-xs text-slate-500">กดปุ่มฟังเสียง แล้วเลือกให้ถูกว่าเป็นเสียงวรรณยุกต์ที่เท่าไหร่</p>
              </div>
              <button
                onClick={() => {
                  const pool = level.listeningDrill;
                  const next = pool[Math.floor(Math.random() * pool.length)];
                  setToneChallenge(next);
                  setToneGuessResult(null);
                  speakChinese(next.hanzi, 0.85);
                }}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> สุ่มคำใหม่
              </button>
            </div>

            {toneChallenge && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  onClick={() => speakChinese(toneChallenge.hanzi, 0.85)}
                  className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" />
                  <span>กดฟังเสียงโจทย์</span>
                </button>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full sm:w-auto">
                  {[1, 2, 3, 4].map((toneNum) => (
                    <button
                      key={toneNum}
                      onClick={() => {
                        const correct = toneNum === toneChallenge.tone;
                        setToneGuessResult({
                          correct,
                          text: correct
                            ? `ถูกต้อง! คำนี้คือ ${toneChallenge.target} (${toneChallenge.hanzi} = ${toneChallenge.meaning}) เสียงที่ ${toneChallenge.tone}`
                            : `ยังไม่ใช่ คำนี้คือ ${toneChallenge.target} (${toneChallenge.hanzi}) เสียงที่ ${toneChallenge.tone} กดฟังเทียบอีกครั้ง`
                        });
                        if (correct) awardXp(10);
                      }}
                      className="px-4 py-2.5 bg-white border border-slate-300 hover:border-indigo-500 rounded-xl text-xs font-bold text-slate-800 cursor-pointer"
                    >
                      เสียงที่ {toneNum}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {toneGuessResult && (
              <div className={`mt-3 p-3 rounded-xl text-xs font-semibold ${toneGuessResult.correct ? "bg-emerald-50 text-emerald-800 border border-emerald-200" : "bg-rose-50 text-rose-800 border border-rose-200"}`}>
                {toneGuessResult.text}
              </div>
            )}
          </div>

          {/* TONE SANDHI RULES */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <h3 className="font-bold text-slate-900 text-base">กฎการเปลี่ยนเสียงวรรณยุกต์ (Tone Sandhi)</h3>
            <div className="grid md:grid-cols-3 gap-3">
              {level.sandhiRules.map((sr, i) => (
                <div key={i} className="border border-slate-200 rounded-xl p-4 bg-slate-50 flex flex-col justify-between">
                  <div>
                    <div className="font-bold text-slate-900 text-sm mb-1">{sr.title}</div>
                    <div className="text-xs font-mono bg-white border border-slate-200 px-2 py-1 rounded text-red-700 mb-2">
                      {sr.formula}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{sr.explanation}</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-base text-slate-900 mr-2">{sr.example.hanzi}</span>
                      <span className="text-xs text-emerald-700 font-semibold">อ่านว่า: {sr.example.spoken}</span>
                    </div>
                    <button
                      onClick={() => speakChinese(sr.example.hanzi)}
                      className="p-2 bg-slate-900 text-white rounded-lg cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== LEVEL 3: FIRST 100 WORDS PREVIEW ==================== */}
      {level.type === "vocab_intro" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-bold text-slate-900">ตัวอย่างคำศัพท์พื้นฐานจากคลัง 100 คำแรก</h3>
              <p className="text-xs text-slate-500">ฝึกฟังและพูดทีละคำ หรือกดดูทั้งหมด 100 คำในแท็บ "คำศัพท์"</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {VOCAB_100.slice(0, 12).map((word) => (
              <div key={word.id} className="border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                    {word.cat}
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold text-slate-900">{word.hanzi}</span>
                    {userState.settings.showPinyin && (
                      <span className="text-sm font-semibold text-red-600">{word.pinyin}</span>
                    )}
                  </div>
                  <div className="text-sm text-slate-700">{word.thai}</div>
                </div>
                <AudioButtons
                  text={word.hanzi}
                  speakChinese={speakChinese}
                  ttsState={ttsState}
                  onSpeakPractice={() => openInSpeakingStudio(word.hanzi, word.pinyin, word.thai, `ตัวอย่างประโยค: ${word.example} (${word.exThai})`)}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== LEVEL 4: BUILD YOUR FIRST SENTENCE ==================== */}
      {level.type === "sentences" && (
        <div className="space-y-6">
          <div className="space-y-4">
            {level.sentences.map((s) => (
              <div key={s.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-2xl font-bold text-slate-900">{s.hanzi}</div>
                    {userState.settings.showPinyin && (
                      <div className="text-sm font-semibold text-red-600">{s.pinyin}</div>
                    )}
                    {userState.settings.showThai && (
                      <div className="text-sm text-slate-700 mt-0.5">{s.thai}</div>
                    )}
                  </div>
                  <AudioButtons
                    text={s.hanzi}
                    speakChinese={speakChinese}
                    ttsState={ttsState}
                    onSpeakPractice={() => openInSpeakingStudio(s.hanzi, s.pinyin, s.thai, s.grammar)}
                  />
                </div>

                {/* WORD-BY-WORD BREAKDOWN */}
                <div className="pt-2">
                  <div className="text-[11px] font-semibold text-slate-400 uppercase mb-1.5">
                    กดที่คำแต่ละคำเพื่อฟังเสียงแยกคำ:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {s.words.map((w, idx) => (
                      <button
                        key={idx}
                        onClick={() => speakChinese(w.hanzi, 0.85)}
                        className="px-3 py-2 bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 rounded-xl text-left transition-colors cursor-pointer"
                      >
                        <div className="text-base font-bold text-slate-900">{w.hanzi}</div>
                        <div className="text-xs text-red-600 font-medium">{w.pinyin}</div>
                        <div className="text-[11px] text-slate-500">{w.meaning}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-indigo-50/70 border border-indigo-100 rounded-xl p-3 text-xs text-indigo-950">
                  <strong>โครงสร้างไวยากรณ์:</strong> {s.grammar}
                </div>
              </div>
            ))}
          </div>

          {/* INTERACTIVE WORD REORDERING EXERCISE */}
          {activeBuilderSentence && (
            <div className="bg-white border-2 border-indigo-200 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900">แบบฝึกเรียงคำให้เป็นประโยคที่ถูกต้อง</h3>
                <span className="text-xs text-slate-500">ข้อที่ {builderIdx + 1} / {level.sentences.length}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl text-sm">
                จงเรียงประโยคภาษาจีนที่แปลว่า: <strong className="text-indigo-700">"{activeBuilderSentence.thai}"</strong>
              </div>

              {/* Drop zone */}
              <div className="min-h-[56px] p-3 border-2 border-dashed border-slate-300 rounded-xl flex flex-wrap gap-2 items-center bg-slate-50/50">
                {pickedWords.length === 0 && (
                  <span className="text-xs text-slate-400">กดเลือกคำด้านล่างเพื่อเรียงประโยค...</span>
                )}
                {pickedWords.map((w, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setPickedWords(pickedWords.filter((_, i) => i !== idx));
                      setBuilderFeedback(null);
                    }}
                    className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-bold cursor-pointer"
                  >
                    {w.hanzi} <span className="text-xs font-normal opacity-80">({w.pinyin})</span>
                  </button>
                ))}
              </div>

              {/* Word bank */}
              <div className="flex flex-wrap gap-2">
                {shuffledBuilderWords.map((w, idx) => {
                  const alreadyPicked = pickedWords.includes(w);
                  return (
                    <button
                      key={idx}
                      disabled={alreadyPicked}
                      onClick={() => {
                        setPickedWords([...pickedWords, w]);
                        setBuilderFeedback(null);
                      }}
                      className={`px-3.5 py-2 rounded-xl border text-sm font-bold cursor-pointer ${
                        alreadyPicked
                          ? "bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed"
                          : "bg-white hover:bg-slate-50 text-slate-900 border-slate-300"
                      }`}
                    >
                      {w.hanzi} <span className="text-xs font-normal text-slate-500">{w.pinyin}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={checkBuilderOrder}
                  disabled={pickedWords.length === 0}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-300 text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  ตรวจคำตอบ
                </button>
                <button
                  onClick={() => {
                    setPickedWords([]);
                    setBuilderFeedback(null);
                  }}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl cursor-pointer"
                >
                  ล้างคำตอบ
                </button>
                <button
                  onClick={() => {
                    setBuilderIdx((prev) => (prev + 1) % level.sentences.length);
                    setPickedWords([]);
                    setBuilderFeedback(null);
                  }}
                  className="ml-auto px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-xl cursor-pointer"
                >
                  ข้อถัดไป →
                </button>
              </div>

              {builderFeedback && (
                <div className={`p-3 rounded-xl text-xs font-semibold ${builderFeedback.ok ? "bg-emerald-50 text-emerald-800 border border-emerald-200" : "bg-amber-50 text-amber-800 border border-amber-200"}`}>
                  {builderFeedback.msg}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================== LEVEL 5: DAILY CONVERSATIONS ==================== */}
      {level.type === "dialogues" && (
        <div className="space-y-5">
          {level.scenarios.map((sc) => (
            <div key={sc.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{sc.title}</h3>
                  <p className="text-xs text-slate-500">{sc.context}</p>
                </div>
                <button
                  onClick={() => speakChinese(sc.lines.map((l) => l.hanzi).join(" "))}
                  className="px-3 py-1.5 bg-slate-900 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-white" /> ฟังทั้งบทสนทนา
                </button>
              </div>

              <div className="space-y-3">
                {sc.lines.map((line, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 mb-1">
                        {line.speaker}
                      </span>
                      <div className="text-lg font-bold text-slate-900">{line.hanzi}</div>
                      {userState.settings.showPinyin && (
                        <div className="text-xs font-semibold text-red-600">{line.pinyin}</div>
                      )}
                      {userState.settings.showThai && (
                        <div className="text-xs text-slate-600 mt-0.5">{line.thai}</div>
                      )}
                    </div>
                    <AudioButtons
                      text={line.hanzi}
                      speakChinese={speakChinese}
                      ttsState={ttsState}
                      onSpeakPractice={() => openInSpeakingStudio(line.hanzi, line.pinyin, line.thai)}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ==================== LEVEL 6: THINK IN CHINESE ==================== */}
      {level.type === "think" && (
        <div className="space-y-4">
          {level.prompts.map((p, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="text-3xl bg-slate-100 w-12 h-12 rounded-xl flex items-center justify-center">
                  {p.sceneEmoji}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{p.sceneTitle}</h3>
                  <p className="text-xs text-slate-600">{p.cueThai}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={thinkInputs[idx] || ""}
                  onChange={(e) => setThinkInputs({ ...thinkInputs, [idx]: e.target.value })}
                  placeholder="ลองพิมพ์ประโยคภาษาจีนด้วยตัวเองที่นี่..."
                  className="flex-1 px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-red-500"
                />
                <button
                  onClick={() => openInSpeakingStudio(p.targetSample, p.targetPinyin, p.cueThai)}
                  className="px-4 py-2.5 bg-red-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Mic className="w-4 h-4" /> ตอบด้วยเสียงพูด
                </button>
              </div>

              <details className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
                <summary className="font-semibold text-indigo-700 cursor-pointer">
                  ดูแนวทางคำตอบและฟังเสียงตัวอย่าง (พยายามคิดเองก่อนเปิดดู)
                </summary>
                <div className="mt-2 space-y-1.5">
                  {p.hints.map((h, hi) => (
                    <div key={hi} className="font-medium text-slate-800">• {h}</div>
                  ))}
                  <button
                    onClick={() => speakChinese(p.targetSample)}
                    className="mt-2 px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> ฟังเสียงตัวอย่าง
                  </button>
                </div>
              </details>
            </div>
          ))}
        </div>
      )}

      {/* ==================== LEVEL 7: AI CONVERSATION BRIDGE ==================== */}
      {level.type === "ai_bridge" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto text-3xl">
            💬
          </div>
          <h3 className="text-xl font-bold text-slate-900">พร้อมเข้าสู่ห้องสนทนาจำลองสถานการณ์จริงกับ AI</h3>
          <p className="text-sm text-slate-600 max-w-lg mx-auto">
            เลือกบทบาทคู่สนทนา (พนักงานร้านอาหาร, เพื่อนชาวจีน, คุณครู, พนักงานโรงแรม หรือคนท้องถิ่น) ระบบจะตอบกลับเป็นภาษาจีนตามระดับของคุณ พร้อมแก้ไขข้อผิดพลาดเป็นภาษาไทยอย่างสุภาพ
          </p>
          <button
            onClick={onGoToAi}
            className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl inline-flex items-center gap-2 shadow-md cursor-pointer"
          >
            <MessageSquare className="w-5 h-5" />
            <span>เปิดห้องสนทนากับ AI ทันที</span>
          </button>
        </div>
      )}

      {/* ==================== LEVEL 8: ADVANCED SPEAKING ==================== */}
      {level.type === "advanced" && (
        <div className="space-y-4">
          {level.topics.map((tp, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">{tp.title}</h3>
                <span className="text-[11px] font-semibold bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full">
                  {tp.hskTag}
                </span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xl font-bold text-slate-900">{tp.hanzi}</div>
                  {userState.settings.showPinyin && (
                    <div className="text-sm font-semibold text-red-600">{tp.pinyin}</div>
                  )}
                  <div className="text-xs text-slate-600 mt-1">{tp.thai}</div>
                </div>
                <AudioButtons
                  text={tp.hanzi}
                  speakChinese={speakChinese}
                  ttsState={ttsState}
                  onSpeakPractice={() => openInSpeakingStudio(tp.hanzi, tp.pinyin, tp.thai)}
                />
              </div>
            </div>
          ))}

          <div className="bg-slate-100 border border-slate-300 rounded-2xl p-4 text-xs text-slate-700 leading-relaxed flex gap-3">
            <ShieldAlert className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
            <div>{level.hskDisclaimer}</div>
          </div>
        </div>
      )}

      {/* ==================== END-OF-LESSON QUIZ ==================== */}
      {level.quiz && (
        <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-red-600" />
              <span>แบบทดสอบท้ายบท ({level.code})</span>
            </h3>
            <span className="text-xs text-slate-500">ตอบถูกทุกข้อเพื่อผ่านระดับนี้</span>
          </div>

          <div className="space-y-4">
            {level.quiz.map((qItem, qIdx) => (
              <div key={qIdx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="font-semibold text-sm text-slate-900">
                  {qIdx + 1}. {qItem.q}
                </div>
                <div className="space-y-2">
                  {qItem.options.map((opt, oIdx) => {
                    const selected = quizAnswers[qIdx] === oIdx;
                    const isRight = qItem.answer === oIdx;
                    let btnStyle = "bg-white border-slate-300 text-slate-800 hover:bg-slate-100";
                    if (quizSubmitted) {
                      if (isRight) btnStyle = "bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold";
                      else if (selected && !isRight) btnStyle = "bg-rose-50 border-rose-500 text-rose-900";
                    } else if (selected) {
                      btnStyle = "bg-slate-900 border-slate-900 text-white font-semibold";
                    }
                    return (
                      <button
                        key={oIdx}
                        onClick={() => {
                          if (!quizSubmitted) setQuizAnswers({ ...quizAnswers, [qIdx]: oIdx });
                        }}
                        className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div className={`text-xs p-2.5 rounded-lg ${quizAnswers[qIdx] === qItem.answer ? "bg-emerald-100/70 text-emerald-900" : "bg-rose-100/70 text-rose-900"}`}>
                    <strong>{quizAnswers[qIdx] === qItem.answer ? "ถูกต้อง: " : "คำอธิบาย: "}</strong>
                    {qItem.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {!quizSubmitted ? (
              <button
                onClick={handleQuizSubmit}
                disabled={Object.keys(quizAnswers).length < level.quiz.length}
                className="px-6 py-3 bg-red-600 hover:bg-red-500 disabled:bg-slate-300 text-white font-bold rounded-xl text-sm cursor-pointer"
              >
                ส่งคำตอบและตรวจผล
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-xl text-xs cursor-pointer"
                >
                  ทำแบบทดสอบอีกครั้ง
                </button>
                {level.id < LEVELS_DATA.length - 1 && (
                  <button
                    onClick={() => setLevelId(level.id + 1)}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <span>ไปบทเรียนถัดไป (LEVEL {level.id + 1})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Reusable Audio + Speaking Practice Controls
function AudioButtons({ text, speakChinese, ttsState, onSpeakPractice }) {
  const isPlaying = ttsState.speakingText === text;
  return (
    <div className="flex items-center gap-1.5 shrink-0">
      <button
        onClick={() => speakChinese(text, 0.6)}
        className="px-2.5 py-2 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
        title="ฟังเสียงแบบช้า"
      >
        <Volume2 className="w-3.5 h-3.5 text-amber-600" />
        <span>ช้า</span>
      </button>
      <button
        onClick={() => speakChinese(text, null)}
        className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer ${
          isPlaying ? "bg-emerald-600 text-white" : "bg-slate-900 hover:bg-slate-800 text-white"
        }`}
        title="ฟังเสียงความเร็วปกติ"
      >
        <Volume2 className="w-3.5 h-3.5" />
        <span>{isPlaying ? "กำลังเล่น..." : "ฟัง"}</span>
      </button>
      {onSpeakPractice && (
        <button
          onClick={onSpeakPractice}
          className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
          title="ฝึกพูดประโยคนี้ในสตูดิโอ"
        >
          <Mic className="w-3.5 h-3.5" />
          <span>ฝึกพูด</span>
        </button>
      )}
    </div>
  );
}

// ============================================================================
// 3. SPEAKING STUDIO VIEW (REAL ASR + HONEST LIMITATIONS)
// ============================================================================

function SpeakingStudioView({
  speakTarget,
  setSpeakTarget,
  userState,
  setUserState,
  speakChinese,
  ttsState,
  awardXp
}) {
  const [isListening, setIsListening] = useState(false);
  const [recognizedText, setRecognizedText] = useState("");
  const [micError, setMicError] = useState("");
  const [evaluation, setEvaluation] = useState(null);
  const [listenModeConfirmed, setListenModeConfirmed] = useState(false);
  const recognitionRef = useRef(null);

  const speechApiSupported =
    typeof window !== "undefined" &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    setRecognizedText("");
    setEvaluation(null);
    setMicError("");
    setListenModeConfirmed(false);
  }, [speakTarget]);

  const startRecording = () => {
    setMicError("");
    setEvaluation(null);
    setRecognizedText("");

    if (!speechApiSupported) {
      setMicError("เบราว์เซอร์นี้ไม่รองรับระบบรู้จำเสียงพูด (Web Speech API) กรุณาใช้ Google Chrome / Edge หรือใช้โหมดฝึกฟังเทียบเสียงด้านล่าง");
      return;
    }

    try {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = "zh-CN";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript || "";
        setRecognizedText(transcript);
        const result = evaluateCharacterMatch(speakTarget.hanzi, transcript);
        setEvaluation(result);

        // Save real speaking practice record & award XP only if actual Chinese speech detected
        const today = new Date().toISOString().split("T")[0];
        setUserState((prev) => ({
          ...prev,
          speakingHistory: [
            {
              id: Date.now(),
              target: speakTarget.hanzi,
              recognized: transcript,
              score: result.score,
              timestamp: new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })
            },
            ...prev.speakingHistory.slice(0, 29)
          ],
          dailyStats: {
            ...prev.dailyStats,
            date: today,
            spokenCount: prev.dailyStats.spokenCount + 1
          }
        }));

        if (result.matchedCount > 0) {
          awardXp(result.score >= 80 ? 20 : 10);
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error === "not-allowed") {
          setMicError("ไม่ได้รับอนุญาตให้ใช้ไมโครโฟน: กรุณากดไอคอนรูปแม่กุญแจ/กล้องที่แถบ URL ด้านบน แล้วเลือก 'อนุญาต (Allow)' สำหรับไมโครโฟน จากนั้นลองกดพูดอีกครั้ง");
        } else if (event.error === "no-speech") {
          setMicError("ไม่ได้ยินเสียงพูด กรุณาขยับเข้าใกล้ไมโครโฟนและพูดให้ชัดเจนขึ้น");
        } else {
          setMicError(`ไม่สามารถรับเสียงได้ (${event.error}) กรุณาลองใหม่หรือใช้โหมดฝึกฟังเทียบเสียง`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      setIsListening(false);
      setMicError("เกิดข้อผิดพลาดในการเปิดไมโครโฟน กรุณาตรวจสอบสิทธิ์ของเบราว์เซอร์");
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const quickPresets = [
    { hanzi: "你好", pinyin: "Nǐ hǎo", thai: "สวัสดี", tip: "เสียง 3 + เสียง 3 เปลี่ยนพยางค์แรกเป็นเสียง 2 (ní hǎo)" },
    { hanzi: "谢谢你", pinyin: "Xièxie nǐ", thai: "ขอบคุณคุณ", tip: "x ออกเสียงโดยฉีกยิ้มเล็กน้อย ปลายลิ้นแตะหลังฟันล่าง" },
    { hanzi: "我是泰国人", pinyin: "Wǒ shì Tàiguórén", thai: "ฉันเป็นคนไทย", tip: "sh เป็นเสียงม้วนลิ้น (ซรือ) ส่วน r ม้วนลิ้นก้อง" },
    { hanzi: "这个多少钱？", pinyin: "Zhège duōshao qián?", thai: "อันนี้ราคาเท่าไหร่?", tip: "zh ม้วนลิ้นไม่พ่นลม และ q พ่นลมฉีกยิ้ม (เชียน)" },
    { hanzi: "我想喝冰咖啡", pinyin: "Wǒ xiǎng hē bīng kāfēi", thai: "ฉันอยากดื่มกาแฟเย็น", tip: "h พ่นลมเสียดสีในลำคอ (เฮอ)" }
  ];

  return (
    <div className="space-y-6">
      {/* MAIN STUDIO CARD */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-5 shadow-sm">
        <div className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 text-xs font-bold px-3 py-1 rounded-full">
          <Mic className="w-3.5 h-3.5" />
          <span>SPEAKING STUDIO — สตูดิโอฝึกออกเสียงภาษาจีน</span>
        </div>

        <div className="space-y-1.5 py-2">
          <div className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-wide">
            {speakTarget.hanzi}
          </div>
          {userState.settings.showPinyin && (
            <div className="text-lg sm:text-xl font-bold text-red-600">{speakTarget.pinyin}</div>
          )}
          {userState.settings.showThai && (
            <div className="text-sm sm:text-base text-slate-600">{speakTarget.thai}</div>
          )}
        </div>

        {speakTarget.tip && (
          <div className="max-w-xl mx-auto bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900">
            <strong>จุดสังเกตการออกเสียง:</strong> {speakTarget.tip}
          </div>
        )}

        {/* AUDIO LISTEN CONTROLS */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            onClick={() => speakChinese(speakTarget.hanzi, 0.6)}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-amber-600" />
            <span>ฟังเสียงช้า (0.6x)</span>
          </button>
          <button
            onClick={() => speakChinese(speakTarget.hanzi, 1.0)}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>ฟังเสียงต้นฉบับ (ปกติ)</span>
          </button>
        </div>

        {/* BIG MICROPHONE BUTTON */}
        <div className="pt-2">
          {!isListening ? (
            <button
              onClick={startRecording}
              className="w-24 h-24 rounded-full bg-red-600 hover:bg-red-500 active:scale-95 text-white shadow-xl flex flex-col items-center justify-center mx-auto transition-all cursor-pointer"
            >
              <Mic className="w-9 h-9 mb-1" />
              <span className="text-[11px] font-bold">กดพูด</span>
            </button>
          ) : (
            <button
              onClick={stopRecording}
              className="w-24 h-24 rounded-full bg-amber-500 animate-pulse text-white shadow-xl flex flex-col items-center justify-center mx-auto cursor-pointer"
            >
              <div className="w-6 h-6 bg-white rounded-sm mb-1" />
              <span className="text-[11px] font-bold">กำลังฟัง...</span>
            </button>
          )}
          <p className="text-xs text-slate-500 mt-2">
            {isListening ? "พูดประโยคภาษาจีนด้านบนได้เลย ระบบกำลังรับเสียง..." : "กดปุ่มไมโครโฟนสีแดงแล้วพูดตามเสียงต้นฉบับ"}
          </p>
        </div>

        {/* MICROPHONE ERROR & LISTENING FALLBACK MODE */}
        {micError && (
          <div className="max-w-xl mx-auto bg-rose-50 border border-rose-200 rounded-xl p-4 text-left space-y-2.5">
            <div className="flex items-start gap-2 text-xs text-rose-900">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{micError}</span>
            </div>
            <div className="pt-2 border-t border-rose-200/70 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">
                ทางเลือก: ฝึกฟังแล้วออกเสียงตามด้วยตนเอง (Self-Shadowing Mode)
              </span>
              <button
                onClick={() => {
                  speakChinese(speakTarget.hanzi, 0.85);
                  setListenModeConfirmed(true);
                }}
                className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold cursor-pointer"
              >
                {listenModeConfirmed ? "ฟังซ้ำเพื่อฝึกออกเสียงตาม ✓" : "เริ่มโหมดฝึกฟังเทียบเสียง"}
              </button>
            </div>
          </div>
        )}

        {/* HONEST ASR EVALUATION RESULT */}
        {evaluation && (
          <div className="max-w-xl mx-auto bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <div className="text-xs text-slate-500">ความตรงกันของคำที่ระบบรู้จำได้ (ASR Text Match)</div>
                <div className="text-2xl font-extrabold text-slate-900">
                  {evaluation.score}%{" "}
                  <span className="text-xs font-normal text-slate-500">
                    (ตรง {evaluation.matchedCount} จาก {evaluation.total} ตัวอักษร)
                  </span>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                evaluation.score >= 80
                  ? "bg-emerald-100 text-emerald-800"
                  : evaluation.score >= 40
                  ? "bg-amber-100 text-amber-800"
                  : "bg-rose-100 text-rose-800"
              }`}>
                {evaluation.score >= 80 ? "ชัดเจนมาก" : evaluation.score >= 40 ? "พอจับใจความได้" : "ลองพูดช้าๆ ชัดๆ อีกครั้ง"}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-slate-500 mb-1">ข้อความภาษาจีนที่ระบบได้ยินจากเสียงของคุณ:</div>
              <div className="text-lg font-bold text-indigo-700 bg-white border border-slate-200 px-3 py-2 rounded-xl">
                {recognizedText || "(ไม่พบคำภาษาจีน)"}
              </div>
            </div>

            {/* CHARACTER-BY-CHARACTER BREAKDOWN */}
            <div>
              <div className="text-xs font-semibold text-slate-500 mb-1.5">เปรียบเทียบรายตัวอักษร:</div>
              <div className="flex flex-wrap gap-2">
                {evaluation.charResults.map((c, i) => (
                  <div
                    key={i}
                    className={`px-3 py-1.5 rounded-xl border text-center ${
                      c.matched
                        ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                        : "bg-rose-50 border-rose-300 text-rose-900"
                    }`}
                  >
                    <div className="text-lg font-bold">{c.char}</div>
                    <div className="text-[10px] font-semibold">{c.matched ? "ตรง ✓" : "เพี้ยน/ขาด"}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* TRANSPARENT TECHNICAL LIMITATION NOTICE */}
            <div className="bg-white border border-slate-200 rounded-xl p-3 text-[11px] text-slate-600 leading-relaxed">
              <strong>ขอบเขตการตรวจวัดของระบบ:</strong> คะแนนนี้คำนวณจากระบบรู้จำคำพูดอัตโนมัติ (Speech-to-Text ASR) ซึ่งตรวจสอบความถูกต้องของพยางค์และคำศัพท์ที่ระบบถอดความได้ เบราว์เซอร์ไม่สามารถวัดความถี่คลื่นเสียงวรรณยุกต์ (Pitch Contour) หรือตำแหน่งลิ้นเชิงลึกได้โดยตรง แนะนำให้กดฟังเสียงต้นฉบับเทียบกับเสียงของคุณควบคู่กัน
            </div>
          </div>
        )}
      </div>

      {/* PRESET SENTENCES TO PRACTICE */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
        <h3 className="font-bold text-slate-900 text-sm">เลือกประโยคฝึกพูดยอดนิยม (หรือกดปุ่ม "ฝึกพูด" จากบทเรียนใดก็ได้)</h3>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {quickPresets.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setSpeakTarget(item)}
              className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                speakTarget.hanzi === item.hanzi
                  ? "bg-red-50/60 border-red-400"
                  : "bg-slate-50 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <div className="font-bold text-slate-900 text-base">{item.hanzi}</div>
              <div className="text-xs text-red-600 font-medium">{item.pinyin}</div>
              <div className="text-xs text-slate-500 mt-0.5">{item.thai}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. VOCABULARY & SPACED REPETITION SYSTEM (SRS)
// ============================================================================

function VocabularyAndReviewView({
  userState,
  setUserState,
  toggleSaveVocab,
  speakChinese,
  ttsState,
  openInSpeakingStudio,
  awardXp
}) {
  const [subTab, setSubTab] = useState("browse"); // browse | srs
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("ทั้งหมด");

  const categories = ["ทั้งหมด", "คำที่บันทึกไว้", ...Array.from(new Set(VOCAB_100.map((v) => v.cat)))];

  const filteredVocab = useMemo(() => {
    return VOCAB_100.filter((v) => {
      if (selectedCat === "คำที่บันทึกไว้" && !userState.savedVocabIds.includes(v.id)) return false;
      if (selectedCat !== "ทั้งหมด" && selectedCat !== "คำที่บันทึกไว้" && v.cat !== selectedCat) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          v.hanzi.includes(q) ||
          v.pinyin.toLowerCase().includes(q) ||
          v.thai.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [searchQuery, selectedCat, userState.savedVocabIds]);

  // SRS Flashcard State
  const [srsIndex, setSrsIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const reviewQueue = useMemo(() => {
    const now = Date.now();
    const savedPool = VOCAB_100.filter((v) => userState.savedVocabIds.includes(v.id));
    const pool = savedPool.length > 0 ? savedPool : VOCAB_100.slice(0, 15);
    return pool.filter((v) => {
      const record = userState.srsProgress[v.id];
      return !record || record.nextReview <= now;
    });
  }, [userState.savedVocabIds, userState.srsProgress]);

  const currentCard = reviewQueue[srsIndex % Math.max(reviewQueue.length, 1)];

  const handleSrsRating = (quality) => {
    if (!currentCard) return;
    const prevRec = userState.srsProgress[currentCard.id] || { level: 0, wrongCount: 0 };
    let nextLevel = prevRec.level;
    let intervalMs = 60 * 1000; // 1 min for "again"
    let wrongCount = prevRec.wrongCount;

    if (quality === "again") {
      nextLevel = 0;
      wrongCount += 1;
      intervalMs = 60 * 1000; // review again in 1 minute
    } else if (quality === "good") {
      nextLevel = Math.min(prevRec.level + 1, 5);
      intervalMs = nextLevel * 12 * 3600 * 1000; // 12h, 24h, 36h...
    } else if (quality === "easy") {
      nextLevel = Math.min(prevRec.level + 2, 5);
      intervalMs = nextLevel * 24 * 3600 * 1000; // 2 days+
    }

    const today = new Date().toISOString().split("T")[0];
    setUserState((prev) => ({
      ...prev,
      srsProgress: {
        ...prev.srsProgress,
        [currentCard.id]: {
          level: nextLevel,
          nextReview: Date.now() + intervalMs,
          wrongCount
        }
      },
      dailyStats: {
        ...prev.dailyStats,
        date: today,
        wordsReviewed: prev.dailyStats.wordsReviewed + 1
      }
    }));

    awardXp(quality === "again" ? 2 : 8);
    setShowAnswer(false);
    setSrsIndex((prev) => prev + 1);
  };

  return (
    <div className="space-y-5">
      {/* SUB-MODE SWITCHER */}
      <div className="flex gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 max-w-md">
        <button
          onClick={() => setSubTab("browse")}
          className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
            subTab === "browse" ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          คลังคำศัพท์ 100 คำ
        </button>
        <button
          onClick={() => {
            setSubTab("srs");
            setShowAnswer(false);
            setSrsIndex(0);
          }}
          className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
            subTab === "srs" ? "bg-red-600 text-white" : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <span>ทบทวนอัจฉริยะ (SRS)</span>
          <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-white/20">
            {reviewQueue.length}
          </span>
        </button>
      </div>

      {/* BROWSE 100 WORDS */}
      {subTab === "browse" && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาคำศัพท์ (จีน, พินอิน, หรือความหมายภาษาไทย)..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-red-500"
              />
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${
                    selectedCat === cat
                      ? "bg-red-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredVocab.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-500">
              ไม่พบคำศัพท์ที่ตรงกับเงื่อนไขการค้นหา
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-3">
              {filteredVocab.map((word) => {
                const isSaved = userState.savedVocabIds.includes(word.id);
                return (
                  <div key={word.id} className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                            #{word.id} • {word.cat}
                          </span>
                          <div className="flex items-baseline gap-2.5 mt-1.5">
                            <span className="text-2xl font-extrabold text-slate-900">{word.hanzi}</span>
                            {userState.settings.showPinyin && (
                              <span className="text-sm font-bold text-red-600">{word.pinyin}</span>
                            )}
                          </div>
                          <div className="text-sm font-medium text-slate-800 mt-0.5">{word.thai}</div>
                        </div>

                        <button
                          onClick={() => toggleSaveVocab(word.id)}
                          className={`p-2 rounded-xl border cursor-pointer ${
                            isSaved
                              ? "bg-amber-50 border-amber-300 text-amber-600"
                              : "bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600"
                          }`}
                          title={isSaved ? "บันทึกไว้ในรายการทบทวนแล้ว" : "บันทึกคำศัพท์เพื่อทบทวน"}
                        >
                          {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                        </button>
                      </div>

                      <div className="mt-3 p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                        <div className="font-semibold text-slate-900">{word.example}</div>
                        {userState.settings.showPinyin && (
                          <div className="text-red-600">{word.exPinyin}</div>
                        )}
                        <div className="text-slate-500">{word.exThai}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <button
                        onClick={() => speakChinese(word.example, 0.9)}
                        className="text-xs text-indigo-600 hover:underline font-semibold cursor-pointer"
                      >
                        ฟังตัวอย่างประโยค
                      </button>
                      <AudioButtons
                        text={word.hanzi}
                        speakChinese={speakChinese}
                        ttsState={ttsState}
                        onSpeakPractice={() => openInSpeakingStudio(word.hanzi, word.pinyin, word.thai, `${word.example} (${word.exThai})`)}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* SPACED REPETITION FLASHCARD MODE */}
      {subTab === "srs" && (
        <div className="max-w-xl mx-auto">
          {reviewQueue.length === 0 || !currentCard ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">ทบทวนคำศัพท์ครบตามกำหนดแล้ว!</h3>
              <p className="text-sm text-slate-600">
                ระบบ Spaced Repetition จะนำคำศัพท์กลับมาให้ทบทวนอีกครั้งเมื่อถึงรอบเวลาที่เหมาะสม เพื่อย้ายคำศัพท์เข้าสู่ความจำระยะยาว
              </p>
              <button
                onClick={() => {
                  setUserState((prev) => ({ ...prev, srsProgress: {} }));
                  setSrsIndex(0);
                }}
                className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl cursor-pointer"
              >
                รีเซ็ตตารางทบทวนเพื่อฝึกซ้ำทันที
              </button>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-6 shadow-sm">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>เหลือคำศัพท์ที่ต้องทบทวน: {reviewQueue.length} คำ</span>
                <span>หมวด: {currentCard.cat}</span>
              </div>

              <div className="py-6 space-y-3">
                <div className="text-5xl font-extrabold text-slate-900">{currentCard.hanzi}</div>
                <button
                  onClick={() => speakChinese(currentCard.hanzi)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-red-600" />
                  <span>ฟังเสียงออกเสียง</span>
                </button>
              </div>

              {!showAnswer ? (
                <button
                  onClick={() => setShowAnswer(true)}
                  className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm cursor-pointer"
                >
                  แสดงพินอินและความหมาย
                </button>
              ) : (
                <div className="space-y-5 animate-fadeIn">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                    <div className="text-xl font-bold text-red-600">{currentCard.pinyin}</div>
                    <div className="text-base font-bold text-slate-900">{currentCard.thai}</div>
                    <div className="text-xs text-slate-600 pt-2 border-t border-slate-200 mt-2">
                      {currentCard.example} — {currentCard.exThai}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-slate-500 mb-2">คุณจำคำนี้ได้แม่นยำแค่ไหน?</div>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => handleSrsRating("again")}
                        className="py-3 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-800 rounded-xl text-xs font-bold cursor-pointer"
                      >
                        ยังจำไม่ได้<br /><span className="font-normal text-[10px]">(ทบทวนใน 1 นาที)</span>
                      </button>
                      <button
                        onClick={() => handleSrsRating("good")}
                        className="py-3 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 rounded-xl text-xs font-bold cursor-pointer"
                      >
                        จำได้ปานกลาง<br /><span className="font-normal text-[10px]">(ทบทวนพรุ่งนี้)</span>
                      </button>
                      <button
                        onClick={() => handleSrsRating("easy")}
                        className="py-3 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold cursor-pointer"
                      >
                        จำได้แม่นยำ<br /><span className="font-normal text-[10px]">(เว้นระยะ 2 วัน+)</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 5. AI CONVERSATION VIEW (LIVE ROLEPLAY + GRAMMAR CORRECTION)
// ============================================================================

function AiConversationView({ userState, setUserState, speakChinese, ttsState, awardXp }) {
  const [selectedPersonaId, setSelectedPersonaId] = useState(AI_PERSONAS[0].id);
  const persona = AI_PERSONAS.find((p) => p.id === selectedPersonaId) || AI_PERSONAS[0];

  const [messages, setMessages] = useState([
    {
      role: "ai",
      hanzi: persona.openingHanzi,
      pinyin: persona.openingPinyin,
      thai: persona.openingThai
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [chatError, setChatError] = useState("");

  useEffect(() => {
    setMessages([
      {
        role: "ai",
        hanzi: persona.openingHanzi,
        pinyin: persona.openingPinyin,
        thai: persona.openingThai
      }
    ]);
    setInputText("");
    setChatError("");
  }, [selectedPersonaId]);

  // Rule-based deterministic fallback responder when external LLM API is unavailable
  const generateLocalTutorReply = (userMsg, currentPersona) => {
    const clean = userMsg.trim();
    const hasChinese = /[一-龥]/.test(clean);

    if (!hasChinese) {
      return {
        correction: {
          hasError: true,
          explanationThai: "ลองตอบเป็นภาษาจีนสั้นๆ หรือเลือกประโยคแนะนำด้านล่างได้เลย ครูเตรียมประโยคตัวอย่างที่เหมาะสมไว้ให้แล้ว",
          betterHanzi: currentPersona.suggestions[0].hanzi,
          betterPinyin: currentPersona.suggestions[0].pinyin,
          betterThai: currentPersona.suggestions[0].thai
        },
        replyHanzi: "没关系，我们慢慢来！你可以试着说：" + currentPersona.suggestions[0].hanzi,
        replyPinyin: "Méi guānxi, wǒmen mànmàn lái! Nǐ kěyǐ shìzhe shuō: " + currentPersona.suggestions[0].pinyin,
        replyThai: "ไม่เป็นไร เราค่อยๆ ฝึกไปด้วยกัน! คุณลองพูดว่า: " + currentPersona.suggestions[0].thai
      };
    }

    if (clean.includes("多少钱")) {
      return {
        correction: { hasError: false },
        replyHanzi: "一共二十五块钱，可以用微信或者支付宝。",
        replyPinyin: "Yígòng èrshíwǔ kuài qián, kěyǐ yòng Wēixìn huòzhě Zhīfùbǎo.",
        replyThai: "ทั้งหมด 25 หยวนครับ สามารถจ่ายผ่าน WeChat หรือ Alipay ได้ครับ"
      };
    }

    if (clean.includes("哪里") || clean.includes("机场") || clean.includes("地铁")) {
      return {
        correction: { hasError: false },
        replyHanzi: "一直往前走，第二个路口往左拐就到了。",
        replyPinyin: "Yìzhí wǎng qián zǒu, dì èr gè lùkǒu wǎng zuǒ guǎi jiù dào le.",
        replyThai: "เดินตรงไปข้างหน้าเรื่อยๆ เลี้ยวซ้ายตรงแยกที่สองก็ถึงแล้วครับ"
      };
    }

    return {
      correction: {
        hasError: clean.length < 2,
        explanationThai: clean.length < 2 ? "ประโยคสั้นไปนิด ลองตอบเป็นประโยคเต็มจะช่วยให้สนทนาลื่นไหลขึ้น" : "",
        betterHanzi: clean.length < 2 ? currentPersona.suggestions[0].hanzi : "",
        betterPinyin: clean.length < 2 ? currentPersona.suggestions[0].pinyin : "",
        betterThai: clean.length < 2 ? currentPersona.suggestions[0].thai : ""
      },
      replyHanzi: "你说得很好！还有什么我可以帮你的吗？",
      replyPinyin: "Nǐ shuō de hěn hǎo! Hái yǒu shénme wǒ kěyǐ bāng nǐ de ma?",
      replyThai: "คุณพูดได้ดีมาก! ยังมีอะไรให้ฉันช่วยอีกไหม?"
    };
  };

  const handleSendMessage = async (textOverride = null) => {
    const content = (textOverride !== null ? textOverride : inputText).trim();
    if (!content || isLoading) return;

    setChatError("");
    const userEntry = { role: "user", hanzi: content };
    const updatedHistory = [...messages, userEntry];
    setMessages(updatedHistory);
    setInputText("");
    setIsLoading(true);

    const today = new Date().toISOString().split("T")[0];
    setUserState((prev) => ({
      ...prev,
      dailyStats: {
        ...prev.dailyStats,
        date: today,
        aiTurns: prev.dailyStats.aiTurns + 1
      }
    }));
    awardXp(15);

    try {
      const apiKey = typeof __gemini_api_key !== "undefined" ? __gemini_api_key : "";
      if (!apiKey) {
        throw new Error("NO_API_KEY");
      }

      const systemInstruction = `You are ${persona.name} (${persona.role}) helping a Thai beginner practice Mandarin Chinese.
Rules:
1. Respond in natural Simplified Chinese suitable for HSK 1-2 beginners (short, clear sentences).
2. Always include Hanyu Pinyin with tone marks and an accurate Thai translation.
3. If the learner's Chinese message has grammar/word choice errors or was written in Thai/English instead of Chinese, politely correct them in Thai and provide the natural Chinese sentence with Pinyin and Thai meaning.
4. Return ONLY valid JSON matching this schema:
{
  "correction": {
    "hasError": boolean,
    "explanationThai": "string",
    "betterHanzi": "string",
    "betterPinyin": "string",
    "betterThai": "string"
  },
  "replyHanzi": "string",
  "replyPinyin": "string",
  "replyThai": "string"
}`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `Conversation history:
${updatedHistory
                      .map((m) => `${m.role}: ${m.hanzi}`)
                      .join("
")}
Respond to the user's latest message.`
                  }
                ]
              }
            ],
            generationConfig: { responseMimeType: "application/json" }
          })
        }
      );

      if (!response.ok) throw new Error("API_FAILED");
      const data = await response.json();
      const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      const parsed = JSON.parse(rawJson);

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          hanzi: parsed.replyHanzi,
          pinyin: parsed.replyPinyin,
          thai: parsed.replyThai,
          correction: parsed.correction
        }
      ]);
      speakChinese(parsed.replyHanzi);
    } catch (err) {
      // Seamless fallback to local intelligent tutor engine
      const fallback = generateLocalTutorReply(content, persona);
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          hanzi: fallback.replyHanzi,
          pinyin: fallback.replyPinyin,
          thai: fallback.replyThai,
          correction: fallback.correction
        }
      ]);
      speakChinese(fallback.replyHanzi);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceInput = () => {
    if (typeof window === "undefined" || !(window.SpeechRecognition || window.webkitSpeechRecognition)) {
      setChatError("เบราว์เซอร์ไม่รองรับการพิมพ์ด้วยเสียง กรุณาพิมพ์ข้อความภาษาจีนหรือเลือกประโยคแนะนำด้านล่าง");
      return;
    }
    try {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new SpeechRecognition();
      rec.lang = "zh-CN";
      rec.onstart = () => setIsRecording(true);
      rec.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        if (transcript) {
          handleSendMessage(transcript);
        }
      };
      rec.onerror = () => {
        setIsRecording(false);
        setChatError("ไม่สามารถรับเสียงจากไมโครโฟนได้ กรุณาตรวจสอบสิทธิ์ไมโครโฟนหรือพิมพ์ตอบแทน");
      };
      rec.onend = () => setIsRecording(false);
      rec.start();
    } catch {
      setIsRecording(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* PERSONA SELECTOR */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {AI_PERSONAS.map((p) => {
          const active = p.id === selectedPersonaId;
          return (
            <button
              key={p.id}
              onClick={() => setSelectedPersonaId(p.id)}
              className={`px-3.5 py-2.5 rounded-xl border text-left shrink-0 transition-all cursor-pointer flex items-center gap-2.5 ${
                active
                  ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
            >
              <span className="text-xl">{p.avatar}</span>
              <div>
                <div className="text-xs font-bold">{p.name}</div>
                <div className={`text-[10px] ${active ? "text-slate-300" : "text-slate-400"}`}>{p.levelHint}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* CHAT WINDOW */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
        <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">{persona.avatar}</span>
            <div>
              <div className="font-bold text-sm text-slate-900">{persona.name}</div>
              <div className="text-xs text-slate-500">{persona.role}</div>
            </div>
          </div>
          <button
            onClick={() =>
              setMessages([
                {
                  role: "ai",
                  hanzi: persona.openingHanzi,
                  pinyin: persona.openingPinyin,
                  thai: persona.openingThai
                }
              ])
            }
            className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> เริ่มบทสนทนาใหม่
          </button>
        </div>

        {/* MESSAGES LIST */}
        <div className="p-4 space-y-4 max-h-[430px] overflow-y-auto">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
              {/* POLITE CORRECTION CARD IF LEARNER MADE AN ERROR */}
              {m.role === "ai" && m.correction?.hasError && (
                <div className="mb-2 max-w-md bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-xs space-y-1.5">
                  <div className="font-bold text-amber-900 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>คำแนะนำจากครูผู้ช่วย:</span>
                  </div>
                  <p className="text-amber-900">{m.correction.explanationThai}</p>
                  {m.correction.betterHanzi && (
                    <div className="bg-white border border-amber-200 rounded-xl p-2.5 mt-1">
                      <div className="font-bold text-sm text-slate-900">{m.correction.betterHanzi}</div>
                      <div className="text-red-600 font-medium">{m.correction.betterPinyin}</div>
                      <div className="text-slate-500">{m.correction.betterThai}</div>
                    </div>
                  )}
                </div>
              )}

              <div
                className={`max-w-md rounded-2xl px-4 py-3 ${
                  m.role === "user"
                    ? "bg-red-600 text-white"
                    : "bg-slate-100 text-slate-900 border border-slate-200"
                }`}
              >
                <div className="text-base font-bold">{m.hanzi}</div>
                {m.role === "ai" && (
                  <>
                    {userState.settings.showPinyin && (
                      <div className="text-xs font-semibold text-red-600 mt-0.5">{m.pinyin}</div>
                    )}
                    {userState.settings.showThai && (
                      <div className="text-xs text-slate-600 mt-0.5">{m.thai}</div>
                    )}
                    <div className="mt-2 pt-2 border-t border-slate-200/80 flex gap-2">
                      <button
                        onClick={() => speakChinese(m.hanzi, 0.65)}
                        className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-amber-600" /> ฟังช้า
                      </button>
                      <button
                        onClick={() => speakChinese(m.hanzi, 1.0)}
                        className="text-[11px] font-semibold text-indigo-700 hover:text-indigo-900 flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> ฟังปกติ
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="text-xs text-slate-400 italic">คู่สนทนา AI กำลังพิมพ์คำตอบ...</div>
          )}
        </div>

        {/* SUGGESTED REPLIES FOR BEGINNERS */}
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200">
          <div className="text-[11px] font-semibold text-slate-500 mb-1.5">
            ตัวช่วยตอบกลับ (กดเพื่อส่ง หรือฝึกพูดตาม):
          </div>
          <div className="flex flex-wrap gap-2">
            {persona.suggestions.map((sg, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(sg.hanzi)}
                className="text-left px-3 py-1.5 bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 rounded-xl text-xs transition-colors cursor-pointer"
              >
                <span className="font-bold text-slate-900 mr-1.5">{sg.hanzi}</span>
                <span className="text-slate-500">({sg.thai})</span>
              </button>
            ))}
          </div>
        </div>

        {chatError && (
          <div className="px-4 py-2 bg-rose-50 text-rose-800 text-xs border-t border-rose-200">
            {chatError}
          </div>
        )}

        {/* INPUT BAR */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
          <button
            onClick={handleVoiceInput}
            className={`p-3 rounded-xl shrink-0 cursor-pointer transition-colors ${
              isRecording
                ? "bg-amber-500 text-white animate-pulse"
                : "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200"
            }`}
            title="พูดภาษาจีนเพื่อตอบกลับ"
          >
            <Mic className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="พิมพ์ภาษาจีนเพื่อโต้ตอบ (เช่น 你好, 我要一杯咖啡)..."
            className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-red-500"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim() || isLoading}
            className="p-3 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white rounded-xl shrink-0 cursor-pointer"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. PROGRESS & ANALYTICS VIEW
// ============================================================================

function ProgressView({ userState, learnerLevel, onStartLevel }) {
  const weakVocabIds = Object.entries(userState.srsProgress)
    .filter(([, rec]) => rec.wrongCount > 0)
    .map(([id]) => Number(id));
  const weakWords = VOCAB_100.filter((v) => weakVocabIds.includes(v.id));

  const avgSpeakingScore = useMemo(() => {
    if (userState.speakingHistory.length === 0) return null;
    const sum = userState.speakingHistory.reduce((acc, item) => acc + item.score, 0);
    return Math.round(sum / userState.speakingHistory.length);
  }, [userState.speakingHistory]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-slate-500">บทเรียนที่ผ่านแล้ว</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">
            {userState.completedLevels.length} / {LEVELS_DATA.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-slate-500">XP สะสมทั้งหมด</div>
          <div className="text-2xl font-extrabold text-indigo-600 mt-1">{userState.xp} XP</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-slate-500">ความแม่นยำการพูดเฉลี่ย</div>
          <div className="text-2xl font-extrabold text-emerald-600 mt-1">
            {avgSpeakingScore !== null ? `${avgSpeakingScore}%` : "ยังไม่มีข้อมูล"}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-slate-500">คำศัพท์ที่ต้องฝึกเพิ่ม</div>
          <div className="text-2xl font-extrabold text-amber-600 mt-1">{weakWords.length} คำ</div>
        </div>
      </div>

      {/* SPEAKING HISTORY */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
        <h3 className="font-bold text-slate-900 text-base">ประวัติการฝึกพูดล่าสุด (บันทึกจากการใช้งานจริง)</h3>
        {userState.speakingHistory.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500 bg-slate-50 rounded-xl">
            ยังไม่มีประวัติการฝึกพูด ไปที่เมนู "ฝึกพูด" แล้วกดไมโครโฟนเพื่อเริ่มบันทึกผลจริง
          </div>
        ) : (
          <div className="space-y-2">
            {userState.speakingHistory.slice(0, 8).map((item) => (
              <div key={item.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900 text-sm">โจทย์: {item.target}</div>
                  <div className="text-slate-600">เสียงที่ตรวจจับได้: {item.recognized || "(ไม่มีเสียง)"}</div>
                </div>
                <div className="text-right">
                  <div className="font-extrabold text-sm text-indigo-700">{item.score}%</div>
                  <div className="text-slate-400">{item.timestamp}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* WEAK AREAS */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
        <h3 className="font-bold text-slate-900 text-base">คำศัพท์ที่เคยตอบผิดและควรทบทวนซ้ำ</h3>
        {weakWords.length === 0 ? (
          <p className="text-xs text-slate-500">
            ยังไม่มีรายการคำศัพท์ที่ตอบผิด ระบบจะรวบรวมคำที่คุณกด "ยังจำไม่ได้" ในโหมดทบทวนอัจฉริยะมาแสดงที่นี่โดยอัตโนมัติ
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {weakWords.map((w) => (
              <div key={w.id} className="px-3 py-2 bg-rose-50 border border-rose-200 rounded-xl text-xs">
                <span className="font-bold text-slate-900 mr-1.5">{w.hanzi}</span>
                <span className="text-red-600 mr-1.5">{w.pinyin}</span>
                <span className="text-slate-600">({w.thai})</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 7. SETTINGS VIEW
// ============================================================================

function SettingsView({ userState, setUserState, speakChinese }) {
  const [confirmReset, setConfirmReset] = useState(false);

  const updateSetting = (key, value) => {
    setUserState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        [key]: value
      }
    }));
  };

  const handleResetAll = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUserState(DEFAULT_STATE);
    setConfirmReset(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Sliders className="w-5 h-5 text-red-600" />
          <span>ตั้งค่าการเรียนรู้และระบบเสียง</span>
        </h2>

        {/* SPEECH RATE */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm font-semibold">
            <span>ความเร็วเสียงพูดภาษาจีนมาตรฐาน (TTS Rate)</span>
            <span className="text-red-600">{userState.settings.speechRate}x</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="1.3"
            step="0.05"
            value={userState.settings.speechRate}
            onChange={(e) => updateSetting("speechRate", parseFloat(e.target.value))}
            className="w-full accent-red-600"
          />
          <div className="flex justify-between text-xs text-slate-400">
            <span>0.5x (ช้ามากสำหรับผู้เริ่มต้น)</span>
            <span>1.0x (ธรรมชาติ)</span>
            <span>1.3x (เร็ว)</span>
          </div>
          <button
            onClick={() => speakChinese("你好，欢迎来到中文学习学院。")}
            className="mt-1 px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" /> ทดสอบฟังเสียงภาษาจีน
          </button>
        </div>

        {/* TOGGLE PINYIN */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div>
            <div className="text-sm font-semibold text-slate-900">แสดงตัวพินอิน (Pinyin)</div>
            <div className="text-xs text-slate-500">เปิดไว้สำหรับมือใหม่ ปิดเมื่อต้องการฝึกอ่านตัวอักษรจีนล้วน</div>
          </div>
          <button
            onClick={() => updateSetting("showPinyin", !userState.settings.showPinyin)}
            className={`w-12 h-7 rounded-full transition-colors p-1 cursor-pointer ${
              userState.settings.showPinyin ? "bg-emerald-500" : "bg-slate-300"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                userState.settings.showPinyin ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* TOGGLE THAI TRANSLATION */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div>
            <div className="text-sm font-semibold text-slate-900">แสดงคำแปลภาษาไทย</div>
            <div className="text-xs text-slate-500">ปิดชั่วคราวเพื่อฝึกคิดและแปลความหมายเป็นภาษาจีนด้วยตัวเอง</div>
          </div>
          <button
            onClick={() => updateSetting("showThai", !userState.settings.showThai)}
            className={`w-12 h-7 rounded-full transition-colors p-1 cursor-pointer ${
              userState.settings.showThai ? "bg-emerald-500" : "bg-slate-300"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                userState.settings.showThai ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* DATA PERSISTENCE & RESET */}
        <div className="pt-4 border-t border-slate-200 space-y-3">
          <div className="text-xs text-slate-500">
            ข้อมูลความคืบหน้า คำศัพท์ที่บันทึก และสถิติการฝึกพูดทั้งหมดถูกจัดเก็บไว้ในอุปกรณ์ของคุณ (Guest Local Storage)
          </div>

          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" /> รีเซ็ตข้อมูลการเรียนทั้งหมด
            </button>
          ) : (
            <div className="p-4 bg-rose-50 border border-rose-300 rounded-xl space-y-2.5">
              <div className="text-xs font-bold text-rose-900">
                ยืนยันการลบข้อมูลทั้งหมด? คะแนน XP บทเรียนที่ผ่าน และประวัติการฝึกพูดจะถูกรีเซ็ตกลับเป็น 0
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleResetAll}
                  className="px-4 py-2 bg-rose-600 text-white text-xs font-bold rounded-lg cursor-pointer"
                >
                  ยืนยัน ลบข้อมูลทั้งหมด
                </button>
                <button
                  onClick={() => setConfirmReset(false)}
                  className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer"
                >
                  ยกเลิก
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export type PseoService = Readonly<{
  kind: 'service';
  slug: string;
  name: string;
  title: string;
  description: string;
  intent: string;
  buyer: string;
  context: string;
  workflow: readonly string[];
  deliverables: readonly string[];
  evidence: readonly string[];
  readiness: string;
  agencySlug: string;
  agencyName: string;
  agencyThaiName: string;
  agencyStatus: 'incubating' | 'target' | 'locked';
  agencyStage: string;
}>;

export const pseoService: PseoService = {
  "kind": "service",
  "slug": "security-readiness-assessment",
  "name": "Security readiness assessment",
  "title": "ประเมินความพร้อมด้านความปลอดภัยของระบบสำคัญ",
  "description": "ตรวจระบบหนึ่งขอบเขต เรียงความเสี่ยง และส่งแผนแก้ที่ตรวจซ้ำได้",
  "intent": "ต้องการรู้ว่าระบบดิจิทัลหรือระบบควบคุมอุปกรณ์เสี่ยงตรงไหน และควรแก้อะไรก่อน",
  "buyer": "CISO, CIO และเจ้าของระบบสำคัญ",
  "context": "เริ่มจากขอบเขตที่คุณอนุญาตและหลักฐานที่ตรวจได้ ไม่ใช่บริการดูแลความปลอดภัยแทน (managed security) ไม่รับมือเหตุ 24/7 และไม่ทดสอบระบบโดยไม่ได้รับอนุญาต",
  "workflow": [
    "ตกลงว่าจะตรวจระบบไหน ใครอนุญาต และตรวจถึงแค่ไหน",
    "รวบรวมมาตรการควบคุมความเสี่ยง หลักฐาน และข้อยกเว้นที่รู้อยู่แล้ว",
    "เรียงตามผลกระทบและโอกาสเกิด พร้อมระบุคนรับผิดชอบแก้",
    "ส่งแผนแก้ แล้วเราตรวจซ้ำให้หลังทีมคุณแก้ พร้อมวิธีที่ทีมคุณตรวจเองได้"
  ],
  "deliverables": [
    "บันทึกขอบเขตและการอนุญาตให้ตรวจ",
    "ตารางความเสี่ยง มาตรการควบคุมความเสี่ยง และหลักฐาน",
    "รายการแก้ไขเรียงตามความสำคัญ",
    "สรุปสำหรับ CISO/CIO และรายการตรวจทาน"
  ],
  "evidence": [
    "เว็บนี้ไม่เปิดเผยข้อมูลภัยคุกคามหรือรายละเอียดระบบ",
    "ไม่อ้างใบรับรอง การทดสอบเจาะระบบ หรือการเฝ้าระวัง 24/7",
    "ผลประเมินจริงต้องมาจากระบบที่ได้รับอนุญาต และตรวจโดยผู้มีคุณสมบัติเหมาะสม"
  ],
  "readiness": "ต้องมีหัวหน้าด้านความปลอดภัย เจ้าของระบบ หนังสืออนุญาต และวิธีจัดการข้อมูลลับก่อนเริ่มงาน",
  "agencySlug": "cyber-security",
  "agencyName": "IRONVEIL",
  "agencyThaiName": "ประเมินความพร้อมด้านความปลอดภัย",
  "agencyStatus": "target",
  "agencyStage": "P1"
};

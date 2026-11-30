import { IronveilFooter, IronveilHeader } from '@/components/ironveil-chrome';
import { pageMetadata } from '@/lib/site-config';

export const metadata = pageMetadata('ความเป็นส่วนตัว', 'เว็บนี้ไม่มีฟอร์มและไม่เก็บข้อมูลติดต่อ ส่วนรายงานข้อผิดพลาดทางเทคนิคใช้เพื่อแก้ไขเว็บเท่านั้น', '/privacy');

// Matches lib/sentry.ts (sentryOptions + scrubEvent). Change both together.
export default function PrivacyPage() {
  return <div className="pseo-shell"><IronveilHeader /><main id="main-content" className="pseo-main iv-privacy">
    <p className="pseo-eyebrow">PRIVACY</p>
    <h1>ความเป็นส่วนตัว</h1>
    <section aria-labelledby="privacy-collect">
      <h2 id="privacy-collect">ข้อมูลที่เว็บนี้ไม่เก็บ</h2>
      <p>เว็บนี้เป็นหน้าเว็บแบบ static ไม่มีฟอร์ม ไม่มีบัญชีผู้ใช้ และไม่เก็บข้อมูลติดต่อหรือข้อมูลของผู้ที่สนใจบริการ</p>
    </section>
    <section aria-labelledby="privacy-errors">
      <h2 id="privacy-errors">รายงานข้อผิดพลาดทางเทคนิค</h2>
      <p>เมื่อเปิดใช้การรายงานข้อผิดพลาด หากหน้าเว็บทำงานผิดพลาด เบราว์เซอร์จะส่งรายงานทางเทคนิคไปยังบริการ Sentry ได้แก่ รายละเอียดข้อผิดพลาด (ประเภท ข้อความ และตำแหน่งในโค้ด) และข้อมูลแพลตฟอร์ม (เบราว์เซอร์ ระบบปฏิบัติการ อุปกรณ์ และ runtime)</p>
      <ul>
        <li>ไม่แนบ request headers, cookies, ข้อมูลผู้ใช้, breadcrumbs หรือข้อมูลเพิ่มเติม (extra)</li>
        <li>ตัด query string และส่วนหลัง # ออกจาก URL ของหน้าและชื่อไฟล์ และตัดพารามิเตอร์แบบ ?key= ที่อยู่ในข้อความ error (ข้อความ error ส่วนอื่นยังถูกส่งตามที่เกิด)</li>
        <li>ไม่ส่งค่าตัวแปรในโค้ด ไม่มี performance tracing และไม่มีการบันทึกหน้าจอ (session replay)</li>
      </ul>
      <p>วัตถุประสงค์มีอย่างเดียวคือหาและแก้ข้อผิดพลาดของเว็บนี้</p>
    </section>
    <section aria-labelledby="privacy-controller">
      <h2 id="privacy-controller">ผู้ควบคุมข้อมูลและการติดต่อ</h2>
      <p>ระยะเวลาเก็บ: รายงานข้อผิดพลาดถูกลบอัตโนมัติตามระยะเก็บข้อมูลของบัญชี Sentry (ไม่เกิน 90 วัน) อีเมลที่คุณส่งมาเก็บไว้เท่าที่จำเป็นต่อการตอบ และลบเมื่อคุณขอ</p>
      <p>เว็บไซต์นี้ดำเนินการโดยบุคคลธรรมดาในประเทศไทย ซึ่งเป็นผู้ควบคุมข้อมูลส่วนบุคคลตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 ขอดู แก้ไข ลบ หรือคัดค้านการใช้ข้อมูลของคุณได้ทางอีเมล <span className="mono">bookchaowalit.work@gmail.com</span> เราตอบภายใน 30 วัน</p>
    </section>
  </main><IronveilFooter /></div>;
}

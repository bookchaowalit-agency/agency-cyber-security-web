import Link from 'next/link';
import { IronveilFooter, IronveilHeader } from '@/components/ironveil-chrome';

export default function NotFound() {
  return <div className="pseo-shell"><IronveilHeader /><main id="main-content" className="pseo-main"><section className="iv-notfound"><p className="pseo-eyebrow">404 / not found</p><h1>ไม่พบหน้านี้</h1><p>กลับไปที่หน้าแรกเพื่อดูขอบเขตการประเมิน</p><Link className="btn btn-cyan" href="/">กลับหน้าแรก</Link></section></main><IronveilFooter /></div>;
}

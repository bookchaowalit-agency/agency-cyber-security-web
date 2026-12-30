import type React from 'react';
import { IronveilFooter, IronveilHeader } from '@/components/ironveil-chrome';
import { MotionToggle } from '@/components/motion-toggle';
import { PointerParallax } from '@/components/pointer-parallax';

// IRONVEIL home: a faithful port of the approved canvas design (Ironveil-Home). Styles live in app/ironveil.css.
// The assessment log and the remediation table are labelled samples ("ตัวอย่าง"): no client, result or threat data.
// The service is not open for requests yet (status target / P1): no form, no contact line, no booking copy.
// Every call to action points at the scope sections on this page.
export default function HomePage() {
  return (
    <div className="v">
      <div className="scan" aria-hidden="true" />
      <IronveilHeader onHome />
      <main id="main-content">
<section id="top" className="wrap hero">
<div className="floor" aria-hidden="true" />
<div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: '24px' }}>
<p className="mono" style={{ margin: '0', fontSize: '14px', color: '#5fd4d0' }}>&gt; security_readiness_assessment<span className="cursor" aria-hidden="true" /></p>
<h1>รู้ช่องโหว่<br /><span className="glitch" data-t="ก่อนคนอื่นรู้" aria-hidden="true" style={{ color: '#5fd4d0' }}>ก่อนคนอื่นรู้</span><span className="iv-sr">ก่อนคนอื่นรู้</span></h1>
<p style={{ margin: '0', fontSize: 'clamp(17px,1.6cqi,21px)', color: '#a9c2c5', maxWidth: '540px' }}>ประเมินระบบหนึ่งขอบเขตที่สำคัญที่สุดของคุณ เรียงความเสี่ยงตามผลกระทบ แล้วส่งแผนแก้ที่ทีมทำต่อได้และตรวจซ้ำได้</p>
<div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}><a href="#method" className="btn btn-cyan">ดูขอบเขตงาน</a><a href="#report" className="btn btn-line">ดูตัวอย่างรายงาน</a></div>
<p className="mono" style={{ margin: '0', fontSize: '13px', color: '#7f9ea1' }}>สำหรับ: CISO · CIO · เจ้าของระบบสำคัญ</p>
<PointerParallax root=".v" />
</div>
<div className="iv-core-frame"><div className="core" aria-hidden="true"><div className="lyr l-back" aria-hidden="true"><svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid meet"><g className="drift"><g stroke="#5fd4d0" strokeWidth="1" opacity=".18"><line x1="300.0" y1="162.0" x2="9.0" y2="330.0"/><line x1="300.0" y1="162.0" x2="591.0" y2="330.0"/><line x1="320.8" y1="174.0" x2="29.8" y2="342.0"/><line x1="279.2" y1="174.0" x2="570.2" y2="342.0"/><line x1="341.6" y1="186.0" x2="50.6" y2="354.0"/><line x1="258.4" y1="186.0" x2="549.4" y2="354.0"/><line x1="362.4" y1="198.0" x2="71.4" y2="366.0"/><line x1="237.6" y1="198.0" x2="528.6" y2="366.0"/><line x1="383.1" y1="210.0" x2="92.2" y2="378.0"/><line x1="216.9" y1="210.0" x2="507.8" y2="378.0"/><line x1="403.9" y1="222.0" x2="112.9" y2="390.0"/><line x1="196.1" y1="222.0" x2="487.1" y2="390.0"/><line x1="424.7" y1="234.0" x2="133.7" y2="402.0"/><line x1="175.3" y1="234.0" x2="466.3" y2="402.0"/><line x1="445.5" y1="246.0" x2="154.5" y2="414.0"/><line x1="154.5" y1="246.0" x2="445.5" y2="414.0"/><line x1="466.3" y1="258.0" x2="175.3" y2="426.0"/><line x1="133.7" y1="258.0" x2="424.7" y2="426.0"/><line x1="487.1" y1="270.0" x2="196.1" y2="438.0"/><line x1="112.9" y1="270.0" x2="403.9" y2="438.0"/><line x1="507.8" y1="282.0" x2="216.9" y2="450.0"/><line x1="92.2" y1="282.0" x2="383.1" y2="450.0"/><line x1="528.6" y1="294.0" x2="237.6" y2="462.0"/><line x1="71.4" y1="294.0" x2="362.4" y2="462.0"/><line x1="549.4" y1="306.0" x2="258.4" y2="474.0"/><line x1="50.6" y1="306.0" x2="341.6" y2="474.0"/><line x1="570.2" y1="318.0" x2="279.2" y2="486.0"/><line x1="29.8" y1="318.0" x2="320.8" y2="486.0"/><line x1="591.0" y1="330.0" x2="300.0" y2="498.0"/><line x1="9.0" y1="330.0" x2="300.0" y2="498.0"/></g><circle cx="300" cy="250" r="230" fill="none" stroke="#5fd4d0" strokeWidth="1" opacity=".25"/><circle cx="300" cy="250" r="180" fill="none" stroke="#5fd4d0" strokeWidth="1" strokeDasharray="2 8" opacity=".4" className="spin-slow" style={{ transformOrigin: '300px 250px' }}/></g></svg></div><div className="lyr l-mid " aria-hidden="true"><svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid meet"><g className="drift"><line x1="61.0" y1="300.0" x2="352.0" y2="468.0" stroke="#5fd4d0" strokeWidth="1.5" opacity=".5"/><g className="pkt" style={{ '--dx': '291px', '--dy': '168px' } as React.CSSProperties}><rect x="56.0" y="295.0" width="10" height="10" fill="#5fd4d0" transform="rotate(45 61.0 300.0)"/></g><g className="pkt bad" style={{ '--dx': '291px', '--dy': '168px' } as React.CSSProperties}><rect x="56.0" y="295.0" width="10" height="10" fill="#ff4d6d" transform="rotate(45 61.0 300.0)"/></g><polygon points="196.1,294.0 237.6,318.0 237.6,241.2 196.1,217.2" fill="#0b2e34" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="279.2,294.0 237.6,318.0 237.6,241.2 279.2,217.2" fill="#123f46" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="237.6,193.2 279.2,217.2 237.6,241.2 196.1,217.2" fill="#1f5a63" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><line x1="273.0" y1="273.6" x2="243.9" y2="290.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><line x1="273.0" y1="249.6" x2="243.9" y2="266.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><circle className="led" style={{ '--i': 1 } as React.CSSProperties} cx="246.0" cy="246.0" r="2.6" fill="#5fd4d0"/><polygon points="320.8,294.0 362.4,318.0 362.4,212.4 320.8,188.4" fill="#0b2e34" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="403.9,294.0 362.4,318.0 362.4,212.4 403.9,188.4" fill="#123f46" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="362.4,164.4 403.9,188.4 362.4,212.4 320.8,188.4" fill="#1f5a63" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><line x1="397.7" y1="273.6" x2="368.6" y2="290.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><line x1="397.7" y1="249.6" x2="368.6" y2="266.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><line x1="397.7" y1="225.6" x2="368.6" y2="242.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><circle className="led" style={{ '--i': 1 } as React.CSSProperties} cx="370.7" cy="217.2" r="2.6" fill="#5fd4d0"/><polygon points="133.7,330.0 175.3,354.0 175.3,306.0 133.7,282.0" fill="#0b2e34" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="216.9,330.0 175.3,354.0 175.3,306.0 216.9,282.0" fill="#123f46" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="175.3,258.0 216.9,282.0 175.3,306.0 133.7,282.0" fill="#1f5a63" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><line x1="210.6" y1="309.6" x2="181.5" y2="326.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><circle className="led" style={{ '--i': 1 } as React.CSSProperties} cx="183.6" cy="310.8" r="2.6" fill="#5fd4d0"/><polygon points="362.4,342.0 403.9,366.0 403.9,303.6 362.4,279.6" fill="#0b2e34" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="445.5,342.0 403.9,366.0 403.9,303.6 445.5,279.6" fill="#123f46" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="403.9,255.6 445.5,279.6 403.9,303.6 362.4,279.6" fill="#1f5a63" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><line x1="439.3" y1="321.6" x2="410.2" y2="338.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><circle className="led" style={{ '--i': 2 } as React.CSSProperties} cx="412.2" cy="308.4" r="2.6" fill="#5fd4d0"/><polygon points="237.6,342.0 279.2,366.0 279.2,222.0 237.6,198.0" fill="#0b2e34" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="320.8,342.0 279.2,366.0 279.2,222.0 320.8,198.0" fill="#123f46" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="279.2,174.0 320.8,198.0 279.2,222.0 237.6,198.0" fill="#1f5a63" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><line x1="314.5" y1="321.6" x2="285.5" y2="338.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><line x1="314.5" y1="297.6" x2="285.5" y2="314.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><line x1="314.5" y1="273.6" x2="285.5" y2="290.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><line x1="314.5" y1="249.6" x2="285.5" y2="266.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><line x1="314.5" y1="225.6" x2="285.5" y2="242.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><circle className="led" style={{ '--i': 2 } as React.CSSProperties} cx="287.5" cy="226.8" r="2.6" fill="#5fd4d0"/><polygon points="279.2,390.0 320.8,414.0 320.8,332.4 279.2,308.4" fill="#0b2e34" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="362.4,390.0 320.8,414.0 320.8,332.4 362.4,308.4" fill="#123f46" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="320.8,284.4 362.4,308.4 320.8,332.4 279.2,308.4" fill="#1f5a63" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><line x1="356.1" y1="369.6" x2="327.0" y2="386.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><line x1="356.1" y1="345.6" x2="327.0" y2="362.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><circle className="led" style={{ '--i': 0 } as React.CSSProperties} cx="329.1" cy="337.2" r="2.6" fill="#5fd4d0"/><polygon points="362.4,390.0 403.9,414.0 403.9,361.2 362.4,337.2" fill="#0b2e34" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="445.5,390.0 403.9,414.0 403.9,361.2 445.5,337.2" fill="#123f46" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="403.9,313.2 445.5,337.2 403.9,361.2 362.4,337.2" fill="#1f5a63" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><line x1="439.3" y1="369.6" x2="410.2" y2="386.4" stroke="#5fd4d0" strokeWidth="1.4" opacity=".55"/><circle className="led" style={{ '--i': 0 } as React.CSSProperties} cx="412.2" cy="366.0" r="2.6" fill="#5fd4d0"/><polygon points="196.1,414.0 237.6,438.0 237.6,399.6 196.1,375.6" fill="#0b2e34" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="279.2,414.0 237.6,438.0 237.6,399.6 279.2,375.6" fill="#123f46" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><polygon points="237.6,351.6 279.2,375.6 237.6,399.6 196.1,375.6" fill="#1f5a63" stroke="#2c7c85" strokeWidth="1" strokeLinejoin="round"/><circle className="led" style={{ '--i': 2 } as React.CSSProperties} cx="246.0" cy="404.4" r="2.6" fill="#5fd4d0"/></g></svg></div><div className="lyr l-front " aria-hidden="true"><svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid meet"><g className="drift"><g className="bob" style={{ '--d': '0s' } as React.CSSProperties}><path d="M300 38l92 32v66c0 62-40 104-92 124-52-20-92-62-92-124V70z" fill="#071012" stroke="#5fd4d0" strokeWidth="3"/><path d="M300 62l70 24v50c0 48-30 80-70 96-40-16-70-48-70-96V86z" fill="none" stroke="#5fd4d0" strokeWidth="1.2" opacity=".5"/><path d="M262 150l26 26 50-58" fill="none" stroke="#5fd4d0" strokeWidth="7" strokeLinecap="square"/><rect className="sweep" x="200" y="40" width="200" height="3" fill="#5fd4d0" opacity=".8"/></g><g className="bob" style={{ '--d': '1.3s' } as React.CSSProperties}><rect x="452" y="150" width="120" height="30" fill="#071012" stroke="#2c7c85"/><text x="462" y="170" fill="#8fb6b9" className="mono" fontSize="12">scope: 1 system</text></g><g className="bob" style={{ '--d': '2.2s' } as React.CSSProperties}><rect x="20" y="210" width="128" height="30" fill="#071012" stroke="#ff4d6d"/><text x="30" y="230" fill="#ff8da1" className="mono" fontSize="12">[HIGH] admin:443</text></g></g></svg></div></div>
<MotionToggle /></div>
</section>

<section id="method" style={{ position: 'relative', zIndex: 2, background: '#071012' }}>
<div className="wrap" style={{ paddingTop: '40px', paddingBottom: '96px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(440px,100%),1fr))', gap: '48px', alignItems: 'start' }}>
<div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
<h2>หนึ่งขอบเขต<br />สี่ขั้น</h2>
<p style={{ margin: '0', color: '#a9c2c5' }}>เราไม่สแกนทุกอย่างแล้วส่งรายงาน 200 หน้า เราเลือกระบบที่ถ้ารั่วแล้วเจ็บที่สุด แล้วลงลึกตรงนั้น</p>
<div className="log" role="group" aria-label="ตัวอย่างบันทึกการประเมิน">
<div className="mono" style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderBottom: '1px solid #1d3236', color: '#7f9ea1', fontSize: '12px' }}><span>assessment.log</span><span>ตัวอย่าง</span></div>
<div lang="en" style={{ padding: '16px 14px', lineHeight: '1.9' }}>
<p style={{ animationDelay: '.4s' }}>$ scope --system customer-portal</p>
<p style={{ animationDelay: '1s', color: '#7f9ea1' }}>authorised window: 10 working days</p>
<p style={{ animationDelay: '1.6s' }}><span style={{ color: '#ff4d6d' }}>[HIGH]</span> admin panel reachable from internet</p>
<p style={{ animationDelay: '2.2s' }}><span style={{ color: '#ff4d6d' }}>[HIGH]</span> shared service account, no rotation</p>
<p style={{ animationDelay: '2.8s' }}><span style={{ color: '#ffb547' }}>[MED ]</span> backups never restore-tested</p>
<p style={{ animationDelay: '3.4s' }}><span style={{ color: '#ffb547' }}>[MED ]</span> audit log kept 7 days</p>
<p style={{ animationDelay: '4s' }}><span style={{ color: '#8fb6b9' }}>[LOW ]</span> legacy TLS ciphers allowed</p>
<p style={{ animationDelay: '4.6s', color: '#5fd4d0' }}>✓ fix plan ready<span className="cursor" /></p>
</div>
</div>
</div>
<ol className="steps" style={{ margin: '0', padding: '0', listStyle: 'none' }}>
<li className="st"><span className="mono" style={{ color: '#5fd4d0', fontSize: '13px' }}>01</span><h3 style={{ margin: '0', fontSize: '21px' }}>เลือกหนึ่งขอบเขต</h3><p style={{ margin: '0', color: '#a9c2c5', fontSize: '15px' }}>ระบบเดียวที่เสียหายที่สุดถ้าล่มหรือรั่ว ตกลงเป็นลายลักษณ์อักษร</p></li>
<li className="st"><span className="mono" style={{ color: '#5fd4d0', fontSize: '13px' }}>02</span><h3 style={{ margin: '0', fontSize: '21px' }}>ตรวจตามที่ได้รับอนุญาต</h3><p style={{ margin: '0', color: '#a9c2c5', fontSize: '15px' }}>config, สิทธิ์, backup และจุดเปิดสู่ภายนอก ภายในขอบเขตที่เซ็นเท่านั้น</p></li>
<li className="st"><span className="mono" style={{ color: '#5fd4d0', fontSize: '13px' }}>03</span><h3 style={{ margin: '0', fontSize: '21px' }}>เรียงความเสี่ยง</h3><p style={{ margin: '0', color: '#a9c2c5', fontSize: '15px' }}>ตามผลกระทบต่อธุรกิจ ไม่ใช่ตามจำนวนรายการ</p></li>
<li className="st"><span className="mono" style={{ color: '#5fd4d0', fontSize: '13px' }}>04</span><h3 style={{ margin: '0', fontSize: '21px' }}>ตรวจซ้ำได้</h3><p style={{ margin: '0', color: '#a9c2c5', fontSize: '15px' }}>เราตรวจซ้ำให้หลังทีมคุณแก้ และทุกข้อมีวิธีที่ทีมคุณตรวจเองได้</p></li>
</ol>
</div>
</section>

<section id="report" style={{ background: 'linear-gradient(180deg,#071012,#0a1b1e)' }}>
<div className="wrap" style={{ paddingTop: '88px', paddingBottom: '88px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
<div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: '16px' }}><h2>แก้อะไรก่อน</h2><p style={{ margin: '0', color: '#a9c2c5', maxWidth: '420px' }}>ตารางเดียว: แก้อะไรก่อน และพิสูจน์อย่างไรว่าแก้แล้ว (ข้อมูลเป็นตัวอย่าง)</p></div>
<div className="iv-scroll" tabIndex={0} role="region" aria-label="ตารางแก้อะไรก่อน (ตัวอย่าง)" style={{ overflowX: 'auto', border: '1px solid #1d3236', background: '#071012' }}>
<table role="table">
<thead role="rowgroup"><tr role="row" className="mono" style={{ fontSize: '12px', color: '#7f9ea1', background: '#0b1719' }}><th role="columnheader">ลำดับ</th><th role="columnheader">ความเสี่ยง</th><th role="columnheader">สิ่งที่ต้องแก้</th><th role="columnheader">วิธีตรวจซ้ำ</th></tr></thead>
<tbody role="rowgroup">
<tr role="row"><td role="cell"><span className="cell-label">ลำดับ</span><span className="sev" style={{ background: '#ff4d6d', color: '#071012' }}>P1</span></td><td role="cell"><span className="cell-label">ความเสี่ยง</span>หน้า admin เปิดสู่อินเทอร์เน็ต</td><td role="cell" style={{ color: '#a9c2c5' }}><span className="cell-label">สิ่งที่ต้องแก้</span>จำกัดให้เข้าได้จากเครือข่ายภายในหรือ VPN เท่านั้น (และเพิ่ม SSO)</td><td role="cell" style={{ color: '#a9c2c5' }}><span className="cell-label">วิธีตรวจซ้ำ</span>เข้าจากภายนอกต้องถูกปฏิเสธ และทุกบัญชี admin ต้องเข้าผ่าน SSO</td></tr>
<tr role="row"><td role="cell"><span className="cell-label">ลำดับ</span><span className="sev" style={{ background: '#ff4d6d', color: '#071012' }}>P1</span></td><td role="cell"><span className="cell-label">ความเสี่ยง</span>บัญชีบริการใช้ร่วมกัน</td><td role="cell" style={{ color: '#a9c2c5' }}><span className="cell-label">สิ่งที่ต้องแก้</span>แยกบัญชี หมุนรหัสอัตโนมัติ</td><td role="cell" style={{ color: '#a9c2c5' }}><span className="cell-label">วิธีตรวจซ้ำ</span>ดูวันหมุนรหัสล่าสุดใน vault</td></tr>
<tr role="row"><td role="cell"><span className="cell-label">ลำดับ</span><span className="sev" style={{ background: '#ffb547', color: '#071012' }}>P2</span></td><td role="cell"><span className="cell-label">ความเสี่ยง</span>ไม่เคยทดสอบกู้ backup</td><td role="cell" style={{ color: '#a9c2c5' }}><span className="cell-label">สิ่งที่ต้องแก้</span>ซ้อมกู้คืนทุกไตรมาส</td><td role="cell" style={{ color: '#a9c2c5' }}><span className="cell-label">วิธีตรวจซ้ำ</span>บันทึกการกู้คืนพร้อมเวลา</td></tr>
</tbody>
</table>
</div>
</div>
</section>

<section id="boundary" className="wrap" style={{ paddingTop: '24px', paddingBottom: '96px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(420px,100%),1fr))', gap: '16px' }}>
<div style={{ border: '1px solid #5fd4d0', padding: '32px', display: 'flex', flexDirection: 'column', gap: '14px', boxShadow: 'inset 0 0 60px -30px rgba(95,212,208,.5)' }}>
<h3 className="mono" style={{ margin: '0', fontSize: '20px', color: '#5fd4d0' }}>+ เราทำ</h3>
<ul style={{ margin: '0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}><li>ประเมินความพร้อมหนึ่งขอบเขตต่อครั้ง</li><li>เรียงความเสี่ยงและทำแผนแก้</li><li>ตรวจซ้ำหลังทีมคุณแก้</li></ul>
</div>
<div style={{ border: '1px solid #1d3236', padding: '32px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
<h3 className="mono" style={{ margin: '0', fontSize: '20px', color: '#a9c2c5' }}>− เราไม่ทำ</h3>
<ul style={{ margin: '0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', color: '#a9c2c5' }}><li>เฝ้าระบบ 24/7 หรือ managed security</li><li>รับมือเหตุฉุกเฉินที่กำลังเกิด</li><li>ทดสอบนอกขอบเขตที่เซ็นอนุญาต</li></ul>
</div>
</section>

<section id="request" style={{ position: 'relative', overflow: 'hidden', borderTop: '1px solid #12262a' }}>
<div className="floor" aria-hidden="true" style={{ height: '80%', opacity: '.6' }} />
<div className="wrap" style={{ position: 'relative', zIndex: 2, paddingTop: '110px', paddingBottom: '110px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '26px' }}>
<h2 style={{ fontSize: 'clamp(36px,5.4cqi,76px)', maxWidth: '860px' }}>ระบบไหนที่คุณกังวลที่สุด?</h2>
<div className="term mono" style={{ width: 'min(560px,100%)', textAlign: 'left', fontSize: '14px' }}>
<div style={{ padding: '10px 14px', borderBottom: '1px solid #1d3236', color: '#7f9ea1', fontSize: '12px' }}>ironveil — status</div>
<div style={{ padding: '18px 14px', lineHeight: '1.9' }}><span style={{ color: '#5fd4d0' }}>$</span> status --service<br /><span style={{ color: '#a9c2c5' }}>→ กำลังเตรียมเปิดให้บริการ ยังไม่เปิดรับคำขอประเมิน</span><br /><span style={{ color: '#5fd4d0' }}>$</span> <span className="cursor" /></div>
</div>
<a href="#boundary" className="btn btn-cyan">ดูสิ่งที่เราทำและไม่ทำ</a>
</div>
</section>
      </main>
      <IronveilFooter />
    </div>
  );
}

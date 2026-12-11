export const site = {
  "number": 2,
  "slug": "cyber-security",
  "name": "IRONVEIL",
  "thaiName": "ประเมินความพร้อมด้านความปลอดภัย",
  "buyer": "CISO, CIO และเจ้าของระบบสำคัญ",
  "promise": "ประเมินระบบหนึ่งขอบเขตที่สำคัญที่สุดของคุณ เรียงความเสี่ยงตามผลกระทบ แล้วส่งแผนแก้ที่ทีมทำต่อได้และตรวจซ้ำได้",
  "problem": "ผู้บริหารรู้ว่ามีความเสี่ยง แต่ยังจัดลำดับผลกระทบและ remediation ที่ต้องทำไม่ได้",
  "offer": "Security readiness assessment",
  "offerDetail": "ทบทวนระบบหนึ่งขอบเขต จัดลำดับความเสี่ยง และส่ง remediation map ที่ตรวจซ้ำได้",
  "fit": "ประเมินหนึ่งขอบเขตต่อครั้ง ไม่ใช่ managed security, ไม่เฝ้าระบบ 24/7 และไม่รับมือเหตุฉุกเฉินที่กำลังเกิด",
  "cta": "ขอประเมินเบื้องต้น",
  "scope": [
    "One system scope",
    "Authorised review",
    "Risk ranking",
    "Re-check method"
  ],
  "asset": "Assessment method · remediation map · re-check checklist",
  "stage": "P1",
  "status": "target",
  "design": {
    "projectName": "solo-agency-cyber-security",
    "productionUrl": "https://solo-agency-cyber-security.vercel.app",
    "archetype": "terminal",
    "motif": "terminal",
    "world": "Security readiness assessment",
    "material": "deep teal black / cyan / signal red",
    "thesis": "รู้ช่องโหว่ก่อนคนอื่นรู้",
    "artifactCaption": "Isometric system scene: one scope, ranked risk, re-checkable fixes.",
    "colors": {
      "bg": "#071012",
      "ink": "#e6f1f2",
      "muted": "#a9c2c5",
      "line": "#1d3236",
      "panel": "#0b1719",
      "accent": "#5fd4d0",
      "inverse": "#5fd4d0",
      "inverseInk": "#071012"
    }
  }
} as const;

// The legal name of the company that provides the service. Empty until the owner gives the real name:
// the footer then shows no "ให้บริการโดย" line at all (never a placeholder). Owner: set it here, nowhere else.
export const legalEntityName: string = '';

import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import NotFound from "@/app/not-found";
import PrivacyPage from "@/app/privacy/page";
import ServicesPage from "@/app/services/page";
import Home from "@/app/page";
import ServicePage from "@/app/services/[slug]/page";
import { pseoService } from "@/lib/pseo";
import { site } from "@/lib/site";

// next/font/local only works inside a Next build; the layout just needs the CSS variable names.
vi.mock("next/font/local", () => ({ default: () => ({ variable: "font-var" }) }));

describe("home page", () => {
  const text = (html: string) => html.replace(/<[^>]*>/g, "");

  it("renders the IRONVEIL brand and no old group brand", () => {
    const html = renderToString(<Home />);
    expect(text(html)).toContain("IRONVEIL");
    expect(html).not.toMatch(/solo empire/i);
    expect(html).not.toMatch(/bookchaowalit/i);
  });

  it("renders the design copy: promise, sample labels and the do / do-not boundary", () => {
    const html = renderToString(<Home />);
    expect(text(html)).toContain(site.promise);
    expect(html).toContain('data-t="ก่อนคนอื่นรู้"');
    expect(html).toContain("ตัวอย่าง");
    expect(html).toContain("(ข้อมูลเป็นตัวอย่าง)");
    expect(html).toContain("เราไม่ทำ");
    expect(html).toContain("เฝ้าระบบ 24/7 หรือ managed security");
    expect(html).toContain("รับมือเหตุฉุกเฉินที่กำลังเกิด");
    // Visitors never see an owner placeholder, and the provider line stays hidden until the name is set.
    expect(text(html)).not.toMatch(/\[(LEGAL ENTITY|CONTACT EMAIL)\]/);
    expect(text(html)).not.toContain("ให้บริการโดย");
    expect(html).toContain('role="group" aria-label="ตัวอย่างบันทึกการประเมิน"');
    expect(html).toContain("จำกัดให้เข้าได้จากเครือข่ายภายในหรือ VPN เท่านั้น (และเพิ่ม SSO)");
  });

  it("is honest that requests are not open: no form, no contact line, no booking, CTAs point at the scope", () => {
    const html = renderToString(<Home />);
    expect(html).not.toMatch(/<form|<input|<textarea/);
    expect(html).not.toContain("mailto:");
    expect(html).not.toContain("[CONTACT EMAIL]");
    expect(html).not.toContain("ขอประเมินเบื้องต้น");
    expect(html).not.toContain("book --call");
    expect(html).toContain("กำลังเตรียมเปิดให้บริการ ยังไม่เปิดรับคำขอประเมิน");
    expect(html).not.toMatch(/href="#request"/);
    expect(html).toContain('href="#method" class="btn btn-cyan">ดูขอบเขตงาน</a>');
    expect(html).toContain('href="#boundary" class="btn btn-cyan">ดูขอบเขตงาน</a>');
    expect(html).not.toMatch(/href="https?:/);
    // Footer: only real pages (the privacy notice), no placeholder links.
    expect(html.slice(html.lastIndexOf("<footer")).match(/href="[^"]*"/g)).toEqual(['href="/privacy"']);
  });

  it("makes the sample table keyboard-reachable and offers a pause control for looping motion", () => {
    const html = renderToString(<Home />);
    expect(html).toMatch(/tabindex="0" role="region" aria-label="ตารางแก้อะไรก่อน \(ตัวอย่าง\)"/);
    // A small labelled button at the corner of the hero visual, outside the aria-hidden .core so it stays reachable.
    expect(html).toMatch(/<button type="button" class="iv-motion mono" aria-label="หยุดภาพเคลื่อนไหว">/);
    const frame = html.indexOf('class="iv-core-frame"');
    const button = html.indexOf('class="iv-motion mono"');
    expect(frame).toBeGreaterThan(-1);
    expect(button).toBeGreaterThan(frame);
    expect(html.slice(frame, button)).toContain('class="core" aria-hidden="true"');
    // The label names the action (pause or play), so the button must not also report a pressed state.
    expect(html).not.toContain('aria-pressed');
  });

  it("links to the service page from the header nav", () => {
    const html = renderToString(<Home />);
    // next/link adds the trailing slash only inside a Next build (trailingSlash: true); the export output is checked in the UI gate.
    const links = html.match(new RegExp(`href="/services/${pseoService.slug}/?"`, "g")) ?? [];
    expect(links).toHaveLength(1);
    expect(html).toContain('id="main-content"');
  });
});

describe("service page", () => {
  it("renders the workflow, deliverables, evidence boundary and readiness gate", async () => {
    const html = renderToString(await ServicePage({ params: Promise.resolve({ slug: pseoService.slug }) }));
    expect(html).toContain(pseoService.title);
    for (const item of [...pseoService.workflow, ...pseoService.deliverables, ...pseoService.evidence]) {
      expect(html).toContain(item.replace(/&/g, "&amp;"));
    }
    expect(html).toContain(pseoService.readiness);
    expect(html).toContain("ยังไม่เปิดรับคำขอประเมิน");
    expect(html).toContain("IRONVEIL");
    expect(html).not.toMatch(/solo empire|bookchaowalit/i);
    expect(html).toContain('type="application/ld+json"');
  });
});

describe("services index and 404", () => {
  it("lists the one service card and says there is no inquiry intake", () => {
    const html = renderToString(<ServicesPage />);
    expect(html).toContain(pseoService.title);
    expect(html).toMatch(new RegExp(`href="/services/${pseoService.slug}/?"`));
    const footer = html.match(/<footer class="pseo-footer">[\s\S]*?<\/footer>/)?.[0] ?? "";
    expect(html.replace(footer, "")).toContain("ยังไม่เปิดรับคำขอประเมิน");
    expect(footer).toContain("ยังไม่เปิดรับคำขอประเมิน");
    expect(html).not.toMatch(/<form/);
  });

  it("renders a privacy notice that matches the Sentry scrubber and collects nothing", () => {
    const html = renderToString(<PrivacyPage />);
    expect(html).toContain("ความเป็นส่วนตัว");
    expect(html).toContain("ไม่มีฟอร์ม");
    expect(html).toContain("Sentry");
    expect(html).toContain("ไม่แนบ request headers, cookies, ข้อมูลผู้ใช้, breadcrumbs");
    expect(html).toContain("ตัด query string");
    expect(html).not.toMatch(/<form|mailto:|href="https?:/);
  });

  it("renders the Thai not-found copy", () => {
    expect(renderToString(<NotFound />)).toContain("ไม่พบหน้านี้");
    expect(renderToString(<NotFound />).match(/<main[\s\S]*<\/main>/)?.[0]).toContain('href="/"');
  });
});

describe("root layout", () => {
  it("is noindex by default and renders Thai html with a skip link", async () => {
    const { default: RootLayout, metadata } = await import("@/app/layout");
    expect(metadata.robots).toEqual({ index: false, follow: false });
    expect(metadata.alternates).toBeUndefined();
    const html = renderToString(<RootLayout><p>child</p></RootLayout>);
    expect(html).toContain('lang="th"');
    expect(html).toContain('href="#main-content"');
    expect(html).toContain("<p>child</p>");
  });
});

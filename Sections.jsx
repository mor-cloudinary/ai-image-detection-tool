// AI Image Detection Tool — supporting content sections

const SC = {
  navy: "#0C163B", body: "#363D45", muted: "#8D97A2", border: "#E3E9EF",
  surface: "#F7F8FA", sky: "#0095FF", purple: "#A15EE4", green: "#66A83C", turquoise: "#48C4D8"
};

const Eyebrow = ({ children, color = SC.navy }) =>
<div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color, marginBottom: 14 }}>{children}</div>;


// ── How it works ─────────────────────────────────────────────────
const HowItWorks = () => {
  const steps = [
  { n: "1", t: "Upload an image", d: "Drag and drop or browse for a JPG, PNG, or WebP file — no account needed." },
  { n: "2", t: "Run the AI detection check", d: "Cloudinary analyzes the image for signs of AI generation or modification." },
  { n: "3", t: "Review the result and score", d: "Get a simple detection outcome plus an AI likelihood score you can act on." }];

  return (
    <section style={{ background: "#fff", padding: "88px 48px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ maxWidth: 640, marginBottom: 28 }}>
          <Eyebrow>How it works</Eyebrow>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {steps.map((s, i) =>
          <div key={i} style={{ position: "relative", padding: "32px 28px", background: SC.surface, borderRadius: 20, border: `1px solid ${SC.border}` }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: SC.navy, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19, fontWeight: 500, marginBottom: 20 }}>{s.n}</div>
              <h4 style={{ fontSize: 19, fontWeight: 500, color: SC.navy, marginBottom: 10, lineHeight: 1.3 }}>{s.t}</h4>
              <p style={{ fontSize: 15, color: SC.body, lineHeight: 1.6 }}>{s.d}</p>
            </div>
          )}
        </div>
      </div>
    </section>);

};

// ── When to use ──────────────────────────────────────────────────
const WhenToUse = () => {
  const cards = [
  { t: "Review uploaded content", d: "Flag AI imagery in user-generated uploads before it goes live.", g: <GlyphReview /> },
  { t: "Check campaign assets", d: "Confirm whether marketing visuals were generated or edited with AI.", g: <GlyphCampaign /> },
  { t: "Screen partner or agency submissions", d: "Vet creative delivered by external partners and agencies.", g: <GlyphPartner /> },
  { t: "Add AI detection to moderation workflows", d: "Make AI detection one signal in a larger review process.", g: <GlyphFlow /> }];

  return (
    <section style={{ background: SC.surface, padding: "88px 48px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: 38, fontWeight: 300, color: SC.navy, lineHeight: 1.2, letterSpacing: "-0.01em" }}>
            When to use AI image detection
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
          {cards.map((c, i) =>
          <UseCard key={i} {...c} />
          )}
        </div>
      </div>
    </section>);

};

const UseCard = ({ t, d, g }) => {
  const [h, setH] = React.useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
    style={{
      background: "#fff", borderRadius: 20, padding: "28px 26px",
      boxShadow: h ? "0px 2px 4px rgba(195,200,213,0.15), 0px 12px 48px rgba(12,22,59,0.10)" : "0px 1px 1px rgba(195,200,213,0.10), 0px 6px 36px rgba(12,22,59,0.05)",
      transform: h ? "translateY(-3px)" : "none", transition: "box-shadow 0.2s ease, transform 0.2s ease"
    }}>
      <div style={{ marginBottom: 20 }}>{g}</div>
      <h4 style={{ fontSize: 17, fontWeight: 500, color: SC.navy, marginBottom: 10, lineHeight: 1.3 }}>{t}</h4>
      <p style={{ fontSize: 14, color: SC.body, lineHeight: 1.6 }}>{d}</p>
    </div>);

};

// geometric diamond-based glyphs (brand-aligned)
function GlyphReview() {
  return <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><rect x="6" y="6" width="20" height="20" rx="4" stroke={SC.sky} strokeWidth="2.5" /><path d="M16 17l3 3 6-6" stroke={SC.sky} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /><rect x="20" y="20" width="14" height="14" rx="4" fill={SC.sky} opacity="0.18" /></svg>;
}
function GlyphCampaign() {
  return <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><rect x="7" y="11" width="26" height="18" rx="4" stroke={SC.purple} strokeWidth="2.5" /><circle cx="15" cy="18" r="2.4" fill={SC.purple} /><path d="M11 28l7-6 4 3 5-5 6 6" stroke={SC.purple} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function GlyphPartner() {
  return <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><circle cx="14" cy="15" r="5" stroke={SC.green} strokeWidth="2.5" /><circle cx="26" cy="15" r="5" stroke={SC.green} strokeWidth="2.5" /><path d="M7 31c0-4 3.5-7 7-7s7 3 7 7M21 31c0-4 3.5-7 7-7" stroke={SC.green} strokeWidth="2.5" strokeLinecap="round" /></svg>;
}
function GlyphFlow() {
  return <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><rect x="6" y="6" width="11" height="11" rx="3" stroke={SC.turquoise} strokeWidth="2.5" /><rect x="23" y="23" width="11" height="11" rx="3" stroke={SC.turquoise} strokeWidth="2.5" /><path d="M17 11h6a5 5 0 015 5v7" stroke={SC.turquoise} strokeWidth="2.5" strokeLinecap="round" /></svg>;
}

// ── Built for moderation workflows (dark CTA band) ───────────────
const ModerationCTA = () =>
<section id="moderation" style={{ background: SC.navy, padding: "88px 48px" }}>
    <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", gap: 64, alignItems: "center", flexWrap: "wrap" }}>
      <div style={{ flex: "1 1 440px", minWidth: 320 }}>
        <Eyebrow color="rgba(255,255,255,0.5)">Built for moderation workflows</Eyebrow>
        <h2 style={{ fontSize: 40, fontWeight: 300, color: "#fff", lineHeight: 1.2, letterSpacing: "-0.01em", marginBottom: 20 }}>
          Go beyond one image at a time
        </h2>
        <p style={{ fontSize: 17, color: "rgba(255,255,255,0.65)", lineHeight: 1.6, marginBottom: 32, maxWidth: 520 }}>
          Cloudinary Moderation helps teams review images at scale using rules, policies,
          one-time runs, and automations.
        </p>
        <button style={{ background: SC.sky, color: "#fff", border: "none", borderRadius: 32, padding: "14px 32px", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
          Explore Cloudinary Moderation →
        </button>
      </div>
      <div style={{ flex: "1 1 360px", minWidth: 300 }}>
        <ModerationVisual />
      </div>
    </div>
  </section>;


const ModerationVisual = () => {
  const rows = [
  { name: "campaign-hero.jpg", verdict: "Likely AI", score: "91%", c: SC.purple },
  { name: "product-shot-04.png", verdict: "No AI", score: "08%", c: SC.green },
  { name: "agency-banner.webp", verdict: "Likely AI", score: "84%", c: SC.purple },
  { name: "lifestyle-12.jpg", verdict: "No AI", score: "14%", c: SC.green }];

  return (
    <div style={{ background: "#1B295D", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, overflow: "hidden" }}>
      <div style={{ padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>Moderation queue</span>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.45)" }}>Batch · 248 images</span>
      </div>
      {rows.map((r, i) =>
      <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 18px", borderBottom: i < rows.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
          <span style={{ width: 30, height: 30, borderRadius: 6, background: "rgba(255,255,255,0.06)", flexShrink: 0 }} />
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", fontFamily: "'Roboto Mono', monospace", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.name}</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: r.c, background: "rgba(255,255,255,0.06)", padding: "3px 9px", borderRadius: 20 }}>{r.verdict} · {r.score}</span>
        </div>
      )}
    </div>);

};

// ── FAQ ──────────────────────────────────────────────────────────
const FAQ = () => {
  const items = [
  { q: "Can this prove an image was made with AI?", a: "No. The result is an estimate based on visual signals and should be used as a moderation aid, not absolute proof." },
  { q: "What does the score mean?", a: "The score represents how likely the image is to show signs of AI generation or modification." },
  { q: "Do I need an account?", a: "No account is required to try this demo." },
  { q: "Can I check many images at once?", a: "This demo checks one image at a time. Cloudinary Moderation supports larger review workflows." }];

  const [open, setOpen] = React.useState(0);
  return (
    <section style={{ background: "#fff", padding: "88px 48px" }}>
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <div style={{ marginBottom: 40, textAlign: "center" }}>
          <h2 style={{ fontSize: 38, fontWeight: 300, color: SC.navy, lineHeight: 1.2, letterSpacing: "-0.01em" }}>
            Frequently asked questions
          </h2>
        </div>
        <div style={{ borderTop: `1px solid ${SC.border}` }}>
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{ borderBottom: `1px solid ${SC.border}` }}>
                <button onClick={() => setOpen(isOpen ? -1 : i)}
                style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", padding: "22px 4px", textAlign: "left" }}>
                  <span style={{ fontSize: 18, fontWeight: 500, color: SC.navy, lineHeight: 1.4 }}>{it.q}</span>
                  <span style={{ fontSize: 22, color: SC.sky, flexShrink: 0, transform: isOpen ? "rotate(45deg)" : "none", transition: "transform 0.2s", lineHeight: 1 }}>+</span>
                </button>
                <div style={{ maxHeight: isOpen ? 200 : 0, overflow: "hidden", transition: "max-height 0.25s ease" }}>
                  <p style={{ fontSize: 16, color: SC.body, lineHeight: 1.6, padding: "0 4px 24px", maxWidth: 680 }}>{it.a}</p>
                </div>
              </div>);

          })}
        </div>
      </div>
    </section>);

};

// ── What we check (strip under the upload module) ───────────────
function SigGen() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.8 4.4L18 9l-4.2 1.6L12 15l-1.8-4.4L6 9l4.2-1.6L12 3z" stroke={SC.sky} strokeWidth="1.8" strokeLinejoin="round" /><circle cx="18.5" cy="17.5" r="1.5" fill={SC.sky} /></svg>;
}
function SigMod() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 16.5L15 6.5l3 3L8 19.5l-4 1 1-4z" stroke={SC.sky} strokeWidth="1.8" strokeLinejoin="round" /><path d="M13 8.5l3 3" stroke={SC.sky} strokeWidth="1.8" strokeLinecap="round" /></svg>;
}
function SigScore() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 17a8 8 0 0116 0" stroke={SC.sky} strokeWidth="1.8" strokeLinecap="round" /><path d="M12 17l4-4.5" stroke={SC.sky} strokeWidth="1.8" strokeLinecap="round" /><circle cx="12" cy="17" r="1.6" fill={SC.sky} /></svg>;
}

const WhatWeCheck = () => {
  const items = [
  { g: <SigGen />, t: "Generation signals", d: "Patterns typical of AI image generators." },
  { g: <SigMod />, t: "Modification signals", d: "Edits and manipulations applied with AI." },
  { g: <SigScore />, t: "Likelihood score", d: "A simple 0–100% estimate you can act on." }];

  return (
    <section style={{ background: "#fff", padding: "44px 48px 88px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ maxWidth: 640, marginBottom: 44 }}>
          <h2 style={{ fontSize: 38, fontWeight: 300, color: SC.navy, lineHeight: 1.2, letterSpacing: "-0.01em" }}>
            What we check
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {items.map((s, i) =>
          <div key={i} style={{ position: "relative", padding: "32px 28px", background: SC.surface, borderRadius: 20, border: `1px solid ${SC.border}` }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(0,149,255,0.10)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>{s.g}</div>
              <h4 style={{ fontSize: 19, fontWeight: 500, color: SC.navy, marginBottom: 10, lineHeight: 1.3 }}>{s.t}</h4>
              <p style={{ fontSize: 15, color: SC.body, lineHeight: 1.6 }}>{s.d}</p>
            </div>
          )}
        </div>
      </div>
    </section>);

};

Object.assign(window, { HowItWorks, WhenToUse, ModerationCTA, FAQ, WhatWeCheck });
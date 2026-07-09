// AI Image Detector — supporting content sections (copy: ToolPage Draft v3)

const SC = {
  navy: "#0C163B", body: "#363D45", muted: "#8D97A2", border: "#E3E9EF",
  surface: "#F7F8FA", sky: "#0095FF", purple: "#A15EE4", green: "#66A83C", turquoise: "#48C4D8"
};

const SIGNUP_URL = "https://cloudinary.com/users/register_free";
const CONTACT_URL = "https://cloudinary.com/contact";

const Eyebrow = ({ children, color = SC.navy }) =>
<div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color, marginBottom: 14 }}>{children}</div>;

const btnPrimary = { display: "inline-flex", alignItems: "center", background: SC.sky, color: "#fff", border: "none", borderRadius: 32, padding: "14px 32px", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", textDecoration: "none" };
const btnSecondary = { display: "inline-flex", alignItems: "center", background: "transparent", color: SC.sky, border: `1.5px solid ${SC.border}`, borderRadius: 32, padding: "13px 26px", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", textDecoration: "none" };

// ── API sign-up CTA (dark band, directly below the tool) ─────────
const ApiSignupCTA = () =>
<section id="moderation" style={{ background: SC.navy, padding: "88px 48px" }}>
    <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", gap: 64, alignItems: "center", flexWrap: "wrap" }}>
      <div style={{ flex: "1 1 440px", minWidth: 320 }}>
        <Eyebrow color="rgba(255,255,255,0.5)">Cloudinary API</Eyebrow>
        <h2 style={{ fontSize: 40, fontWeight: 300, color: "#fff", lineHeight: 1.2, letterSpacing: "-0.01em", marginBottom: 20 }}>
          Looking to automate AI detection at scale?
        </h2>
        <p style={{ fontSize: 17, color: "rgba(255,255,255,0.65)", lineHeight: 1.6, marginBottom: 32, maxWidth: 520 }}>
          Sign up to use our API in your next project and automate AI image detection at scale.
        </p>
        <a href={SIGNUP_URL} style={btnPrimary}>Get Free API</a>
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

// ── Free-tool callout + use cases ────────────────────────────────
const FreeToolCallout = () =>
<section style={{ background: "#fff", padding: "88px 48px 64px" }}>
    <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
      <div style={{ padding: "40px 44px", background: "rgba(0,149,255,0.05)", border: "1px solid rgba(0,149,255,0.25)", borderRadius: 20, marginBottom: 44 }}>
        <h2 style={{ fontSize: 32, fontWeight: 300, color: SC.navy, lineHeight: 1.2, letterSpacing: "-0.01em", marginBottom: 12 }}>
          Free AI Detection Tool
        </h2>
        <p style={{ fontSize: 17, color: SC.body, lineHeight: 1.6 }}>
          Check if any image was created or modified by AI. Just upload your image and get a result in seconds.
        </p>
      </div>
      <p style={{ fontSize: 16, color: SC.body, lineHeight: 1.75, textAlign: "left", marginBottom: 18 }}>
        You can use the AI Image Detector to verify profile photos on dating apps and social media, check whether news
        photographs are AI-generated, detect AI-edited product images on marketplaces, moderate user-generated content
        for AI-generated submissions, and verify the authenticity of images submitted by agencies, freelancers, and partners.
      </p>
      <p style={{ fontSize: 16, color: SC.body, lineHeight: 1.75, textAlign: "left" }}>
        For comprehensive image verification, the <a href="#" style={{ color: SC.sky, fontWeight: 600 }}>Reverse Image Search</a> tool
        lets you check where an image has appeared online — the ideal companion to AI detection.
      </p>
    </div>
  </section>;


// ── Why use our AI Image Detection tool? (feature blocks) ────────
const WhyUse = () => {
  const cards = [
  { t: "AI-Powered Detection", d: "Cloudinary's AI analyses frequency patterns, texture signatures, and semantic inconsistencies to detect both fully AI-generated images and real photographs edited with AI tools like Photoshop generative fill, DALL-E inpainting, and deepfake face replacement.", g: <SigGen /> },
  { t: "Content Authenticity Initiative Member", d: "Cloudinary is a member of the Content Authenticity Initiative alongside Adobe, Microsoft, the BBC, Reuters, and the New York Times. Cloudinary supports the C2PA standard, automatically appending certified provenance data to images across the platform.", g: <GlyphShield /> },
  { t: "Enterprise-Scale Moderation", d: "The same AI that powers this free tool also drives Cloudinary Moderation — processing images at enterprise scale for brand compliance, content authenticity, and quality assurance. Used by Adidas, Etsy, Fiverr, Grubhub, Minted, and Paul Smith.", g: <GlyphPartner /> },
  { t: "Automatic Optimization", d: "Cloudinary automatically optimizes images for the best combination of quality and performance, selecting the most efficient format for each user's device, browser, and connection.", g: <SigScore /> },
  { t: "Automated Workflows", d: "Create automated workflows with preset configurations to run AI detection and content moderation checks on every image at the point of upload — no manual review required.", g: <GlyphFlow /> },
  { t: "Companion Verification Tools", d: "Pair AI detection with Reverse Image Search to check where an image has appeared online. Two verification signals from one platform — the only tool offering both.", g: <GlyphSearch /> }];

  return (
    <section style={{ background: SC.surface, padding: "88px 48px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ maxWidth: 820, marginBottom: 44 }}>
          <h2 style={{ fontSize: 38, fontWeight: 300, color: SC.navy, lineHeight: 1.2, letterSpacing: "-0.01em", marginBottom: 18 }}>
            Why use our AI Image Detection tool?
          </h2>
          <p style={{ fontSize: 16, color: SC.body, lineHeight: 1.7, marginBottom: 12 }}>
            Detect AI-generated and AI-edited images right in your browser with no downloads or ads. Upload any image and
            get an instant analysis showing whether it was created by AI, modified using AI tools, or is an authentic photograph.
          </p>
          <p style={{ fontSize: 16, color: SC.body, lineHeight: 1.7 }}>
            Developers can also use Cloudinary's API to automate AI image detection and content moderation workflows at scale.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {cards.map((c, i) =>
          <FeatureCard key={i} {...c} />
          )}
        </div>
      </div>
    </section>);

};

const FeatureCard = ({ t, d, g }) => {
  const [h, setH] = React.useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
    style={{
      background: "#fff", borderRadius: 20, padding: "28px 26px",
      boxShadow: h ? "0px 2px 4px rgba(195,200,213,0.15), 0px 12px 48px rgba(12,22,59,0.10)" : "0px 1px 1px rgba(195,200,213,0.10), 0px 6px 36px rgba(12,22,59,0.05)",
      transform: h ? "translateY(-3px)" : "none", transition: "box-shadow 0.2s ease, transform 0.2s ease"
    }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(0,149,255,0.10)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>{g}</div>
      <h4 style={{ fontSize: 18, fontWeight: 500, color: SC.navy, marginBottom: 10, lineHeight: 1.3 }}>{t}</h4>
      <p style={{ fontSize: 14, color: SC.body, lineHeight: 1.6 }}>{d}</p>
    </div>);

};

// geometric glyphs (brand-aligned)
function GlyphPartner() {
  return <svg width="26" height="26" viewBox="0 0 40 40" fill="none"><circle cx="14" cy="15" r="5" stroke={SC.sky} strokeWidth="2.5" /><circle cx="26" cy="15" r="5" stroke={SC.sky} strokeWidth="2.5" /><path d="M7 31c0-4 3.5-7 7-7s7 3 7 7M21 31c0-4 3.5-7 7-7" stroke={SC.sky} strokeWidth="2.5" strokeLinecap="round" /></svg>;
}
function GlyphFlow() {
  return <svg width="26" height="26" viewBox="0 0 40 40" fill="none"><rect x="6" y="6" width="11" height="11" rx="3" stroke={SC.sky} strokeWidth="2.5" /><rect x="23" y="23" width="11" height="11" rx="3" stroke={SC.sky} strokeWidth="2.5" /><path d="M17 11h6a5 5 0 015 5v7" stroke={SC.sky} strokeWidth="2.5" strokeLinecap="round" /></svg>;
}
function GlyphShield() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 9.5C8 19.2 5 15.5 5 11V6l7-3z" stroke={SC.sky} strokeWidth="1.8" strokeLinejoin="round" /><path d="M9 11.5l2.2 2.2L15.5 9.5" stroke={SC.sky} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function GlyphSearch() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke={SC.sky} strokeWidth="1.8" /><path d="M15.5 15.5L20 20" stroke={SC.sky} strokeWidth="1.8" strokeLinecap="round" /><path d="M8 10.5h5M10.5 8v5" stroke={SC.sky} strokeWidth="1.8" strokeLinecap="round" /></svg>;
}
function SigGen() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.8 4.4L18 9l-4.2 1.6L12 15l-1.8-4.4L6 9l4.2-1.6L12 3z" stroke={SC.sky} strokeWidth="1.8" strokeLinejoin="round" /><circle cx="18.5" cy="17.5" r="1.5" fill={SC.sky} /></svg>;
}
function SigScore() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 17a8 8 0 0116 0" stroke={SC.sky} strokeWidth="1.8" strokeLinecap="round" /><path d="M12 17l4-4.5" stroke={SC.sky} strokeWidth="1.8" strokeLinecap="round" /><circle cx="12" cy="17" r="1.6" fill={SC.sky} /></svg>;
}

// ── How to use (numbered steps + CTAs) ───────────────────────────
const HowToUse = () => {
  const steps = [
  { n: "1", t: "Upload your image", d: "Drag and drop or click to upload any JPG, PNG, or WebP file up to 10MB." },
  { n: "2", t: "Wait for analysis", d: "Cloudinary's AI analyses the image for signs of AI generation and AI editing. Results return in seconds." },
  { n: "3", t: "Read the result", d: "The tool returns a confidence score for AI generation, a separate score for AI editing, and a plain-English explanation of the signals detected." }];

  return (
    <section style={{ background: "#fff", padding: "88px 48px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ maxWidth: 720, marginBottom: 44 }}>
          <h2 style={{ fontSize: 38, fontWeight: 300, color: SC.navy, lineHeight: 1.2, letterSpacing: "-0.01em", marginBottom: 16 }}>
            How to use the AI image detector
          </h2>
          <p style={{ fontSize: 16, color: SC.body, lineHeight: 1.7 }}>
            Check your image colors in 3 simple steps. Upload your image, run the AI detection tool, and get the result in seconds.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 44 }}>
          {steps.map((s, i) =>
          <div key={i} style={{ position: "relative", padding: "32px 28px", background: SC.surface, borderRadius: 20, border: `1px solid ${SC.border}` }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: SC.navy, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19, fontWeight: 500, marginBottom: 20 }}>{s.n}</div>
              <h4 style={{ fontSize: 19, fontWeight: 500, color: SC.navy, marginBottom: 10, lineHeight: 1.3 }}>{s.t}</h4>
              <p style={{ fontSize: 15, color: SC.body, lineHeight: 1.6 }}>{s.d}</p>
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <a href={SIGNUP_URL} style={btnPrimary}>Get Free API</a>
          <a href={CONTACT_URL} style={btnSecondary}>Contact Us</a>
        </div>
      </div>
    </section>);

};

// ── FAQ ──────────────────────────────────────────────────────────
const FAQ = () => {
  const items = [
  { q: "What is an AI image detector?",
    a: <>An AI image detector is a tool that analyses a photo and estimates the probability that it was created or modified using artificial intelligence. Cloudinary's detector checks for both fully AI-generated images and real photographs edited with AI tools.</> },
  { q: "Is this AI image detector free?",
    a: <>Yes. Individual image checks are free with no sign-up required. For higher-volume use or API access, Cloudinary accounts are available with a free tier and paid plans.</> },
  { q: "Can it detect AI-edited photos, not just AI-generated ones?",
    a: <>Yes. Cloudinary's detector identifies both AI-generated images (created from scratch by tools like Midjourney or DALL-E) and AI-edited photographs (real photos modified using Photoshop generative fill, AI face swaps, or background replacement). Most competing tools only detect full generation.</> },
  { q: "How accurate is the AI image detector?",
    a: <>Accuracy depends on the generation model used and how much post-processing was applied. The result is a confidence score, not a binary verdict. For depth on how detection works and its genuine limitations, see <a href="#" style={{ color: SC.sky, fontWeight: 600 }}>How AI Image Detection Works</a>.</> },
  { q: "What is C2PA and how does it relate to this tool?",
    a: <>C2PA is the open standard for content provenance, developed by the Content Authenticity Initiative (Adobe, Microsoft, BBC, and others). Cloudinary supports C2PA across its platform. AI detection and C2PA are complementary: detection analyses the image itself; C2PA reads its provenance metadata. <a href="#" style={{ color: SC.sky, fontWeight: 600 }}>Learn more →</a></> },
  { q: "What should I do if the result is inconclusive?",
    a: <>Run a <a href="#" style={{ color: SC.sky, fontWeight: 600 }}>reverse image search</a> to check whether the image has appeared elsewhere online. Combining AI detection with reverse search gives a more complete verification picture than either method alone.</> },
  { q: "Can developers automate AI detection with an API?",
    a: <>Yes. Cloudinary's API supports AI image detection at scale for content moderation workflows. <a href={SIGNUP_URL} style={{ color: SC.sky, fontWeight: 600 }}>Sign up for free</a> to access the API, or <a href={CONTACT_URL} style={{ color: SC.sky, fontWeight: 600 }}>contact us</a> for enterprise volume.</> }];

  const [open, setOpen] = React.useState(0);
  return (
    <section style={{ background: "#fff", padding: "0 48px 88px" }}>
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
                <div style={{ maxHeight: isOpen ? 320 : 0, overflow: "hidden", transition: "max-height 0.25s ease" }}>
                  <p style={{ fontSize: 16, color: SC.body, lineHeight: 1.6, padding: "0 4px 24px", maxWidth: 680 }}>{it.a}</p>
                </div>
              </div>);

          })}
        </div>
      </div>
    </section>);

};

// ── Related tools & guides ───────────────────────────────────────
const RelatedTools = () => {
  const links = [
  { t: "Reverse Image Search", d: "find where an image has appeared online", href: "#" },
  { t: "Best AI Image Detectors 2026", d: "how Cloudinary compares to alternatives", href: "#" },
  { t: "How AI Image Detection Works", d: "the technology, accuracy, and limitations", href: "#" },
  { t: "Content Authenticity & C2PA Explained", d: "the open standard behind image provenance", href: "#" },
  { t: "AI Reverse Image Search", d: "how AI is changing image verification", href: "#" },
  { t: "Cloudinary Moderation", d: "enterprise-scale AI detection and content moderation", href: "#" }];

  return (
    <section style={{ background: SC.surface, padding: "72px 48px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ marginBottom: 36 }}>
          <h2 style={{ fontSize: 32, fontWeight: 300, color: SC.navy, lineHeight: 1.2, letterSpacing: "-0.01em" }}>
            Related tools & guides
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "18px 48px" }}>
          {links.map((l, i) =>
          <a key={i} href={l.href} style={{ display: "flex", alignItems: "baseline", gap: 8, textDecoration: "none", padding: "6px 0" }}>
              <span style={{ fontSize: 16, fontWeight: 600, color: SC.sky, whiteSpace: "nowrap" }}>{l.t}</span>
              <span style={{ fontSize: 14, color: SC.muted }}>— {l.d}</span>
            </a>
          )}
        </div>
      </div>
    </section>);

};

Object.assign(window, { ApiSignupCTA, FreeToolCallout, WhyUse, HowToUse, FAQ, RelatedTools });

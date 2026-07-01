// AI Image Detection Tool — Footer
// Faithful recreation of the live Cloudinary footer: 5 link columns,
// white logo, trust badges + social icons, darker legal bar.

const FT = { bg: "#0C163B", bottom: "#0A1024", heading: "#FFFFFF", link: "#B3CFFB", muted: "rgba(179,207,251,0.65)" };

const Footer = () => {
  const cols = [
    { heading: "Products", links: ["Platform", "Image", "Video", "DAM", "Demos", "Pricing", "FAQ"] },
    { heading: "Solutions", links: ["E-commerce", "Retail", "Media & Entertainment", "Travel & Hospitality", "Non-Profits", "Our Customers", "Resource Library"] },
    { heading: "Developers", links: ["Image API", "Video API", "Getting Started", "Documentation", "SDKs", "Add-Ons", "Background Remover"] },
    { heading: "Company", links: ["About Us", "Customers", "Partners", "Events", "Careers", "Newsroom", "Blog", "Labs", "Trust"] },
    { heading: "Contact Us", links: ["Technical Support", "Contact Sales", "Education & Training"] },
  ];

  return (
    <footer style={footerStyles.footer}>
      <div style={footerStyles.inner}>
        <div style={footerStyles.logoCol}>
          <img src="assets/logo-white.svg" alt="Cloudinary" style={footerStyles.logo} />
        </div>

        {cols.map((col, i) => (
          <div key={i} style={footerStyles.col}>
            <div style={footerStyles.colHeading}>{col.heading}</div>
            {col.links.map((link, j) => (
              <a key={j} href="#" className="aid-footlink" style={footerStyles.link}>{link}</a>
            ))}
          </div>
        ))}

        <div style={footerStyles.badgeCol}>
          <div style={{ display: "flex", gap: 12 }}>
            <Badge top="ISO" mid="27001" />
            <Badge top="GDPR" mid="READY" />
          </div>
          <div style={footerStyles.social}>
            {["x", "in", "f", "ig", "yt"].map((s) => <SocialIcon key={s} kind={s} />)}
          </div>
          <Badge top="AICPA" mid="SOC" filled />
        </div>
      </div>

      <div style={footerStyles.bottom}>
        <div style={footerStyles.bottomInner}>
          <div style={footerStyles.legal}>
            <a href="#" className="aid-footlink" style={footerStyles.legalLink}>Terms of Use</a>
            <a href="#" className="aid-footlink" style={footerStyles.legalLink}>Privacy Policy</a>
            <a href="#" className="aid-footlink" style={footerStyles.legalLink}>DMCA Notice</a>
          </div>
          <span style={footerStyles.copyright}>© 2026 Cloudinary. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

const Badge = ({ top, mid, filled }) => (
  <div style={{
    width: 60, height: 60, borderRadius: "50%", flexShrink: 0,
    border: `1.5px solid ${filled ? "transparent" : "rgba(179,207,251,0.4)"}`,
    background: filled ? "radial-gradient(circle at 50% 35%, #2BA8E0, #1267B0)" : "transparent",
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    color: filled ? "#fff" : FT.link, textAlign: "center", lineHeight: 1.1,
  }}>
    <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.02em" }}>{top}</span>
    <span style={{ fontSize: 9, fontWeight: 500, opacity: 0.85 }}>{mid}</span>
  </div>
);

const SocialIcon = ({ kind }) => {
  const paths = {
    x: <path d="M3 3l7.5 9.5L3.3 21H5l6.3-7 5.6 7H21l-7.8-9.8L20.5 3H18.8l-5.8 6.4L8 3H3z" fill="currentColor" />,
    in: <g fill="currentColor"><rect x="3" y="8" width="3.6" height="12" /><circle cx="4.8" cy="4.4" r="2" /><path d="M9 8h3.4v1.7c.6-1 1.8-2 3.6-2 3 0 4 2 4 5V20h-3.6v-5.7c0-1.4-.5-2.4-1.8-2.4-1 0-1.6.7-1.9 1.4-.1.3-.1.6-.1 1V20H9V8z" /></g>,
    f: <path d="M14 7h2.5V3.5H14c-2.5 0-4 1.6-4 4V10H7.5v3.5H10V21h3.5v-7.5H16L16.5 10H13.5V8c0-.7.3-1 1-1H14z" fill="currentColor" />,
    ig: <g fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" /></g>,
    yt: <g fill="currentColor"><path d="M22 8.2c-.2-1.1-.9-1.8-2-2C18 6 12 6 12 6s-6 0-8 .2c-1.1.2-1.8.9-2 2C2 9.8 2 12 2 12s0 2.2.2 3.8c.2 1.1.9 1.8 2 2C6 18 12 18 12 18s6 0 8-.2c1.1-.2 1.8-.9 2-2C22 14.2 22 12 22 12s0-2.2-.2-3.8z" /><path d="M10 9.2l5 2.8-5 2.8V9.2z" fill={FT.bg} /></g>,
  };
  return (
    <a href="#" className="aid-social" style={{ color: FT.link, display: "flex", alignItems: "center", lineHeight: 0 }}>
      <svg width="20" height="20" viewBox="0 0 24 24">{paths[kind]}</svg>
    </a>
  );
};

const footerStyles = {
  footer: { background: FT.bg, paddingTop: 72 },
  inner: { maxWidth: 1280, margin: "0 auto", padding: "0 48px 64px", display: "flex", gap: 36, alignItems: "flex-start" },
  logoCol: { flexShrink: 0, width: 170 },
  logo: { height: 30, display: "block" },
  col: { flex: 1, display: "flex", flexDirection: "column", gap: 11, minWidth: 0 },
  colHeading: { fontSize: 16, fontWeight: 700, color: FT.heading, marginBottom: 8 },
  link: { fontSize: 14, color: FT.link, textDecoration: "none", fontWeight: 500, transition: "color 0.15s" },
  badgeCol: { flexShrink: 0, width: 132, display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-start" },
  social: { display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" },

  bottom: { background: FT.bottom, padding: "26px 48px" },
  bottomInner: { maxWidth: 1280, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 },
  legal: { display: "flex", gap: 28 },
  legalLink: { fontSize: 13.5, color: FT.link, textDecoration: "none", fontWeight: 500, transition: "color 0.15s" },
  copyright: { fontSize: 13.5, color: FT.muted, fontWeight: 500 },
};

Object.assign(window, { Footer });

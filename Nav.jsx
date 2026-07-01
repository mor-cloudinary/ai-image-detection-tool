// AI Image Detection Tool — Nav
// Faithful recreation of the live Cloudinary tool-page navigation (dark variant):
// single dark bar, white color logo, uppercase mega-menu, search,
// divider-separated utility links, periwinkle "SIGN UP FOR FREE" button.

const Nav = () => {
  const [dropdown, setDropdown] = React.useState(null);

  const navItems = ["Platform", "Solutions", "Developers", "Resources", "Partners", "Pricing"];

  const dropdowns = {
    Platform: [
      { label: "Programmable Media", sub: "Image & video APIs" },
      { label: "Digital Asset Management", sub: "Organize & collaborate" },
      { label: "Video API", sub: "Adaptive delivery & streaming" },
      { label: "Media Flows", sub: "Automated workflows" },
      { label: "Content Moderation", sub: "AI-powered screening" },
    ],
    Solutions: [
      { label: "E-commerce" }, { label: "Retail" },
      { label: "Media & Entertainment" }, { label: "Travel & Hospitality" },
      { label: "Non-Profits" }, { label: "Our Customers" },
    ],
    Developers: [
      { label: "Getting Started" }, { label: "Documentation" },
      { label: "SDKs & Libraries" }, { label: "Community" },
      { label: "Add-Ons" }, { label: "Cookbook" },
    ],
    Resources: [
      { label: "Blog" }, { label: "Customer Stories" },
      { label: "Webinars & Events" }, { label: "Guides" },
      { label: "Free Tools" }, { label: "Help Center" },
    ],
  };

  const utility = ["Contact", "Support", "Documentation", "Login"];

  return (
    <nav style={navStyles.nav} onMouseLeave={() => setDropdown(null)}>
      <div style={navStyles.inner}>
        <a href="#" style={navStyles.logo}>
          <img src="assets/logo-white.svg" alt="Cloudinary" style={navStyles.logoImg} />
        </a>

        {/* Main menu */}
        <div style={navStyles.links}>
          {navItems.map((item) => (
            <div
              key={item}
              style={navStyles.linkWrap}
              onMouseEnter={() => setDropdown(dropdowns[item] ? item : null)}
            >
              <span className="aid-navlink" style={navStyles.link}>{item}</span>
              {dropdown === item && dropdowns[item] && (
                <div style={navStyles.dropdown}>
                  {dropdowns[item].map((d) => (
                    <a key={d.label} href="#" className="aid-dropitem" style={navStyles.dropItem}>
                      <span className="aid-droplabel" style={navStyles.dropLabel}>{d.label}</span>
                      {d.sub && <span style={navStyles.dropSub}>{d.sub}</span>}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right cluster: search + divider-separated utility links */}
        <div style={navStyles.right}>
          <button aria-label="Search" className="aid-search" style={navStyles.searchBtn}>
            <SearchIcon />
          </button>
          <span style={navStyles.divider} />
          {utility.map((u, i) => (
            <React.Fragment key={u}>
              <a href="#" className="aid-util" style={navStyles.utilityLink}>{u}</a>
              {i < utility.length - 1 && <span style={navStyles.divider} />}
            </React.Fragment>
          ))}
          <button style={navStyles.btnSignUp}>Sign up for free</button>
        </div>
      </div>
    </nav>
  );
};

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
    <circle cx="9" cy="9" r="6" stroke="#fff" strokeWidth="1.9" />
    <path d="M13.5 13.5L17 17" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

const navStyles = {
  nav: { position: "sticky", top: 0, zIndex: 100, background: "#0E1A27", boxShadow: "0 1px 0 rgba(255,255,255,0.06)" },
  inner: { maxWidth: 1320, margin: "0 auto", padding: "0 48px", height: 76, display: "flex", alignItems: "center", gap: 30 },
  logo: { flexShrink: 0, display: "flex", alignItems: "center" },
  logoImg: { height: 30, display: "block" },

  links: { display: "flex", gap: 6, flex: 1 },
  linkWrap: { position: "relative", display: "flex", alignItems: "center", height: 76 },
  link: { fontSize: 15, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", padding: "8px 13px", cursor: "pointer", display: "flex", alignItems: "center", transition: "color 0.15s", userSelect: "none" },

  dropdown: { position: "absolute", top: "calc(100% - 10px)", left: 0, background: "#fff", borderRadius: 12, boxShadow: "0px 8px 32px rgba(0,0,0,0.28)", border: "1px solid #EEF1F5", padding: "8px", minWidth: 252, zIndex: 200 },
  dropItem: { padding: "10px 12px", borderRadius: 8, cursor: "pointer", display: "flex", flexDirection: "column", gap: 2, textDecoration: "none", transition: "background 0.1s" },
  dropLabel: { fontSize: 14, fontWeight: 600, color: "#0C163B" },
  dropSub: { fontSize: 12, color: "#8D97A2" },

  right: { display: "flex", alignItems: "center", gap: 16, marginLeft: "auto", flexShrink: 0 },
  searchBtn: { background: "transparent", border: "none", cursor: "pointer", padding: 2, display: "flex", alignItems: "center", lineHeight: 0 },
  divider: { width: 1, height: 18, background: "rgba(255,255,255,0.22)", flexShrink: 0 },
  utilityLink: { fontSize: 14.5, fontWeight: 400, textDecoration: "none", transition: "color 0.15s", whiteSpace: "nowrap" },

  btnSignUp: { background: "#405FFF", color: "#fff", border: "none", borderRadius: 32, padding: "12px 26px", fontSize: 13, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", cursor: "pointer", fontFamily: "inherit", transition: "background 0.15s", whiteSpace: "nowrap", marginLeft: 8 },
};

Object.assign(window, { Nav });

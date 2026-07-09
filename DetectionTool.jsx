// AI Image Detection Tool — interactive demo module
// Phases: empty → uploading → ready → analyzing → result | error
// Result is randomized for the demo (a developer wires the real API later).

const OK_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_BYTES = 10 * 1024 * 1024;

const C = {
  navy: "#0C163B",
  body: "#363D45",
  muted: "#8D97A2",
  border: "#E3E9EF",
  surface: "#F7F8FA",
  sky: "#0095FF",
  skyDark: "#007DD6",
  purple: "#A15EE4",
  red: "#E5484D",
  amber: "#E0972A",
  green: "#66A83C",
  greenDark: "#4C8A2A",
  pink: "#FE5981"
};

// ── Circular score gauge ─────────────────────────────────────────
const ScoreRing = ({ value, color }) => {
  const R = 54,CIRC = 2 * Math.PI * R;
  const [shown, setShown] = React.useState(0);
  React.useEffect(() => {
    let raf, start;
    const dur = 900;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setShown(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  const off = CIRC * (1 - shown / 100);
  return (
    <div style={{ position: "relative", width: 140, height: 140, flexShrink: 0 }}>
      <svg width="140" height="140" viewBox="0 0 140 140" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="70" cy="70" r={R} fill="none" stroke="#EDF1F6" strokeWidth="11" />
        <circle cx="70" cy="70" r={R} fill="none" stroke={color} strokeWidth="11"
        strokeLinecap="round" strokeDasharray={CIRC} strokeDashoffset={off}
        style={{ transition: "stroke-dashoffset 0.05s linear" }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 38, fontWeight: 300, color: C.navy, lineHeight: 1, letterSpacing: "-0.02em" }}>{shown}%</span>
      </div>
    </div>);

};

// ── Inline icons (geometric, brand-aligned) ──────────────────────
const UploadGlyph = () =>
<svg width="52" height="52" viewBox="0 0 52 52" fill="none">
    <rect x="9" y="9" width="34" height="34" rx="8" stroke={C.sky} strokeWidth="2.5" opacity="0.35" />
    <path d="M26 32V20M26 20l-6 6M26 20l6 6" stroke={C.sky} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;


const Spinner = ({ size = 56, color = C.sky }) =>
<svg width={size} height={size} viewBox="0 0 50 50" style={{ animation: "aidSpin 0.9s linear infinite" }}>
    <circle cx="25" cy="25" r="20" fill="none" stroke="#EDF1F6" strokeWidth="5" />
    <circle cx="25" cy="25" r="20" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"
  strokeDasharray="90 126" />
  </svg>;


// ── Main component ───────────────────────────────────────────────
const DetectionTool = ({ demo = "auto" }) => {
  const [phase, setPhase] = React.useState("empty"); // empty|uploading|ready|analyzing|result|error
  const [errorKind, setErrorKind] = React.useState(null); // unsupported|upload|analysis
  const [dragActive, setDragActive] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [fileMeta, setFileMeta] = React.useState(null); // {name, size}
  const [imgUrl, setImgUrl] = React.useState(null);
  const [result, setResult] = React.useState(null); // {verdict:'ai'|'clean', score}
  const [checkCount, setCheckCount] = React.useState(0);
  const DEMO_LIMIT = 10;
  const inputRef = React.useRef(null);
  const timers = React.useRef([]);

  const clearTimers = () => {timers.current.forEach(clearTimeout);timers.current.forEach(clearInterval);timers.current = [];};
  React.useEffect(() => () => clearTimers(), []);

  // Dev/preview hook — lets a reviewer (or the future dev) jump straight to any
  // state without re-uploading. Harmless in production; no effect on real flow.
  React.useEffect(() => {
    const PLACEHOLDER = "data:image/svg+xml;base64," + btoa(
      `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='420'><rect width='640' height='420' fill='#1B295D'/><text x='320' y='215' fill='#5b6ea8' font-family='Inter,sans-serif' font-size='22' text-anchor='middle'>sample-image.jpg</text></svg>`
    );
    window.__aidDrive = (target, opts = {}) => {
      clearTimers();
      setFileMeta({ name: opts.name || "sample-image.jpg", size: opts.size || 2_400_000 });
      setImgUrl(opts.url || PLACEHOLDER);
      if (target === "result") {
        const v = opts.verdict || "ai";
        const def = v === "ai" ? 87 : v === "clean" ? 12 : 52;
        setResult({ verdict: v, score: opts.score != null ? opts.score : def });
        setPhase("result");
      } else if (target === "error") {
        setErrorKind(opts.kind || "unsupported");setPhase("error");
      } else {
        setPhase(target);
      }
    };
    window.__aidSetChecks = (n) => setCheckCount(n);
    return () => {delete window.__aidDrive;delete window.__aidSetChecks;};
  }, []);

  // Tweaks demo control: forcing "limit" shows the demo-limit card; switching
  // away from it returns to the upload state.
  React.useEffect(() => {
    if (demo === "limit") setPhase("limit");
    else setPhase((p) => (p === "limit" ? "empty" : p));
  }, [demo]);

  const reset = () => {
    clearTimers();
    if (checkCount >= DEMO_LIMIT) { setPhase("limit"); return; }
    setPhase("empty");setErrorKind(null);setProgress(0);
    setFileMeta(null);setImgUrl(null);setResult(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const fmtSize = (b) => b >= 1024 * 1024 ? (b / 1024 / 1024).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB";

  const handleFile = (file) => {
    if (!file) return;
    if (checkCount >= DEMO_LIMIT) { setPhase("limit"); return; }
    clearTimers();
    const typeOk = OK_TYPES.includes(file.type) || /\.(jpe?g|png|webp)$/i.test(file.name);
    if (!typeOk) {setErrorKind("unsupported");setPhase("error");return;}
    if (file.size > MAX_BYTES) {setErrorKind("upload");setPhase("error");return;}

    setFileMeta({ name: file.name, size: file.size });
    const reader = new FileReader();
    reader.onload = (e) => setImgUrl(e.target.result);
    reader.onerror = () => {setErrorKind("upload");setPhase("error");};
    reader.readAsDataURL(file);

    // simulate upload progress
    setPhase("uploading");setProgress(0);
    const iv = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 16 + 8;
        if (next >= 100) {
          clearInterval(iv);
          const t = setTimeout(() => checkImage(), 280);
          timers.current.push(t);
          return 100;
        }
        return next;
      });
    }, 130);
    timers.current.push(iv);
  };

  const onInput = (e) => handleFile(e.target.files && e.target.files[0]);
  const onDrop = (e) => {
    e.preventDefault();setDragActive(false);
    handleFile(e.dataTransfer.files && e.dataTransfer.files[0]);
  };
  const browse = () => { if (checkCount >= DEMO_LIMIT) { setPhase("limit"); return; } inputRef.current && inputRef.current.click(); };

  const checkImage = () => {
    clearTimers();
    setPhase("analyzing");
    const t = setTimeout(() => {
      if (demo === "fail") {setErrorKind("analysis");setPhase("error");return;}
      let score;
      if (demo === "ai") score = Math.round(72 + Math.random() * 24); // 72–96
      else if (demo === "clean") score = Math.round(6 + Math.random() * 26); // 6–32
      else if (demo === "inconclusive") score = Math.round(43 + Math.random() * 14); // 43–57
      else score = Math.round(6 + Math.random() * 90); // 6–96 (random)
      const verdict = score > 60 ? "ai" : score < 40 ? "clean" : "inconclusive";
      setResult({ verdict, score });
      setCheckCount((c) => c + 1);
      setPhase("result");
    }, 2200);
    timers.current.push(t);
  };

  // hidden file input (shared)
  const fileInput =
  <input ref={inputRef} type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
  onChange={onInput} style={{ display: "none" }} />;


  // ── Dropzone (empty) ──
  const Dropzone =
  <div
    onClick={browse}
    onDragOver={(e) => {e.preventDefault();setDragActive(true);}}
    onDragLeave={(e) => {e.preventDefault();setDragActive(false);}}
    onDrop={onDrop}
    style={{
      border: `2px dashed ${dragActive ? C.sky : C.border}`,
      background: dragActive ? "rgba(0,149,255,0.05)" : C.surface,
      borderRadius: 16, padding: "48px 32px", textAlign: "center", cursor: "pointer",
      flex: 1, minHeight: 420, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      transition: "border-color 0.15s, background 0.15s"
    }}>
    
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}><UploadGlyph /></div>
      <div style={{ marginBottom: 14 }}>
        <span style={btn.primary}>Upload an image</span>
      </div>
      <div style={{ fontSize: 16, fontWeight: 500, color: C.navy, marginBottom: 8 }}>
        Or drag your image here
      </div>
      <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>
        Supported formats: JPG, PNG, WebP&nbsp;&nbsp;·&nbsp;&nbsp;Max file size: 10&nbsp;MB
      </div>
    </div>;


  // ── Uploading (circular progress loader, centered) ──
  const Uploading = (() => {
    const R = 46,CIRC = 2 * Math.PI * R;
    const off = CIRC * (1 - progress / 100);
    return (
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 8px" }}>
        <div style={{ position: "relative", width: 120, height: 120, marginBottom: 22 }}>
          <svg width="120" height="120" viewBox="0 0 120 120" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="60" cy="60" r={R} fill="none" stroke="#EDF1F6" strokeWidth="9" />
            <circle cx="60" cy="60" r={R} fill="none" stroke={C.sky} strokeWidth="9" strokeLinecap="round"
            strokeDasharray={CIRC} strokeDashoffset={off} style={{ transition: "stroke-dashoffset 0.13s linear" }} />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 27, fontWeight: 300, color: C.navy, letterSpacing: "-0.02em" }}>
            {Math.round(progress)}%
          </div>
        </div>
        <div style={{ fontSize: 19, fontWeight: 500, color: C.navy, marginBottom: 6 }}>Uploading image…</div>
        {fileMeta &&
        <div style={{ fontSize: 13, color: C.muted, maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {fileMeta.name} · {fmtSize(fileMeta.size)}
          </div>
        }
      </div>);

  })();

  // ── Analyzing (uploaded image shown with a scanning effect) ──
  const Analyzing =
  <div style={{ flex: 1, display: "flex", flexDirection: "column", textAlign: "center", minHeight: 0 }}>
      <div style={{ flex: 1, minHeight: 0, maxWidth: 560, width: "100%", margin: "0 auto 20px", borderRadius: 14, overflow: "hidden", position: "relative", border: `1px solid ${C.border}`, background: C.surface }}>
        <img src={imgUrl} alt="Analyzing" style={{ display: "block", width: "100%", height: "100%", objectFit: "contain" }} />
        <div style={{ position: "absolute", left: 0, right: 0, height: 40, background: "linear-gradient(rgba(0,149,255,0), rgba(0,149,255,0.45))", borderBottom: "2px solid #0095FF", animation: "aidScan 1.8s ease-in-out infinite" }} />
      </div>
      <div style={{ fontSize: 22, fontWeight: 400, color: C.navy, marginBottom: 8 }}>Checking image</div>
      <div style={{ fontSize: 15, color: C.body, lineHeight: 1.6, margin: "0 auto 18px", whiteSpace: "nowrap" }}>
        We’re analyzing the image for signs of AI generation or modification.
      </div>
      <div style={{ display: "flex", gap: 7, justifyContent: "center" }}>
        {[0, 1, 2].map((i) =>
      <span key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: C.sky, animation: `aidPulse 1.2s ${i * 0.18}s ease-in-out infinite` }} />
      )}
      </div>
    </div>;


  // ── Result ──
  const Result = () => {
    const cfg = {
      ai: { color: C.red, badgeBg: "rgba(229,72,77,0.12)", badge: "⬥ AI signals found",
        heading: "Likely AI-generated",
        body: "This image shows strong signs of AI generation or modification." },
      clean: { color: C.green, badgeBg: "rgba(102,168,60,0.13)", badge: "✓ No strong AI signals",
        heading: "No AI generation detected",
        body: "This image does not show strong signs of AI generation or modification." },
      inconclusive: { color: C.amber, badgeBg: "rgba(224,151,42,0.16)", badge: "◑ Needs review",
        heading: "Inconclusive result",
        body: "Moderation found mixed signals and can’t confidently determine whether this image was AI-generated or AI-modified." }
    }[result.verdict] || {};
    const color = cfg.color;
    return (
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "8px" }}>
          <div style={{ display: "flex", gap: 28, alignItems: "center", flexWrap: "wrap", flex: 1, minHeight: 0 }}>
            <div style={{ width: "33%", alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", gap: 8 }}>
              <div role="img" aria-label="Checked image" style={{ flex: 1, minHeight: 0, borderRadius: 12, border: `1px solid ${C.border}`, backgroundColor: C.surface, backgroundImage: `url("${imgUrl}")`, backgroundSize: "contain", backgroundPosition: "center", backgroundRepeat: "no-repeat" }} />
            </div>
            <div style={{ alignSelf: "flex-start", marginTop: 20 }}><ScoreRing value={result.score} color={color} /></div>
            <div style={{ flex: "1 1 260px", minWidth: 240, alignSelf: "stretch", display: "flex", flexDirection: "column", marginTop: 20, marginBottom: 20 }}>
              <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color, background: cfg.badgeBg, padding: "5px 12px", borderRadius: 20, marginBottom: 12 }}>
                {cfg.badge}
              </span>
              <h3 style={{ fontSize: 27, fontWeight: 400, color: C.navy, lineHeight: 1.2, marginBottom: 10 }}>{cfg.heading}</h3>
              <p style={{ fontSize: 15, color: C.body, lineHeight: 1.6, margin: "0px 0px 20px" }}>{cfg.body}</p>
              {result.verdict === "inconclusive" &&
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginTop: 14, padding: "12px 14px", background: "rgba(224,151,42,0.10)", border: "1px solid rgba(224,151,42,0.32)", borderRadius: 10 }}>
                  <span style={{ fontSize: 14, lineHeight: 1.4, color: C.amber }}>⚑</span>
                  <p style={{ fontSize: 14, color: C.body, lineHeight: 1.55 }}>
                    <strong style={{ color: C.navy }}>Recommended action:</strong> Review this image manually.
                  </p>
                </div>
              }

              <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginTop: 8, padding: "12px 14px", background: C.surface, borderRadius: 10 }}>
                <span style={{ fontSize: 14, lineHeight: 1.4 }}>ⓘ</span>
                <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.55 }}>
                  This result is an estimate based on visual signals and may not be correct in every case.
                </p>
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: "auto", paddingTop: 20, flexWrap: "wrap" }}>
                <button onClick={reset} style={btn.primary}>Check another image</button>
                <a href="#moderation" style={btn.secondary}>Learn about Cloudinary Moderation →</a>
              </div>
            </div>
          </div>
        </div>
      </div>);

  };

  // ── Error ──
  const ErrorView = () => {
    const map = {
      unsupported: { title: "Unsupported file type", body: "Upload a JPG, PNG, or WebP image to continue.", action: "Choose another image" },
      upload: { title: "We couldn’t upload this image", body: "The file may be larger than 10 MB or the upload was interrupted. Try uploading another image.", action: "Try another image" },
      analysis: { title: "We couldn’t check this image", body: "", action: "Try another image" }
    };
    const e = map[errorKind] || map.unsupported;
    return (
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}>
          <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 52, height: 52, borderRadius: "50%", background: "rgba(254,89,129,0.12)", color: C.pink, fontSize: 26 }}>!</span>
        </div>
        <div style={{ fontSize: 21, fontWeight: 500, color: C.navy, marginBottom: 8 }}>{e.title}</div>
        {e.body && <p style={{ fontSize: 15, color: C.body, lineHeight: 1.6, maxWidth: 400, margin: "0 auto 22px" }}>{e.body}</p>}
        <button onClick={browse} style={btn.primary}>{e.action}</button>
      </div>);

  };

  // ── Demo limit reached ──
  const LimitView = (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 24px" }}>
      <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 56, height: 56, borderRadius: "50%", background: "rgba(0,149,255,0.12)", marginBottom: 18 }}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <rect x="5" y="11" width="14" height="9" rx="2" stroke="#0095FF" strokeWidth="2" />
          <path d="M8 11V8a4 4 0 018 0v3" stroke="#0095FF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
      <div style={{ fontSize: 24, fontWeight: 500, color: C.navy, marginBottom: 10 }}>Demo limit reached</div>
      <p style={{ fontSize: 15, color: C.body, lineHeight: 1.6, maxWidth: 480, marginBottom: 24 }}>
        You’ve checked 10 images in this demo. To keep checking images or add AI detection to your workflow, use Cloudinary Moderation.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginBottom: 18 }}>
        <a href="#moderation" style={{ ...btn.primary, display: "inline-flex", alignItems: "center" }}>Explore Cloudinary Moderation</a>
        <a href="#" style={btn.secondary}>Contact us</a>
      </div>
    </div>
  );

  // The interactive sub-area depending on phase (the part that changes)
  const stage = (() => {
    if (phase === "uploading") return Uploading;
    if (phase === "analyzing") return Analyzing;
    if (phase === "result") return <Result />;
    if (phase === "error") return <ErrorView />;
    if (phase === "limit" || checkCount >= DEMO_LIMIT) return LimitView;
    return (
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {Dropzone}
        <p style={{ textAlign: "center", fontSize: 13, color: C.muted, margin: "16px auto 0", maxWidth: 560, lineHeight: 1.6 }}>
          Your image is used only to run this check.<br />Connect <a href="https://cloudinary.com/users/register_free" target="_blank" rel="noopener noreferrer" style={{ color: C.sky, textDecoration: "underline" }}>Cloudinary Moderation</a> to detect AI across your full library.
        </p>
      </div>);
    // empty
  })();

  return (
    <div style={card}>
      {fileInput}
      <h2 style={{ fontSize: 24, fontWeight: 400, color: C.navy, lineHeight: 1.2, margin: "6px 4px 18px", textAlign: "center" }}>
        Check your image for AI
      </h2>
      <div style={{ height: 480, display: "flex", flexDirection: "column" }}>
        {stage}
      </div>
    </div>);

};

const card = {
  background: "#fff",
  borderRadius: 24,
  padding: 28,
  boxShadow: "0px 1px 1px rgba(195,200,213,0.10), 0px 18px 60px rgba(12,22,59,0.14)",
  border: "1px solid rgba(227,233,239,0.8)"
};

const btn = {
  primary: { background: C.sky, color: "#fff", border: "none", borderRadius: 32, padding: "13px 28px", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "background 0.15s" },
  secondary: { background: "transparent", color: C.sky, border: `1.5px solid ${C.border}`, borderRadius: 32, padding: "12px 22px", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", textDecoration: "none", display: "inline-flex", alignItems: "center" },
  ghost: { background: "transparent", color: C.body, border: "none", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", padding: "10px 4px" },
  disabled: { background: "#C7D2DE", cursor: "not-allowed", opacity: 1 }
};

Object.assign(window, { DetectionTool });
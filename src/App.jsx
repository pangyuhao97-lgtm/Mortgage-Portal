import { useState, useRef, useEffect } from "react";

// ─── Palette ────────────────────────────────────────────────────────────────
const C = {
  navy:    "#0C1E3A",
  gold:    "#C59B45",
  goldLt:  "#F0E4C4",
  cream:   "#F8F5EF",
  white:   "#FFFFFF",
  border:  "#E3DDD4",
  muted:   "#8A847C",
  green:   "#2E7D5A",
  greenLt: "#EAF6F0",
  red:     "#C0392B",
};

// ─── Document Requirements ───────────────────────────────────────────────────
const CATS = {
  MY_MALAYSIA: {
    title: "Working in Malaysia",
    full:  "Malaysian — Working in Malaysia",
    docs: [
      { id:"myic",        label:"MyIC Copy",                                hint:"Front & back of your Malaysian Identity Card",                                                                    req:true  },
      { id:"emp_letter",  label:"Latest Employment Verification Letter",    hint:null,                                                                                                              req:true  },
      { id:"payslip",     label:"Latest 3 Months Payslip",                  hint:"⚠ Upload 6 months if you have variable income (incentives, commissions, allowances)",                             req:true  },
      { id:"bank_stmt",   label:"Bank Statements (Latest)",                 hint:"Must clearly show salary bank-in credits",                                                                        req:true  },
      { id:"epf",         label:"Latest EPF Breakdown",                     hint:"Full breakdown version downloaded from EPF portal",                                                               req:true  },
      { id:"borang_be",   label:"Borang BE 2023 + Tax Payment Slip",        hint:null,                                                                                                              req:true  },
      { id:"savings",     label:"Own Savings Backup",                       hint:"e.g. Savings accounts, Fixed Deposits, Unit Trusts",                                                              req:false },
    ],
  },
  MY_SG_WORK: {
    title: "Working in Singapore",
    full:  "Malaysian — Working in Singapore",
    docs: [
      { id:"myic",        label:"MY IC Copy",                               hint:"Front & back of your Malaysian Identity Card",                                                                    req:true  },
      { id:"work_permit", label:"Work Permit Copy + Latest Scan",           hint:"Employment Pass / S Pass / Work Permit (latest renewal)",                                                         req:true  },
      { id:"cbs",         label:"Latest CBS Report",                        hint:"Credit Bureau Singapore report",                                                                                  req:true  },
      { id:"emp_letter",  label:"Latest Employment Verification Letter",    hint:null,                                                                                                              req:true  },
      { id:"payslip",     label:"Latest 3 Months Payslip",                  hint:"⚠ Upload 6 months if variable income (incentives, allowances)",                                                   req:true  },
      { id:"bank_stmt",   label:"Latest Bank Statements",                   hint:"Must show salary bank-in matching payslip amount",                                                                req:true  },
      { id:"noa_iras",    label:"NOA Latest 2 Years + IRAS Payment History",hint:null,                                                                                                              req:true  },
      { id:"savings",     label:"Own Savings",                              hint:"e.g. Savings in MY, Fixed Deposits, Unit Trusts",                                                                 req:false },
    ],
  },
  MY_PR_SG: {
    title: "PR in Singapore",
    full:  "Malaysian — PR in Singapore",
    docs: [
      { id:"myic",        label:"MY IC Copy",                               hint:null,                                                                                                              req:true  },
      { id:"pric",        label:"PRIC (Permanent Resident IC)",             hint:"Singapore Permanent Resident Identity Card",                                                                      req:true  },
      { id:"cbs",         label:"Latest CBS Report",                        hint:"Credit Bureau Singapore report",                                                                                  req:true  },
      { id:"emp_letter",  label:"Latest Employment Verification Letter",    hint:null,                                                                                                              req:true  },
      { id:"payslip",     label:"Latest 3 Months Payslip",                  hint:"⚠ Upload 6 months if variable income",                                                                           req:true  },
      { id:"bank_stmt",   label:"Latest Bank Statements",                   hint:"Must show salary bank-in",                                                                                       req:true  },
      { id:"cpf",         label:"Latest CPF Monthly Breakdown",             hint:"Full monthly breakdown version",                                                                                  req:true  },
      { id:"noa_iras",    label:"NOA Latest 2 Years + IRAS Payment History",hint:null,                                                                                                              req:true  },
      { id:"savings",     label:"Own Savings",                              hint:"e.g. Savings in MY, Fixed Deposits, Unit Trusts",                                                                 req:false },
    ],
  },
  MY_BUSINESS: {
    title: "Own Business in Malaysia",
    full:  "Malaysian — Business Owner (Malaysia)",
    docs: [
      { id:"myic",         label:"MyIC Copy",                               hint:"Front & back of your Malaysian Identity Card",                                                                    req:true  },
      { id:"ssm",          label:"Latest SSM Full Pages",                   hint:"All pages of the SSM registration document",                                                                      req:true  },
      { id:"company_bank", label:"Company Bank Statement (6 Months)",       hint:null,                                                                                                              req:true  },
      { id:"borang_b",     label:"Borang B 2024 & 2023 + Tax Payment Receipt",hint:null,                                                                                                            req:true  },
      { id:"savings",      label:"Own Savings",                             hint:"e.g. Savings accounts, Fixed Deposits, Unit Trusts",                                                              req:false },
    ],
  },
  SG_EMPLOYED: {
    title: "Working / Employed",
    full:  "Singaporean — Employed",
    docs: [
      { id:"sgic",        label:"SGIC Copy",                                hint:"Front & back of your Singapore IC",                                                                               req:true  },
      { id:"passport",    label:"Latest Passport + Previous Passport Copy", hint:"Current and most recent previous passport",                                                                       req:true  },
      { id:"cbs",         label:"Latest CBS Report",                        hint:"Credit Bureau Singapore report",                                                                                  req:true  },
      { id:"emp_letter",  label:"Latest Employment Verification Letter",    hint:null,                                                                                                              req:true  },
      { id:"payslip",     label:"Latest 3 Months Payslip",                  hint:"⚠ Upload 6 months if variable income (incentives, commissions)",                                                  req:true  },
      { id:"bank_stmt",   label:"Bank Statements (Latest)",                 hint:"Must show salary bank-in credits",                                                                                req:true  },
      { id:"cpf",         label:"Latest CPF Monthly Breakdown",             hint:"Full monthly breakdown version",                                                                                  req:true  },
      { id:"noa",         label:"Last 2 Years NOA + Tax Payment History",   hint:null,                                                                                                              req:true  },
      { id:"savings",     label:"Own Savings Backup",                       hint:"e.g. Savings, Fixed Deposits, Unit Trusts",                                                                       req:false },
    ],
  },
  SG_BUSINESS: {
    title: "Doing Business",
    full:  "Singaporean — Business Owner",
    docs: [
      { id:"myic",          label:"MyIC",                                   hint:"Malaysian IC copy",                                                                                               req:true  },
      { id:"sg_pric",       label:"SG PRIC",                                hint:"Singapore Permanent Resident IC",                                                                                 req:true  },
      { id:"cbs",           label:"Latest CBS Report",                      hint:"Credit Bureau Singapore report",                                                                                  req:true  },
      { id:"acra",          label:"Latest ACRA Search",                     hint:"Business profile from ACRA BizFile",                                                                              req:true  },
      { id:"company_bank",  label:"Company Bank Statement (Latest 6 Months)",hint:null,                                                                                                             req:true  },
      { id:"audited_report",label:"Latest 2 Years Audited Report",          hint:null,                                                                                                              req:true  },
      { id:"noa",           label:"NOA Latest 2 Years + Tax Payment History",hint:null,                                                                                                             req:true  },
      { id:"savings",       label:"Own Savings Backup",                     hint:"Fixed Deposits, Unit Trusts — MY & SG both accepted",                                                             req:false },
      { id:"biz_pics",      label:"Business Photos",                        hint:"Business signboard; Office reception & working area (staff visible); Office front view, same-row left & right, opposite view", req:false },
    ],
  },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
function toB64(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload  = () => res(r.result.split(",")[1]);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}

function getMime(name) {
  const ext = name.split(".").pop()?.toLowerCase();
  return (
    { pdf:"application/pdf", jpg:"image/jpeg", jpeg:"image/jpeg",
      png:"image/png", webp:"image/webp", gif:"image/gif",
      doc:"application/msword",
      docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }[ext]
    || "application/octet-stream"
  );
}

// ─── Drive Upload (calls Netlify Functions) ──────────────────────────────────
async function driveUpload(clientInfo, catKey, files, optIn, onProg) {
  const cat = CATS[catKey];
  const date = new Date().toLocaleDateString("en-GB").replace(/\//g, "-");
  const folderName = `${clientInfo.name} — ${cat.full} — ${date}`;

  onProg({ phase:"folder", msg:"Creating your folder in Google Drive…", pct:5 });

  // 1. Create folder
  const folderRes = await fetch("/api/create-folder", {
    method:  "POST",
    headers: { "Content-Type":"application/json" },
    body:    JSON.stringify({ folderName }),
  });
  const { folderId, error: folderErr } = await folderRes.json();
  if (folderErr || !folderId) throw new Error(folderErr || "Failed to create Drive folder");

  // 2. Collect all files to upload
  const todo = [];
  for (const doc of cat.docs) {
    if ((doc.req || optIn[doc.id]) && files[doc.id]?.length) {
      for (const f of files[doc.id]) todo.push({ f, label: doc.label });
    }
  }

  // 3. Upload each file
  for (let i = 0; i < todo.length; i++) {
    const { f, label } = todo[i];
    onProg({
      phase:"upload",
      msg: `Uploading ${i + 1} of ${todo.length}: ${f.name}`,
      pct:  10 + Math.round((i / todo.length) * 85),
      cur:  i + 1,
      tot:  todo.length,
    });

    const b64  = await toB64(f);
    const mime = f.type || getMime(f.name);

    const upRes = await fetch("/api/upload-file", {
      method:  "POST",
      headers: { "Content-Type":"application/json" },
      body:    JSON.stringify({
        folderId,
        fileName: `[${label}] ${f.name}`,
        mimeType:  mime,
        fileData:  b64,
      }),
    });
    const { error: upErr } = await upRes.json();
    if (upErr) console.error(`Upload failed for ${f.name}:`, upErr);
  }

  onProg({ phase:"done", pct:100, folder: folderName });
}

// ─── FileDropZone ─────────────────────────────────────────────────────────────
function FileDropZone({ doc, docFiles, onAdd, onRemove }) {
  const inputRef = useRef();
  const [hover, setHover] = useState(false);
  const filled = docFiles.length > 0;

  const handleDrop = (e) => {
    e.preventDefault(); setHover(false);
    const fs = Array.from(e.dataTransfer.files);
    if (fs.length) onAdd(doc.id, fs);
  };

  return (
    <div style={{ marginBottom:22 }}>
      <div style={{ display:"flex", alignItems:"flex-start", gap:8, marginBottom:6 }}>
        <div style={{ flex:1 }}>
          <span style={{ fontWeight:600, fontSize:14, color:C.navy }}>{doc.label}</span>
          {" "}
          <span style={{
            display:"inline-block", fontSize:10, fontWeight:700, padding:"2px 7px",
            borderRadius:20, letterSpacing:"0.06em", textTransform:"uppercase",
            background: doc.req ? `${C.navy}12` : `${C.gold}22`,
            color:       doc.req ? C.navy        : "#8B6A1A",
          }}>
            {doc.req ? "Required" : "Optional"}
          </span>
        </div>
      </div>

      {doc.hint && (
        <p style={{ fontSize:12, color:C.muted, margin:"0 0 8px", lineHeight:1.55 }}>{doc.hint}</p>
      )}

      <div
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setHover(true); }}
        onDragLeave={() => setHover(false)}
        onClick={() => inputRef.current?.click()}
        style={{
          border:     `2px dashed ${hover ? C.gold : filled ? C.green : C.border}`,
          borderRadius:10, padding:"18px 16px", textAlign:"center", cursor:"pointer",
          background:  hover ? `${C.gold}08` : filled ? C.greenLt : "#FAFAF6",
          transition: "all .2s",
        }}
      >
        <input
          ref={inputRef} type="file" multiple style={{ display:"none" }}
          onChange={(e) => { onAdd(doc.id, Array.from(e.target.files)); e.target.value = ""; }}
        />
        <div style={{ fontSize:22, marginBottom:5 }}>{filled ? "✅" : "📎"}</div>
        <div style={{ fontSize:13, color: filled ? C.green : C.muted, fontWeight: filled ? 500 : 400 }}>
          {filled
            ? `${docFiles.length} file${docFiles.length > 1 ? "s" : ""} selected`
            : "Drop files here or click to browse"}
        </div>
        <div style={{ fontSize:11, color:"#C0BAB2", marginTop:3 }}>
          PDF, JPG, PNG supported · Multiple files allowed
        </div>
      </div>

      {filled && (
        <div style={{ marginTop:8, display:"flex", flexDirection:"column", gap:4 }}>
          {docFiles.map((f, i) => (
            <div key={i} style={{
              display:"flex", alignItems:"center", gap:8, padding:"6px 10px",
              background:"#F3F1ED", borderRadius:7, fontSize:12,
            }}>
              <span style={{ fontSize:14 }}>📄</span>
              <span style={{ flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", color:C.navy }}>{f.name}</span>
              <span style={{ color:C.muted, flexShrink:0 }}>{(f.size / 1024).toFixed(0)} KB</span>
              <button
                onClick={(e) => { e.stopPropagation(); onRemove(doc.id, i); }}
                style={{ border:"none", background:"none", cursor:"pointer", color:C.red, fontSize:16, padding:"0 2px", lineHeight:1 }}
              >×</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [step,    setStep]    = useState(1);
  const [nat,     setNat]     = useState(null);
  const [catKey,  setCatKey]  = useState(null);
  const [info,    setInfo]    = useState({ name:"", email:"", phone:"" });
  const [infoErr, setInfoErr] = useState({});
  const [files,   setFiles]   = useState({});
  const [optIn,   setOptIn]   = useState({});
  const [status,  setStatus]  = useState(null);
  const [busy,    setBusy]    = useState(false);

  const cat      = catKey ? CATS[catKey] : null;
  const reqDocs  = cat?.docs.filter(d => d.req)  || [];
  const optDocs  = cat?.docs.filter(d => !d.req) || [];
  const allReady = reqDocs.every(d => (files[d.id] || []).length > 0);

  useEffect(() => {
    const el = document.createElement("link");
    el.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap";
    el.rel  = "stylesheet";
    document.head.appendChild(el);
    return () => { if (document.head.contains(el)) document.head.removeChild(el); };
  }, []);

  const addFiles   = (docId, newF) => setFiles(p => ({ ...p, [docId]: [...(p[docId] || []), ...newF] }));
  const removeFile = (docId, idx)  => setFiles(p => ({ ...p, [docId]: p[docId].filter((_, i) => i !== idx) }));

  const validateInfo = () => {
    const e = {};
    if (!info.name.trim())  e.name  = "Full name is required";
    if (!info.email.trim()) e.email = "Email address is required";
    else if (!/\S+@\S+\.\S+/.test(info.email)) e.email = "Enter a valid email address";
    if (!info.phone.trim()) e.phone = "Phone number is required";
    setInfoErr(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = async () => {
    setBusy(true);
    setStep(5);
    try {
      await driveUpload(info, catKey, files, optIn, setStatus);
    } catch (e) {
      setStatus({ phase:"error", msg: e.message });
    }
    setBusy(false);
  };

  // ── Styles ──────────────────────────────────────────────────────────────────
  const S = {
    page:     { minHeight:"100vh", background:C.cream, fontFamily:'"DM Sans", system-ui, sans-serif', color:C.navy },
    header:   { background:C.navy, padding:"0 40px", height:64, display:"flex", alignItems:"center", gap:16, boxShadow:"0 2px 12px #0004" },
    logo:     { fontFamily:'"Cormorant Garamond", Georgia, serif', color:C.gold, fontSize:22, fontWeight:600, letterSpacing:"0.03em" },
    tagline:  { color:"rgba(255,255,255,0.4)", fontSize:11, letterSpacing:"0.1em", textTransform:"uppercase" },
    main:     { maxWidth:740, margin:"0 auto", padding:"44px 24px 100px" },
    h1:       { fontFamily:'"Cormorant Garamond", Georgia, serif', fontSize:"2.1rem", fontWeight:600, lineHeight:1.15, marginBottom:8 },
    h2:       { fontFamily:'"Cormorant Garamond", Georgia, serif', fontSize:"1.4rem", fontWeight:600, marginBottom:4 },
    gray:     { color:C.muted, fontSize:14, lineHeight:1.65, marginBottom:28 },
    card:     { background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:"28px 28px 10px" },
    btn:      { background:C.gold, color:C.white, border:"none", borderRadius:9, padding:"13px 30px", fontSize:14, fontWeight:600, cursor:"pointer", letterSpacing:"0.04em", transition:"all .18s", boxShadow:`0 4px 14px ${C.gold}44` },
    btnOff:   { background:"#D4CEC6", boxShadow:"none", cursor:"not-allowed" },
    btnGhost: { background:"transparent", color:C.muted, border:`1px solid ${C.border}`, borderRadius:8, padding:"10px 20px", fontSize:13, cursor:"pointer" },
    input:    { width:"100%", border:`1px solid ${C.border}`, borderRadius:8, padding:"11px 14px", fontSize:14, color:C.navy, background:C.white, outline:"none", boxSizing:"border-box", transition:"border-color .15s" },
    label:    { display:"block", fontSize:11, fontWeight:600, color:C.navy, marginBottom:6, letterSpacing:"0.08em", textTransform:"uppercase" },
    err:      { color:C.red, fontSize:12, marginTop:4 },
    divider:  { height:1, background:C.border, margin:"28px 0" },
  };

  const STEP_LABELS = ["Nationality", "Your Profile", "Your Details", "Documents"];

  const Header = () => (
    <header style={S.header}>
      <div style={{ width:36, height:36, background:C.gold, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🏠</div>
      <div>
        <div style={S.logo}>MortgagePro</div>
        <div style={S.tagline}>Secure Document Portal</div>
      </div>
    </header>
  );

  const StepBar = () => (
    <div style={{ display:"flex", alignItems:"center", marginBottom:40 }}>
      {STEP_LABELS.map((name, i) => {
        const s = i + 1, active = step === s, done = step > s;
        return (
          <div key={s} style={{ display:"flex", alignItems:"center" }}>
            <div style={{ display:"flex", alignItems:"center", gap:7 }}>
              <div style={{ width:28, height:28, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, transition:"all .3s", background: done ? C.gold : active ? C.navy : "#E2DDD7", color: done || active ? C.white : C.muted }}>
                {done ? "✓" : s}
              </div>
              {(active || done) && (
                <span style={{ fontSize:12, fontWeight: active ? 600 : 400, color: done ? C.gold : C.navy, whiteSpace:"nowrap" }}>{name}</span>
              )}
            </div>
            {s < 4 && <div style={{ width:28, height:1, background: done ? C.gold : C.border, margin:"0 8px" }} />}
          </div>
        );
      })}
    </div>
  );

  // ── STEP 1 : Nationality ────────────────────────────────────────────────────
  if (step === 1) return (
    <div style={S.page}>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
      <Header />
      <div style={{ ...S.main, animation:"fadeUp .4s ease both" }}>
        <StepBar />
        <h1 style={S.h1}>Welcome to the Document Portal</h1>
        <p style={S.gray}>Please select your nationality so we can guide you through the correct document checklist for your mortgage application.</p>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          {[
            { key:"MY", flag:"🇲🇾", title:"Malaysian",    sub:"Citizen of Malaysia" },
            { key:"SG", flag:"🇸🇬", title:"Singaporean",  sub:"Citizen of Singapore" },
          ].map(({ key, flag, title, sub }) => (
            <div key={key}
              onClick={() => { setNat(key); setCatKey(null); setStep(2); }}
              style={{ ...S.card, cursor:"pointer", textAlign:"center", padding:"44px 24px", transition:"all .2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.gold; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 12px 30px ${C.gold}22`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
            >
              <div style={{ fontSize:52, marginBottom:14 }}>{flag}</div>
              <div style={{ fontFamily:'"Cormorant Garamond", Georgia, serif', fontSize:"1.3rem", fontWeight:600, marginBottom:4 }}>{title}</div>
              <div style={{ color:C.muted, fontSize:13 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ── STEP 2 : Category ───────────────────────────────────────────────────────
  const catOptions = nat === "MY"
    ? ["MY_MALAYSIA","MY_SG_WORK","MY_PR_SG","MY_BUSINESS"]
    : ["SG_EMPLOYED","SG_BUSINESS"];

  if (step === 2) return (
    <div style={S.page}>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
      <Header />
      <div style={{ ...S.main, animation:"fadeUp .4s ease both" }}>
        <StepBar />
        <button onClick={() => setStep(1)} style={{ ...S.btnGhost, marginBottom:28 }}>← Back</button>
        <h1 style={S.h1}>Your Employment Profile</h1>
        <p style={S.gray}>Select the option that best describes your current employment or business situation.</p>
        <div style={{ display:"grid", gap:10 }}>
          {catOptions.map(key => {
            const c = CATS[key], sel = catKey === key;
            return (
              <div key={key}
                onClick={() => setCatKey(key)}
                style={{ background:C.white, border:`${sel ? 2 : 1}px solid ${sel ? C.gold : C.border}`, borderRadius:10, padding:"18px 22px", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"space-between", transition:"all .18s", boxShadow: sel ? `0 0 0 3px ${C.gold}28` : "none" }}
                onMouseEnter={e => { if (!sel) e.currentTarget.style.borderColor = `${C.gold}77`; }}
                onMouseLeave={e => { if (!sel) e.currentTarget.style.borderColor = C.border; }}
              >
                <div>
                  <div style={{ fontWeight:600, fontSize:15, marginBottom:2 }}>{c.title}</div>
                  <div style={{ color:C.muted, fontSize:12 }}>
                    {c.docs.filter(d => d.req).length} required · {c.docs.filter(d => !d.req).length} optional document{c.docs.filter(d => !d.req).length !== 1 ? "s" : ""}
                  </div>
                </div>
                <div style={{ width:20, height:20, borderRadius:"50%", flexShrink:0, border:`2px solid ${sel ? C.gold : C.border}`, background: sel ? C.gold : C.white, display:"flex", alignItems:"center", justifyContent:"center", color:C.white, fontSize:12, fontWeight:700 }}>
                  {sel && "✓"}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop:28 }}>
          <button onClick={() => catKey && setStep(3)} style={{ ...S.btn, ...(catKey ? {} : S.btnOff) }}>
            Continue →
          </button>
        </div>
      </div>
    </div>
  );

  // ── STEP 3 : Client Info ────────────────────────────────────────────────────
  if (step === 3) return (
    <div style={S.page}>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
      <Header />
      <div style={{ ...S.main, animation:"fadeUp .4s ease both" }}>
        <StepBar />
        <button onClick={() => setStep(2)} style={{ ...S.btnGhost, marginBottom:28 }}>← Back</button>
        <h1 style={S.h1}>Your Details</h1>
        <p style={S.gray}>Please provide your contact information so we can match your documents to your application file.</p>
        <div style={{ ...S.card, padding:"32px", display:"grid", gap:22 }}>
          {[
            { key:"name",  label:"Full Name",     type:"text",  ph:"As per NRIC / Passport" },
            { key:"email", label:"Email Address", type:"email", ph:"your@email.com" },
            { key:"phone", label:"Phone Number",  type:"tel",   ph:"+60 or +65 ..." },
          ].map(({ key, label, type, ph }) => (
            <div key={key}>
              <label style={S.label}>{label} <span style={{ color:C.red }}>*</span></label>
              <input
                type={type} placeholder={ph} value={info[key]}
                onChange={e => { setInfo(p => ({ ...p, [key]: e.target.value })); setInfoErr(p => ({ ...p, [key]: undefined })); }}
                style={{ ...S.input, borderColor: infoErr[key] ? C.red : C.border }}
                onFocus={e => e.target.style.borderColor = C.gold}
                onBlur={e  => e.target.style.borderColor = infoErr[key] ? C.red : C.border}
              />
              {infoErr[key] && <div style={S.err}>{infoErr[key]}</div>}
            </div>
          ))}
        </div>
        <div style={{ marginTop:24 }}>
          <button onClick={() => { if (validateInfo()) setStep(4); }} style={S.btn}>Continue →</button>
        </div>
      </div>
    </div>
  );

  // ── STEP 4 : Documents ──────────────────────────────────────────────────────
  if (step === 4) return (
    <div style={S.page}>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
      <Header />
      <div style={{ ...S.main, animation:"fadeUp .4s ease both" }}>
        <StepBar />
        <button onClick={() => setStep(3)} style={{ ...S.btnGhost, marginBottom:28 }}>← Back</button>

        {/* Context banner */}
        <div style={{ background:C.goldLt, border:`1px solid ${C.gold}55`, borderRadius:10, padding:"14px 20px", marginBottom:32, display:"flex", gap:12, alignItems:"flex-start" }}>
          <span style={{ fontSize:20 }}>📋</span>
          <div>
            <div style={{ fontWeight:600, fontSize:13, color:C.navy, marginBottom:2 }}>{cat.full}</div>
            <div style={{ fontSize:12, color:"#7A6030" }}>{info.name} · {info.email} · {info.phone}</div>
          </div>
        </div>

        {/* Required docs */}
        <h2 style={S.h2}>Required Documents</h2>
        <p style={{ ...S.gray, marginBottom:16 }}>All {reqDocs.length} documents below must be uploaded before you can submit.</p>
        <div style={S.card}>
          {reqDocs.map(doc => (
            <FileDropZone key={doc.id} doc={doc} docFiles={files[doc.id] || []} onAdd={addFiles} onRemove={removeFile} />
          ))}
        </div>

        {/* Optional docs */}
        {optDocs.length > 0 && (
          <>
            <div style={S.divider} />
            <h2 style={S.h2}>Optional Documents</h2>
            <p style={{ ...S.gray, marginBottom:16 }}>These are optional but may strengthen your application. Tick to include them.</p>
            <div style={{ ...S.card, padding:"4px 28px 10px" }}>
              {optDocs.map(doc => (
                <div key={doc.id}>
                  <div
                    onClick={() => setOptIn(p => ({ ...p, [doc.id]: !p[doc.id] }))}
                    style={{ display:"flex", alignItems:"center", gap:12, padding:"16px 0", borderBottom: optIn[doc.id] ? "none" : `1px solid ${C.border}`, cursor:"pointer" }}
                  >
                    <div style={{ width:20, height:20, flexShrink:0, borderRadius:5, border:`2px solid ${optIn[doc.id] ? C.gold : C.border}`, background: optIn[doc.id] ? C.gold : C.white, display:"flex", alignItems:"center", justifyContent:"center", color:C.white, fontSize:12, fontWeight:700, transition:"all .15s" }}>
                      {optIn[doc.id] && "✓"}
                    </div>
                    <div style={{ flex:1 }}>
                      <span style={{ fontWeight: optIn[doc.id] ? 600 : 400, fontSize:14 }}>{doc.label}</span>
                      {doc.hint && <p style={{ color:C.muted, fontSize:12, margin:"2px 0 0", lineHeight:1.5 }}>{doc.hint}</p>}
                    </div>
                    <span style={{ fontSize:10, fontWeight:700, padding:"2px 7px", borderRadius:20, letterSpacing:"0.06em", textTransform:"uppercase", background:`${C.gold}22`, color:"#8B6A1A", flexShrink:0 }}>Optional</span>
                  </div>
                  {optIn[doc.id] && (
                    <div style={{ paddingTop:12, paddingBottom:4, borderBottom:`1px solid ${C.border}` }}>
                      <FileDropZone doc={doc} docFiles={files[doc.id] || []} onAdd={addFiles} onRemove={removeFile} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Submit */}
        <div style={{ marginTop:36, display:"flex", alignItems:"center", gap:18, flexWrap:"wrap" }}>
          <button
            onClick={handleSubmit}
            disabled={!allReady || busy}
            style={{ ...S.btn, ...(!allReady ? S.btnOff : {}) }}
          >
            Submit!
          </button>
          {!allReady && (
            <span style={{ fontSize:13, color:C.muted }}>
              {reqDocs.filter(d => !(files[d.id] || []).length).length} required document(s) still missing
            </span>
          )}
        </div>
      </div>
    </div>
  );

  // ── STEP 5 : Upload Progress / Success / Error ──────────────────────────────
  const done = status?.phase === "done";
  const err  = status?.phase === "error";

  return (
    <div style={S.page}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}`}</style>
      <Header />
      <div style={{ ...S.main, textAlign:"center", paddingTop:80 }}>

        {!done && !err ? (
          <div style={{ animation:"fadeUp .5s ease both" }}>
            <div style={{ width:56, height:56, border:`4px solid ${C.gold}`, borderTopColor:"transparent", borderRadius:"50%", margin:"0 auto 28px", animation:"spin 0.9s linear infinite" }} />
            <h2 style={{ ...S.h2, fontSize:"1.6rem", marginBottom:8 }}>Uploading Your Documents</h2>
            <p style={{ color:C.muted, fontSize:13, marginBottom:28 }}>
              {status?.msg || "Preparing your upload — please don't close this tab…"}
            </p>
            {status?.tot && (
              <div style={{ maxWidth:380, margin:"0 auto" }}>
                <div style={{ height:6, background:C.border, borderRadius:3, overflow:"hidden" }}>
                  <div style={{ height:"100%", background:C.gold, borderRadius:3, width:`${status.pct}%`, transition:"width .5s ease" }} />
                </div>
                <div style={{ fontSize:12, color:C.muted, marginTop:8 }}>File {status.cur} of {status.tot}</div>
              </div>
            )}
          </div>

        ) : err ? (
          <div style={{ animation:"fadeUp .4s ease both" }}>
            <div style={{ fontSize:56, marginBottom:16 }}>⚠️</div>
            <h2 style={{ ...S.h2, fontSize:"1.5rem", color:C.red, marginBottom:8 }}>Upload Error</h2>
            <p style={{ color:C.muted, fontSize:13, marginBottom:28 }}>{status.msg}</p>
            <button onClick={() => { setStatus(null); setStep(4); }} style={S.btn}>← Try Again</button>
          </div>

        ) : (
          <div style={{ animation:"fadeUp .5s ease both" }}>
            <div style={{ fontSize:64, marginBottom:16 }}>✅</div>
            <h1 style={{ ...S.h1, textAlign:"center", marginBottom:12 }}>Submission Complete!</h1>
            <p style={{ color:C.muted, fontSize:14, maxWidth:480, margin:"0 auto 8px", lineHeight:1.75 }}>
              Your documents have been securely uploaded to Google Drive. Your mortgage consultant will review them and be in touch shortly.
            </p>
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"10px 18px", background:C.goldLt, border:`1px solid ${C.gold}55`, borderRadius:8, fontSize:12, color:"#7A6030", fontWeight:500, margin:"16px 0 32px" }}>
              📁 {status.folder}
            </div>
            <br />
            <p style={{ color:C.muted, fontSize:12, marginBottom:32 }}>
              Confirmation sent to <strong style={{ color:C.navy }}>{info.email}</strong>
            </p>
            <button
              onClick={() => { setStep(1); setNat(null); setCatKey(null); setInfo({ name:"",email:"",phone:"" }); setFiles({}); setOptIn({}); setStatus(null); }}
              style={S.btn}
            >
              Submit Another Application
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

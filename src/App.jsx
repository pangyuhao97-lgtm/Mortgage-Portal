import { useState, useRef, useEffect } from "react";

const C = {
  navy:"#0C1E3A", gold:"#C59B45", goldLt:"#F0E4C4", cream:"#F8F5EF",
  white:"#FFFFFF", border:"#E3DDD4", muted:"#8A847C", green:"#2E7D5A",
  greenLt:"#EAF6F0", red:"#C0392B", redLt:"#FDF0EF", orange:"#D97706", orangeLt:"#FEF3C7",
};

const CATS = {
  MY_MALAYSIA: {
    title:"Working in Malaysia", full:"Malaysian — Working in Malaysia",
    docs:[
      { id:"myic",       label:"MyIC Copy",                                hint:"Front & back of your Malaysian Identity Card",                                               req:true  },
      { id:"emp_letter", label:"Latest Employment Verification Letter",    hint:null,                                                                                          req:true  },
      { id:"payslip",    label:"Latest 3 Months Payslip",                  hint:"⚠ Upload 6 months if you have variable income (incentives, commissions, allowances)",         req:true  },
      { id:"bank_stmt",  label:"Bank Statements (Latest)",                 hint:"Must clearly show salary bank-in credits",                                                    req:true  },
      { id:"epf",        label:"Latest EPF Breakdown",                     hint:"Full breakdown version downloaded from EPF portal",                                           req:true  },
      { id:"borang_be",  label:"Borang BE 2023 + Tax Payment Slip",        hint:null,                                                                                          req:true  },
      { id:"savings",    label:"Own Savings Backup",                       hint:"e.g. Savings accounts, Fixed Deposits, Unit Trusts",                                          req:false },
    ],
  },
  MY_SG_WORK: {
    title:"Working in Singapore", full:"Malaysian — Working in Singapore",
    docs:[
      { id:"myic",        label:"MY IC Copy",                              hint:"Front & back of your Malaysian Identity Card",                                               req:true  },
      { id:"work_permit", label:"Work Permit Copy + Latest Scan",          hint:"Employment Pass / S Pass / Work Permit (latest renewal)",                                    req:true  },
      { id:"cbs",         label:"Latest CBS Report",                       hint:"Credit Bureau Singapore report",                                                             req:true  },
      { id:"emp_letter",  label:"Latest Employment Verification Letter",   hint:null,                                                                                          req:true  },
      { id:"payslip",     label:"Latest 3 Months Payslip",                 hint:"⚠ Upload 6 months if variable income (incentives, allowances)",                              req:true  },
      { id:"bank_stmt",   label:"Latest Bank Statements",                  hint:"Must show salary bank-in matching payslip amount",                                           req:true  },
      { id:"noa_iras",    label:"NOA Latest 2 Years + IRAS Payment History",hint:null,                                                                                         req:true  },
      { id:"savings",     label:"Own Savings",                             hint:"e.g. Savings in MY, Fixed Deposits, Unit Trusts",                                            req:false },
    ],
  },
  MY_PR_SG: {
    title:"PR in Singapore", full:"Malaysian — PR in Singapore",
    docs:[
      { id:"myic",       label:"MY IC Copy",                               hint:null,                                                                                          req:true  },
      { id:"pric",       label:"PRIC (Permanent Resident IC)",             hint:"Singapore Permanent Resident Identity Card",                                                  req:true  },
      { id:"cbs",        label:"Latest CBS Report",                        hint:"Credit Bureau Singapore report",                                                              req:true  },
      { id:"emp_letter", label:"Latest Employment Verification Letter",    hint:null,                                                                                          req:true  },
      { id:"payslip",    label:"Latest 3 Months Payslip",                  hint:"⚠ Upload 6 months if variable income",                                                       req:true  },
      { id:"bank_stmt",  label:"Latest Bank Statements",                   hint:"Must show salary bank-in",                                                                   req:true  },
      { id:"cpf",        label:"Latest CPF Monthly Breakdown",             hint:"Full monthly breakdown version",                                                              req:true  },
      { id:"noa_iras",   label:"NOA Latest 2 Years + IRAS Payment History",hint:null,                                                                                          req:true  },
      { id:"savings",    label:"Own Savings",                              hint:"e.g. Savings in MY, Fixed Deposits, Unit Trusts",                                            req:false },
    ],
  },
  MY_BUSINESS: {
    title:"Own Business in Malaysia", full:"Malaysian — Business Owner (Malaysia)",
    docs:[
      { id:"myic",         label:"MyIC Copy",                              hint:"Front & back of your Malaysian Identity Card",                                               req:true  },
      { id:"ssm",          label:"Latest SSM Full Pages",                  hint:"All pages of the SSM registration document",                                                  req:true  },
      { id:"company_bank", label:"Company Bank Statement (6 Months)",      hint:null,                                                                                          req:true  },
      { id:"borang_b",     label:"Borang B 2024 & 2023 + Tax Payment Receipt",hint:null,                                                                                       req:true  },
      { id:"savings",      label:"Own Savings",                            hint:"e.g. Savings accounts, Fixed Deposits, Unit Trusts",                                          req:false },
    ],
  },
  SG_EMPLOYED: {
    title:"Working / Employed", full:"Singaporean — Employed",
    docs:[
      { id:"sgic",       label:"SGIC Copy",                                hint:"Front & back of your Singapore IC",                                                           req:true  },
      { id:"passport",   label:"Latest Passport + Previous Passport Copy", hint:"Current and most recent previous passport",                                                   req:true  },
      { id:"cbs",        label:"Latest CBS Report",                        hint:"Credit Bureau Singapore report",                                                              req:true  },
      { id:"emp_letter", label:"Latest Employment Verification Letter",    hint:null,                                                                                          req:true  },
      { id:"payslip",    label:"Latest 3 Months Payslip",                  hint:"⚠ Upload 6 months if variable income (incentives, commissions)",                             req:true  },
      { id:"bank_stmt",  label:"Bank Statements (Latest)",                 hint:"Must show salary bank-in credits",                                                            req:true  },
      { id:"cpf",        label:"Latest CPF Monthly Breakdown",             hint:"Full monthly breakdown version",                                                              req:true  },
      { id:"noa",        label:"Last 2 Years NOA + Tax Payment History",   hint:null,                                                                                          req:true  },
      { id:"savings",    label:"Own Savings Backup",                       hint:"e.g. Savings, Fixed Deposits, Unit Trusts",                                                   req:false },
    ],
  },
  SG_BUSINESS: {
    title:"Doing Business", full:"Singaporean — Business Owner",
    docs:[
      { id:"myic",          label:"MyIC",                                  hint:"Malaysian IC copy",                                                                           req:true  },
      { id:"sg_pric",       label:"SG PRIC",                               hint:"Singapore Permanent Resident IC",                                                             req:true  },
      { id:"cbs",           label:"Latest CBS Report",                     hint:"Credit Bureau Singapore report",                                                              req:true  },
      { id:"acra",          label:"Latest ACRA Search",                    hint:"Business profile from ACRA BizFile",                                                          req:true  },
      { id:"company_bank",  label:"Company Bank Statement (Latest 6 Months)",hint:null,                                                                                        req:true  },
      { id:"audited_report",label:"Latest 2 Years Audited Report",         hint:null,                                                                                          req:true  },
      { id:"noa",           label:"NOA Latest 2 Years + Tax Payment History",hint:null,                                                                                        req:true  },
      { id:"savings",       label:"Own Savings Backup",                    hint:"Fixed Deposits, Unit Trusts — MY & SG both accepted",                                         req:false },
      { id:"biz_pics",      label:"Business Photos",                       hint:"Business signboard; Office reception & working area; Office front view, same-row left & right, opposite view", req:false },
    ],
  },
};

// ── Helpers ───────────────────────────────────────────────────────────────────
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
  return ({ pdf:"application/pdf", jpg:"image/jpeg", jpeg:"image/jpeg", png:"image/png", webp:"image/webp" }[ext] || "application/octet-stream");
}

// ── Generate HLB form HTML (for Drive upload) ─────────────────────────────────
function buildHLBFormHTML(data, clientInfo, catFull) {
  const pa = data.principalApplicant || {};
  const em = data.employment         || {};
  const fi = data.financialInfo      || {};
  const date = new Date().toLocaleDateString("en-GB");

  const field = (label, value, wide = false) => `
    <div class="field${wide?" wide":""}">
      <div class="field-label">${label}</div>
      <div class="field-value${value?"":" empty"}">${value || "—"}</div>
    </div>`;

  const section = (title, fields) => `
    <div class="section">
      <div class="section-title">${title}</div>
      <div class="grid">${fields}</div>
    </div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>HLB Loan Application — ${pa.fullName || clientInfo.name}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Arial, sans-serif; font-size: 12px; color: #0C1E3A; padding: 28px; background: #fff; }
  .header { text-align: center; border-bottom: 3px solid #C59B45; padding-bottom: 16px; margin-bottom: 24px; }
  .header h1 { font-size: 20px; font-weight: 700; }
  .header h2 { font-size: 13px; font-weight: 600; color: #444; margin-top: 4px; }
  .meta { display: inline-block; background: #F0E4C4; border: 1px solid #C59B4555; border-radius: 4px; padding: 4px 12px; font-size: 11px; margin-top: 8px; color: #7A6030; }
  .section { margin-bottom: 24px; }
  .section-title { background: #0C1E3A; color: white; padding: 8px 14px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; border-radius: 6px 6px 0 0; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0; border: 1px solid #E3DDD4; border-top: none; border-radius: 0 0 6px 6px; padding: 14px; gap: 8px 20px; }
  .field { }
  .wide { grid-column: span 2; }
  .field-label { font-size: 9px; font-weight: 700; color: #8A847C; text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 3px; }
  .field-value { border: 1px solid #C59B45; border-radius: 4px; padding: 6px 10px; font-size: 11px; min-height: 28px; background: #fff; }
  .empty { border-color: #E3DDD4; color: #aaa; font-style: italic; }
  .notice { background: #FEF3C7; border: 1px solid #D97706; border-radius: 6px; padding: 12px 16px; font-size: 11px; color: #92400E; margin-top: 24px; }
  .confidence { display: inline-block; padding: 3px 10px; border-radius: 12px; font-size: 10px; font-weight: 700; text-transform: uppercase; margin-bottom: 16px; }
  .high { background: #EAF6F0; color: #2E7D5A; }
  .medium { background: #FEF3C7; color: #D97706; }
  .low { background: #FDF0EF; color: #C0392B; }
  @media print { body { padding: 16px; } }
</style>
</head>
<body>
  <div class="header">
    <h1>Hong Leong Bank Berhad</h1>
    <h2>Property Loan / Financing Application Form — Pre-filled by AI</h2>
    <div class="meta">
      ${clientInfo.name} &nbsp;·&nbsp; ${catFull} &nbsp;·&nbsp; Generated ${date}
    </div>
  </div>

  <div>
    <span class="confidence ${data.confidence||"medium"}">AI Confidence: ${data.confidence||"medium"}</span>
    ${data.missingFields?.length ? `<p style="font-size:11px;color:#8A847C;margin-bottom:12px;">Fields not found in documents: ${data.missingFields.join(", ")}</p>` : ""}
  </div>

  ${section("Section E — Principal Applicant: Personal Details", `
    ${field("Full Name (as per NRIC/Passport)", pa.fullName, true)}
    ${field("New NRIC No.", pa.nricNo)}
    ${field("Old NRIC No.", pa.oldNricNo)}
    ${field("Passport No.", pa.passportNo)}
    ${field("Date of Birth (DD/MM/YY)", pa.dateOfBirth)}
    ${field("Gender", pa.gender)}
    ${field("Race", pa.race)}
    ${field("Marital Status", pa.maritalStatus)}
    ${field("No. of Dependants", pa.noOfDependants)}
    ${field("Citizenship", pa.citizenship)}
    ${field("Residency Status", pa.residencyStatus)}
    ${field("Mobile Phone No.", pa.mobilePhone || clientInfo.phone)}
    ${field("Home Tel. No.", pa.homePhone)}
    ${field("Correspondence Email", pa.email || clientInfo.email)}
    ${field("Home Address", pa.homeAddress, true)}
    ${field("City", pa.homeCity)}
    ${field("Postcode", pa.homePostcode)}
    ${field("State", pa.homeState)}
    ${field("Country", pa.homeCountry || "Malaysia")}
    ${field("Years at Address", pa.yearsAtAddress)}
  `)}

  ${section("Section E (Cont.) — Employment Details", `
    ${field("Employment Type", em.employmentType)}
    ${field("Employer Name", em.employerName)}
    ${field("Occupation / Designation", em.occupation)}
    ${field("Nature of Business", em.natureOfBusiness)}
    ${field("Employer Address", em.employerAddress, true)}
    ${field("Employer City", em.employerCity)}
    ${field("Employer Postcode", em.employerPostcode)}
    ${field("Employer State", em.employerState)}
    ${field("Office Tel. No.", em.officePhone)}
    ${field("Length of Service (Years)", em.lengthOfServiceYears)}
    ${field("Length of Service (Months)", em.lengthOfServiceMonths)}
    ${field("Monthly Income (RM)", em.monthlyIncome)}
    ${em.companyEstablishmentDate ? field("Company Establishment Date", em.companyEstablishmentDate) : ""}
  `)}

  ${section("Financial Information", `
    ${fi.epfAmount ? field("EPF Balance (RM)", fi.epfAmount) : ""}
    ${fi.cpfAmount ? field("CPF Balance", fi.cpfAmount) : ""}
    ${field("Annual Income (RM)", fi.annualIncome)}
    ${field("Tax Reference No.", fi.taxRefNo)}
  `)}

  ${section("Section A — Loan Requirement (To be completed by agent)", `
    ${field("Loan Amount (RM)", "")}
    ${field("Tenure (Months)", "")}
    ${field("Purpose of Financing", "")}
    ${field("Facility Type", "")}
    ${field("Insurance Type", "")}
  `)}

  ${section("Section B — Property Details (To be completed by agent)", `
    ${field("Property Address", "", true)}
    ${field("Purchase Price (RM)", "")}
    ${field("Property Type", "")}
    ${field("Land Tenure", "")}
    ${field("Title No.", "")}
    ${field("Built-up Area (Sq Ft)", "")}
  `)}

  <div class="notice">
    ⚠️ <strong>Important:</strong> This form was pre-filled by AI from uploaded documents.
    Always verify all data against original documents before submission.
    Sections A (Loan) and B (Property) must be completed by the mortgage agent.
    ${data.notes ? `<br><br>AI Notes: ${data.notes}` : ""}
  </div>
</body>
</html>`;
}

// ── Full pipeline: upload docs + extract + generate form + upload form ─────────
async function runFullPipeline(clientInfo, catKey, files, optIn, onProg) {
  const cat      = CATS[catKey];
  const date     = new Date().toLocaleDateString("en-GB").replace(/\//g, "-");
  const folderName = `${clientInfo.name} — ${cat.full} — ${date}`;

  // PHASE 1: Create folder
  onProg({ phase:"folder", msg:"Creating your folder in Google Drive…", pct:5 });
  const folderRes = await fetch("/api/create-folder", {
    method:"POST", headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ folderName }),
  });
  const { folderId, error:folderErr } = await folderRes.json();
  if (folderErr || !folderId) throw new Error(folderErr || "Failed to create Drive folder");

  // PHASE 2: Upload documents
  const todo = [];
  for (const doc of cat.docs) {
    if ((doc.req || optIn[doc.id]) && files[doc.id]?.length) {
      for (const f of files[doc.id]) todo.push({ f, label:doc.label, docId:doc.id });
    }
  }

  // Store b64 data for extraction later
  const docsForExtraction = [];

  for (let i = 0; i < todo.length; i++) {
    const { f, label } = todo[i];
    onProg({ phase:"upload", msg:`Uploading document ${i+1} of ${todo.length}: ${f.name}`, pct:10 + Math.round((i / todo.length) * 55), cur:i+1, tot:todo.length });
    const b64  = await toB64(f);
    const mime = f.type || getMime(f.name);

    const upRes  = await fetch("/api/upload-file", {
      method:"POST", headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ folderId, fileName:`[${label}] ${f.name}`, mimeType:mime, fileData:b64 }),
    });
    const upJson = await upRes.json();
    if (upJson.error || !upRes.ok) throw new Error(`Failed to upload "${f.name}": ${upJson.error || upRes.status}`);

    // Keep first file of each doc type for extraction
    if (!docsForExtraction.find(d => d.docType === label)) {
      docsForExtraction.push({ docType:label, mimeType:mime, fileData:b64 });
    }
  }

  // PHASE 3: Extract form data with AI
  onProg({ phase:"extract", msg:"Extracting information with AI…", pct:70 });
  let formData = null;
  try {
    const extractRes = await fetch("/api/process-documents", {
      method:"POST", headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ mode:"extract", allDocs:docsForExtraction }),
    });
    formData = await extractRes.json();
  } catch (e) {
    console.warn("Extraction failed:", e.message);
  }

  // PHASE 4: Generate and upload HLB form
  if (formData && !formData.error) {
    onProg({ phase:"form", msg:"Generating pre-filled HLB application form…", pct:85 });
    const htmlContent = buildHLBFormHTML(formData, clientInfo, cat.full);
    const htmlB64     = btoa(unescape(encodeURIComponent(htmlContent)));

    onProg({ phase:"form", msg:"Uploading HLB form to Google Drive…", pct:92 });
    await fetch("/api/upload-file", {
      method:"POST", headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({
        folderId,
        fileName: `[HLB Pre-filled Form] ${clientInfo.name} — ${date}.html`,
        mimeType: "text/html",
        fileData: htmlB64,
      }),
    });
  }

  onProg({ phase:"done", pct:100, folder:folderName, hasForm:!!formData && !formData?.error });
}

// ── Document validation ───────────────────────────────────────────────────────
async function validateDocument(file, docLabel) {
  const b64  = await toB64(file);
  const mime = file.type || getMime(file.name);
  const res  = await fetch("/api/process-documents", {
    method:"POST", headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ mode:"validate", docType:docLabel, fileName:file.name, mimeType:mime, fileData:b64 }),
  });
  return res.json();
}

// ── FileDropZone with validation ──────────────────────────────────────────────
function FileDropZone({ doc, docFiles, onAdd, onRemove, validationState }) {
  const inputRef = useRef();
  const [hover, setHover] = useState(false);
  const filled = docFiles.length > 0;
  const vState = validationState || {};

  const handleDrop = (e) => {
    e.preventDefault(); setHover(false);
    const fs = Array.from(e.dataTransfer.files);
    if (fs.length) onAdd(doc.id, fs, doc.label);
  };

  const borderColor = () => {
    if (hover) return C.gold;
    if (vState.status === "invalid") return C.red;
    if (vState.status === "warning") return C.orange;
    if (vState.status === "valid" || filled) return C.green;
    return C.border;
  };
  const bg = () => {
    if (hover) return `${C.gold}08`;
    if (vState.status === "invalid") return C.redLt;
    if (vState.status === "warning") return C.orangeLt;
    if (vState.status === "valid" || filled) return C.greenLt;
    return "#FAFAF6";
  };
  const icon = () => {
    if (vState.status === "validating") return "⏳";
    if (vState.status === "invalid")    return "❌";
    if (vState.status === "warning")    return "⚠️";
    if (vState.status === "valid" || filled) return "✅";
    return "📎";
  };

  return (
    <div style={{ marginBottom:22 }}>
      <div style={{ display:"flex", alignItems:"flex-start", gap:8, marginBottom:6 }}>
        <div style={{ flex:1 }}>
          <span style={{ fontWeight:600, fontSize:14, color:C.navy }}>{doc.label}</span>{" "}
          <span style={{ display:"inline-block", fontSize:10, fontWeight:700, padding:"2px 7px", borderRadius:20, letterSpacing:"0.06em", textTransform:"uppercase", background:doc.req?`${C.navy}12`:`${C.gold}22`, color:doc.req?C.navy:"#8B6A1A" }}>
            {doc.req?"Required":"Optional"}
          </span>
        </div>
      </div>
      {doc.hint && <p style={{ fontSize:12, color:C.muted, margin:"0 0 8px", lineHeight:1.55 }}>{doc.hint}</p>}

      <div onDrop={handleDrop} onDragOver={e=>{ e.preventDefault(); setHover(true); }} onDragLeave={()=>setHover(false)}
        onClick={()=>inputRef.current?.click()}
        style={{ border:`2px dashed ${borderColor()}`, borderRadius:10, padding:"18px 16px", textAlign:"center", cursor:"pointer", background:bg(), transition:"all .2s" }}>
        <input ref={inputRef} type="file" multiple style={{ display:"none" }}
          onChange={e=>{ onAdd(doc.id, Array.from(e.target.files), doc.label); e.target.value=""; }} />
        <div style={{ fontSize:22, marginBottom:5 }}>{icon()}</div>
        <div style={{ fontSize:13, color:filled?C.green:C.muted, fontWeight:filled?500:400 }}>
          {filled ? `${docFiles.length} file${docFiles.length>1?"s":""} selected` : "Drop files here or click to browse"}
        </div>
        <div style={{ fontSize:11, color:"#C0BAB2", marginTop:3 }}>PDF, JPG, PNG supported · Multiple files allowed</div>
      </div>

      {vState.status==="validating" && (
        <div style={{ marginTop:6, fontSize:12, color:C.muted, display:"flex", alignItems:"center", gap:6 }}>⏳ Checking document with AI…</div>
      )}
      {vState.status==="invalid" && (
        <div style={{ marginTop:6, fontSize:12, color:C.red, background:C.redLt, padding:"8px 12px", borderRadius:6, border:`1px solid ${C.red}33` }}>
          ❌ <strong>Wrong document:</strong> {vState.reason}
        </div>
      )}
      {vState.status==="warning" && (
        <div style={{ marginTop:6, fontSize:12, color:C.orange, background:C.orangeLt, padding:"8px 12px", borderRadius:6, border:`1px solid ${C.orange}44` }}>
          ⚠️ <strong>Accepted with note:</strong> {vState.warning || vState.reason}
        </div>
      )}
      {vState.status==="valid" && vState.reason && (
        <div style={{ marginTop:6, fontSize:12, color:C.green, background:C.greenLt, padding:"8px 12px", borderRadius:6 }}>
          ✅ {vState.reason}
        </div>
      )}

      {filled && (
        <div style={{ marginTop:8, display:"flex", flexDirection:"column", gap:4 }}>
          {docFiles.map((f,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:8, padding:"6px 10px", background:"#F3F1ED", borderRadius:7, fontSize:12 }}>
              <span style={{ fontSize:14 }}>📄</span>
              <span style={{ flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", color:C.navy }}>{f.name}</span>
              <span style={{ color:C.muted, flexShrink:0 }}>{(f.size/1024).toFixed(0)} KB</span>
              <button onClick={e=>{ e.stopPropagation(); onRemove(doc.id,i); }} style={{ border:"none", background:"none", cursor:"pointer", color:C.red, fontSize:16, padding:"0 2px", lineHeight:1 }}>×</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [step,       setStep]       = useState(1);
  const [nat,        setNat]        = useState(null);
  const [catKey,     setCatKey]     = useState(null);
  const [info,       setInfo]       = useState({ name:"", email:"", phone:"" });
  const [infoErr,    setInfoErr]    = useState({});
  const [files,      setFiles]      = useState({});
  const [optIn,      setOptIn]      = useState({});
  const [validation, setValidation] = useState({});
  const [status,     setStatus]     = useState(null);
  const [busy,       setBusy]       = useState(false);

  const cat     = catKey ? CATS[catKey] : null;
  const reqDocs = cat?.docs.filter(d=>d.req)  || [];
  const optDocs = cat?.docs.filter(d=>!d.req) || [];
  const hasInvalid = Object.values(validation).some(v=>v.status==="invalid");
  const allReady   = reqDocs.every(d=>(files[d.id]||[]).length>0) && !hasInvalid;

  useEffect(() => {
    const el = document.createElement("link");
    el.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap";
    el.rel  = "stylesheet";
    document.head.appendChild(el);
    return () => { if (document.head.contains(el)) document.head.removeChild(el); };
  }, []);

  const addFiles = async (docId, newF, docLabel) => {
    setFiles(p => ({ ...p, [docId]: [...(p[docId]||[]), ...newF] }));
    if (newF[0] && docLabel) {
      setValidation(p => ({ ...p, [docId]: { status:"validating" } }));
      try {
        const result = await validateDocument(newF[0], docLabel);
        let status = "valid";
        if (!result.valid) status = "invalid";
        else if (result.warning) status = "warning";
        setValidation(p => ({ ...p, [docId]: { status, reason:result.reason, warning:result.warning } }));
      } catch {
        setValidation(p => ({ ...p, [docId]: { status:"valid" } }));
      }
    }
  };

  const removeFile = (docId, idx) => {
    setFiles(p => ({ ...p, [docId]: p[docId].filter((_,i)=>i!==idx) }));
    if ((files[docId]||[]).length <= 1) setValidation(p => ({ ...p, [docId]: {} }));
  };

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
      await runFullPipeline(info, catKey, files, optIn, setStatus);
    } catch (e) {
      setStatus({ phase:"error", msg:e.message });
    }
    setBusy(false);
  };

  // ── Styles ──────────────────────────────────────────────────────────────────
  const S = {
    page:    { minHeight:"100vh", background:C.cream, fontFamily:'"DM Sans",system-ui,sans-serif', color:C.navy },
    header:  { background:C.navy, padding:"0 40px", height:64, display:"flex", alignItems:"center", gap:16, boxShadow:"0 2px 12px #0004" },
    logo:    { fontFamily:'"Cormorant Garamond",Georgia,serif', color:C.gold, fontSize:22, fontWeight:600, letterSpacing:"0.03em" },
    tagline: { color:"rgba(255,255,255,0.4)", fontSize:11, letterSpacing:"0.1em", textTransform:"uppercase" },
    main:    { maxWidth:740, margin:"0 auto", padding:"44px 24px 100px" },
    h1:      { fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:"2.1rem", fontWeight:600, lineHeight:1.15, marginBottom:8 },
    h2:      { fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:"1.4rem", fontWeight:600, marginBottom:4 },
    gray:    { color:C.muted, fontSize:14, lineHeight:1.65, marginBottom:28 },
    card:    { background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:"28px 28px 10px" },
    btn:     { background:C.gold, color:C.white, border:"none", borderRadius:9, padding:"13px 30px", fontSize:14, fontWeight:600, cursor:"pointer", letterSpacing:"0.04em", transition:"all .18s", boxShadow:`0 4px 14px ${C.gold}44` },
    btnOff:  { background:"#D4CEC6", boxShadow:"none", cursor:"not-allowed" },
    btnGhost:{ background:"transparent", color:C.muted, border:`1px solid ${C.border}`, borderRadius:8, padding:"10px 20px", fontSize:13, cursor:"pointer" },
    input:   { width:"100%", border:`1px solid ${C.border}`, borderRadius:8, padding:"11px 14px", fontSize:14, color:C.navy, background:C.white, outline:"none", boxSizing:"border-box" },
    label:   { display:"block", fontSize:11, fontWeight:600, color:C.navy, marginBottom:6, letterSpacing:"0.08em", textTransform:"uppercase" },
    err:     { color:C.red, fontSize:12, marginTop:4 },
    divider: { height:1, background:C.border, margin:"28px 0" },
  };

  const STEP_LABELS = ["Nationality","Your Profile","Your Details","Documents"];
  const Header = () => (
    <header style={S.header}>
      <div style={{ width:36, height:36, background:C.gold, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🏠</div>
      <div><div style={S.logo}>MortgagePro</div><div style={S.tagline}>Secure Document Portal</div></div>
    </header>
  );
  const StepBar = () => (
    <div style={{ display:"flex", alignItems:"center", marginBottom:40 }}>
      {STEP_LABELS.map((name,i) => {
        const s=i+1, active=step===s, done=step>s;
        return (
          <div key={s} style={{ display:"flex", alignItems:"center" }}>
            <div style={{ display:"flex", alignItems:"center", gap:7 }}>
              <div style={{ width:28, height:28, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, background:done?C.gold:active?C.navy:"#E2DDD7", color:done||active?C.white:C.muted }}>
                {done?"✓":s}
              </div>
              {(active||done)&&<span style={{ fontSize:12, fontWeight:active?600:400, color:done?C.gold:C.navy, whiteSpace:"nowrap" }}>{name}</span>}
            </div>
            {s<4&&<div style={{ width:28, height:1, background:done?C.gold:C.border, margin:"0 8px" }} />}
          </div>
        );
      })}
    </div>
  );

  // STEP 1
  if (step===1) return (
    <div style={S.page}>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
      <Header />
      <div style={{ ...S.main, animation:"fadeUp .4s ease both" }}>
        <StepBar />
        <h1 style={S.h1}>Welcome to the Document Portal</h1>
        <p style={S.gray}>Please select your nationality so we can guide you through the correct document checklist for your mortgage application.</p>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          {[{key:"MY",flag:"🇲🇾",title:"Malaysian",sub:"Citizen of Malaysia"},{key:"SG",flag:"🇸🇬",title:"Singaporean",sub:"Citizen of Singapore"}].map(({key,flag,title,sub})=>(
            <div key={key} onClick={()=>{ setNat(key); setCatKey(null); setStep(2); }}
              style={{ ...S.card, cursor:"pointer", textAlign:"center", padding:"44px 24px", transition:"all .2s" }}
              onMouseEnter={e=>{ e.currentTarget.style.borderColor=C.gold; e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow=`0 12px 30px ${C.gold}22`; }}
              onMouseLeave={e=>{ e.currentTarget.style.borderColor=C.border; e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=""; }}>
              <div style={{ fontSize:52, marginBottom:14 }}>{flag}</div>
              <div style={{ fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:"1.3rem", fontWeight:600, marginBottom:4 }}>{title}</div>
              <div style={{ color:C.muted, fontSize:13 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // STEP 2
  const catOptions = nat==="MY" ? ["MY_MALAYSIA","MY_SG_WORK","MY_PR_SG","MY_BUSINESS"] : ["SG_EMPLOYED","SG_BUSINESS"];
  if (step===2) return (
    <div style={S.page}>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
      <Header />
      <div style={{ ...S.main, animation:"fadeUp .4s ease both" }}>
        <StepBar />
        <button onClick={()=>setStep(1)} style={{ ...S.btnGhost, marginBottom:28 }}>← Back</button>
        <h1 style={S.h1}>Your Employment Profile</h1>
        <p style={S.gray}>Select the option that best describes your current situation.</p>
        <div style={{ display:"grid", gap:10 }}>
          {catOptions.map(key=>{
            const c=CATS[key], sel=catKey===key;
            return (
              <div key={key} onClick={()=>setCatKey(key)}
                style={{ background:C.white, border:`${sel?2:1}px solid ${sel?C.gold:C.border}`, borderRadius:10, padding:"18px 22px", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"space-between", transition:"all .18s", boxShadow:sel?`0 0 0 3px ${C.gold}28`:"none" }}
                onMouseEnter={e=>{ if(!sel) e.currentTarget.style.borderColor=`${C.gold}77`; }}
                onMouseLeave={e=>{ if(!sel) e.currentTarget.style.borderColor=C.border; }}>
                <div>
                  <div style={{ fontWeight:600, fontSize:15, marginBottom:2 }}>{c.title}</div>
                  <div style={{ color:C.muted, fontSize:12 }}>{c.docs.filter(d=>d.req).length} required · {c.docs.filter(d=>!d.req).length} optional</div>
                </div>
                <div style={{ width:20, height:20, borderRadius:"50%", flexShrink:0, border:`2px solid ${sel?C.gold:C.border}`, background:sel?C.gold:C.white, display:"flex", alignItems:"center", justifyContent:"center", color:C.white, fontSize:12, fontWeight:700 }}>{sel&&"✓"}</div>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop:28 }}>
          <button onClick={()=>catKey&&setStep(3)} style={{ ...S.btn, ...(!catKey?S.btnOff:{}) }}>Continue →</button>
        </div>
      </div>
    </div>
  );

  // STEP 3
  if (step===3) return (
    <div style={S.page}>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
      <Header />
      <div style={{ ...S.main, animation:"fadeUp .4s ease both" }}>
        <StepBar />
        <button onClick={()=>setStep(2)} style={{ ...S.btnGhost, marginBottom:28 }}>← Back</button>
        <h1 style={S.h1}>Your Details</h1>
        <p style={S.gray}>Please provide your contact information so we can match your documents to your application file.</p>
        <div style={{ ...S.card, padding:"32px", display:"grid", gap:22 }}>
          {[{key:"name",label:"Full Name",type:"text",ph:"As per NRIC / Passport"},{key:"email",label:"Email Address",type:"email",ph:"your@email.com"},{key:"phone",label:"Phone Number",type:"tel",ph:"+60 or +65 ..."}].map(({key,label,type,ph})=>(
            <div key={key}>
              <label style={S.label}>{label} <span style={{ color:C.red }}>*</span></label>
              <input type={type} placeholder={ph} value={info[key]}
                onChange={e=>{ setInfo(p=>({...p,[key]:e.target.value})); setInfoErr(p=>({...p,[key]:undefined})); }}
                style={{ ...S.input, borderColor:infoErr[key]?C.red:C.border }}
                onFocus={e=>e.target.style.borderColor=C.gold}
                onBlur={e=>e.target.style.borderColor=infoErr[key]?C.red:C.border} />
              {infoErr[key]&&<div style={S.err}>{infoErr[key]}</div>}
            </div>
          ))}
        </div>
        <div style={{ marginTop:24 }}><button onClick={()=>{ if(validateInfo()) setStep(4); }} style={S.btn}>Continue →</button></div>
      </div>
    </div>
  );

  // STEP 4
  if (step===4) return (
    <div style={S.page}>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
      <Header />
      <div style={{ ...S.main, animation:"fadeUp .4s ease both" }}>
        <StepBar />
        <button onClick={()=>setStep(3)} style={{ ...S.btnGhost, marginBottom:28 }}>← Back</button>

        <div style={{ background:C.goldLt, border:`1px solid ${C.gold}55`, borderRadius:10, padding:"14px 20px", marginBottom:32, display:"flex", gap:12, alignItems:"flex-start" }}>
          <span style={{ fontSize:20 }}>📋</span>
          <div>
            <div style={{ fontWeight:600, fontSize:13, color:C.navy, marginBottom:2 }}>{cat.full}</div>
            <div style={{ fontSize:12, color:"#7A6030" }}>{info.name} · {info.email} · {info.phone}</div>
          </div>
        </div>

        <div style={{ background:"#EFF6FF", border:"1px solid #BFDBFE", borderRadius:10, padding:"12px 18px", marginBottom:24, fontSize:12, color:"#1E40AF" }}>
          🤖 <strong>AI-powered submission</strong> — Documents are checked automatically, and a pre-filled HLB application form will be generated and saved to your agent's Google Drive.
        </div>

        <h2 style={S.h2}>Required Documents</h2>
        <p style={{ ...S.gray, marginBottom:16 }}>All {reqDocs.length} documents below must be uploaded before you can submit.</p>
        <div style={S.card}>
          {reqDocs.map(doc=>(
            <FileDropZone key={doc.id} doc={doc} docFiles={files[doc.id]||[]} onAdd={addFiles} onRemove={removeFile} validationState={validation[doc.id]} />
          ))}
        </div>

        {optDocs.length>0&&(
          <>
            <div style={S.divider} />
            <h2 style={S.h2}>Optional Documents</h2>
            <p style={{ ...S.gray, marginBottom:16 }}>These are optional but may strengthen your application.</p>
            <div style={{ ...S.card, padding:"4px 28px 10px" }}>
              {optDocs.map(doc=>(
                <div key={doc.id}>
                  <div onClick={()=>setOptIn(p=>({...p,[doc.id]:!p[doc.id]}))}
                    style={{ display:"flex", alignItems:"center", gap:12, padding:"16px 0", borderBottom:optIn[doc.id]?"none":`1px solid ${C.border}`, cursor:"pointer" }}>
                    <div style={{ width:20, height:20, flexShrink:0, borderRadius:5, border:`2px solid ${optIn[doc.id]?C.gold:C.border}`, background:optIn[doc.id]?C.gold:C.white, display:"flex", alignItems:"center", justifyContent:"center", color:C.white, fontSize:12, fontWeight:700 }}>
                      {optIn[doc.id]&&"✓"}
                    </div>
                    <div style={{ flex:1 }}>
                      <span style={{ fontWeight:optIn[doc.id]?600:400, fontSize:14 }}>{doc.label}</span>
                      {doc.hint&&<p style={{ color:C.muted, fontSize:12, margin:"2px 0 0", lineHeight:1.5 }}>{doc.hint}</p>}
                    </div>
                    <span style={{ fontSize:10, fontWeight:700, padding:"2px 7px", borderRadius:20, letterSpacing:"0.06em", textTransform:"uppercase", background:`${C.gold}22`, color:"#8B6A1A", flexShrink:0 }}>Optional</span>
                  </div>
                  {optIn[doc.id]&&(
                    <div style={{ paddingTop:12, paddingBottom:4, borderBottom:`1px solid ${C.border}` }}>
                      <FileDropZone doc={doc} docFiles={files[doc.id]||[]} onAdd={addFiles} onRemove={removeFile} validationState={validation[doc.id]} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        <div style={{ marginTop:36, display:"flex", alignItems:"center", gap:14, flexWrap:"wrap" }}>
          <button onClick={handleSubmit} disabled={!allReady||busy} style={{ ...S.btn, ...(!allReady?S.btnOff:{}) }}>
            Submit!
          </button>
          {!allReady&&!hasInvalid&&(
            <span style={{ fontSize:13, color:C.muted }}>{reqDocs.filter(d=>!(files[d.id]||[]).length).length} required document(s) still missing</span>
          )}
          {hasInvalid&&(
            <span style={{ fontSize:13, color:C.red }}>⚠ Please fix invalid documents above before submitting</span>
          )}
        </div>
      </div>
    </div>
  );

  // STEP 5
  const done = status?.phase==="done";
  const err  = status?.phase==="error";

  const progressSteps = [
    { phase:"folder",  label:"Creating Drive folder",           icon:"📁" },
    { phase:"upload",  label:"Uploading your documents",         icon:"📤" },
    { phase:"extract", label:"Extracting information with AI",   icon:"🤖" },
    { phase:"form",    label:"Generating HLB application form",  icon:"📝" },
  ];

  return (
    <div style={S.page}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}} @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}`}</style>
      <Header />
      <div style={{ ...S.main, textAlign:"center", paddingTop:60 }}>
        {!done&&!err ? (
          <div style={{ animation:"fadeUp .5s ease both" }}>
            <div style={{ width:56, height:56, border:`4px solid ${C.gold}`, borderTopColor:"transparent", borderRadius:"50%", margin:"0 auto 32px", animation:"spin 0.9s linear infinite" }} />
            <h2 style={{ fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:"1.8rem", fontWeight:600, marginBottom:8 }}>Processing Your Submission</h2>
            <p style={{ color:C.muted, fontSize:13, marginBottom:32 }}>Please don't close this tab — this may take up to a minute.</p>

            {/* Step indicators */}
            <div style={{ maxWidth:400, margin:"0 auto 28px", textAlign:"left" }}>
              {progressSteps.map(s => {
                const phases = progressSteps.map(p=>p.phase);
                const currentIdx = phases.indexOf(status?.phase);
                const thisIdx    = phases.indexOf(s.phase);
                const isDone     = currentIdx > thisIdx;
                const isActive   = currentIdx === thisIdx;
                return (
                  <div key={s.phase} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 16px", marginBottom:6, borderRadius:8, background:isDone?C.greenLt:isActive?C.goldLt:C.white, border:`1px solid ${isDone?C.green:isActive?C.gold:C.border}`, transition:"all .4s" }}>
                    <span style={{ fontSize:18 }}>{isDone ? "✅" : isActive ? s.icon : "○"}</span>
                    <span style={{ fontSize:13, fontWeight:isActive?600:400, color:isDone?C.green:isActive?C.navy:C.muted, animation:isActive?"pulse 1.5s ease infinite":"none" }}>
                      {s.label}{isActive && status?.cur ? ` (${status.cur}/${status.tot})` : ""}
                    </span>
                  </div>
                );
              })}
            </div>

            {status?.tot && (
              <div style={{ maxWidth:380, margin:"0 auto" }}>
                <div style={{ height:6, background:C.border, borderRadius:3, overflow:"hidden" }}>
                  <div style={{ height:"100%", background:C.gold, borderRadius:3, width:`${status.pct}%`, transition:"width .5s ease" }} />
                </div>
                <div style={{ fontSize:11, color:C.muted, marginTop:6 }}>{status.pct}% complete</div>
              </div>
            )}
          </div>
        ) : err ? (
          <div style={{ animation:"fadeUp .4s ease both" }}>
            <div style={{ fontSize:56, marginBottom:16 }}>⚠️</div>
            <h2 style={{ fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:"1.5rem", fontWeight:600, color:C.red, marginBottom:8 }}>Upload Error</h2>
            <p style={{ color:C.muted, fontSize:13, marginBottom:28 }}>{status.msg}</p>
            <button onClick={()=>{ setStatus(null); setStep(4); }} style={S.btn}>← Try Again</button>
          </div>
        ) : (
          <div style={{ animation:"fadeUp .5s ease both" }}>
            <div style={{ fontSize:64, marginBottom:20 }}>✅</div>
            <h1 style={{ fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:"2.1rem", fontWeight:600, marginBottom:12 }}>Submission Complete!</h1>
            <p style={{ color:C.muted, fontSize:14, maxWidth:480, margin:"0 auto 20px", lineHeight:1.75 }}>
              Your documents have been uploaded and your pre-filled HLB application form has been saved. Your mortgage consultant will be in touch shortly.
            </p>

            <div style={{ display:"inline-flex", flexDirection:"column", alignItems:"flex-start", gap:8, padding:"14px 20px", background:C.goldLt, border:`1px solid ${C.gold}55`, borderRadius:10, fontSize:12, color:"#7A6030", margin:"0 auto 32px", textAlign:"left" }}>
              <div>📁 <strong>Folder:</strong> {status.folder}</div>
              <div>📄 <strong>Documents:</strong> Uploaded successfully</div>
              {status.hasForm && <div>✨ <strong>HLB Form:</strong> Pre-filled and saved to Drive</div>}
            </div>

            <br />
            <button onClick={()=>{ setStep(1); setNat(null); setCatKey(null); setInfo({name:"",email:"",phone:""}); setFiles({}); setOptIn({}); setStatus(null); setValidation({}); }} style={S.btn}>
              Submit Another Application
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

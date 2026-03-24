import { useState, useEffect } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
  :root {
    --navy:#0f2044; --navy-mid:#1a3460; --navy-light:#234480;
    --blue:#2563eb; --blue-light:#3b82f6; --blue-dim:rgba(37,99,235,0.1);
    --white:#fff; --off-white:#f8fafc; --surface:#f1f5f9;
    --border:#e2e8f0; --border-dark:#cbd5e1;
    --text-primary:#0f172a; --text-secondary:#475569; --text-muted:#94a3b8;
    --danger:#ef4444; --success:#22c55e; --warning:#f59e0b;
    --shadow:0 1px 3px rgba(0,0,0,0.08),0 1px 2px rgba(0,0,0,0.05);
    --shadow-hover:0 8px 25px rgba(15,32,68,0.13),0 3px 8px rgba(15,32,68,0.08);
  }
  body { font-family:'Inter',sans-serif; background:var(--off-white); color:var(--text-primary); min-height:100vh; }

  @keyframes fadeIn    { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
  @keyframes slideDown { from{transform:translateY(-100%);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes fadeInLeft{ from{transform:translateX(-14px);opacity:0} to{transform:translateX(0);opacity:1} }
  @keyframes popIn     { from{transform:scale(0.94);opacity:0} to{transform:scale(1);opacity:1} }
  @keyframes modalIn   { from{transform:scale(0.92) translateY(16px);opacity:0} to{transform:scale(1) translateY(0);opacity:1} }
  @keyframes carDrive  { 0%{transform:translateX(-110%)} 100%{transform:translateX(110vw)} }
  @keyframes carDriveR { 0%{transform:translateX(110vw) scaleX(-1)} 100%{transform:translateX(-110%) scaleX(-1)} }
  @keyframes roadMove  { 0%{background-position:0 0} 100%{background-position:-120px 0} }
  @keyframes pulse     { 0%,100%{opacity:.6} 50%{opacity:1} }
  @keyframes confetti  { 0%{transform:translateY(0) rotate(0deg);opacity:1} 100%{transform:translateY(-60px) rotate(360deg);opacity:0} }

  /* ── NAVBAR ── */
  .navbar {
    display:flex; justify-content:space-between; align-items:center;
    padding:0 40px; height:66px; background:var(--navy);
    position:sticky; top:0; z-index:300; animation:slideDown .4s ease;
    box-shadow:0 2px 12px rgba(15,32,68,.3);
  }
  .logo { display:flex; align-items:center; cursor:pointer; }
  .logo svg { height:40px; width:auto; }
  .nav-right { display:flex; align-items:center; gap:10px; }
  .nav-badge { font-size:12px; font-weight:500; color:rgba(255,255,255,.7); background:rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.15); padding:4px 14px; border-radius:20px; }
  .nav-btn { background:rgba(255,255,255,.12); color:#fff; border:1px solid rgba(255,255,255,.2); padding:7px 18px; border-radius:8px; font-family:'Inter',sans-serif; font-size:13px; font-weight:500; cursor:pointer; transition:all .2s; }
  .nav-btn:hover { background:rgba(255,255,255,.22); border-color:rgba(255,255,255,.4); transform:translateY(-1px); }
  .nav-btn.danger { color:#fca5a5; border-color:rgba(252,165,165,.3); }
  .nav-btn.danger:hover { background:rgba(239,68,68,.15); }

  /* ── BUTTONS (global hover effects) ── */
  .btn-primary { background:var(--blue); color:#fff; border:none; padding:12px 28px; border-radius:8px; font-family:'Inter',sans-serif; font-size:14px; font-weight:600; cursor:pointer; transition:all .2s; box-shadow:0 3px 10px rgba(37,99,235,.35); }
  .btn-primary:hover { background:#1d4ed8; transform:translateY(-2px); box-shadow:0 6px 18px rgba(37,99,235,.45); }
  .btn-primary:active { transform:translateY(0); }
  .btn-secondary { background:rgba(255,255,255,.1); color:#fff; border:1px solid rgba(255,255,255,.25); padding:12px 28px; border-radius:8px; font-family:'Inter',sans-serif; font-size:14px; font-weight:500; cursor:pointer; transition:all .2s; backdrop-filter:blur(4px); }
  .btn-secondary:hover { background:rgba(255,255,255,.18); border-color:rgba(255,255,255,.4); transform:translateY(-1px); }
  .btn-outline { background:#fff; color:var(--blue); border:1.5px solid var(--blue); padding:10px 22px; border-radius:8px; font-family:'Inter',sans-serif; font-size:13px; font-weight:600; cursor:pointer; transition:all .2s; }
  .btn-outline:hover { background:var(--blue); color:#fff; transform:translateY(-1px); box-shadow:0 4px 12px rgba(37,99,235,.3); }

  /* ── HERO ── */
  .hero { background:linear-gradient(135deg,var(--navy) 0%,var(--navy-mid) 55%,#1e3a70 100%); min-height:calc(100vh - 66px); display:flex; flex-direction:column; position:relative; overflow:hidden; }
  .hero-pattern { position:absolute; inset:0; pointer-events:none; background-image:radial-gradient(circle at 20% 50%,rgba(37,99,235,.15) 0%,transparent 50%),radial-gradient(circle at 80% 20%,rgba(59,130,246,.12) 0%,transparent 40%); }
  .hero-grid-bg { position:absolute; inset:0; pointer-events:none; background-image:linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px); background-size:50px 50px; }

  /* Background car images in hero */
  .hero-bg-cars { position:absolute; inset:0; pointer-events:none; overflow:hidden; }
  .hero-bg-car { position:absolute; object-fit:cover; opacity:0.07; border-radius:12px; filter:blur(1px) grayscale(30%); }
  .hero-bg-car-1 { width:420px; height:260px; bottom:8%; left:-2%; transform:rotate(-4deg); }
  .hero-bg-car-2 { width:380px; height:240px; bottom:10%; right:-1%; transform:rotate(4deg); }
  .hero-bg-car-3 { width:280px; height:180px; top:8%; left:3%; transform:rotate(-3deg); opacity:0.05; }
  .hero-bg-car-4 { width:260px; height:170px; top:6%; right:3%; transform:rotate(3deg); opacity:0.05; }

  .hero-content { position:relative; z-index:1; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:60px 24px 40px; flex:1; animation:fadeIn .7s ease; }
  .hero-badge { display:inline-flex; align-items:center; gap:6px; background:rgba(37,99,235,.2); border:1px solid rgba(59,130,246,.4); color:#93c5fd; font-size:12px; font-weight:500; letter-spacing:.5px; padding:6px 16px; border-radius:20px; margin-bottom:24px; }
  .hero h1 { font-family:'Plus Jakarta Sans',sans-serif; font-size:clamp(34px,5.5vw,66px); font-weight:800; line-height:1.1; color:#fff; margin-bottom:10px; letter-spacing:-1px; }
  .hero h1 span { color:#60a5fa; }
  .hero-sub { font-size:clamp(15px,1.8vw,19px); color:rgba(255,255,255,.65); max-width:560px; line-height:1.7; margin-bottom:40px; }
  .hero-btns { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; margin-bottom:52px; }
  .value-cards { display:flex; gap:18px; justify-content:center; flex-wrap:wrap; padding:0 24px 56px; position:relative; z-index:1; }
  .value-card { background:rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.12); border-radius:14px; padding:24px 20px; width:270px; backdrop-filter:blur(8px); transition:all .3s; animation:popIn .4s ease both; }
  .value-card:hover { background:rgba(255,255,255,.12); border-color:rgba(96,165,250,.5); transform:translateY(-4px); box-shadow:0 12px 30px rgba(0,0,0,.2); }
  .vc-icon { width:42px; height:42px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:20px; margin-bottom:14px; }
  .value-card h3 { font-size:16px; font-weight:700; color:#fff; margin-bottom:8px; }
  .value-card p { font-size:13px; color:rgba(255,255,255,.55); line-height:1.6; }
  .value-card ul { list-style:none; margin-top:10px; }
  .value-card ul li { font-size:12px; color:rgba(255,255,255,.5); padding:3px 0; display:flex; align-items:center; gap:6px; }
  .value-card ul li::before { content:'✓'; color:#60a5fa; font-weight:700; font-size:11px; }

  /* ── STATS BAR ── */
  .stats-bar { background:#fff; border-top:3px solid var(--blue); display:flex; justify-content:center; flex-wrap:wrap; }
  .stat-item { padding:26px 44px; text-align:center; border-right:1px solid var(--border); flex:1; min-width:130px; transition:background .2s; }
  .stat-item:hover { background:#f8fafc; }
  .stat-item:last-child { border-right:none; }
  .stat-num { font-family:'Plus Jakarta Sans',sans-serif; font-size:30px; font-weight:800; color:var(--navy); line-height:1; }
  .stat-lbl { font-size:11px; color:var(--text-secondary); margin-top:4px; font-weight:500; letter-spacing:.5px; text-transform:uppercase; }

  /* ── HOW IT WORKS ── */
  .section { padding:68px 40px; max-width:1100px; margin:0 auto; }
  .section-label { font-size:12px; font-weight:600; letter-spacing:2px; text-transform:uppercase; color:var(--blue); margin-bottom:10px; }
  .section-title { font-family:'Plus Jakarta Sans',sans-serif; font-size:clamp(24px,3vw,34px); font-weight:800; color:var(--navy); margin-bottom:10px; }
  .section-sub { font-size:15px; color:var(--text-secondary); max-width:500px; line-height:1.7; margin-bottom:44px; }
  .steps-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:20px; }
  .step-card { background:#fff; border:1px solid var(--border); border-radius:10px; padding:22px; transition:all .22s; animation:popIn .4s ease both; }
  .step-card:hover { box-shadow:var(--shadow-hover); transform:translateY(-3px); border-color:var(--blue-light); }
  .step-num { width:34px; height:34px; border-radius:8px; background:var(--blue-dim); color:var(--blue); font-weight:700; font-size:15px; display:flex; align-items:center; justify-content:center; margin-bottom:12px; }
  .step-title { font-size:14px; font-weight:600; color:var(--navy); margin-bottom:5px; }
  .step-desc { font-size:12px; color:var(--text-secondary); line-height:1.6; }

  /* ── CAR STRIP ── */
  .car-strip { background:var(--navy); height:200px; position:relative; overflow:hidden; border-top:3px solid var(--blue); border-bottom:3px solid var(--blue); }
  .car-strip-road { position:absolute; bottom:0; left:0; right:0; height:50px; background:repeating-linear-gradient(90deg,rgba(255,255,255,.07) 0,rgba(255,255,255,.07) 40px,transparent 40px,transparent 100px); animation:roadMove .9s linear infinite; }
  .car-strip-road::before { content:''; position:absolute; bottom:0; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,var(--blue),rgba(96,165,250,.8),var(--blue),transparent); }
  .car-strip-label { position:absolute; top:0; left:0; right:0; bottom:0; display:flex; align-items:center; justify-content:center; font-family:'Plus Jakarta Sans',sans-serif; font-size:clamp(36px,7vw,72px); font-weight:800; letter-spacing:8px; text-transform:uppercase; color:rgba(255,255,255,.03); user-select:none; pointer-events:none; }
  .scar { position:absolute; bottom:48px; height:110px; object-fit:contain; filter:drop-shadow(0 6px 14px rgba(0,0,0,.5)); }
  .scar.c1 { animation:carDrive 6s linear 0s infinite; }
  .scar.c2 { animation:carDrive 8s linear 2.5s infinite; height:90px; bottom:50px; opacity:.7; }
  .scar.c3 { animation:carDriveR 10s linear 5s infinite; height:85px; bottom:49px; opacity:.6; }
  .scar.c4 { animation:carDrive 7s linear 4s infinite; height:100px; bottom:49px; opacity:.75; }

  /* ── FLEET PREVIEW (landing) ── */
  .fleet-bg { background:var(--surface); padding:68px 40px; }
  .fleet-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(230px,1fr)); gap:18px; max-width:1100px; margin:0 auto; }
  .fcard { background:#fff; border:1px solid var(--border); border-radius:10px; overflow:hidden; transition:all .22s; box-shadow:var(--shadow); cursor:pointer; animation:popIn .4s ease both; }
  .fcard:hover { transform:translateY(-4px); box-shadow:var(--shadow-hover); border-color:var(--blue-light); }
  .fcard-img { height:150px; overflow:hidden; background:var(--surface); position:relative; }
  .fcard-img img { width:100%; height:100%; object-fit:cover; transition:transform .32s; }
  .fcard:hover .fcard-img img { transform:scale(1.06); }
  .fcard-badge { position:absolute; top:8px; left:8px; font-size:10px; font-weight:600; padding:2px 9px; border-radius:20px; z-index:1; }
  .badge-economy { background:#dcfce7; color:#16a34a; }
  .badge-sedan   { background:#dbeafe; color:#1d4ed8; }
  .badge-suv     { background:#fef3c7; color:#d97706; }
  .badge-van     { background:#f3e8ff; color:#7c3aed; }
  .fcard-body { padding:12px 14px; }
  .fcard-name { font-size:14px; font-weight:600; color:var(--navy); }
  .fcard-type { font-size:11px; color:var(--text-muted); margin-bottom:8px; }
  .fcard-specs { display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px; }
  .fcard-spec { font-size:10px; background:var(--surface); color:var(--text-secondary); padding:2px 7px; border-radius:5px; border:1px solid var(--border); }
  .fcard-foot { display:flex; align-items:center; justify-content:space-between; }
  .fcard-price { font-size:16px; font-weight:700; color:var(--navy); font-family:'Plus Jakarta Sans',sans-serif; }
  .fcard-price span { font-size:10px; color:var(--text-muted); font-weight:400; }
  .fcard-btn { background:var(--blue); color:#fff; border:none; padding:6px 14px; border-radius:6px; font-size:11px; font-weight:600; cursor:pointer; transition:all .18s; }
  .fcard-btn:hover { background:#1d4ed8; transform:scale(1.05); }

  /* ── MODAL ── */
  .overlay { position:fixed; inset:0; background:rgba(15,32,68,.55); backdrop-filter:blur(4px); display:flex; align-items:center; justify-content:center; z-index:500; padding:20px; }
  .modal { background:#fff; border:1px solid var(--border); border-radius:14px; padding:32px; width:100%; max-width:420px; animation:modalIn .28s cubic-bezier(.23,1.4,.32,1); box-shadow:0 20px 60px rgba(15,32,68,.22); }
  .modal-wide { max-width:560px; }
  .modal-logo { display:flex; align-items:center; gap:7px; margin-bottom:18px; }
  .modal-logo-dot { width:9px; height:9px; border-radius:50%; background:var(--blue); }
  .modal-logo-text { font-family:'Plus Jakarta Sans',sans-serif; font-size:15px; font-weight:700; color:var(--navy); }
  .modal h2 { font-family:'Plus Jakarta Sans',sans-serif; font-size:20px; font-weight:700; color:var(--navy); margin-bottom:4px; }
  .modal-sub { font-size:13px; color:var(--text-secondary); margin-bottom:22px; }
  .role-tabs { display:flex; gap:0; margin-bottom:22px; background:var(--surface); border-radius:8px; padding:3px; }
  .role-tab { flex:1; padding:9px; border:none; background:transparent; border-radius:6px; font-family:'Inter',sans-serif; font-size:13px; font-weight:500; color:var(--text-secondary); cursor:pointer; transition:all .16s; }
  .role-tab:hover { color:var(--navy); }
  .role-tab.active { background:#fff; color:var(--navy); font-weight:600; box-shadow:0 1px 4px rgba(0,0,0,.1); }
  .inp-group { margin-bottom:13px; }
  .inp-label { font-size:11px; font-weight:500; color:var(--text-secondary); display:block; margin-bottom:5px; text-transform:uppercase; letter-spacing:.5px; }
  .inp { width:100%; background:#fff; border:1.5px solid var(--border); border-radius:7px; padding:9px 12px; color:var(--text-primary); font-family:'Inter',sans-serif; font-size:13px; outline:none; transition:border-color .16s,box-shadow .16s; }
  .inp:focus { border-color:var(--blue); box-shadow:0 0 0 3px rgba(37,99,235,.1); }
  .inp-hint { font-size:11px; color:var(--text-muted); margin-top:5px; display:flex; align-items:center; gap:4px; }
  .modal-actions { display:flex; gap:10px; margin-top:6px; }
  .modal-cancel { background:var(--surface); border:1px solid var(--border); color:var(--text-secondary); padding:9px 18px; border-radius:7px; cursor:pointer; font-family:'Inter',sans-serif; font-size:13px; font-weight:500; transition:all .18s; }
  .modal-cancel:hover { border-color:var(--border-dark); color:var(--text-primary); background:#eef2f7; }
  .error-msg { color:var(--danger); font-size:12px; margin-bottom:10px; background:#fef2f2; padding:7px 12px; border-radius:6px; border:1px solid #fecaca; }

  /* ── DASHBOARD ── */
  .dash-wrap { display:flex; min-height:calc(100vh - 66px); }
  .sidebar { width:238px; background:#fff; border-right:1px solid var(--border); display:flex; flex-direction:column; padding:18px 0; animation:fadeInLeft .4s ease .1s both; position:sticky; top:66px; height:calc(100vh - 66px); overflow-y:auto; }
  .sidebar-user { padding:0 14px 14px; margin-bottom:6px; border-bottom:1px solid var(--border); }
  .sidebar-avatar { width:38px; height:38px; border-radius:50%; background:var(--navy); display:flex; align-items:center; justify-content:center; font-size:15px; font-weight:700; color:#fff; margin-bottom:8px; }
  .sidebar-user-name { font-size:13px; font-weight:600; color:var(--navy); }
  .sidebar-user-role { font-size:11px; color:var(--text-muted); margin-top:1px; }
  .sidebar-section { font-size:10px; font-weight:600; letter-spacing:1.5px; text-transform:uppercase; color:var(--text-muted); padding:10px 14px 4px; }
  .sidebar-btn { display:flex; align-items:center; gap:9px; padding:9px 14px; border:none; background:none; width:100%; text-align:left; cursor:pointer; font-family:'Inter',sans-serif; font-size:13px; font-weight:500; color:var(--text-secondary); transition:all .15s; border-left:3px solid transparent; }
  .sidebar-btn:hover { background:var(--surface); color:var(--navy); transform:translateX(2px); }
  .sidebar-btn.active { background:#eff6ff; color:var(--blue); border-left-color:var(--blue); font-weight:600; }
  .sb-icon { font-size:14px; width:17px; text-align:center; flex-shrink:0; }
  .dash-content { flex:1; padding:26px 30px; overflow-y:auto; background:var(--off-white); animation:fadeIn .4s ease .15s both; }
  .page-header { margin-bottom:22px; }
  .page-header h2 { font-family:'Plus Jakarta Sans',sans-serif; font-size:21px; font-weight:700; color:var(--navy); }
  .page-header p { font-size:13px; color:var(--text-secondary); margin-top:3px; }

  /* ── KPI CARDS ── */
  .kpi-row { display:flex; gap:14px; margin-bottom:22px; flex-wrap:wrap; }
  .kpi { flex:1; min-width:120px; background:#fff; border:1px solid var(--border); padding:16px 18px; border-radius:9px; box-shadow:var(--shadow); transition:all .2s; animation:popIn .4s ease both; position:relative; overflow:hidden; }
  .kpi:hover { box-shadow:var(--shadow-hover); transform:translateY(-2px); }
  .kpi::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; }
  .kpi-blue::before { background:var(--blue); }
  .kpi-green::before { background:var(--success); }
  .kpi-yellow::before { background:var(--warning); }
  .kpi-navy::before { background:var(--navy); }
  .kpi-lbl { font-size:10px; font-weight:600; text-transform:uppercase; letter-spacing:.5px; color:var(--text-muted); margin-bottom:7px; }
  .kpi-val { font-family:'Plus Jakarta Sans',sans-serif; font-size:26px; font-weight:800; color:var(--navy); line-height:1; }
  .kpi-delta { font-size:11px; color:var(--success); margin-top:4px; font-weight:500; }

  /* ── TABLE ── */
  .table-wrap { background:#fff; border:1px solid var(--border); border-radius:9px; overflow:hidden; box-shadow:var(--shadow); margin-bottom:22px; }
  .dtable { width:100%; border-collapse:collapse; }
  .dtable th { font-size:10px; font-weight:600; text-transform:uppercase; letter-spacing:.5px; color:var(--text-muted); padding:11px 14px; text-align:left; background:var(--surface); border-bottom:1px solid var(--border); }
  .dtable td { padding:11px 14px; font-size:13px; border-bottom:1px solid #f8fafc; }
  .dtable tr:last-child td { border-bottom:none; }
  .dtable tr:hover td { background:#fafcff; }
  .pill { display:inline-block; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:600; }
  .pill-active   { background:#dcfce7; color:#16a34a; }
  .pill-pending  { background:#fef9c3; color:#a16207; }
  .pill-done     { background:#f1f5f9; color:#64748b; }
  .pill-cancelled{ background:#fee2e2; color:#dc2626; }
  .pill-available{ background:#dcfce7; color:#16a34a; }
  .pill-rented   { background:#dbeafe; color:#1d4ed8; }
  .pill-maintenance { background:#fef3c7; color:#d97706; }

  /* ── NOTIFICATIONS ── */
  .notif-list { display:flex; flex-direction:column; gap:9px; }
  .notif-card { background:#fff; border:1px solid var(--border); border-radius:9px; padding:13px 15px; display:flex; gap:12px; align-items:flex-start; box-shadow:var(--shadow); transition:all .18s; animation:popIn .3s ease both; }
  .notif-card:hover { border-color:var(--blue-light); box-shadow:var(--shadow-hover); transform:translateX(3px); }
  .notif-icon-wrap { width:34px; height:34px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:16px; flex-shrink:0; }
  .notif-title { font-size:13px; font-weight:600; color:var(--navy); margin-bottom:2px; }
  .notif-desc { font-size:12px; color:var(--text-secondary); line-height:1.5; }
  .notif-time { font-size:11px; color:var(--text-muted); margin-top:3px; }
  .unread-dot { width:7px; height:7px; border-radius:50%; background:var(--blue); flex-shrink:0; margin-top:4px; }

  /* ── FORM ── */
  .form-card { background:#fff; border:1px solid var(--border); border-radius:9px; padding:22px; box-shadow:var(--shadow); }
  .form-grid2 { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
  .form-group { display:flex; flex-direction:column; gap:5px; }
  .form-group.full { grid-column:1/-1; }
  .form-label { font-size:11px; font-weight:500; color:var(--text-secondary); text-transform:uppercase; letter-spacing:.5px; }
  .form-input { background:#fff; border:1.5px solid var(--border); border-radius:7px; padding:9px 11px; color:var(--text-primary); font-family:'Inter',sans-serif; font-size:13px; outline:none; transition:border-color .16s,box-shadow .16s; width:100%; }
  .form-input:focus { border-color:var(--blue); box-shadow:0 0 0 3px rgba(37,99,235,.08); }
  .form-select { background:#fff; border:1.5px solid var(--border); border-radius:7px; padding:9px 11px; color:var(--text-primary); font-family:'Inter',sans-serif; font-size:13px; outline:none; cursor:pointer; width:100%; transition:border-color .16s; }
  .form-select:focus { border-color:var(--blue); }
  .success-toast { background:#f0fdf4; border:1px solid #bbf7d0; border-radius:7px; padding:11px 14px; color:#16a34a; font-size:13px; font-weight:500; margin-bottom:14px; display:flex; align-items:center; gap:7px; }

  /* ── ANALYTICS ── */
  .analytics-grid { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
  .analytics-card { background:#fff; border:1px solid var(--border); border-radius:9px; padding:18px; box-shadow:var(--shadow); }
  .analytics-title { font-size:12px; font-weight:600; color:var(--navy); margin-bottom:14px; text-transform:uppercase; letter-spacing:.5px; }
  .bar-row { display:flex; align-items:center; gap:9px; margin-bottom:9px; }
  .bar-lbl { font-size:12px; color:var(--text-secondary); width:72px; flex-shrink:0; }
  .bar-track { flex:1; background:var(--surface); border-radius:4px; height:7px; overflow:hidden; }
  .bar-fill { height:100%; border-radius:4px; background:linear-gradient(90deg,var(--navy-light),var(--blue)); transition:width .7s ease; }
  .bar-val { font-size:12px; color:var(--navy); font-weight:600; width:34px; text-align:right; }

  /* ── FLEET MGMT ── */
  .fm-card { background:#fff; border:1px solid var(--border); border-radius:9px; padding:13px 15px; display:flex; align-items:center; gap:13px; margin-bottom:9px; box-shadow:var(--shadow); transition:all .18s; animation:popIn .3s ease both; }
  .fm-card:hover { border-color:var(--blue-light); box-shadow:var(--shadow-hover); }
  .fm-thumb { width:88px; height:56px; object-fit:cover; border-radius:7px; flex-shrink:0; }
  .fm-info { flex:1; min-width:0; }
  .fm-name { font-size:14px; font-weight:600; color:var(--navy); }
  .fm-meta { font-size:11px; color:var(--text-muted); margin-top:2px; }
  .fm-actions { display:flex; gap:6px; flex-shrink:0; }
  .act-btn { padding:5px 10px; border-radius:6px; font-size:11px; font-weight:600; cursor:pointer; border:1px solid; font-family:'Inter',sans-serif; transition:all .16s; }
  .act-btn:hover { transform:translateY(-1px); }
  .act-edit  { color:var(--blue); border-color:#bfdbfe; background:#eff6ff; }
  .act-edit:hover  { background:#dbeafe; }
  .act-del   { color:var(--danger); border-color:#fecaca; background:#fef2f2; }
  .act-del:hover   { background:#fee2e2; }
  .act-green { color:#16a34a; border-color:#bbf7d0; background:#f0fdf4; }
  .act-green:hover { background:#dcfce7; }
  .act-orange{ color:#d97706; border-color:#fed7aa; background:#fff7ed; }
  .act-orange:hover{ background:#ffedd5; }

  /* ── CAR CARDS (customer browse) ── */
  .car-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(220px,1fr)); gap:15px; margin-bottom:24px; }
  .car-card { background:#fff; border:1px solid var(--border); border-radius:9px; overflow:hidden; transition:all .22s; box-shadow:var(--shadow); cursor:pointer; animation:popIn .4s ease both; }
  .car-card:hover { transform:translateY(-4px); box-shadow:var(--shadow-hover); border-color:var(--blue-light); }
  .car-img-w { height:148px; overflow:hidden; background:var(--surface); position:relative; }
  .car-img-w img { width:100%; height:100%; object-fit:cover; transition:transform .32s; }
  .car-card:hover .car-img-w img { transform:scale(1.06); }
  .car-card-badge { position:absolute; top:8px; left:8px; font-size:10px; font-weight:600; padding:2px 9px; border-radius:20px; z-index:1; }
  .car-body { padding:11px 13px; }
  .car-name-t { font-size:14px; font-weight:600; color:var(--navy); }
  .car-type-t { font-size:11px; color:var(--text-muted); margin-bottom:8px; }
  .car-specs-row { display:flex; gap:5px; flex-wrap:wrap; margin-bottom:9px; }
  .car-spec { font-size:10px; background:var(--surface); color:var(--text-secondary); padding:2px 6px; border-radius:5px; }
  .car-foot { display:flex; align-items:center; justify-content:space-between; }
  .car-price-t { font-size:15px; font-weight:700; color:var(--navy); }
  .car-price-t span { font-size:10px; color:var(--text-muted); font-weight:400; }
  .book-btn { background:var(--blue); color:#fff; border:none; padding:6px 13px; border-radius:6px; font-size:11px; font-weight:600; cursor:pointer; transition:all .18s; }
  .book-btn:hover { background:#1d4ed8; transform:scale(1.06); }
  .booked-pill { font-size:11px; color:var(--success); background:#f0fdf4; border:1px solid #bbf7d0; padding:4px 9px; border-radius:6px; font-weight:500; }

  /* ── FILTER BAR ── */
  .filter-bar { display:flex; gap:7px; margin-bottom:15px; flex-wrap:wrap; }
  .filter-btn { padding:6px 16px; border-radius:20px; border:1px solid var(--border); background:#fff; font-size:12px; font-weight:500; color:var(--text-secondary); cursor:pointer; transition:all .16s; }
  .filter-btn:hover { background:var(--surface); color:var(--navy); border-color:var(--border-dark); }
  .filter-btn.active { background:var(--navy); color:#fff; border-color:var(--navy); }

  /* ── SUGGESTION ENGINE ── */
  .suggest-form { background:#fff; border:1px solid var(--border); border-radius:12px; padding:26px; box-shadow:var(--shadow); margin-bottom:24px; }
  .suggest-title { font-family:'Plus Jakarta Sans',sans-serif; font-size:17px; font-weight:700; color:var(--navy); margin-bottom:4px; }
  .suggest-sub { font-size:13px; color:var(--text-secondary); margin-bottom:22px; }
  .pref-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:14px; margin-bottom:20px; }
  .pref-item { display:flex; flex-direction:column; gap:5px; }
  .pref-label { font-size:11px; font-weight:600; color:var(--text-secondary); text-transform:uppercase; letter-spacing:.5px; }
  .pref-opts { display:flex; gap:6px; flex-wrap:wrap; }
  .pref-opt { padding:6px 13px; border-radius:20px; border:1px solid var(--border); background:#fff; font-size:12px; font-weight:500; color:var(--text-secondary); cursor:pointer; transition:all .16s; }
  .pref-opt:hover { border-color:var(--blue); color:var(--blue); }
  .pref-opt.sel { background:var(--blue); color:#fff; border-color:var(--blue); }
  .suggest-results { margin-top:22px; }
  .suggest-result-title { font-size:14px; font-weight:600; color:var(--navy); margin-bottom:12px; display:flex; align-items:center; gap:8px; }
  .suggest-badge { background:#dbeafe; color:#1d4ed8; font-size:11px; font-weight:600; padding:2px 9px; border-radius:20px; }
  .match-score { display:flex; align-items:center; gap:5px; margin-top:8px; }
  .match-bar-bg { flex:1; height:4px; background:var(--surface); border-radius:4px; overflow:hidden; }
  .match-bar-fill { height:100%; border-radius:4px; background:linear-gradient(90deg,var(--blue),#60a5fa); transition:width .6s ease; }
  .match-pct { font-size:11px; font-weight:600; color:var(--blue); }

  /* ── BOOKING CONFIRMATION ── */
  .booking-confirm { text-align:center; }
  .confirm-icon { width:64px; height:64px; border-radius:50%; background:#f0fdf4; border:2px solid #bbf7d0; display:flex; align-items:center; justify-content:center; font-size:28px; margin:0 auto 16px; animation:popIn .4s cubic-bezier(.23,1.6,.32,1); }
  .confirm-title { font-family:'Plus Jakarta Sans',sans-serif; font-size:20px; font-weight:700; color:var(--navy); margin-bottom:6px; }
  .confirm-sub { font-size:13px; color:var(--text-secondary); margin-bottom:22px; }
  .confirm-card { background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:16px; text-align:left; margin-bottom:20px; }
  .confirm-row { display:flex; justify-content:space-between; align-items:center; padding:7px 0; border-bottom:1px solid var(--border); font-size:13px; }
  .confirm-row:last-child { border-bottom:none; }
  .confirm-row .lbl { color:var(--text-secondary); font-weight:500; }
  .confirm-row .val { color:var(--navy); font-weight:600; }

  /* ── EDIT CAR MODAL ── */
  .edit-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; }

  /* ── SEC HEADER ── */
  .sec-head { display:flex; align-items:center; justify-content:space-between; margin-bottom:14px; }
  .sec-head h3 { font-size:14px; font-weight:600; color:var(--navy); }
  .sec-head span { font-size:12px; color:var(--text-muted); }

  /* ── FOOTER ── */
  .footer { border-top:1px solid var(--border); padding:24px 40px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; background:#fff; }
  `;

  function formatINR(amount) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function inferBadgeFromType(type, seats) {
  const t = (type || "").toLowerCase();
  if (t.includes("suv")) return "suv";
  if (t.includes("van") || t.includes("mpv") || seats >= 7) return "van";
  if (t.includes("sedan")) return "sedan";
  return "economy";
}

function mapDbCar(doc) {
  const seats = Number(doc.seats) || 4;
  const type = doc.car_type || doc.type || "";
  const badge = doc.badge || inferBadgeFromType(type, seats);
  const rawStatus = (doc.status || "available").toString().toLowerCase();
  const status = rawStatus.includes("rent") || rawStatus.includes("book") ? "rented" : "available";

  const idSource = doc.car_id || doc._id;

  return {
    id: String(idSource || `${Date.now()}-${Math.random()}`),
    name: doc.car_name || doc.name || "Car",
    type,
    seats,
    fuel: doc.fuel_type || doc.fuel || "Petrol",
    tr: doc.transmission || doc.tr || "Manual",
    ac: doc.ac === true || doc.ac === "Yes" || doc.ac === "AC" || doc.ac === 1,
    km: Number(doc.km || doc.base_km || 100),
    price: Number(doc.base_price || doc.price_per_day || doc.price || 0),
    badge,
    condition: doc.condition_status || doc.condition || "Good",
    img: doc.image_url || doc.img || "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&auto=format&fit=crop",
    status,
  };
}

const BADGE_LABELS = { economy:"Economy", sedan:"Sedan", suv:"SUV", van:"Van / Family" };
const BADGE_CSS    = { economy:"badge-economy", sedan:"badge-sedan", suv:"badge-suv", van:"badge-van" };

// ─── SUGGESTION ENGINE ───────────────────────────────────
function scoreMatch(car, prefs) {
  let score = 0, total = 0;
  if (prefs.ac !== "") { total += 20; if ((prefs.ac === "yes") === car.ac) score += 20; }
  if (prefs.passengers > 0) {
    total += 25;
    if (car.seats >= prefs.passengers) score += 25;
    else if (car.seats >= prefs.passengers - 1) score += 12;
  }
  if (prefs.km > 0) {
    total += 20;
    if (car.km >= prefs.km) score += 20;
    else if (car.km >= prefs.km * 0.7) score += 10;
  }
  if (prefs.type !== "") {
    total += 25;
    if (car.badge === prefs.type) score += 25;
  }
  if (prefs.budget > 0) {
    total += 10;
    if (car.price <= prefs.budget) score += 10;
    else if (car.price <= prefs.budget * 1.2) score += 5;
  }
  if (total === 0) return 0;
  return Math.round((score / total) * 100);
}

// ─── SHARED UI ───────────────────────────────────────────
function Navbar({ user, onLogout, onLogoClick }) {
  return (
    <nav className="navbar">
      <div className="logo" onClick={onLogoClick}>
        <svg viewBox="0 0 240 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="1" width="38" height="38" rx="8" fill="#1d4ed8"/>
          <path d="M8 26C8 26 12 19 20 17L31 16C35 16 38 19 38 22.5V26H8Z" fill="#60a5fa" opacity=".9"/>
          <ellipse cx="14.5" cy="27.5" rx="4" ry="4" fill="#0f2044" stroke="#93c5fd" strokeWidth="1.5"/>
          <ellipse cx="32.5" cy="27.5" rx="4" ry="4" fill="#0f2044" stroke="#93c5fd" strokeWidth="1.5"/>
          <ellipse cx="14.5" cy="27.5" rx="1.5" ry="1.5" fill="#93c5fd"/>
          <ellipse cx="32.5" cy="27.5" rx="1.5" ry="1.5" fill="#93c5fd"/>
          <path d="M20 17 L18 22 L34 22 L32 17Z" fill="rgba(255,255,255,.18)"/>
          <text x="48" y="17" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="13" fontWeight="800" fill="white" letterSpacing=".8">RENTTRACK</text>
          <text x="48" y="31" fontFamily="Inter,sans-serif" fontSize="9" fontWeight="400" fill="rgba(255,255,255,.5)" letterSpacing=".4">Car Rental Management</text>
        </svg>
      </div>
      <div className="nav-right">
        {user && <div className="nav-badge">{user.role === "customer" ? "Customer" : "Fleet Owner"} · {user.name}</div>}
        {user && <button className="nav-btn danger" onClick={onLogout}>Sign Out</button>}
      </div>
    </nav>
  );
}

function Sidebar({ groups, active, onSelect, user }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-user">
        <div className="sidebar-avatar">{(user?.name || "U")[0].toUpperCase()}</div>
        <div className="sidebar-user-name">{user?.name}</div>
        <div className="sidebar-user-role">{user?.role === "owner" ? "Fleet Owner" : "Customer"}</div>
      </div>
      {groups.map(g => (
        <div key={g.label}>
          <div className="sidebar-section">{g.label}</div>
          {g.items.map(item => (
            <button key={item.name} className={`sidebar-btn ${active === item.name ? "active" : ""}`} onClick={() => onSelect(item.name)}>
              <span className="sb-icon">{item.icon}</span>{item.name}
            </button>
          ))}
        </div>
      ))}
    </aside>
  );
}

function KPI({ label, value, delta, color }) {
  return (
    <div className={`kpi kpi-${color}`}>
      <div className="kpi-lbl">{label}</div>
      <div className="kpi-val">{value}</div>
      {delta && <div className="kpi-delta">{delta}</div>}
    </div>
  );
}

// ─── BOOKING CONFIRMATION MODAL ──────────────────────────
function BookingConfirmModal({ booking, onClose, onViewBookings }) {
  return (
    <div className="overlay">
      <div className="modal">
        <div className="booking-confirm">
          <div className="confirm-icon">✅</div>
          <div className="confirm-title">Booking Successful!</div>
          <div className="confirm-sub">Your rental request has been submitted and is awaiting owner approval.</div>
          <div className="confirm-card">
            <div className="confirm-row"><span className="lbl">Car</span><span className="val">{booking.car}</span></div>
            <div className="confirm-row"><span className="lbl">Pickup Date</span><span className="val">{booking.date}</span></div>
            <div className="confirm-row"><span className="lbl">Return Date</span><span className="val">{booking.returnDate}</span></div>
            <div className="confirm-row"><span className="lbl">Duration</span><span className="val">{booking.days} day{booking.days > 1 ? "s" : ""}</span></div>
            <div className="confirm-row"><span className="lbl">Total</span><span className="val">{booking.total}</span></div>
            <div className="confirm-row"><span className="lbl">Booking ID</span><span className="val" style={{ fontFamily:"monospace", fontSize:"12px" }}>{booking.id}</span></div>
            <div className="confirm-row"><span className="lbl">Status</span><span className="pill pill-pending">Pending Approval</span></div>
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <button className="modal-cancel" style={{ flex:1 }} onClick={onClose}>Continue Browsing</button>
            <button className="btn-primary" style={{ flex:1 }} onClick={onViewBookings}>View My Bookings</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DATE PICKER MODAL ───────────────────────────────────
function BookingModal({ car, user, onConfirm, onClose }) {
  const [pickDate, setPickDate] = useState("");
  const [days, setDays] = useState(1);
  const [error, setError] = useState("");
  const total = car.price * days;
  const returnDate = pickDate ? new Date(new Date(pickDate).getTime() + days * 86400000).toLocaleDateString("en-US", { month:"short", day:"numeric" }) : "-";
  const submit = () => {
    if (!pickDate) { setError("Please select a pickup date."); return; }
    if (days < 1) { setError("Minimum 1 day."); return; }
    const dateStr = new Date(pickDate).toLocaleDateString("en-US", { month:"short", day:"numeric" });
    onConfirm({ car: car.name, carId: car.id, date: dateStr, returnDate, days, total: formatINR(total) });
  };
  return (
    <div className="overlay">
      <div className="modal">
        <div className="modal-logo"><div className="modal-logo-dot"/><div className="modal-logo-text">Book a Car</div></div>
        <h2>{car.name}</h2>
        <p className="modal-sub">{formatINR(car.price)}/day · {car.type}</p>
        <div className="inp-group">
          <label className="inp-label">Pickup Date</label>
          <input className="inp" type="date" value={pickDate} min={new Date().toISOString().split("T")[0]} onChange={e => setPickDate(e.target.value)}/>
        </div>
        <div className="inp-group">
          <label className="inp-label">Number of Days</label>
          <input className="inp" type="number" min={1} max={30} value={days} onChange={e => setDays(Number(e.target.value))}/>
        </div>
        <div style={{ background:"var(--surface)", borderRadius:8, padding:"12px 14px", marginBottom:14 }}>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:6 }}>
            <span style={{ color:"var(--text-secondary)" }}>Return Date</span>
            <span style={{ fontWeight:600, color:"var(--navy)" }}>{returnDate}</span>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:15 }}>
            <span style={{ color:"var(--text-secondary)", fontWeight:500 }}>Total Cost</span>
            <span style={{ fontWeight:700, color:"var(--blue)", fontSize:18 }}>{formatINR(total)}</span>
          </div>
        </div>
        {error && <div className="error-msg">⚠ {error}</div>}
        <div className="modal-actions">
          <button className="modal-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-primary" style={{ flex:1 }} onClick={submit}>Confirm Booking</button>
        </div>
      </div>
    </div>
  );
}

// ─── SMART SUGGESTION SCREEN ─────────────────────────────
function SmartSuggest({ cars, onBook, bookedIds, onGoToBook }) {
  const [prefs, setPrefs] = useState({ ac:"", passengers:0, km:0, type:"", budget:0 });
  const [searched, setSearched] = useState(false);
  const set = (k, v) => setPrefs(p => ({ ...p, [k]: p[k] === v ? (k === "passengers" || k === "km" || k === "budget" ? 0 : "") : v }));

  const available = cars.filter(c => c.status === "available");
  const results = searched
    ? available.map(c => ({ ...c, score: scoreMatch(c, prefs) })).filter(c => c.score >= 40).sort((a, b) => b.score - a.score)
    : [];

  return (
    <div>
      <div className="page-header">
        <h2>🤖 Smart Car Recommendation</h2>
        <p>Tell us your preferences and we'll find the best matching cars for you.</p>
      </div>
      <div className="suggest-form">
        <div className="suggest-title">Set Your Preferences</div>
        <div className="suggest-sub">Answer a few quick questions to get personalized recommendations.</div>
        <div className="pref-grid">
          <div className="pref-item">
            <div className="pref-label">Air Conditioning</div>
            <div className="pref-opts">
              {["yes","no"].map(v => (
                <span key={v} className={`pref-opt ${prefs.ac === v ? "sel" : ""}`} onClick={() => set("ac", v)}>
                  {v === "yes" ? "❄️ AC" : "🌬️ Non-AC"}
                </span>
              ))}
            </div>
          </div>
          <div className="pref-item">
            <div className="pref-label">No. of Passengers</div>
            <div className="pref-opts">
              {[2, 4, 5, 7, 12].map(v => (
                <span key={v} className={`pref-opt ${prefs.passengers === v ? "sel" : ""}`} onClick={() => set("passengers", v)}>
                  {v <= 4 ? `${v} pax` : v <= 6 ? `${v} pax` : v <= 8 ? `${v} pax` : `${v}+ pax`}
                </span>
              ))}
            </div>
          </div>
          <div className="pref-item">
            <div className="pref-label">Daily KM Needed</div>
            <div className="pref-opts">
              {[50, 100, 200, 300, 500].map(v => (
                <span key={v} className={`pref-opt ${prefs.km === v ? "sel" : ""}`} onClick={() => set("km", v)}>~{v} km</span>
              ))}
            </div>
          </div>
          <div className="pref-item">
            <div className="pref-label">Car Type</div>
            <div className="pref-opts">
              {["economy","sedan","suv","van"].map(v => (
                <span key={v} className={`pref-opt ${prefs.type === v ? "sel" : ""}`} onClick={() => set("type", v)}>
                  {BADGE_LABELS[v]}
                </span>
              ))}
            </div>
          </div>
          <div className="pref-item">
            <div className="pref-label">Max Budget / Day</div>
            <div className="pref-opts">
              {[30, 50, 75, 100, 150].map(v => (
                <span key={v} className={`pref-opt ${prefs.budget === v ? "sel" : ""}`} onClick={() => set("budget", v)}>${v}</span>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <button className="btn-primary" onClick={() => setSearched(true)}>🔍 Find My Car</button>
          <button className="btn-outline" onClick={() => { setPrefs({ ac:"", passengers:0, km:0, type:"", budget:0 }); setSearched(false); }}>Reset</button>
        </div>
      </div>

      {searched && results.length === 0 && (
        <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:9, padding:"28px", textAlign:"center", color:"var(--text-secondary)" }}>
          <div style={{ fontSize:32, marginBottom:10 }}>🔎</div>
          <div style={{ fontWeight:600, color:"var(--navy)", marginBottom:6 }}>No matches found</div>
          <p style={{ fontSize:13 }}>Try relaxing your preferences or <button className="btn-outline" style={{ marginLeft:8, padding:"5px 14px", fontSize:12 }} onClick={onGoToBook}>Browse All Cars</button></p>
        </div>
      )}

      {searched && results.length > 0 && (
        <div className="suggest-results">
          <div className="suggest-result-title">
            Best Matches <span className="suggest-badge">{results.length} found</span>
          </div>
          <div className="car-grid">
            {results.map((car, i) => (
              <div className="car-card" key={car.id} style={{ animationDelay:`${i*.06}s` }}>
                <div className="car-img-w">
                  <span className={`car-card-badge ${BADGE_CSS[car.badge]}`}>{BADGE_LABELS[car.badge]}</span>
                  <img src={car.img} alt={car.name}/>
                </div>
                <div className="car-body">
                  <div className="car-name-t">{car.name}</div>
                  <div className="car-type-t">{car.type}</div>
                  <div className="match-score">
                    <div className="match-bar-bg"><div className="match-bar-fill" style={{ width:`${car.score}%` }}/></div>
                    <span className="match-pct">{car.score}%</span>
                  </div>
                  <div className="car-specs-row" style={{ marginTop:8 }}>
                    <span className="car-spec">👥 {car.seats}</span>
                    <span className="car-spec">{car.ac ? "❄️ AC" : "🌬️ Non-AC"}</span>
                    <span className="car-spec">~{car.km} km</span>
                  </div>
                  <div className="car-foot" style={{ marginTop:8 }}>
                    <div className="car-price-t">{formatINR(car.price)}<span>/day</span></div>
                    {bookedIds.includes(car.id)
                      ? <span className="booked-pill">✓ Booked</span>
                      : <button className="book-btn" onClick={() => onBook(car)}>Book Now</button>
                    }
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── BROWSE CARS ─────────────────────────────────────────
function BrowseCars({ cars, bookedIds, onBook }) {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? cars : cars.filter(c => c.badge === filter);
  const startingFrom = cars.length ? Math.min(...cars.map(c => Number(c.price) || 0)) : 0;
  return (
    <div>
      <div className="page-header">
        <h2>Browse Available Cars</h2>
        <p>Select a vehicle that fits your needs and budget.</p>
      </div>
      <div className="kpi-row">
        <KPI label="Available Now" value={cars.filter(c=>c.status==="available").length} delta="Ready to book" color="blue"/>
        <KPI label="Starting From" value={startingFrom ? formatINR(startingFrom) : "-"} delta="Per day" color="green"/>
        <KPI label="Car Types" value="4" delta="Economy to SUV" color="yellow"/>
      </div>
      <div className="filter-bar">
        {["all","economy","sedan","suv","van"].map(f => (
          <button key={f} className={`filter-btn ${filter===f?"active":""}`} onClick={() => setFilter(f)}>
            {f === "all" ? "All Cars" : BADGE_LABELS[f]}
          </button>
        ))}
      </div>
      <div className="car-grid">
        {filtered.map((car, i) => (
          <div className="car-card" key={car.id} style={{ animationDelay:`${i*.06}s` }}>
            <div className="car-img-w">
              <span className={`car-card-badge ${BADGE_CSS[car.badge]}`}>{BADGE_LABELS[car.badge]}</span>
              <img src={car.img} alt={car.name}/>
              {car.status === "rented" && (
                <div style={{ position:"absolute",inset:0,background:"rgba(0,0,0,.42)",display:"flex",alignItems:"center",justifyContent:"center" }}>
                  <span style={{ background:"#ef4444",color:"#fff",fontSize:"11px",fontWeight:"700",padding:"4px 12px",borderRadius:"20px" }}>Rented Out</span>
                </div>
              )}
            </div>
            <div className="car-body">
              <div className="car-name-t">{car.name}</div>
              <div className="car-type-t">{car.type}</div>
              <div className="car-specs-row">
                <span className="car-spec">👥 {car.seats}</span>
                <span className="car-spec">{car.ac ? "❄️ AC" : "🌬️"}</span>
                <span className="car-spec">⚙️ {car.tr}</span>
              </div>
                <div className="car-foot">
                <div className="car-price-t">{formatINR(car.price)}<span>/day</span></div>
                {car.status === "rented" ? (
                  <span style={{ fontSize:"11px",color:"var(--danger)",fontWeight:500 }}>Unavailable</span>
                ) : bookedIds.includes(car.id) ? (
                  <span className="booked-pill">✓ Booked</span>
                ) : (
                  <button className="book-btn" onClick={() => onBook(car)}>Book Now</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MY BOOKINGS (customer) ───────────────────────────────
function MyBookings({ bookings, userName }) {
  const myBookings = bookings.filter(b => b.customer === userName);
  return (
    <div>
      <div className="page-header">
        <h2>My Bookings</h2>
        <p>Track all your active and past rental requests.</p>
      </div>
      <div className="kpi-row">
        <KPI label="Active"    value={myBookings.filter(b=>b.status==="active").length}   color="blue"/>
        <KPI label="Pending"   value={myBookings.filter(b=>b.status==="pending").length}  color="yellow"/>
        <KPI label="Completed" value={myBookings.filter(b=>b.status==="done").length}     color="green"/>
        <KPI
          label="Total Spent"
          value={formatINR(myBookings.reduce((sum, b) => {
            const numeric = typeof b.total === "string" ? Number(b.total.replace(/[^0-9.]/g, "")) : Number(b.total || 0);
            return sum + numeric;
          }, 0))}
          color="navy"
        />
      </div>
      {myBookings.length === 0 ? (
        <div style={{ background:"#fff",border:"1px solid var(--border)",borderRadius:9,padding:32,textAlign:"center" }}>
          <div style={{ fontSize:32,marginBottom:10 }}>📋</div>
          <div style={{ fontWeight:600,color:"var(--navy)" }}>No bookings yet</div>
          <p style={{ fontSize:13,color:"var(--text-secondary)",marginTop:6 }}>Browse cars and make your first booking!</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="dtable">
            <thead><tr><th>ID</th><th>Vehicle</th><th>Dates</th><th>Days</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>{myBookings.map(b => (
              <tr key={b.id}>
                <td style={{ fontFamily:"monospace",color:"var(--text-muted)",fontSize:"11px" }}>{b.id}</td>
                <td style={{ fontWeight:600 }}>{b.car}</td>
                <td style={{ color:"var(--text-secondary)",fontSize:"12px" }}>{b.date} → {b.returnDate}</td>
                <td>{b.days}d</td>
                <td style={{ fontWeight:600,color:"var(--navy)" }}>{b.total}</td>
                <td><span className={`pill pill-${b.status}`}>{b.status.charAt(0).toUpperCase()+b.status.slice(1)}</span></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── CUSTOMER NOTIFICATIONS ───────────────────────────────
function CustNotifs({ bookings, userName }) {
  const myBookings = bookings.filter(b => b.customer === userName);
  return (
    <div>
      <div className="page-header"><h2>Notifications</h2><p>Updates on your bookings.</p></div>
      <div className="notif-list">
        {myBookings.map((b, i) => (
          <div className="notif-card" key={b.id} style={{ animationDelay:`${i*.06}s` }}>
            <div className="notif-icon-wrap" style={{ background:b.status==="active"?"#f0fdf4":b.status==="pending"?"#fefce8":"#f1f5f9" }}>
              {b.status==="active"?"✅":b.status==="pending"?"⏳":"🎉"}
            </div>
            <div style={{ flex:1 }}>
              <div className="notif-title">{b.status==="active"?"Booking Approved":b.status==="pending"?"Awaiting Approval":"Rental Completed"}</div>
              <div className="notif-desc">{b.car} · {b.date} → {b.returnDate} · {b.total}</div>
              <div className="notif-time">{b.id}</div>
            </div>
            {b.status==="pending" && <div className="unread-dot"/>}
          </div>
        ))}
        {myBookings.length === 0 && <div style={{ color:"var(--text-muted)",fontSize:13,padding:16 }}>No notifications yet.</div>}
      </div>
    </div>
  );
}

// ─── CUSTOMER DASHBOARD ───────────────────────────────────
function CustomerDashboard({ user, onLogout, cars, bookings, onAddBooking }) {
  const [page, setPage] = useState("Smart Suggest");
  const [bookedIds, setBookedIds] = useState([]);
  const [pendingCar, setPendingCar] = useState(null);
  const [confirmation, setConfirmation] = useState(null);

  const handleBook = (car) => setPendingCar(car);
  const handleConfirm = ({ car, carId, date, returnDate, days, total }) => {
    const newId = "RNT-" + String(Date.now()).slice(-4);
    const booking = { id:newId, customerId:user.id, customer:user.name, car, carId, date, returnDate, days, total, status:"pending" };
    onAddBooking(booking);
    setBookedIds(p => [...p, carId]);
    setPendingCar(null);
    setConfirmation(booking);
  };

  const nav = [{ label:"Menu", items:[
    { name:"Smart Suggest",  icon:"🤖" },
    { name:"Browse Cars",    icon:"🚗" },
    { name:"My Bookings",    icon:"📋" },
    { name:"Notifications",  icon:"🔔" },
  ]}];

  return (
    <>
      <Navbar user={user} onLogout={onLogout}/>
      <div className="dash-wrap">
        <Sidebar groups={nav} active={page} onSelect={setPage} user={user}/>
        <main className="dash-content">
          {page === "Smart Suggest" && <SmartSuggest cars={cars} onBook={handleBook} bookedIds={bookedIds} onGoToBook={() => setPage("Browse Cars")}/>}
          {page === "Browse Cars"   && <BrowseCars cars={cars} bookedIds={bookedIds} onBook={handleBook}/>}
          {page === "My Bookings"   && <MyBookings bookings={bookings} userName={user.name}/>}
          {page === "Notifications" && <CustNotifs bookings={bookings} userName={user.name}/>}
        </main>
      </div>
      {pendingCar && <BookingModal car={pendingCar} user={user} onConfirm={handleConfirm} onClose={() => setPendingCar(null)}/>}
      {confirmation && <BookingConfirmModal booking={confirmation} onClose={() => setConfirmation(null)} onViewBookings={() => { setConfirmation(null); setPage("My Bookings"); }}/>}
    </>
  );
}

// ─── OWNER SCREENS ────────────────────────────────────────
function OwnerHome({ cars, bookings }) {
  return (
    <div>
      <div className="page-header"><h2>Fleet Overview</h2><p>Your rental business at a glance.</p></div>
      <div className="kpi-row">
        <KPI label="Total Fleet"   value={cars.length}                              delta="Registered vehicles" color="navy"/>
        <KPI label="Available"     value={cars.filter(c=>c.status==="available").length} delta="Ready to rent" color="green"/>
        <KPI label="Rented Out"    value={cars.filter(c=>c.status==="rented").length}    delta="Currently rented" color="blue"/>
        <KPI label="Pending Appr." value={bookings.filter(b=>b.status==="pending").length} delta="Need your action" color="yellow"/>
      </div>
      <div className="sec-head"><h3>Recent Booking Requests</h3><span>{bookings.length} total</span></div>
      <div className="table-wrap">
        <table className="dtable">
          <thead><tr><th>ID</th><th>Customer</th><th>Vehicle</th><th>Dates</th><th>Total</th><th>Status</th></tr></thead>
          <tbody>{bookings.slice(-7).reverse().map(b => (
            <tr key={b.id}>
              <td style={{ fontFamily:"monospace",color:"var(--text-muted)",fontSize:"11px" }}>{b.id}</td>
              <td style={{ fontWeight:500 }}>{b.customer}</td>
              <td style={{ color:"var(--text-secondary)" }}>{b.car}</td>
              <td style={{ fontSize:"12px",color:"var(--text-secondary)" }}>{b.date} → {b.returnDate}</td>
              <td style={{ fontWeight:600 }}>{b.total}</td>
              <td><span className={`pill pill-${b.status}`}>{b.status.charAt(0).toUpperCase()+b.status.slice(1)}</span></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

function EditCarModal({ car, onSave, onClose }) {
  const [form, setForm] = useState({ ...car });
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  return (
    <div className="overlay">
      <div className="modal modal-wide">
        <div className="modal-logo"><div className="modal-logo-dot"/><div className="modal-logo-text">Edit Vehicle</div></div>
        <h2 style={{ marginBottom:16 }}>{car.name}</h2>
        <div className="edit-grid">
          <div className="form-group"><label className="form-label">Name</label><input className="form-input" value={form.name} onChange={set("name")}/></div>
          <div className="form-group"><label className="form-label">Daily Rate (INR)</label><input className="form-input" type="number" value={form.price} onChange={set("price")}/></div>
          <div className="form-group"><label className="form-label">Seats</label><input className="form-input" type="number" value={form.seats} onChange={set("seats")}/></div>
          <div className="form-group"><label className="form-label">Fuel</label>
            <select className="form-select" value={form.fuel} onChange={set("fuel")}><option>Petrol</option><option>Diesel</option><option>CNG / Petrol</option></select>
          </div>
          <div className="form-group"><label className="form-label">Transmission</label>
            <select className="form-select" value={form.tr} onChange={set("tr")}><option>Manual</option><option>Auto</option></select>
          </div>
          <div className="form-group"><label className="form-label">Condition</label>
            <select className="form-select" value={form.condition} onChange={set("condition")}><option>Excellent</option><option>Good</option><option>Fair</option><option>Needs Service</option></select>
          </div>
          <div className="form-group"><label className="form-label">AC</label>
            <select className="form-select" value={form.ac ? "yes" : "no"} onChange={e => setForm(f => ({ ...f, ac: e.target.value==="yes" }))}>
              <option value="yes">Yes</option><option value="no">No</option>
            </select>
          </div>
          <div className="form-group"><label className="form-label">Status</label>
            <select className="form-select" value={form.status} onChange={set("status")}><option value="available">Available</option><option value="rented">Rented</option><option value="maintenance">Maintenance</option></select>
          </div>
        </div>
        <div className="modal-actions" style={{ marginTop:20 }}>
          <button className="modal-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-primary" style={{ flex:1 }} onClick={() => onSave({ ...form, price: Number(form.price), seats: Number(form.seats) })}>Save Changes</button>
        </div>
      </div>
    </div>
  );
}

function FleetMgmt({ cars, setCars }) {
  const [editCar, setEditCar] = useState(null);
  const remove = id => setCars(c => c.filter(x => x.id !== id));
  const toggleStatus = id => setCars(c => c.map(x => x.id===id ? { ...x, status: x.status==="available" ? "rented" : "available" } : x));
  const setMaint = id => setCars(c => c.map(x => x.id===id ? { ...x, status:"maintenance" } : x));
  const saveEdit = updated => { setCars(c => c.map(x => x.id===updated.id ? updated : x)); setEditCar(null); };
  return (
    <div>
      <div className="page-header"><h2>Fleet Management</h2><p>Add, edit, remove and manage all your vehicles.</p></div>
      <div className="kpi-row">
        <KPI label="Total" value={cars.length} color="navy"/>
        <KPI label="Available" value={cars.filter(c=>c.status==="available").length} color="green"/>
        <KPI label="Rented" value={cars.filter(c=>c.status==="rented").length} color="blue"/>
        <KPI label="Maintenance" value={cars.filter(c=>c.status==="maintenance").length} color="yellow"/>
      </div>
      <div className="sec-head"><h3>All Vehicles</h3><span>{cars.length} cars</span></div>
      {cars.map((car, i) => (
        <div className="fm-card" key={car.id} style={{ animationDelay:`${i*.05}s` }}>
          <img className="fm-thumb" src={car.img} alt={car.name}/>
          <div className="fm-info">
            <div className="fm-name">{car.name}</div>
            <div className="fm-meta">{car.type} · {formatINR(car.price)}/day · {car.seats} seats · {car.condition}</div>
          </div>
          <span className={`pill pill-${car.status==="available"?"available":car.status==="rented"?"rented":"maintenance"}`}>
            {car.status.charAt(0).toUpperCase()+car.status.slice(1)}
          </span>
          <div className="fm-actions">
            <button className="act-btn act-edit" onClick={() => setEditCar(car)}>Edit</button>
            <button className={`act-btn ${car.status==="available" ? "act-orange" : "act-green"}`} onClick={() => toggleStatus(car.id)}>
              {car.status==="available" ? "Mark Rented" : "Mark Available"}
            </button>
            <button className="act-btn act-orange" onClick={() => setMaint(car.id)}>Maintenance</button>
            <button className="act-btn act-del" onClick={() => remove(car.id)}>Remove</button>
          </div>
        </div>
      ))}
      {editCar && <EditCarModal car={editCar} onSave={saveEdit} onClose={() => setEditCar(null)}/>}
    </div>
  );
}

function AddVehicle({ setCars }) {
  const [form, setForm] = useState({ name:"", type:"", badge:"economy", seats:"", fuel:"Petrol", tr:"Manual", ac:true, km:"", price:"", condition:"Good", img:"https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&auto=format&fit=crop" });
  const [done, setDone] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const submit = () => {
    if (!form.name || !form.price) return;
    const newCar = { ...form, id: Date.now(), price: Number(form.price), seats: Number(form.seats), km: Number(form.km), ac: form.ac === "true" || form.ac === true, status:"available" };
    setCars(c => [...c, newCar]);
    setDone(true);
    setForm({ name:"", type:"", badge:"economy", seats:"", fuel:"Petrol", tr:"Manual", ac:true, km:"", price:"", condition:"Good", img:"https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&auto=format&fit=crop" });
    setTimeout(() => setDone(false), 4000);
  };
  return (
    <div>
      <div className="page-header"><h2>Add New Vehicle</h2><p>Register a new car to your rental fleet.</p></div>
      {done && <div className="success-toast">✅ Vehicle added to your fleet!</div>}
      <div className="form-card">
        <div className="form-grid2">
          <div className="form-group"><label className="form-label">Vehicle Name</label><input className="form-input" placeholder="e.g. Toyota Corolla" value={form.name} onChange={set("name")}/></div>
          <div className="form-group"><label className="form-label">Category</label>
            <select className="form-select" value={form.badge} onChange={set("badge")}>
              <option value="economy">Economy / Hatchback</option><option value="sedan">Sedan</option><option value="suv">SUV</option><option value="van">Van / Family</option>
            </select>
          </div>
          <div className="form-group"><label className="form-label">Body Type</label><input className="form-input" placeholder="e.g. Sedan · 4-door" value={form.type} onChange={set("type")}/></div>
          <div className="form-group"><label className="form-label">Seating Capacity</label><input className="form-input" type="number" placeholder="e.g. 5" value={form.seats} onChange={set("seats")}/></div>
          <div className="form-group"><label className="form-label">Fuel Type</label>
            <select className="form-select" value={form.fuel} onChange={set("fuel")}><option>Petrol</option><option>Diesel</option><option>CNG / Petrol</option><option>Electric</option></select>
          </div>
          <div className="form-group"><label className="form-label">Transmission</label>
            <select className="form-select" value={form.tr} onChange={set("tr")}><option>Manual</option><option>Auto</option></select>
          </div>
          <div className="form-group"><label className="form-label">Air Conditioning</label>
            <select className="form-select" value={form.ac ? "true" : "false"} onChange={e => setForm(f => ({ ...f, ac: e.target.value==="true" }))}>
              <option value="true">Yes</option><option value="false">No</option>
            </select>
          </div>
          <div className="form-group"><label className="form-label">KM Range / Day</label><input className="form-input" type="number" placeholder="e.g. 200" value={form.km} onChange={set("km")}/></div>
          <div className="form-group"><label className="form-label">Daily Rate (USD)</label><input className="form-input" type="number" placeholder="e.g. 45" value={form.price} onChange={set("price")}/></div>
          <div className="form-group"><label className="form-label">Condition</label>
            <select className="form-select" value={form.condition} onChange={set("condition")}><option>Excellent</option><option>Good</option><option>Fair</option><option>Needs Service</option></select>
          </div>
          <div className="form-group full"><label className="form-label">Image URL (optional)</label><input className="form-input" placeholder="https://..." value={form.img} onChange={set("img")}/></div>
        </div>
        <div style={{ marginTop:18 }}>
          <button className="btn-primary" onClick={submit}>Add to Fleet</button>
        </div>
      </div>
    </div>
  );
}

function BookingMgmt({ bookings, setBookings }) {
  const approve = id => setBookings(b => b.map(x => x.id===id ? {...x, status:"active"} : x));
  const cancel  = id => setBookings(b => b.map(x => x.id===id ? {...x, status:"cancelled"} : x));
  return (
    <div>
      <div className="page-header"><h2>Booking Management</h2><p>Review, approve or cancel all rental bookings.</p></div>
      <div className="kpi-row">
        <KPI label="Total"     value={bookings.length}                                  color="navy"/>
        <KPI label="Pending"   value={bookings.filter(b=>b.status==="pending").length}  color="yellow"/>
        <KPI label="Active"    value={bookings.filter(b=>b.status==="active").length}   color="blue"/>
        <KPI label="Completed" value={bookings.filter(b=>b.status==="done").length}     color="green"/>
      </div>
      <div className="table-wrap">
        <table className="dtable">
          <thead><tr><th>ID</th><th>Customer</th><th>Vehicle</th><th>Dates</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>{[...bookings].reverse().map(b => (
            <tr key={b.id}>
              <td style={{ fontFamily:"monospace",fontSize:"11px",color:"var(--text-muted)" }}>{b.id}</td>
              <td style={{ fontWeight:500 }}>{b.customer}</td>
              <td style={{ color:"var(--text-secondary)" }}>{b.car}</td>
              <td style={{ fontSize:"12px",color:"var(--text-secondary)" }}>{b.date} → {b.returnDate}</td>
              <td style={{ fontWeight:600 }}>{b.total}</td>
              <td><span className={`pill pill-${b.status}`}>{b.status.charAt(0).toUpperCase()+b.status.slice(1)}</span></td>
              <td>
                {b.status==="pending" && (
                  <div style={{ display:"flex",gap:5 }}>
                    <button className="act-btn act-green" onClick={() => approve(b.id)}>✓ Approve</button>
                    <button className="act-btn act-del"   onClick={() => cancel(b.id)}>✗ Cancel</button>
                  </div>
                )}
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

function OwnerAnalytics() {
  const monthly = [{l:"Oct",v:55},{l:"Nov",v:68},{l:"Dec",v:82},{l:"Jan",v:63},{l:"Feb",v:75},{l:"Mar",v:90}];
  const byType  = [{l:"Sedans",v:85},{l:"SUVs",v:72},{l:"Economy",v:60},{l:"Vans",v:44}];
  return (
    <div>
      <div className="page-header"><h2>Analytics</h2><p>Revenue and fleet performance overview.</p></div>
      <div className="kpi-row">
        <KPI label="Monthly Revenue" value="$4,820" delta="↑ 18% this month" color="blue"/>
        <KPI label="Total Bookings"  value="47"     delta="↑ 6 this week"    color="green"/>
        <KPI label="Avg Rating"      value="4.6 ★"  delta="38 reviews"       color="yellow"/>
        <KPI label="Fleet Usage"     value="72%"    delta="Utilization rate"  color="navy"/>
      </div>
      <div className="analytics-grid">
        <div className="analytics-card"><div className="analytics-title">Monthly Bookings</div>{monthly.map(m => (<div className="bar-row" key={m.l}><div className="bar-lbl">{m.l}</div><div className="bar-track"><div className="bar-fill" style={{ width:`${m.v}%` }}/></div><div className="bar-val">{m.v}</div></div>))}</div>
        <div className="analytics-card"><div className="analytics-title">Revenue by Type</div>{byType.map(t => (<div className="bar-row" key={t.l}><div className="bar-lbl">{t.l}</div><div className="bar-track"><div className="bar-fill" style={{ width:`${t.v}%` }}/></div><div className="bar-val">{t.v}%</div></div>))}</div>
      </div>
    </div>
  );
}

function OwnerNotifs({ bookings }) {
  return (
    <div>
      <div className="page-header"><h2>Notifications</h2><p>All alerts about your fleet and bookings.</p></div>
      <div className="notif-list">
        {[...bookings].reverse().map((b, i) => (
          <div className="notif-card" key={b.id} style={{ animationDelay:`${i*.05}s` }}>
            <div className="notif-icon-wrap" style={{ background:b.status==="pending"?"#fefce8":b.status==="active"?"#f0fdf4":"#f1f5f9" }}>
              {b.status==="pending"?"📋":b.status==="active"?"✅":"🎉"}
            </div>
            <div style={{ flex:1 }}>
              <div className="notif-title">{b.status==="pending"?"New Booking Request":b.status==="active"?"Booking Approved":"Rental Completed"}</div>
              <div className="notif-desc">{b.customer} · {b.car} · {b.date} → {b.returnDate} · {b.total}</div>
              <div className="notif-time">{b.id}</div>
            </div>
            {b.status==="pending" && <div className="unread-dot"/>}
          </div>
        ))}
      </div>
    </div>
  );
}

function OwnerApp({ user, onLogout, cars, setCars, bookings, setBookings }) {
  const [page, setPage] = useState("Dashboard");
  const nav = [
    { label:"Overview",  items:[{name:"Dashboard",icon:"📊"}] },
    { label:"Fleet",     items:[{name:"Fleet Management",icon:"🚙"},{name:"Add Vehicle",icon:"➕"}] },
    { label:"Bookings",  items:[{name:"Booking Management",icon:"📝"},{name:"Analytics",icon:"📈"}] },
    { label:"General",   items:[{name:"Notifications",icon:"🔔"}] },
  ];
  return (
    <>
      <Navbar user={user} onLogout={onLogout}/>
      <div className="dash-wrap">
        <Sidebar groups={nav} active={page} onSelect={setPage} user={user}/>
        <main className="dash-content">
          {page==="Dashboard"          && <OwnerHome cars={cars} bookings={bookings}/>}
          {page==="Fleet Management"   && <FleetMgmt cars={cars} setCars={setCars}/>}
          {page==="Add Vehicle"        && <AddVehicle setCars={setCars}/>}
          {page==="Booking Management" && <BookingMgmt bookings={bookings} setBookings={setBookings}/>}
          {page==="Analytics"          && <OwnerAnalytics/>}
          {page==="Notifications"      && <OwnerNotifs bookings={bookings}/>}
        </main>
      </div>
    </>
  );
}

// ─── LANDING PAGE ─────────────────────────────────────────
function Landing({ onGetStarted, cars }) {
  const scroll = () => document.getElementById("fleet-preview")?.scrollIntoView({ behavior:"smooth" });
  return (
    <div style={{ background:"var(--off-white)" }}>
      <Navbar user={null}/>
      <div className="hero">
        <div className="hero-pattern"/>
        <div className="hero-grid-bg"/>
        <div className="hero-bg-cars">
          <img className="hero-bg-car hero-bg-car-1" src="https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&auto=format&fit=crop" alt=""/>
          <img className="hero-bg-car hero-bg-car-2" src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop" alt=""/>
          <img className="hero-bg-car hero-bg-car-3" src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&auto=format&fit=crop" alt=""/>
          <img className="hero-bg-car hero-bg-car-4" src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&auto=format&fit=crop" alt=""/>
        </div>
        <div className="hero-content">
          <div className="hero-badge">🚗 Smart Car Rental Management System</div>
          <h1>Manage Your Fleet.<br/><span>Rent With Ease.</span></h1>
          <p className="hero-sub">RentTrack helps car rental businesses of all sizes go paperless — track vehicles, manage bookings, and serve customers from one simple dashboard.</p>
          <div className="hero-btns">
            <button className="btn-primary" style={{ fontSize:15,padding:"13px 32px" }} onClick={onGetStarted}>Get Started Free</button>
            <button className="btn-secondary" style={{ fontSize:15,padding:"13px 32px" }} onClick={scroll}>See Available Cars ↓</button>
          </div>
        </div>
        <div className="value-cards">
          {[
            { icon:"🏢", bg:"rgba(37,99,235,.2)", title:"For Car Owners", desc:"Stop managing on paper. Get a full digital system.", items:["Manage your entire fleet digitally","Approve bookings & track payments","View revenue reports & analytics","Mark cars available or rented"] },
            { icon:"👤", bg:"rgba(34,197,94,.18)", title:"For Customers", desc:"Browse real-time availability and book in minutes.", items:["Smart car recommendation engine","Browse Economy, Sedan, SUV & Vans","Book online with date & cost preview","Track all your rentals in one place"] },
            { icon:"📊", bg:"rgba(245,158,11,.18)", title:"Smart Reporting", desc:"Know how your business performs at a glance.", items:["Monthly revenue summaries","Fleet utilization tracking","Booking history & trends","Vehicle-level performance"] },
          ].map((c, i) => (
            <div className="value-card" key={c.title} style={{ animationDelay:`${(i+1)*.1}s` }}>
              <div className="vc-icon" style={{ background:c.bg }}>{c.icon}</div>
              <h3>{c.title}</h3><p>{c.desc}</p>
              <ul>{c.items.map(li => <li key={li}>{li}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>

      <div className="stats-bar">
        {[{n:"500+",l:"Vehicles Managed"},{n:"2,800+",l:"Bookings Processed"},{n:"120+",l:"Fleet Owners"},{n:"4.7 ★",l:"Avg Customer Rating"}].map(s => (
          <div className="stat-item" key={s.l}><div className="stat-num">{s.n}</div><div className="stat-lbl">{s.lbl || s.l}</div></div>
        ))}
      </div>

      <div className="section">
        <div className="section-label">How It Works</div>
        <div className="section-title">Simple for owners. Simple for renters.</div>
        <p className="section-sub">Whether you own 3 cars or 30, RentTrack makes rental management easy.</p>
        <div className="steps-grid">
          {[
            {n:"1",t:"Owner Registers",d:"Add your vehicles with photos, pricing, and availability settings."},
            {n:"2",t:"Customer Browses",d:"Customers use Smart Suggest or browse your live fleet."},
            {n:"3",t:"Booking Confirmed",d:"Owner approves — customer gets instant confirmation."},
            {n:"4",t:"Track Everything",d:"Monitor payments, returns, and history from your dashboard."},
          ].map(s => (
            <div className="step-card" key={s.n} style={{ animationDelay:`${Number(s.n)*.1}s` }}>
              <div className="step-num">{s.n}</div>
              <div className="step-title">{s.t}</div>
              <div className="step-desc">{s.d}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="car-strip">
        <div className="car-strip-label">RENTTRACK</div>
        <img className="scar c1" src="https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&auto=format&fit=crop" alt=""/>
        <img className="scar c2" src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&auto=format&fit=crop" alt=""/>
        <img className="scar c3" src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&auto=format&fit=crop" alt=""/>
        <img className="scar c4" src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&auto=format&fit=crop" alt=""/>
        <div className="car-strip-road"/>
      </div>

      <div id="fleet-preview" className="fleet-bg">
        <div style={{ maxWidth:"1100px",margin:"0 auto" }}>
          <div style={{ textAlign:"center",marginBottom:34 }}>
            <div className="section-label">Available Fleet</div>
            <div className="section-title" style={{ marginBottom:8 }}>Cars Ready to Rent Today</div>
            <p style={{ color:"var(--text-secondary)",fontSize:15 }}>From economy hatchbacks to family SUVs — all budgets covered.</p>
          </div>
          <div className="fleet-grid">
            {cars.slice(0,8).map((car, i) => (
              <div className="fcard" key={car.id} style={{ animationDelay:`${i*.06}s` }}>
                <div className="fcard-img">
                  <span className={`fcard-badge ${BADGE_CSS[car.badge]}`}>{BADGE_LABELS[car.badge]}</span>
                  <img src={car.img} alt={car.name}/>
                  {car.status==="rented" && (
                    <div style={{ position:"absolute",inset:0,background:"rgba(0,0,0,.4)",display:"flex",alignItems:"center",justifyContent:"center" }}>
                      <span style={{ background:"#ef4444",color:"#fff",fontSize:"11px",fontWeight:"700",padding:"4px 12px",borderRadius:"20px" }}>Rented Out</span>
                    </div>
                  )}
                </div>
                <div className="fcard-body">
                  <div className="fcard-name">{car.name}</div>
                  <div className="fcard-type">{car.type}</div>
                  <div className="fcard-specs">
                    <span className="fcard-spec">👥 {car.seats}</span>
                    <span className="fcard-spec">{car.ac?"❄️ AC":"🌬️"}</span>
                    <span className="fcard-spec">⚙️ {car.tr}</span>
                  </div>
                    <div className="fcard-foot">
                    <div className="fcard-price">{formatINR(car.price)}<span>/day</span></div>
                    {car.status==="available"
                      ? <button className="fcard-btn" onClick={onGetStarted}>Book Now</button>
                      : <span style={{ fontSize:"11px",color:"var(--danger)",fontWeight:500 }}>Unavailable</span>
                    }
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center",marginTop:30 }}>
            <button className="btn-primary" onClick={onGetStarted} style={{ fontSize:15,padding:"13px 36px" }}>Sign In to Book a Car</button>
          </div>
        </div>
      </div>

      <div className="footer">
        <div style={{ display:"flex",alignItems:"center",gap:8 }}>
          <div style={{ width:28,height:28,background:"var(--navy)",borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14 }}>🚗</div>
          <span style={{ fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700,color:"var(--navy)",fontSize:14 }}>RentTrack</span>
        </div>
        <span style={{ fontSize:12,color:"var(--text-muted)" }}>© 2025 RentTrack · Car Rental Management System</span>
      </div>
    </div>
  );
}

// ─── LOGIN MODAL ──────────────────────────────────────────
function LoginModal({ onClose, onLogin }) {
  const [role, setRole] = useState("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (role === "owner") {
      if (!password) { setError("Please enter the owner password."); return; }
      if (password !== "PASSWORD") { setError("Incorrect password."); return; }
      onLogin({ id:"owner", name:"Fleet Owner", role:"owner" });
    } else {
      if (!name.trim() || !email.trim()) { setError("Please fill in all fields."); return; }
      if (!email.includes("@")) { setError("Enter a valid email."); return; }
      onLogin({ id:`c-${Date.now()}`, name:name.trim(), email, role:"customer" });
    }
  };

  return (
    <div className="overlay" onClick={e => e.target===e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-logo"><div className="modal-logo-dot"/><div className="modal-logo-text">RentTrack</div></div>
        <h2>Sign In</h2>
        <p className="modal-sub">Access your {role==="owner"?"fleet management":"rental"} account.</p>
        <div className="role-tabs">
          <button className={`role-tab ${role==="customer"?"active":""}`} onClick={() => { setRole("customer"); setError(""); }}>👤 Customer</button>
          <button className={`role-tab ${role==="owner"?"active":""}`}    onClick={() => { setRole("owner");    setError(""); }}>🏢 Fleet Owner</button>
        </div>
        {role==="customer" ? (
          <>
            <div className="inp-group"><label className="inp-label">Full Name</label><input className="inp" placeholder="e.g. Ahmed Hassan" value={name} onChange={e=>setName(e.target.value)}/></div>
            <div className="inp-group"><label className="inp-label">Email Address</label><input className="inp" type="email" placeholder="you@email.com" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()}/></div>
          </>
        ) : (
          <div className="inp-group">
            <label className="inp-label">Owner Password</label>
            <input className="inp" type="password" placeholder="Enter owner access password" value={password} onChange={e=>setPassword(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()}/>
            <div className="inp-hint">🔒 Restricted to authorized fleet owners only</div>
          </div>
        )}
        {error && <div className="error-msg">⚠ {error}</div>}
        <div className="modal-actions">
          <button className="modal-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-primary" style={{ flex:1,padding:"10px",fontSize:14 }} onClick={submit}>Sign In</button>
        </div>
      </div>
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────
export default function App() {
  const [screen, setScreen]       = useState("landing");
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser]           = useState(null);
  const [cars, setCars]           = useState([]);
  const [bookings, setBookings]   = useState([]);

  useEffect(() => {
    let cancelled = false;

    async function fetchCars() {
      try {
        const res = await fetch("/api/cars");
        if (!res.ok) throw new Error("Failed to fetch cars");
        const data = await res.json();
        const mapped = Array.isArray(data) ? data.map(mapDbCar) : [];
        if (!cancelled) setCars(mapped);
      } catch (err) {
        console.error("Error loading cars from API:", err);
        if (!cancelled) setCars([]);
      }
    }

    fetchCars();
    return () => { cancelled = true; };
  }, []);

  const handleLogin  = u => { setUser(u); setShowLogin(false); setScreen("dashboard"); };
  const handleLogout = () => { setUser(null); setScreen("landing"); };
  const addBooking   = b => setBookings(prev => [...prev, b]);

  return (
    <>
      <style>{css}</style>
      {screen === "landing" && (
        <>
          <Landing onGetStarted={() => setShowLogin(true)} cars={cars}/>
          {showLogin && <LoginModal onClose={() => setShowLogin(false)} onLogin={handleLogin}/>}
        </>
      )}
      {screen === "dashboard" && user?.role === "customer" && (
        <CustomerDashboard user={user} onLogout={handleLogout} cars={cars} bookings={bookings} onAddBooking={addBooking}/>
      )}
      {screen === "dashboard" && user?.role === "owner" && (
        <OwnerApp user={user} onLogout={handleLogout} cars={cars} setCars={setCars} bookings={bookings} setBookings={setBookings}/>
      )}
    </>
  );
}
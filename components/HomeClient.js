'use client';
import { useEffect } from 'react';

const CSS = `
  image-slot#team-photo{display:block;width:100%;height:100%;}
  *{box-sizing:border-box;}
  html{scroll-behavior:smooth;}
  body{margin:0;background:#0d1320;color:#edeff3;font-family:'Rubik',-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overflow-x:clip;}
  h1,.ast-h1{font-family:'Inter',-apple-system,sans-serif;letter-spacing:-0.02em;}
  h2,h3,.ast-h2,.ast-feat-title{font-family:'Rubik',-apple-system,sans-serif;}
  ::selection{background:rgba(201,164,92,0.3);color:#fff;}
  @keyframes ast-marquee{from{transform:translateX(0);}to{transform:translateX(-50%);}}
  @keyframes ast-blobA{0%{transform:translate(-18%,-12%) scale(1);}50%{transform:translate(12%,8%) scale(1.18);}100%{transform:translate(-18%,-12%) scale(1);}}
  @keyframes ast-blobB{0%{transform:translate(20%,14%) scale(1.1);}50%{transform:translate(-14%,-6%) scale(0.9);}100%{transform:translate(20%,14%) scale(1.1);}}
  @keyframes ast-ctaspin{to{transform:rotate(360deg);}}
  @media (prefers-reduced-motion: reduce){.ast-cta-blob,.ast-cta-spin{animation:none!important;}}
  @keyframes ast-pulse{0%{transform:scale(1);opacity:.65;}50%{transform:scale(2.4);opacity:0;}100%{transform:scale(1);opacity:0;}}
  @keyframes ast-float{0%,100%{transform:translateY(0);}50%{transform:translateY(-6px);}}
  .ast-reveal{opacity:1;transform:none;transition:opacity .8s cubic-bezier(.16,1,.3,1),transform .8s cubic-bezier(.16,1,.3,1);}
  .ast-reveal.ast-hidden{opacity:0;transform:translateY(26px);}
  .ast-reveal.ast-in{opacity:1;transform:none;}
  .ast-navlink{position:relative;color:#b8c0cc;text-decoration:none;font-size:14px;font-weight:400;transition:color .25s ease;}
  .ast-navlink:hover{color:#edeff3;}
  .ast-navlink::after{content:"";position:absolute;left:0;right:0;bottom:-6px;height:1px;background:#c9a45c;transform:scaleX(0);transform-origin:left;transition:transform .3s ease;}
  .ast-navlink:hover::after{transform:scaleX(1);}
  .ast-cta{position:relative;transition:transform .3s cubic-bezier(.16,1,.3,1),box-shadow .3s ease,background .25s ease;}
  .ast-cta:hover{transform:translateY(-2px);}
  .ast-ghost{transition:background .25s ease,border-color .25s ease,transform .3s ease;}
  .ast-ghost:hover{background:rgba(255,255,255,0.05);transform:translateY(-2px);}
  .ast-marquee-track{display:flex;width:max-content;gap:64px;animation:ast-marquee 48s linear infinite;}
  .ast-mwall:hover .ast-marquee-track{animation-play-state:paused;}
  @media (max-width:860px){.ast-nav-links{display:none!important;}}
  /* shared */
  .ast-wrap{max-width:1232px;margin:0 auto;padding:0 24px;}
  .ast-eyebrow{font-family:'JetBrains Mono',monospace;font-weight:500;font-size:11.5px;letter-spacing:3.23px;color:#c9a45c;}
  .ast-h2{font-weight:300;font-size:clamp(30px,4.4vw,48px);line-height:1.12;letter-spacing:-1.1px;color:#edeff3;margin:0;text-wrap:balance;}
  .ast-card{background:linear-gradient(180deg,#1a2438 0%,#131b2c 100%);box-shadow:inset 0 0 0 1px #243044,0 24px 60px -28px rgba(0,0,0,0.7);border-radius:16px;transition:transform .35s cubic-bezier(.16,1,.3,1),box-shadow .35s ease;}
  .ast-livedot{position:relative;width:6px;height:6px;border-radius:50%;background:#5fb98e;}
  .ast-livedot::after{content:"";position:absolute;inset:0;border-radius:50%;background:#5fb98e;animation:ast-pulse 2.4s ease-out infinite;}
  /* mock card chrome */
  .ast-mock{position:relative;border-radius:16px;overflow:hidden;background:rgba(15,26,46,0.92);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.07),0 30px 80px -40px rgba(0,0,0,0.9);}
  .ast-mock-bar{display:flex;align-items:center;gap:8px;height:50px;padding:0 16px;background:rgba(19,27,44,0.7);border-bottom:1px solid #243044;font-family:'JetBrains Mono',monospace;font-size:11.2px;letter-spacing:1.6px;}
  .ast-mock-body{padding:16px;background:#0a1018;}
  .ast-pill{display:inline-flex;align-items:center;gap:7px;height:24px;padding:0 11px;border-radius:9999px;background:rgba(13,19,32,0.6);box-shadow:inset 0 0 0 1px #243044;font-family:'JetBrains Mono',monospace;font-size:9.6px;letter-spacing:1.9px;color:#7c8698;}
  .ast-insight{display:inline-flex;align-items:center;gap:8px;padding:3px 11px;border-radius:9999px;background:rgba(11,20,34,0.85);backdrop-filter:blur(8px);box-shadow:inset 0 0 0 1px rgba(52,214,198,0.25);font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1.1px;color:#34d6c6;opacity:0;transform:translateY(4px);transition:opacity .4s ease,transform .4s ease;}
  .ast-mock:hover .ast-insight{opacity:1;transform:none;}
  /* tour (stacked feature rows) */
  .ast-tour{position:relative;}
  .ast-tour-sticky{display:block;}
  .ast-panel-inner{align-items:center;width:100%;max-width:1232px;margin:0 auto;padding:0 24px;}
  .ast-pills{display:flex;gap:7px;}
  .ast-pills>span{height:4px;width:16px;border-radius:9999px;background:#34425c;}
  .ast-pills>span.on{width:32px;background:#c9a45c;}
  .ast-feat-num{font-family:'JetBrains Mono',monospace;font-size:14px;letter-spacing:2.8px;color:#c9a45c;}
  .ast-feat-title{font-weight:300;font-size:clamp(28px,3.4vw,42px);line-height:1.08;letter-spacing:-1px;color:#edeff3;margin:14px 0 0;}
  .ast-feat-desc{font-size:18px;line-height:1.6;color:#b8c0cc;margin:20px 0 0;max-width:440px;}
  .ast-panel{position:relative;}
  .ast-tour-grid{position:relative;}
  @media (min-width:920px){
    .ast-tour-grid{display:grid;grid-template-columns:0.82fr 1.18fr;column-gap:56px;max-width:1232px;margin:0 auto;padding:0 24px;align-items:start;}
    .ast-step{grid-column:1;min-height:94vh;display:flex;flex-direction:column;justify-content:center;}
    .ast-dash{grid-column:2;grid-row:1 / -1;align-self:start;position:sticky;top:clamp(84px,calc(50vh - 240px),210px);opacity:0;transition:opacity .5s ease;pointer-events:none;}
    .ast-dash.ast-on{opacity:1;pointer-events:auto;}
  }
  @media (max-width:919px){
    .ast-tour-grid{display:flex;flex-direction:column;max-width:600px;margin:0 auto;padding:0 24px;}
    .ast-step{padding:50px 0 24px;}
    .ast-dash{position:static;opacity:1;height:auto;width:100%!important;max-width:none!important;margin-bottom:6px;pointer-events:auto;}
    .ast-pills{display:none;}
    .ast-feat-desc{max-width:none;}
    .ast-feat-num{margin-top:0!important;}
  }
  /* generic responsive grids */
  .ast-grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;}
  .ast-grid-2{display:grid;grid-template-columns:1fr 1fr;gap:24px;}
  @media (max-width:960px){.ast-grid-3{grid-template-columns:1fr;}.ast-grid-2{grid-template-columns:1fr;}}
  .ast-split{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;}
  @media (max-width:900px){.ast-split{grid-template-columns:1fr;gap:36px;}}
  .ast-stats-4{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;}
  @media (max-width:720px){.ast-stats-4{grid-template-columns:repeat(2,1fr);row-gap:36px;}}
  .ast-ur-cols{display:grid;grid-template-columns:1.32fr 1fr;gap:10px;}
  @media (max-width:780px){.ast-ur-cols{grid-template-columns:1fr;}}
  .ast-chip:hover{background:rgba(201,164,92,0.07)!important;box-shadow:inset 0 0 0 1px rgba(201,164,92,0.4)!important;}
  .ast-prow:hover{background:#10192c!important;box-shadow:inset 0 0 0 1px rgba(201,164,92,0.3)!important;}
  .ast-frow:hover{box-shadow:inset 0 0 0 1px rgba(52,214,198,0.4)!important;transform:translateY(-1px);}
  .ast-fcard:hover{transform:translateY(-4px);box-shadow:inset 0 0 0 1px rgba(201,164,92,0.35),0 30px 70px -34px rgba(0,0,0,0.8)!important;}
  .ast-fcard:hover .ast-ficon{background:rgba(201,164,92,0.12)!important;box-shadow:inset 0 0 0 1px rgba(201,164,92,0.5)!important;}
  /* security & compliance certs */
  .ast-cert{transition:transform .4s cubic-bezier(.16,1,.3,1),box-shadow .4s ease;}
  .ast-cert:hover{transform:translateY(-6px);box-shadow:inset 0 0 0 1px rgba(201,164,92,0.35),0 34px 76px -38px rgba(0,0,0,0.85)!important;}
  .ast-cert-plinth{transition:box-shadow .4s ease,background .4s ease;}
  .ast-cert:hover .ast-cert-plinth{box-shadow:inset 0 0 0 1px rgba(201,164,92,0.45);background:radial-gradient(62% 62% at 50% 40%,rgba(201,164,92,0.12),rgba(201,164,92,0));}
  .ast-cert img{filter:saturate(0) brightness(1.55);opacity:.66;transition:filter .4s ease,opacity .4s ease,transform .4s cubic-bezier(.16,1,.3,1);}
  .ast-cert:hover img{filter:saturate(0) brightness(1.85);opacity:1;transform:scale(1.06);}
  .ast-cert-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}
  @media (max-width:880px){.ast-cert-grid{grid-template-columns:repeat(2,1fr);}}
  @media (max-width:460px){.ast-cert-grid{grid-template-columns:1fr;max-width:300px;margin-left:auto;margin-right:auto;}}
  .ast-tab{cursor:pointer;transition:background .25s ease,box-shadow .25s ease,color .25s ease;}
  .ast-fig:hover{box-shadow:inset 0 0 0 1px rgba(201,164,92,0.28)!important;}
  .ast-flink{color:#7c8698;text-decoration:none;font-size:14px;transition:color .2s ease;}
  .ast-flink:hover{color:#edeff3;}
  .ast-float{transition:transform .35s cubic-bezier(.16,1,.3,1),box-shadow .35s ease;animation:ast-float 5s ease-in-out infinite;}
  .ast-float:hover{transform:scale(1.09);box-shadow:0 16px 50px -10px rgba(201,164,92,0.85)!important;}
  .ast-grid-3-testi{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;}
  @media (max-width:980px){.ast-grid-3-testi{grid-template-columns:1fr;max-width:560px;margin-left:auto;margin-right:auto;}}
  .ast-foot-grid{display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr;gap:40px;}
  @media (max-width:820px){.ast-foot-grid{grid-template-columns:1fr 1fr;gap:36px;}}
  @media (max-width:520px){.ast-foot-grid{grid-template-columns:1fr;gap:32px;}}
  @media (max-width:600px){.ast-hbr{display:none;}}
  html{overflow-x:clip;}
  /* === premium upgrade === */
  @keyframes ast-grow{from{transform:scaleX(0);}to{transform:scaleX(1);}}
  @keyframes ast-glow{0%,100%{box-shadow:0 14px 46px -18px rgba(201,164,92,0.55);}50%{box-shadow:0 20px 64px -16px rgba(201,164,92,0.85);}}
  @keyframes ast-floaty{0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);}}
  .ast-mock{transition:transform .5s cubic-bezier(.16,1,.3,1),box-shadow .5s ease;}
  .ast-mock::before{content:"";position:absolute;top:0;left:0;right:0;height:38%;border-radius:16px 16px 0 0;pointer-events:none;background:linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0) 100%);z-index:6;}
  .ast-mock-bar{backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);background:linear-gradient(180deg,rgba(26,36,56,0.88),rgba(19,27,44,0.72));}
  .ast-mock:hover{transform:translateY(-6px);box-shadow:inset 0 0 0 1px rgba(201,164,92,0.18),0 44px 96px -46px rgba(0,0,0,0.96),0 0 64px -34px rgba(52,214,198,0.45);}
  .ast-bar-fill{transform-origin:left center;animation:ast-grow 1.1s cubic-bezier(.16,1,.3,1) both;}
  .ast-cta-primary{animation:ast-glow 3.4s ease-in-out infinite;}
  .ast-float-soft{animation:ast-floaty 7s ease-in-out infinite;}
  .ast-mcta{position:fixed;left:12px;right:12px;bottom:12px;z-index:95;display:none;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px 10px 16px;border-radius:16px;background:rgba(13,19,32,0.82);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px rgba(201,164,92,0.25),0 18px 50px -16px rgba(0,0,0,0.85);}
  @media (max-width:760px){.ast-mcta{display:flex;}.ast-float{display:none;}}
  /* === demo / waitlist modal === */
  .ast-modal{position:fixed;inset:0;z-index:1000;display:none;align-items:center;justify-content:center;padding:20px;}
  .ast-modal.ast-modal-open{display:flex;}
  .ast-modal-backdrop{position:absolute;inset:0;background:rgba(7,11,19,0.64);backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px);opacity:0;transition:opacity .35s cubic-bezier(.16,1,.3,1);}
  .ast-modal-open .ast-modal-backdrop{opacity:1;}
  .ast-modal-card{position:relative;width:100%;max-width:548px;max-height:calc(100vh - 40px);overflow-y:auto;border-radius:20px;background:linear-gradient(180deg,#1a2438 0%,#131b2c 100%);box-shadow:inset 0 0 0 1px #243044,0 50px 120px -42px rgba(0,0,0,0.9);padding:34px 34px 30px;opacity:0;transform:translateY(18px) scale(.972);transition:opacity .42s cubic-bezier(.16,1,.3,1),transform .42s cubic-bezier(.16,1,.3,1);}
  .ast-modal-open .ast-modal-card{opacity:1;transform:none;}
  .ast-modal-close{position:absolute;top:17px;right:17px;width:34px;height:34px;border:none;border-radius:50%;background:rgba(255,255,255,0.04);box-shadow:inset 0 0 0 1px #243044;color:#b8c0cc;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background .25s ease,color .25s ease,box-shadow .25s ease;}
  .ast-modal-close:hover{background:rgba(201,164,92,0.12);color:#edeff3;box-shadow:inset 0 0 0 1px rgba(201,164,92,0.4);}
  .ast-flabel{display:block;font-family:'Rubik',sans-serif;font-size:12.5px;font-weight:400;letter-spacing:.2px;color:#aeb6c4;margin-bottom:7px;}
  .ast-field{width:100%;height:46px;border:none;border-radius:10px;background:rgba(13,19,32,0.6);box-shadow:inset 0 0 0 1px #243044;color:#edeff3;font-family:'Rubik',sans-serif;font-size:14.5px;padding:0 14px;transition:box-shadow .25s ease,background .25s ease;outline:none;}
  textarea.ast-field{height:auto;min-height:86px;padding:12px 14px;resize:vertical;line-height:1.5;}
  .ast-field::placeholder{color:#5d6679;}
  .ast-field:focus{box-shadow:inset 0 0 0 1px #c9a45c,0 0 0 3px rgba(201,164,92,0.15);background:rgba(13,19,32,0.85);}
  .ast-field.ast-invalid{box-shadow:inset 0 0 0 1px #d4634f,0 0 0 3px rgba(212,99,79,0.14);}
  select.ast-field{appearance:none;-webkit-appearance:none;cursor:pointer;padding-right:38px;background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5' stroke='%237c8698' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;}
  select.ast-field option{background:#131b2c;color:#edeff3;}
  .ast-err{display:none;margin-top:6px;font-family:'Rubik',sans-serif;font-size:11.5px;line-height:1.3;color:#e08574;}
  .ast-field-wrap.ast-show-err .ast-err{display:block;}
  .ast-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
  .ast-form-grid .ast-col-2{grid-column:1 / -1;}
  .ast-modal-submit{transition:transform .3s cubic-bezier(.16,1,.3,1),box-shadow .3s ease;}
  .ast-modal-submit:hover{transform:translateY(-2px);box-shadow:0 16px 44px -16px rgba(201,164,92,0.7);}
  /* === teams / human section === */
  .ast-team-grid{display:grid;grid-template-columns:0.92fr 1.08fr;gap:56px;align-items:center;}
  .ast-team-media{transition:box-shadow .4s ease,transform .4s cubic-bezier(.16,1,.3,1);}
  .ast-team-media:hover{transform:translateY(-4px);box-shadow:inset 0 0 0 1px rgba(201,164,92,0.22),0 40px 96px -46px rgba(0,0,0,0.9)!important;}
  .ast-team-point{transition:transform .35s cubic-bezier(.16,1,.3,1),box-shadow .35s ease,background .35s ease;}
  .ast-team-point:hover{transform:translateX(4px);background:rgba(26,36,56,0.72)!important;box-shadow:inset 0 0 0 1px rgba(201,164,92,0.32)!important;}
  @media (max-width:900px){.ast-team-grid{grid-template-columns:1fr;gap:34px;}.ast-team-media{height:320px!important;}}
  @media (max-width:540px){.ast-form-grid{grid-template-columns:1fr;}.ast-modal-card{padding:28px 20px 24px;}}
  @media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important;}.ast-reveal,.ast-panel{opacity:1!important;transform:none!important;}}
`;

const HTML = `
<div data-screen-label="Astrello — Care Compass home" style="position:relative;width:100%;background:#0d1320;color:#edeff3;font-family:'Rubik',sans-serif;">

  <!-- ============ NAV ============ -->
  <header style="position:fixed;top:16px;left:0;right:0;z-index:100;display:flex;justify-content:center;padding:0 16px;pointer-events:none;">
    <nav style="position:relative;pointer-events:auto;width:100%;max-width:1024px;height:58px;display:flex;align-items:center;gap:8px;padding:0 9px 0 21px;border-radius:9999px;background:rgba(13,19,32,0.55);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:inset 0 0 0 1px rgba(36,48,68,0.6);">
      <a href="#top" style="display:flex;align-items:center;gap:9px;text-decoration:none;">
        <span style="display:inline-flex;width:21px;height:21px;color:#c9a45c;">
          <svg viewBox="0 0 25 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M 10.816 0.006 L 15.17 8.287 L 0 23.999 Z"></path><path d="M 20.162 17.555 L 24.361 23.999 L 16.602 23.999 L 11.126 14.324 Z"></path></svg>
        </span>
        <span style="font-weight:600;font-size:18.4px;letter-spacing:-0.18px;color:#edeff3;">Astrello</span>
      </a>
      <div class="ast-nav-links" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:30px;">
        <a class="ast-navlink" href="#platform">Platform</a>
        <a class="ast-navlink" href="#audiences">Who it's for</a>
        <a class="ast-navlink" href="#proof">Proof</a>
        <a class="ast-navlink" href="/about">About</a>
      </div>
      <a class="ast-cta" href="#demo" style="margin-left:auto;display:flex;align-items:center;justify-content:center;height:40px;padding:0 20px;border-radius:9999px;background:#c9a45c;color:#0d1320;font-size:14px;font-weight:500;text-decoration:none;">Book a demo</a>
    </nav>
  </header>

  <!-- ============ HERO ============ -->
  <section id="top" style="position:relative;width:100%;min-height:760px;overflow:hidden;display:flex;align-items:center;justify-content:center;">
    <video autoplay="" muted="" loop="" playsinline="" poster="/assets/hero-bg.png" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;"><source src="/assets/hero.av1.mp4" type="video/mp4"></video>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,16,28,0.5) 0%,rgba(11,16,28,0.34) 50%,rgba(11,16,28,0.14) 78%,rgba(11,16,28,0) 90%,#0d1320 100%);"></div>
    <div style="position:absolute;inset:0;background:radial-gradient(72% 60% at 50% 43%,rgba(6,10,18,0.74) 0%,rgba(6,10,18,0.42) 46%,rgba(6,10,18,0) 76%);"></div>
    <div style="position:absolute;inset:0;background:radial-gradient(80% 60% at 50% 40%,#000 0%,rgba(0,0,0,0) 75%);opacity:.18;mix-blend-mode:multiply;"></div>
    <div style="position:relative;z-index:2;width:100%;max-width:920px;padding:150px 24px 90px;text-align:center;">
      <div class="ast-reveal" style="font-family: Rubik; font-weight: 500; font-size: 11.5px; letter-spacing: 3.23px; color: #C9A45C; text-transform: uppercase; margin-bottom: 26px">The bridge between insight and action</div>
      <h1 class="ast-reveal" data-hero-title="" style="margin: 0; font-weight: 300; font-size: clamp(38px,5.6vw,72px); line-height: 1.05; letter-spacing: -1.8px; color: #ffffff; text-shadow: 0 2px 18px rgba(0,0,0,0.45); font-family: Inter">Dashboards tell you<br class="ast-hbr">what's wrong.&nbsp;<br><span style="color:#C9A45C;">Care Compass<br class="ast-hbr">does something about it.</span></h1>
      <p class="ast-reveal" style="margin: 26px auto 0; max-width: 660px; font-weight: 300; font-size: 18px; line-height: 1.625; color: #b8c0cc; text-shadow: 0 1px 12px rgba(0,0,0,0.5); font-family: Rubik">The AI population health platform for value-based care — built for ACOs, IPAs, health plans, and risk-bearing provider groups. See your whole network, surface the patients who matter, and act without ever leaving the chart.</p>
      <div class="ast-reveal" style="display:flex;flex-wrap:wrap;gap:16px;justify-content:center;margin-top:36px;">
        <a class="ast-cta ast-cta-primary" href="#demo" style="display:flex;align-items:center;justify-content:center;height:54px;padding:0 32px;border-radius:9999px;background:#c9a45c;color:#0d1320;font-size:16px;font-weight:600;text-decoration:none;box-shadow:0 14px 50px -16px rgba(201,164,92,0.6);">Book your free demo</a>
        <a class="ast-ghost" href="#platform" style="display:flex;align-items:center;justify-content:center;gap:10px;height:54px;padding:0 28px;border-radius:9999px;background:rgba(255,255,255,0.02);color:#edeff3;font-size:16px;font-weight:400;text-decoration:none;box-shadow:inset 0 0 0 1px #34425c;">See the platform in action
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8h9M8.5 4l4 4-4 4" stroke="#edeff3" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"></path></svg>
        </a>
      </div>
      <div class="ast-reveal" style="display:flex;flex-wrap:wrap;gap:10px 22px;justify-content:center;margin-top:24px;font-family:'JetBrains Mono',monospace;font-size:10.6px;letter-spacing:1.3px;color:#7c8698;">
        <span style="display: inline-flex; align-items: center; gap: 7px; font-family: Rubik"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.3l2.2 2.2 4.8-5" stroke="#5fb98e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>30-minute personalized walkthrough</span>
        <span style="display: inline-flex; align-items: center; gap: 7px; font-family: Rubik"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.3l2.2 2.2 4.8-5" stroke="#5fb98e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>Runs on your own population</span>
        <span style="display: inline-flex; align-items: center; gap: 7px; font-family: Rubik"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.3l2.2 2.2 4.8-5" stroke="#5fb98e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>No slideware</span>
      </div>
    </div>
  </section>

  <!-- ============ LOGO WALL ============ -->
  <section style="position:relative;width:100%;background:rgba(19,27,44,0.3);border-top:1px solid #243044;border-bottom:1px solid #243044;padding:57px 0 61px;">
    <div style="text-align: center; font-weight: 400; font-size: 11.2px; letter-spacing: 2.69px; color: #7c8698; margin-bottom: 36px; font-family: Rubik; text-transform: uppercase">Trusted by the networks behind value-based care</div>
    <div class="ast-mwall" style="position:relative;width:100%;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 96px,#000 calc(100% - 96px),transparent);mask-image:linear-gradient(90deg,transparent,#000 96px,#000 calc(100% - 96px),transparent);">
      <div class="ast-marquee-track" data-marquee=""></div>
    </div>
  </section>

  <!-- ============ STATS ============ -->
  <section style="width:100%;border-bottom:1px solid #243044;">
    <div style="max-width:1232px;margin:0 auto;padding:48px 24px;display:grid;grid-template-columns:repeat(4,1fr);gap:24px;text-align:center;" data-stats="">
      <div class="ast-reveal"><div data-count="200" data-prefix="$" data-suffix="M+" style="font-weight: 300; font-size: clamp(40px,4.4vw,60px); line-height: 1; letter-spacing: -1.5px; color: #c9a45c; font-family: Inter">$200M+</div><div style="margin-top:14px;font-family:'JetBrains Mono',monospace;font-size:11.2px;letter-spacing:1.4px;color:#7c8698;">Cumulative shared savings</div></div>
      <div class="ast-reveal"><div data-count="900" data-suffix="K+" style="font-weight: 300; font-size: clamp(40px,4.4vw,60px); line-height: 1; letter-spacing: -1.5px; color: #c9a45c; font-family: Inter">900K+</div><div style="margin-top:14px;font-family:'JetBrains Mono',monospace;font-size:11.2px;letter-spacing:1.4px;color:#7c8698;">Lives under management</div></div>
      <div class="ast-reveal"><div data-count="90" data-suffix="%" style="font-weight: 300; font-size: clamp(40px,4.4vw,60px); line-height: 1; letter-spacing: -1.5px; color: #c9a45c; font-family: Inter">90%</div><div style="margin-top:14px;font-family:'JetBrains Mono',monospace;font-size:11.2px;letter-spacing:1.4px;color:#7c8698;">Average quality score</div></div>
      <div class="ast-reveal"><div data-count="37" style="font-weight: 300; font-size: clamp(40px,4.4vw,60px); line-height: 1; letter-spacing: -1.5px; color: #c9a45c; font-family: Inter">37</div><div style="margin-top:14px;font-family:'JetBrains Mono',monospace;font-size:11.2px;letter-spacing:1.4px;color:#7c8698;">States with active coverage</div></div>
    </div>
  </section>

  <!-- ============ LAST MILE ============ -->
  <section id="platform" style="position:relative;width:100%;overflow:hidden;scroll-margin-top:90px;">
    <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:864px;max-width:90%;height:360px;border-radius:9999px;background:radial-gradient(50% 50% at 50% 50%,rgba(91,141,217,0.1) 0%,rgba(91,141,217,0) 70%);opacity:.5;pointer-events:none;"></div>
    <div style="position:relative;max-width:1232px;margin:0 auto;padding:120px 24px;">
      <div class="ast-reveal" style="font-family: Rubik; font-weight: 500; font-size: 11.5px; letter-spacing: 3.23px; color: #c9a45c; margin-bottom: 28px; text-transform: uppercase">The last mile</div>
      <h2 data-fill="" style="margin:0;max-width:880px;font-weight:300;font-size:clamp(30px,4.4vw,57.6px);line-height:1.18;letter-spacing:-1.44px;color:#edeff3;">Population health has a last-mile problem. The data exists. The insights exist. What's missing is the bridge between insight and action.</h2>
    </div>
  </section>

  <!-- ============ FEATURE TOUR (pinned) ============ -->
  <section class="ast-tour" data-tour-root="" aria-label="Platform tour">
    <div class="ast-tour-sticky">

      <!-- Panel 01 — Command center -->
      <div class="ast-panel ast-active" data-panel="0">
        <div class="ast-panel-inner">
          <div>
            <div class="ast-pills"><span class="on"></span><span></span><span></span><span></span></div>
            <div class="ast-feat-num" style="margin-top:22px;">01</div>
            <h3 class="ast-feat-title">See everything</h3>
            <p class="ast-feat-desc">Your entire network in one command center. Attributed lives, shared savings, quality measures, and cost trends, all live, all in one place.</p>
          </div>
          <div class="ast-mock" style="max-width:600px;justify-self:end;width:100%;">
            <div class="ast-mock-bar">
              <span style="display:inline-flex;width:14px;height:14px;color:#c9a45c;"><svg viewBox="0 0 25 24" width="14" height="14" fill="currentColor"><path d="M 10.816 0.006 L 15.17 8.287 L 0 23.999 Z"></path><path d="M 20.162 17.555 L 24.361 23.999 L 16.602 23.999 L 11.126 14.324 Z"></path></svg></span>
              <span style="color:#7c8698;letter-spacing:2px;">Care Compass</span>
              <span style="color:rgba(124,134,152,0.5);font-family:Manrope;font-size:14px;letter-spacing:0;">/</span>
              <span style="color:#b8c0cc;letter-spacing:1.5px;">Network command center</span>
              <span class="ast-pill" style="margin-left:auto;"><span class="ast-livedot"></span>Live</span>
            </div>
            <div class="ast-mock-body" style="display:flex;flex-direction:column;gap:9px;">
              <div style="display:flex;justify-content:flex-end;font-family:'JetBrains Mono',monospace;font-size:9.4px;letter-spacing:1.3px;color:#7c8ba6;">Demo network · de-identified sample data</div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">
                <div style="background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:10px;"><div style="font-family:'JetBrains Mono',monospace;font-size:8.6px;letter-spacing:1px;color:#7c8ba6;">Practices</div><div style="font-size:19px;font-weight:400;color:#e8eefb;margin-top:6px;">115</div><div style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#5b6b86;margin-top:3px;">103 with patients</div></div>
                <div style="background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:10px;"><div style="font-family:'JetBrains Mono',monospace;font-size:8.6px;letter-spacing:1px;color:#7c8ba6;">NPIs</div><div style="font-size:19px;font-weight:400;color:#e8eefb;margin-top:6px;">1,323</div><div style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#5b6b86;margin-top:3px;">Network-aligned</div></div>
                <div style="background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:10px;"><div style="font-family:'JetBrains Mono',monospace;font-size:8.6px;letter-spacing:1px;color:#7c8ba6;">Attributed lives</div><div style="font-size:19px;font-weight:400;color:#e8eefb;margin-top:6px;">55,126</div><div style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#5b6b86;margin-top:3px;">~479 per practice</div></div>
                <div style="background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:10px;"><div style="font-family:'JetBrains Mono',monospace;font-size:8.6px;letter-spacing:1px;color:#7c8ba6;">Shared savings</div><div style="font-size:19px;font-weight:400;color:#c9a45c;margin-top:6px;">$60M</div><div style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#5b6b86;margin-top:3px;">8.1% rate</div></div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <div style="background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:11px;">
                  <div style="display:flex;justify-content:space-between;align-items:baseline;"><span style="font-family:'JetBrains Mono',monospace;font-size:8.8px;letter-spacing:.8px;color:#aebbd4;">Care transitions</span><span style="font-size:15px;color:#34d6c6;">84%<span style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#7c8ba6;margin-left:4px;letter-spacing:.5px;">At goal</span></span></div>
                  <div style="display:flex;align-items:flex-end;gap:8px;height:54px;margin-top:10px;position:relative;">
                    <div style="position:absolute;left:0;right:0;bottom:42px;border-top:1px dashed rgba(201,164,92,0.45);"></div>
                    <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;"><div style="width:100%;max-width:18px;height:62%;border-radius:3px;background:linear-gradient(180deg,#34d6c6,#1f8a7f);opacity:.55;"></div><span style="font-family:'JetBrains Mono',monospace;font-size:7px;color:#5b6b86;">Q3</span></div>
                    <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;"><div style="width:100%;max-width:18px;height:72%;border-radius:3px;background:linear-gradient(180deg,#34d6c6,#1f8a7f);opacity:.7;"></div><span style="font-family:'JetBrains Mono',monospace;font-size:7px;color:#5b6b86;">Q4</span></div>
                    <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;"><div style="width:100%;max-width:18px;height:84%;border-radius:3px;background:linear-gradient(180deg,#34d6c6,#1f8a7f);"></div><span style="font-family:'JetBrains Mono',monospace;font-size:7px;color:#5b6b86;">Q1</span></div>
                    <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;"><div style="width:100%;max-width:18px;height:88%;border-radius:3px;background:linear-gradient(180deg,#c9a45c,#9a7a3a);"></div><span style="font-family:'JetBrains Mono',monospace;font-size:7px;color:#7c8ba6;">Prelim</span></div>
                  </div>
                  <div style="font-family:'JetBrains Mono',monospace;font-size:7.6px;color:#5b6b86;margin-top:7px;letter-spacing:.5px;">TCM completion · Goal 80%</div>
                </div>
                <div style="background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:11px;">
                  <div style="display:flex;justify-content:space-between;align-items:baseline;"><span style="font-family:'JetBrains Mono',monospace;font-size:8.8px;letter-spacing:.8px;color:#aebbd4;">Gaps in care</span><span style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#7c8ba6;">50,618 open</span></div>
                  <div style="margin-top:9px;display:flex;flex-direction:column;gap:6px;">
                    <div><div style="display:flex;justify-content:space-between;font-size:8.4px;color:#93a1bd;"><span>Breast Cancer Screening</span><span style="color:#c2ccde;">72%</span></div><div style="height:3px;border-radius:9999px;background:rgba(255,255,255,0.07);margin-top:3px;"><div style="width:72%;height:100%;border-radius:9999px;background:#34d6c6;"></div></div></div>
                    <div><div style="display:flex;justify-content:space-between;font-size:8.4px;color:#93a1bd;"><span>Controlling Blood Pressure</span><span style="color:#c2ccde;">64%</span></div><div style="height:3px;border-radius:9999px;background:rgba(255,255,255,0.07);margin-top:3px;"><div style="width:64%;height:100%;border-radius:9999px;background:#34d6c6;"></div></div></div>
                    <div><div style="display:flex;justify-content:space-between;font-size:8.4px;color:#93a1bd;"><span>Diabetes Management</span><span style="color:#c2ccde;">58%</span></div><div style="height:3px;border-radius:9999px;background:rgba(255,255,255,0.07);margin-top:3px;"><div style="width:58%;height:100%;border-radius:9999px;background:#c9a45c;"></div></div></div>
                    <div><div style="display:flex;justify-content:space-between;font-size:8.4px;color:#93a1bd;"><span>Depression Screening</span><span style="color:#c2ccde;">41%</span></div><div style="height:3px;border-radius:9999px;background:rgba(255,255,255,0.07);margin-top:3px;"><div style="width:41%;height:100%;border-radius:9999px;background:#e07a6f;"></div></div></div>
                  </div>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:0.8fr 1.2fr;gap:8px;">
                <div style="background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:11px;display:flex;flex-direction:column;justify-content:center;"><span style="font-family:'JetBrains Mono',monospace;font-size:8.6px;letter-spacing:.8px;color:#aebbd4;">Risk adjustment · RAF</span><div style="display:flex;align-items:baseline;gap:7px;margin-top:7px;"><span style="font-size:24px;font-weight:300;color:#edeff3;letter-spacing:-0.5px;">1.112</span><span style="font-size:11px;color:#5fb98e;">+0.029</span></div><span style="font-family:'JetBrains Mono',monospace;font-size:7.6px;color:#5b6b86;margin-top:5px;">vs prior period</span></div>
                <div style="background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:11px;">
                  <span style="font-family:'JetBrains Mono',monospace;font-size:8.6px;letter-spacing:.8px;color:#aebbd4;">Patient workflow · This quarter</span>
                  <div style="margin-top:9px;display:flex;flex-direction:column;gap:7px;">
                    <div><div style="display:flex;justify-content:space-between;font-size:8.4px;color:#93a1bd;"><span>Scheduling opportunities</span><span style="color:#c2ccde;">34%</span></div><div style="height:3px;border-radius:9999px;background:rgba(255,255,255,0.07);margin-top:3px;"><div style="width:34%;height:100%;border-radius:9999px;background:#c9a45c;"></div></div></div>
                    <div><div style="display:flex;justify-content:space-between;font-size:8.4px;color:#93a1bd;"><span>Utilization review</span><span style="color:#c2ccde;">13%</span></div><div style="height:3px;border-radius:9999px;background:rgba(255,255,255,0.07);margin-top:3px;"><div style="width:13%;height:100%;border-radius:9999px;background:#34d6c6;"></div></div></div>
                    <div><div style="display:flex;justify-content:space-between;font-size:8.4px;color:#93a1bd;"><span>Annual Wellness Visit</span><span style="color:#c2ccde;">13% / 25%</span></div><div style="height:3px;border-radius:9999px;background:rgba(255,255,255,0.07);margin-top:3px;"><div style="width:13%;height:100%;border-radius:9999px;background:#e07a6f;"></div></div></div>
                  </div>
                </div>
              </div>
            </div>
            <div class="ast-insight" style="position:absolute;right:14px;bottom:14px;"><svg width="9" height="9" viewBox="0 0 10 10" fill="#34d6c6"><path d="M5 0l.7 2.7L8.4 3.4 5.7 4 5 6.7 4.3 4 1.6 3.4 4.3 2.7z"></path></svg>AI insight</div>
          </div>
        </div>
      </div>

      <!-- Panel 02 — Patient panel -->
      <div class="ast-panel" data-panel="1">
        <div class="ast-panel-inner">
          <div>
            <div class="ast-pills"><span></span><span class="on"></span><span></span><span></span></div>
            <div class="ast-feat-num" style="margin-top:22px;">02</div>
            <h3 class="ast-feat-title">Find what matters</h3>
            <p class="ast-feat-desc">Drill from network to practice to patient in two clicks. Care Compass surfaces the rising-risk patients, the time-sensitive transitions, and the gaps worth closing today.</p>
          </div>
          <div class="ast-mock" style="max-width:600px;justify-self:end;width:100%;">
            <div class="ast-mock-bar">
              <span style="display:inline-flex;width:14px;height:14px;color:#c9a45c;"><svg viewBox="0 0 25 24" width="14" height="14" fill="currentColor"><path d="M 10.816 0.006 L 15.17 8.287 L 0 23.999 Z"></path><path d="M 20.162 17.555 L 24.361 23.999 L 16.602 23.999 L 11.126 14.324 Z"></path></svg></span>
              <span style="color:#7c8698;letter-spacing:2px;">Care Compass</span>
              <span style="color:rgba(124,134,152,0.5);font-family:Manrope;font-size:14px;letter-spacing:0;">/</span>
              <span style="color:#b8c0cc;letter-spacing:1.5px;">Patient panel</span>
              <span class="ast-pill" style="margin-left:auto;"><span class="ast-livedot"></span>Live</span>
            </div>
            <div class="ast-mock-body" style="padding:14px;">
              <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:11px;"><span style="font-size:12px;color:#dce3f0;">Patient management</span><span style="font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1px;color:#7c8ba6;">Sunset Ridge Health · 64</span></div>
              <div style="display:flex;flex-direction:column;gap:7px;" data-patient-list=""></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Panel 03 — Care workflow -->
      <div class="ast-panel" data-panel="2">
        <div class="ast-panel-inner">
          <div>
            <div class="ast-pills"><span></span><span></span><span class="on"></span><span></span></div>
            <div class="ast-feat-num" style="margin-top:22px;">03</div>
            <h3 class="ast-feat-title">Act instantly</h3>
            <p class="ast-feat-desc">Act without leaving the chart. One-click scheduling and HCC recapture that writes back into the progress note, generated right beside the EHR.</p>
          </div>
          <div class="ast-mock" style="max-width:600px;justify-self:end;width:100%;">
            <div class="ast-mock-bar">
              <span style="display:inline-flex;width:14px;height:14px;color:#c9a45c;"><svg viewBox="0 0 25 24" width="14" height="14" fill="currentColor"><path d="M 10.816 0.006 L 15.17 8.287 L 0 23.999 Z"></path><path d="M 20.162 17.555 L 24.361 23.999 L 16.602 23.999 L 11.126 14.324 Z"></path></svg></span>
              <span style="color:#7c8698;letter-spacing:2px;">Care Compass</span>
              <span style="color:rgba(124,134,152,0.5);font-family:Manrope;font-size:14px;letter-spacing:0;">/</span>
              <span style="color:#b8c0cc;letter-spacing:1.5px;">Patient 360 · Care workflow</span>
              <span class="ast-pill" style="margin-left:auto;"><span class="ast-livedot"></span>Live</span>
            </div>
            <div class="ast-mock-body" style="padding:14px;display:flex;flex-direction:column;gap:10px;">
              <div style="display:flex;justify-content:space-between;align-items:baseline;"><span style="font-size:12px;color:#dce3f0;">Care workflow</span><span style="font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1px;color:#7c8ba6;">Patient 360 · Thomas, Bollinger</span></div>
              <div style="font-size:11px;color:#93a1bd;">3 care opportunities need attention.</div>
              <div style="display:flex;flex-direction:column;gap:7px;">
                <div style="display:flex;gap:10px;background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:10px 11px;"><span style="flex:none;width:18px;height:18px;border-radius:50%;background:rgba(201,164,92,0.15);color:#c9a45c;font-family:'JetBrains Mono',monospace;font-size:9px;display:flex;align-items:center;justify-content:center;">1</span><div style="flex:1;"><div style="display:flex;justify-content:space-between;"><span style="font-size:11px;color:#dce3f0;">Contact the patient by Jun 15</span><span style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#c9a45c;">Due tomorrow</span></div><div style="font-size:9.4px;color:#7c8ba6;margin-top:3px;">TCM requires an interactive contact within 2 business days of discharge.</div></div></div>
                <div style="display:flex;gap:10px;background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:10px 11px;"><span style="flex:none;width:18px;height:18px;border-radius:50%;background:rgba(255,255,255,0.06);color:#aebbd4;font-family:'JetBrains Mono',monospace;font-size:9px;display:flex;align-items:center;justify-content:center;">2</span><div style="flex:1;"><div style="display:flex;justify-content:space-between;"><span style="font-size:11px;color:#dce3f0;">Schedule a TCM visit</span><span style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#7c8ba6;">Jun 12-25</span></div><div style="font-size:9.4px;color:#7c8ba6;margin-top:3px;">Within the 14-day post-discharge window.</div></div></div>
                <div style="display:flex;gap:10px;background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:10px 11px;"><span style="flex:none;width:18px;height:18px;border-radius:50%;background:rgba(255,255,255,0.06);color:#aebbd4;font-family:'JetBrains Mono',monospace;font-size:9px;display:flex;align-items:center;justify-content:center;">3</span><div style="flex:1;"><div style="display:flex;justify-content:space-between;"><span style="font-size:11px;color:#dce3f0;">Address the open HCC gap</span><span style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#7c8ba6;">1 gap</span></div><div style="font-size:9.4px;color:#7c8ba6;margin-top:3px;">Confirm active conditions and update documentation.</div></div></div>
              </div>
              <div style="background:rgba(52,214,198,0.07);box-shadow:inset 0 0 0 1px rgba(52,214,198,0.25);border-radius:10px;padding:11px;display:flex;align-items:center;gap:12px;">
                <div style="flex:1;"><div style="display:flex;gap:6px;align-items:center;"><span style="font-family:'JetBrains Mono',monospace;font-size:8px;letter-spacing:1px;color:#34d6c6;">ACTING ON</span><span style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#34d6c6;background:rgba(52,214,198,0.12);border-radius:5px;padding:2px 6px;">TCM</span><span style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#aebbd4;">HCC recapture</span></div><div style="font-size:10px;color:#aab6cd;margin-top:6px;">CKD stage 4 (N18.4) · Writes back into the progress note</div></div>
                <span style="flex:none;background:#34d6c6;color:#0a1018;font-size:10px;font-weight:500;border-radius:8px;padding:8px 12px;">Schedule + recapture</span>
              </div>
              <div style="border-top:1px solid rgba(36,48,68,0.6);padding-top:9px;display:flex;flex-direction:column;gap:6px;">
                <span style="font-family:'JetBrains Mono',monospace;font-size:8px;letter-spacing:1px;color:#7c8ba6;">ACTIVITY</span>
                <div style="display:flex;gap:8px;align-items:center;font-size:9.6px;"><span style="font-family:'JetBrains Mono',monospace;font-size:7.6px;color:#34d6c6;background:rgba(52,214,198,0.1);border-radius:4px;padding:2px 5px;">HCC</span><span style="color:#aab6cd;flex:1;">3 HCC gaps identified for recapture</span><span style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#5b6b86;">Jun 13</span></div>
                <div style="display:flex;gap:8px;align-items:center;font-size:9.6px;"><span style="font-family:'JetBrains Mono',monospace;font-size:7.6px;color:#c9a45c;background:rgba(201,164,92,0.1);border-radius:4px;padding:2px 5px;">AWV</span><span style="color:#aab6cd;flex:1;">AWV eligible starting May 16</span><span style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#5b6b86;">Jun 13</span></div>
                <div style="display:flex;gap:8px;align-items:center;font-size:9.6px;"><span style="font-family:'JetBrains Mono',monospace;font-size:7.6px;color:#aebbd4;background:rgba(255,255,255,0.06);border-radius:4px;padding:2px 5px;">TCM</span><span style="color:#aab6cd;flex:1;">Discharged from Demo Regional Hospital</span><span style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#5b6b86;">Jun 12</span></div>
              </div>
            </div>
            <div class="ast-insight" style="position:absolute;right:14px;bottom:14px;"><svg width="9" height="9" viewBox="0 0 10 10" fill="#34d6c6"><path d="M5 0l.7 2.7L8.4 3.4 5.7 4 5 6.7 4.3 4 1.6 3.4 4.3 2.7z"></path></svg>AI insight</div>
          </div>
        </div>
      </div>

      <!-- Panel 04 — Post-acute directory -->
      <div class="ast-panel" data-panel="3">
        <div class="ast-panel-inner">
          <div>
            <div class="ast-pills"><span></span><span></span><span></span><span class="on"></span></div>
            <div class="ast-feat-num" style="margin-top:22px;">04</div>
            <h3 class="ast-feat-title">Never drop a patient</h3>
            <p class="ast-feat-desc">Close the loop, every time. Automated transitions-of-care workflows, provider letters, and a post-acute directory keep every patient moving forward.</p>
          </div>
          <div class="ast-mock" style="max-width:600px;justify-self:end;width:100%;">
            <div class="ast-mock-bar">
              <span style="display:inline-flex;width:14px;height:14px;color:#c9a45c;"><svg viewBox="0 0 25 24" width="14" height="14" fill="currentColor"><path d="M 10.816 0.006 L 15.17 8.287 L 0 23.999 Z"></path><path d="M 20.162 17.555 L 24.361 23.999 L 16.602 23.999 L 11.126 14.324 Z"></path></svg></span>
              <span style="color:#7c8698;letter-spacing:2px;">Care Compass</span>
              <span style="color:rgba(124,134,152,0.5);font-family:Manrope;font-size:14px;letter-spacing:0;">/</span>
              <span style="color:#b8c0cc;letter-spacing:1.5px;">Post-acute directory</span>
              <span class="ast-pill" style="margin-left:auto;"><span class="ast-livedot"></span>Live</span>
            </div>
            <div class="ast-mock-body" style="padding:14px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:11px;"><span style="font-size:12px;color:#dce3f0;">Post-acute directory</span><span style="font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1px;color:#7c8ba6;">441 facilities</span></div>
              <div style="display:flex;gap:7px;margin-bottom:11px;">
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1px;color:#0a1018;background:#34d6c6;border-radius:7px;padding:4px 10px;">SNF</span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1px;color:#7c8ba6;background:rgba(255,255,255,0.04);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.07);border-radius:7px;padding:4px 10px;">HHA</span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1px;color:#7c8ba6;background:rgba(255,255,255,0.04);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.07);border-radius:7px;padding:4px 10px;">Hospice</span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1px;color:#7c8ba6;background:rgba(255,255,255,0.04);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.07);border-radius:7px;padding:4px 10px;">IRF</span>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;" data-facility-list=""></div>
            </div>
            <div class="ast-insight" style="position:absolute;right:14px;bottom:14px;"><svg width="9" height="9" viewBox="0 0 10 10" fill="#34d6c6"><path d="M5 0l.7 2.7L8.4 3.4 5.7 4 5 6.7 4.3 4 1.6 3.4 4.3 2.7z"></path></svg>AI insight</div>
          </div>
        </div>
      </div>

    </div>
  </section>

  <!-- ============ INTELLIGENCE / CARE COMPASS GPT ============ -->
  <section id="intelligence" style="position:relative;width:100%;overflow:hidden;scroll-margin-top:90px;">
    <div style="position:absolute;right:-6%;top:38%;width:560px;max-width:60%;height:360px;border-radius:9999px;background:radial-gradient(50% 50% at 50% 50%,rgba(201,164,92,0.12) 0%,rgba(201,164,92,0) 70%);opacity:.5;pointer-events:none;"></div>
    <div class="ast-wrap" style="position:relative;padding:120px 24px 0;text-align:center;">
      <div class="ast-eyebrow ast-reveal" style="font-family: Rubik; text-transform: uppercase">Care Compass GPT</div>
      <h2 class="ast-h2 ast-reveal" style="margin-top:22px;">Ask anything. Know everything.</h2>
      <p class="ast-reveal" style="max-width:680px;margin:22px auto 0;font-size:18px;line-height:1.6;color:#b8c0cc;">Plain-language answers grounded in your own population. No query builders, no exports, no waiting on the analytics team.</p>

      <div class="ast-grid-2 ast-reveal" style="margin-top:56px;text-align:left;">
        <!-- GPT chat -->
        <div class="ast-mock" style="padding:0;">
          <div style="padding:17px 17px 0;display:flex;justify-content:space-between;align-items:baseline;">
            <span style="font-size:11.2px;font-weight:500;letter-spacing:.3px;color:#aebbd4;">Care Compass GPT</span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:10.5px;letter-spacing:1.5px;color:#7c8ba6;">Healthcare AI assistant</span>
          </div>
          <div style="padding:16px 17px 18px;">
            <div style="display:flex;justify-content:flex-end;"><div style="max-width:78%;background:#1d2c4a;border-radius:16px 4px 16px 16px;padding:8px 14px;font-size:12.2px;line-height:1.5;color:#dce3f0;">What's my annual wellness visit rate this quarter?</div></div>
            <div style="margin-top:12px;background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:4px 16px 16px 16px;padding:14px;">
              <div style="display:flex;align-items:center;gap:8px;"><span style="width:6px;height:6px;border-radius:50%;background:#34d6c6;"></span><span style="font-family:'JetBrains Mono',monospace;font-size:9.9px;letter-spacing:1.4px;color:#7c8ba6;">Grounded in your population</span></div>
              <p style="margin:11px 0 0;font-size:11.8px;line-height:1.63;color:#c2ccde;">Your AWV rate is 13% of AWV-eligible patients against a 25% Q1 goal, 12 points behind, and down 3 points year over year. The fastest lift is 1,284 attributed patients who are AWV-eligible and have an open visit window in the next 30 days. Scheduling the top cohort projects to a 9-point gain.</p>
              <div style="margin-top:11px;display:inline-flex;align-items:center;background:rgba(52,214,198,0.1);box-shadow:inset 0 0 0 1px rgba(52,214,198,0.25);border-radius:8px;padding:5px 10px;font-family:'JetBrains Mono',monospace;font-size:10.6px;font-weight:500;color:#34d6c6;">1,284 patients · +9 pts projected</div>
            </div>
            <div style="margin-top:13px;display:flex;flex-direction:column;gap:7px;">
              <span class="ast-chip" style="display:block;background:rgba(255,255,255,0.03);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.07);border-radius:9px;padding:9px 12px;font-size:11.5px;color:#aab6cd;cursor:pointer;transition:background .2s ease,box-shadow .2s ease;">Where are my biggest care gaps right now?</span>
              <span class="ast-chip" style="display:block;background:rgba(255,255,255,0.03);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.07);border-radius:9px;padding:9px 12px;font-size:11.5px;color:#aab6cd;cursor:pointer;transition:background .2s ease,box-shadow .2s ease;">Give me a list of my AWV patients due in the next three months</span>
              <span class="ast-chip" style="display:block;background:rgba(255,255,255,0.03);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.07);border-radius:9px;padding:9px 12px;font-size:11.5px;color:#aab6cd;cursor:pointer;transition:background .2s ease,box-shadow .2s ease;">How is my RAF trending this year?</span>
            </div>
          </div>
        </div>
        <!-- AI patient analysis -->
        <div class="ast-mock" style="padding:0;">
          <div style="padding:17px 17px 0;display:flex;justify-content:space-between;align-items:baseline;">
            <span style="font-size:11.2px;font-weight:500;letter-spacing:.3px;color:#aebbd4;">AI patient analysis</span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:10.5px;letter-spacing:1.5px;color:#7c8ba6;">Thomas, Bollinger</span>
          </div>
          <div style="padding:16px 17px 18px;">
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;">
              <div style="background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:11px;"><div style="font-size:20px;font-weight:300;color:#edeff3;">0.74</div><div style="font-family:'JetBrains Mono',monospace;font-size:8.4px;letter-spacing:.8px;color:#7c8ba6;margin-top:4px;">CMS risk</div></div>
              <div style="background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:11px;"><div style="font-size:20px;font-weight:300;color:#c9a45c;">$97K</div><div style="font-family:'JetBrains Mono',monospace;font-size:8.4px;letter-spacing:.8px;color:#7c8ba6;margin-top:4px;">YTD spend</div></div>
              <div style="background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:11px;"><div style="font-size:20px;font-weight:300;color:#edeff3;">Top 4%</div><div style="font-family:'JetBrains Mono',monospace;font-size:8.4px;letter-spacing:.8px;color:#7c8ba6;margin-top:4px;">Panel rank</div></div>
            </div>
            <p style="margin:14px 0 0;font-size:11.5px;line-height:1.63;color:#aab6cd;">A 0.74 RAF reads low, yet this patient ranks in the top 4% of total spend on the panel. The driver is a recent inpatient episode, acute kidney failure, discharged home Jun 12 with no post-discharge visit on file. A score that low against this much spend is a clear sign risk is under-captured.</p>
            <div style="margin-top:14px;display:flex;flex-direction:column;gap:7px;">
              <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.025);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:9px;padding:9px 12px;"><span style="font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1px;color:#7c8ba6;">Open HCC</span><span style="font-size:11px;color:#dce3f0;">CKD stage 4 (N18.4)</span></div>
              <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.025);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:9px;padding:9px 12px;"><span style="font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1px;color:#7c8ba6;">TCM window</span><span style="font-size:11px;color:#c9a45c;">Closes Jun 26</span></div>
              <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.025);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:9px;padding:9px 12px;"><span style="font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1px;color:#7c8ba6;">Post-discharge visit</span><span style="font-size:11px;color:#e07a6f;">Not scheduled</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="ast-reveal" style="margin-top:40px;display:flex;flex-direction:column;align-items:center;gap:16px;">
        <a class="ast-cta" href="#demo" style="display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 30px;border-radius:9999px;background:#c9a45c;color:#0d1320;font-size:16px;font-weight:500;text-decoration:none;box-shadow:0 14px 50px -16px rgba(201,164,92,0.6);">Try it live</a>
        <span style="font-family:'JetBrains Mono',monospace;font-size:10.6px;letter-spacing:1.7px;color:#7c8698;">Live, grounded in Care Compass product facts</span>
      </div>
    </div>
  </section>

  <!-- ============ UTILIZATION REVIEW ============ -->
  <section style="position:relative;width:100%;overflow:hidden;">
    <div class="ast-wrap" style="padding:110px 24px 0;text-align:center;">
      <div class="ast-eyebrow ast-reveal" style="font-family: Rubik; text-transform: uppercase">Utilization review</div>
      <h2 class="ast-h2 ast-reveal" style="margin-top:22px;">The right site of care, every time.</h2>
      <p class="ast-reveal" style="max-width:720px;margin:22px auto 0;font-size:18px;line-height:1.6;color:#b8c0cc;">Care Compass reviews every post-acute plan of care, SNF, home health, and hospice, and recommends the most appropriate, lowest-cost setting. Each review lands with the action to redirect the referral and the savings it captures.</p>

      <div class="ast-mock ast-reveal" style="max-width:920px;margin:52px auto 0;padding:0;text-align:left;">
        <div style="padding:17px 17px 0;display:flex;justify-content:space-between;align-items:baseline;">
          <span style="font-size:11.2px;font-weight:500;letter-spacing:.3px;color:#aebbd4;">Utilization review</span>
          <span style="font-family:'JetBrains Mono',monospace;font-size:10.5px;letter-spacing:1.5px;color:#7c8ba6;">Post-acute · 376 open</span>
        </div>
        <div style="padding:15px 17px 18px;">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-bottom:11px;">
            <div style="background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:11px;"><div style="font-size:19px;font-weight:300;color:#34d6c6;">38%</div><div style="font-family:'JetBrains Mono',monospace;font-size:8.4px;letter-spacing:.7px;color:#7c8ba6;margin-top:4px;">Redirect rate</div></div>
            <div style="background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:11px;"><div style="font-size:19px;font-weight:300;color:#c9a45c;">$1.2M</div><div style="font-family:'JetBrains Mono',monospace;font-size:8.4px;letter-spacing:.7px;color:#7c8ba6;margin-top:4px;">Avoided cost · YTD</div></div>
            <div style="background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:11px;"><div style="font-size:19px;font-weight:300;color:#edeff3;">2,140</div><div style="font-family:'JetBrains Mono',monospace;font-size:8.4px;letter-spacing:.7px;color:#7c8ba6;margin-top:4px;">SNF days avoided</div></div>
          </div>
          <div class="ast-ur-cols">
            <!-- analysis -->
            <div style="background:rgba(12,21,38,0.7);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:12px;padding:13px;">
              <div style="display:flex;align-items:baseline;gap:9px;flex-wrap:wrap;"><span style="font-size:12.5px;color:#dce3f0;">Doe, John</span><span style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#7c8ba6;">76 yo · MSSP · post-discharge plan of care</span></div>
              <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;margin-top:11px;">
                <div style="background:rgba(255,255,255,0.02);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:8px;padding:10px;opacity:.85;">
                  <div style="font-family:'JetBrains Mono',monospace;font-size:8.6px;letter-spacing:.9px;color:#7c8ba6;">Requested</div>
                  <div style="display:inline-block;margin-top:7px;font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:500;letter-spacing:.8px;color:#e07a6f;background:rgba(224,122,111,0.12);box-shadow:inset 0 0 0 1px rgba(224,122,111,0.2);border-radius:6px;padding:3px 8px;">SNF</div>
                  <div style="font-size:15px;color:#edeff3;margin-top:9px;">$11,800</div>
                  <div style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#7c8ba6;margin-top:3px;">14-day stay requested</div>
                </div>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style="opacity:.9;"><path d="M3 9h11M10 5l4 4-4 4" stroke="#34d6c6" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                <div style="background:rgba(52,214,198,0.07);box-shadow:inset 0 0 0 1px rgba(52,214,198,0.33),0 0 22px -8px rgba(52,214,198,0.5);border-radius:8px;padding:10px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-family:'JetBrains Mono',monospace;font-size:8.6px;letter-spacing:.9px;color:#34d6c6;">Recommended</span><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.2l2.3 2.3 4.7-4.8" stroke="#34d6c6" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"></path></svg></div>
                  <div style="display:inline-block;margin-top:7px;font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:500;letter-spacing:.8px;color:#0a1018;background:#34d6c6;border-radius:6px;padding:3px 8px;">HHA</div>
                  <div style="font-size:15px;color:#34d6c6;margin-top:9px;">$3,600</div>
                  <div style="font-family:'JetBrains Mono',monospace;font-size:8px;color:#7c8ba6;margin-top:3px;">In-network · preferred provider</div>
                </div>
              </div>
              <p style="margin:11px 0 0;font-size:10.9px;line-height:1.62;color:#93a1bd;">Ambulatory with strong caregiver support and low fall risk. Home health meets the skilled need at a fraction of a 14-day SNF stay, and in-network it carries a lower 30-day readmission rate.</p>
              <div style="margin-top:11px;display:flex;justify-content:space-between;align-items:center;background:rgba(52,214,198,0.08);box-shadow:inset 0 0 0 1px rgba(52,214,198,0.2);border-radius:8px;padding:9px 12px;gap:10px;">
                <div><div style="font-size:21px;font-weight:400;color:#34d6c6;line-height:1;">$8,200</div><div style="font-family:'JetBrains Mono',monospace;font-size:8.6px;letter-spacing:.7px;color:#7c8ba6;margin-top:5px;">projected savings</div></div>
                <span class="ast-cta" style="flex:none;background:#34d6c6;color:#0a1018;font-size:11.5px;font-weight:500;border-radius:8px;padding:9px 13px;cursor:pointer;">Redirect to home health</span>
              </div>
            </div>
            <!-- queue -->
            <div style="background:rgba(12,21,38,0.7);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.05);border-radius:12px;padding:13px;">
              <div style="font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1.2px;color:#7c8ba6;">More in queue</div>
              <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;" data-queue-list=""></div>
            </div>
          </div>
        </div>
        <div class="ast-insight" style="position:absolute;right:16px;bottom:16px;"><svg width="9" height="9" viewBox="0 0 10 10" fill="#34d6c6"><path d="M5 0l.7 2.7L8.4 3.4 5.7 4 5 6.7 4.3 4 1.6 3.4 4.3 2.7z"></path></svg>AI insight</div>
      </div>
    </div>
  </section>

  <!-- ============ FEATURE CARDS ============ -->
  <section style="width:100%;">
    <div class="ast-wrap" style="padding:64px 24px 0;">
      <div class="ast-grid-3 ast-reveal">
        <div class="ast-fcard ast-card" style="padding:25px;">
          <div class="ast-ficon" style="width:40px;height:40px;border-radius:12px;background:rgba(201,164,92,0.06);box-shadow:inset 0 0 0 1px rgba(201,164,92,0.3);display:flex;align-items:center;justify-content:center;transition:background .3s ease,box-shadow .3s ease;">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h9A2.5 2.5 0 0 1 17 5.5v6A2.5 2.5 0 0 1 14.5 14H8l-3.5 3v-3H5.5A2.5 2.5 0 0 1 3 11.5z" stroke="#c9a45c" stroke-width="1.3" stroke-linejoin="round"></path><path d="M7 7.5h6M7 10h3.5" stroke="#c9a45c" stroke-width="1.3" stroke-linecap="round"></path></svg>
          </div>
          <h3 style="margin:25px 0 0;font-size:18px;font-weight:500;letter-spacing:-0.36px;color:#edeff3;">Care Compass GPT</h3>
          <p style="margin:11px 0 0;font-size:14px;line-height:1.625;color:#b8c0cc;">Ask in plain language. Get answers grounded in your own population, with the chart to back them up.</p>
        </div>
        <div class="ast-fcard ast-card" style="padding:25px;">
          <div class="ast-ficon" style="width:40px;height:40px;border-radius:12px;background:rgba(201,164,92,0.06);box-shadow:inset 0 0 0 1px rgba(201,164,92,0.3);display:flex;align-items:center;justify-content:center;transition:background .3s ease,box-shadow .3s ease;">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 6h7l3 3M3 14h7l3-3" stroke="#c9a45c" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"></path><path d="M13 4l3 2-3 2M13 16l3-2-3-2" stroke="#c9a45c" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"></path></svg>
          </div>
          <h3 style="margin:25px 0 0;font-size:18px;font-weight:500;letter-spacing:-0.36px;color:#edeff3;">Utilization Review</h3>
          <p style="margin:11px 0 0;font-size:14px;line-height:1.625;color:#b8c0cc;">Reviews post-acute plans of care across SNF, home health, and hospice, recommends the right site of care, and quantifies the savings.</p>
        </div>
        <div class="ast-fcard ast-card" style="padding:25px;">
          <div class="ast-ficon" style="width:40px;height:40px;border-radius:12px;background:rgba(201,164,92,0.06);box-shadow:inset 0 0 0 1px rgba(201,164,92,0.3);display:flex;align-items:center;justify-content:center;transition:background .3s ease,box-shadow .3s ease;">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 2.5h6.5L16 7v10.5A0 0 0 0 1 16 17.5H5A0 0 0 0 1 5 17.5z" stroke="#c9a45c" stroke-width="1.3" stroke-linejoin="round"></path><path d="M11 2.5V7h4.5M7.5 11h5M7.5 13.5h5" stroke="#c9a45c" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"></path></svg>
          </div>
          <h3 style="margin:25px 0 0;font-size:18px;font-weight:500;letter-spacing:-0.36px;color:#edeff3;">AI Face Sheets</h3>
          <p style="margin:11px 0 0;font-size:14px;line-height:1.625;color:#b8c0cc;">A complete, current patient summary in seconds. Problems, meds, gaps, and recent events.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ FOR THE TEAMS (human) ============ -->
  <section style="position:relative;width:100%;overflow:hidden;margin-top:96px;">
    <div style="position:absolute;left:-6%;top:26%;width:520px;max-width:58%;height:360px;border-radius:9999px;background:radial-gradient(50% 50% at 50% 50%,rgba(201,164,92,0.1) 0%,rgba(201,164,92,0) 72%);pointer-events:none;"></div>
    <div class="ast-wrap" style="position:relative;padding:32px 24px 0;">
      <div class="ast-team-grid">
        <div class="ast-reveal ast-team-media" style="position:relative;height:440px;border-radius:20px;overflow:hidden;box-shadow:inset 0 0 0 1px #243044,0 30px 80px -42px rgba(0,0,0,0.85);">
          <x-import component-from-global-scope="image-slot" from="./image-slot.js" hint-size="100%,100%" id="team-photo" shape="rect" fit="cover" placeholder="Drop a team photo" style="position:absolute;inset:0;width:100%;height:100%;display:block;"></x-import>
          <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,19,32,0) 56%,rgba(13,19,32,0.45) 100%);pointer-events:none;"></div>
          <div style="position:absolute;left:18px;bottom:18px;display:inline-flex;align-items:center;gap:10px;padding:9px 14px;border-radius:9999px;background:rgba(11,20,34,0.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:inset 0 0 0 1px rgba(52,214,198,0.28);pointer-events:none;">
            <span class="ast-livedot"></span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:9.6px;letter-spacing:1.3px;color:#bfe9e0;">3 NEXT-BEST ACTIONS READY</span>
          </div>
        </div>
        <div>
          <div class="ast-eyebrow ast-reveal" style="font-family: Rubik; text-transform: uppercase">For the teams</div>
          <h2 class="ast-reveal" style="font-family:'Inter',-apple-system,sans-serif;font-weight:300;font-size:clamp(30px,4.4vw,48px);line-height:1.1;letter-spacing:-1.6px;color:#edeff3;margin:22px 0 0;text-wrap:balance;">Built for the teams behind better care</h2>
          <p class="ast-reveal" style="font-family:'Rubik',sans-serif;font-weight:300;font-size:18px;line-height:1.625;color:#b8c0cc;margin:22px 0 0;max-width:580px;">Astrello helps care teams, operators, analysts, and value-based care leaders turn complex data into clear actions that improve performance, close care gaps, and support better patient outcomes.</p>
          <div class="ast-reveal" style="margin-top:32px;display:flex;flex-direction:column;gap:12px;">
            <div class="ast-team-point" style="display:flex;gap:15px;align-items:flex-start;padding:15px 16px;border-radius:14px;background:rgba(26,36,56,0.4);box-shadow:inset 0 0 0 1px #243044;">
              <span style="flex:none;width:34px;height:34px;border-radius:10px;background:rgba(201,164,92,0.08);box-shadow:inset 0 0 0 1px rgba(201,164,92,0.32);display:flex;align-items:center;justify-content:center;">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="7.5" cy="6.6" r="2.6" stroke="#c9a45c" stroke-width="1.3"></circle><path d="M3 16c0-2.6 2-4.3 4.5-4.3S12 13.4 12 16" stroke="#c9a45c" stroke-width="1.3" stroke-linecap="round"></path><path d="M13.4 5.5a2.4 2.4 0 0 1 0 4.5M14.7 16c0-2.2-1-3.6-2.5-4.3" stroke="#c9a45c" stroke-width="1.3" stroke-linecap="round"></path></svg>
              </span>
              <div>
                <div style="font-family:'Rubik',sans-serif;font-weight:500;font-size:15.5px;letter-spacing:-0.2px;color:#edeff3;">Align clinical, operational, and financial teams</div>
                <div style="font-family:'Rubik',sans-serif;font-weight:300;font-size:13px;line-height:1.5;color:#8b95a5;margin-top:4px;">One shared source of truth across every function.</div>
              </div>
            </div>
            <div class="ast-team-point" style="display:flex;gap:15px;align-items:flex-start;padding:15px 16px;border-radius:14px;background:rgba(26,36,56,0.4);box-shadow:inset 0 0 0 1px #243044;">
              <span style="flex:none;width:34px;height:34px;border-radius:10px;background:rgba(201,164,92,0.08);box-shadow:inset 0 0 0 1px rgba(201,164,92,0.32);display:flex;align-items:center;justify-content:center;">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="6.5" stroke="#c9a45c" stroke-width="1.3"></circle><circle cx="10" cy="10" r="2.4" stroke="#c9a45c" stroke-width="1.3"></circle></svg>
              </span>
              <div>
                <div style="font-family:'Rubik',sans-serif;font-weight:500;font-size:15.5px;letter-spacing:-0.2px;color:#edeff3;">Prioritize the patients and actions that matter most</div>
                <div style="font-family:'Rubik',sans-serif;font-weight:300;font-size:13px;line-height:1.5;color:#8b95a5;margin-top:4px;">The next best action surfaced, not just another chart.</div>
              </div>
            </div>
            <div class="ast-team-point" style="display:flex;gap:15px;align-items:flex-start;padding:15px 16px;border-radius:14px;background:rgba(26,36,56,0.4);box-shadow:inset 0 0 0 1px #243044;">
              <span style="flex:none;width:34px;height:34px;border-radius:10px;background:rgba(201,164,92,0.08);box-shadow:inset 0 0 0 1px rgba(201,164,92,0.32);display:flex;align-items:center;justify-content:center;">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 13.5l4-4 3 3 6-6.5" stroke="#c9a45c" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"></path><path d="M13 6h3.5V9.5" stroke="#c9a45c" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"></path></svg>
              </span>
              <div>
                <div style="font-family:'Rubik',sans-serif;font-weight:500;font-size:15.5px;letter-spacing:-0.2px;color:#edeff3;">Turn insights into measurable value-based care performance</div>
                <div style="font-family:'Rubik',sans-serif;font-weight:300;font-size:13px;line-height:1.5;color:#8b95a5;margin-top:4px;">Every workflow tied back to shared savings and quality.</div>
              </div>
            </div>
          </div>
          <div class="ast-reveal" style="margin-top:34px;">
            <a class="ast-cta" href="#demo" style="display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 30px;border-radius:9999px;background:#c9a45c;color:#0d1320;font-family:'Rubik',sans-serif;font-size:15px;font-weight:600;text-decoration:none;box-shadow:0 14px 50px -16px rgba(201,164,92,0.6);">Book a Demo</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ THE ORIGIN ============ -->
  <section id="company" style="width:100%;margin-top:110px;background:rgba(19,27,44,0.3);border-top:1px solid #243044;border-bottom:1px solid #243044;scroll-margin-top:74px;">
    <div class="ast-wrap" style="padding:96px 24px;">
      <div class="ast-split" style="grid-template-columns:1.12fr 0.88fr;">
        <div>
          <div class="ast-eyebrow ast-reveal" style="font-family: Rubik; text-transform: uppercase">The origin</div>
          <h2 class="ast-h2 ast-reveal" style="margin-top:22px;">Built by operators, not vendors.</h2>
          <p class="ast-reveal" style="margin:26px 0 0;font-size:16px;line-height:1.7;color:#b8c0cc;max-width:600px;">Care Compass was not built by a software company guessing at clinical workflows. It was built inside a network that has managed more than 250,000 lives across MSSP, Enhanced, and ACO REACH since 2012, by the team accountable for its performance.</p>
          <p class="ast-reveal" style="margin:20px 0 0;font-size:16px;line-height:1.7;color:#b8c0cc;max-width:600px;">We ran the network first. We carried the risk, chased the gaps, and lived the last-mile problem every day. Then we hardened the platform across more than 250,000 lives before anyone tried to sell it. By the time Care Compass left the building, it had already proven itself in the one place that matters: real performance, on real contracts.</p>
          <div class="ast-reveal" style="margin-top:32px;">
            <a class="ast-ghost" href="/about" style="display:inline-flex;align-items:center;gap:10px;height:50px;padding:0 26px;border-radius:9999px;background:rgba(255,255,255,0.02);color:#edeff3;font-size:15px;font-weight:400;text-decoration:none;box-shadow:inset 0 0 0 1px #34425c;">Know more
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8h9M8.5 4l4 4-4 4" stroke="#edeff3" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"></path></svg>
            </a>
          </div>
        </div>
        <div class="ast-reveal ast-fig" style="position:relative;align-self:center;border-radius:16px;background:rgba(13,19,32,0.4);box-shadow:inset 0 0 0 1px #243044;padding:41px 41px 41px 57px;transition:box-shadow .35s ease;">
          <div style="position:absolute;left:1px;top:33px;bottom:33px;width:4px;border-radius:9999px;background:linear-gradient(180deg,#c9a45c,#9a7a3a);"></div>
          <p style="margin:0;font-size:clamp(22px,2.4vw,28px);font-weight:300;line-height:1.37;color:#edeff3;">We built the platform we needed to run our own network. Then we made it available to yours.</p>
          <div style="margin-top:34px;font-family:'JetBrains Mono',monospace;font-size:10.6px;letter-spacing:1.7px;color:#7c8698;">Operating in value-based care since 2012</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ WHO IT'S FOR ============ -->
  <section id="audiences" style="width:100%;scroll-margin-top:74px;">
    <div class="ast-wrap" style="padding:104px 24px 0;text-align:center;">
      <div class="ast-eyebrow ast-reveal" style="font-family: Rubik; text-transform: uppercase">Who it's for</div>
      <h2 class="ast-h2 ast-reveal" style="margin-top:22px;">Built for every risk-bearing organization.</h2>
      <p class="ast-reveal" style="max-width:760px;margin:22px auto 0;font-size:18px;line-height:1.6;color:#b8c0cc;">One platform, tuned to how you carry risk. ACOs, IPAs, MSOs, health plans, and self-funded employers all run on the same command center.</p>
      <div class="ast-reveal" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:36px;" data-tabs="">
        <button class="ast-tab on" data-aud="ACOs" style="height:38px;padding:0 18px;border:none;border-radius:9999px;background:#c9a45c;color:#0d1320;font-family:'Inter',sans-serif;font-size:14px;">ACOs</button>
        <button class="ast-tab" data-aud="IPAs" style="height:38px;padding:0 18px;border:none;border-radius:9999px;background:transparent;box-shadow:inset 0 0 0 1px #c9a45c;color:#c9a45c;font-family:'Inter',sans-serif;font-size:14px;">IPAs</button>
        <button class="ast-tab" data-aud="MSOs" style="height:38px;padding:0 18px;border:none;border-radius:9999px;background:transparent;box-shadow:inset 0 0 0 1px #c9a45c;color:#c9a45c;font-family:'Inter',sans-serif;font-size:14px;">MSOs</button>
        <button class="ast-tab" data-aud="Health Plans" style="height:38px;padding:0 18px;border:none;border-radius:9999px;background:transparent;box-shadow:inset 0 0 0 1px #c9a45c;color:#c9a45c;font-family:'Inter',sans-serif;font-size:14px;">Health Plans</button>
        <button class="ast-tab" data-aud="Self-Funded Employers" style="height:38px;padding:0 18px;border:none;border-radius:9999px;background:transparent;box-shadow:inset 0 0 0 1px #c9a45c;color:#c9a45c;font-family:'Inter',sans-serif;font-size:14px;">Self-Funded Employers</button>
      </div>

      <div class="ast-reveal ast-card" style="margin-top:32px;padding:44px;text-align:left;overflow:hidden;">
        <div data-aud-content="" style="transition:opacity .25s ease;">
        <div class="ast-split" style="grid-template-columns:1.15fr 0.85fr;gap:44px;">
          <div>
            <h3 style="margin:0;font-size:clamp(24px,2.6vw,30px);font-weight:300;line-height:1.37;letter-spacing:-0.75px;color:#edeff3;">Run the shared-savings playbook without the spreadsheets.</h3>
            <p style="margin:20px 0 0;font-size:16px;line-height:1.625;color:#b8c0cc;">MSSP, Enhanced, and ACO REACH performance in one command center. Quality submitted on your network's behalf.</p>
            <div style="margin-top:26px;display:flex;flex-direction:column;gap:14px;">
              <div style="display:flex;align-items:center;gap:13px;"><span style="flex:none;width:16px;height:16px;border-radius:50%;background:rgba(201,164,92,0.15);display:flex;align-items:center;justify-content:center;"><svg width="9" height="9" viewBox="0 0 10 10" fill="none"><path d="M2 5.2l2 2 4-4.4" stroke="#c9a45c" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="font-size:15.2px;color:#b8c0cc;">Real-time shared savings and benchmark tracking</span></div>
              <div style="display:flex;align-items:center;gap:13px;"><span style="flex:none;width:16px;height:16px;border-radius:50%;background:rgba(201,164,92,0.15);display:flex;align-items:center;justify-content:center;"><svg width="9" height="9" viewBox="0 0 10 10" fill="none"><path d="M2 5.2l2 2 4-4.4" stroke="#c9a45c" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="font-size:15.2px;color:#b8c0cc;">Automated CMS quality measure submission</span></div>
              <div style="display:flex;align-items:center;gap:13px;"><span style="flex:none;width:16px;height:16px;border-radius:50%;background:rgba(201,164,92,0.15);display:flex;align-items:center;justify-content:center;"><svg width="9" height="9" viewBox="0 0 10 10" fill="none"><path d="M2 5.2l2 2 4-4.4" stroke="#c9a45c" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="font-size:15.2px;color:#b8c0cc;">ADT-driven transitions of care across the network</span></div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;justify-content:center;">
            <div style="border-radius:16px;background:linear-gradient(180deg,#1a2438,#131b2c);box-shadow:inset 0 0 0 1px #243044;padding:21px;text-align:center;"><div style="font-size:30px;font-weight:300;color:#c9a45c;">90%</div><div style="font-family:'JetBrains Mono',monospace;font-size:9.3px;letter-spacing:1.1px;color:#7c8698;margin-top:8px;">Avg quality score</div></div>
            <div style="border-radius:16px;background:linear-gradient(180deg,#1a2438,#131b2c);box-shadow:inset 0 0 0 1px #243044;padding:21px;text-align:center;"><div style="font-size:30px;font-weight:300;color:#c9a45c;">$200M+</div><div style="font-family:'JetBrains Mono',monospace;font-size:9.3px;letter-spacing:1.1px;color:#7c8698;margin-top:8px;">Shared savings</div></div>
            <div style="border-radius:16px;background:linear-gradient(180deg,#1a2438,#131b2c);box-shadow:inset 0 0 0 1px #243044;padding:21px;text-align:center;"><div style="font-size:30px;font-weight:300;color:#c9a45c;">900K+</div><div style="font-family:'JetBrains Mono',monospace;font-size:9.3px;letter-spacing:1.1px;color:#7c8698;margin-top:8px;">Lives managed</div></div>
          </div>
        </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ FROM THE FIELD ============ -->
  <section id="proof" style="width:100%;margin-top:104px;background:rgba(19,27,44,0.2);border-top:1px solid #243044;border-bottom:1px solid #243044;scroll-margin-top:74px;">
    <div class="ast-wrap" style="padding:96px 24px;">
      <div style="text-align:center;">
        <div class="ast-eyebrow ast-reveal" style="font-family: Rubik; text-transform: uppercase">From the field</div>
        <h2 class="ast-h2 ast-reveal" style="margin-top:22px;">The people carrying the risk.</h2>
        <p class="ast-reveal" style="max-width:640px;margin:22px auto 0;font-size:18px;line-height:1.6;color:#b8c0cc;">Physicians inside the network, on what changed when the platform did.</p>
      </div>
      <div class="ast-grid-3-testi ast-reveal" style="margin-top:52px;">
        <figure class="ast-fig" style="margin:0;border-radius:16px;background:linear-gradient(180deg,rgba(26,36,56,0.72),rgba(19,27,44,0.6));box-shadow:inset 0 0 0 1px #243044;padding:25px;display:flex;flex-direction:column;transition:box-shadow .35s ease;">
          <div style="font-size:48px;line-height:.6;color:rgba(201,164,92,0.6);font-family:Manrope;">“</div>
          <blockquote style="margin:22px 0 0;font-size:15.2px;line-height:1.62;color:#b8c0cc;flex:1;">The real-time ADT alerts completely changed how we handle hospital transitions. We're catching patients at discharge now instead of finding out weeks later when they're readmitted. Our readmission rate dropped significantly in the first quarter alone.</blockquote>
          <figcaption style="margin-top:24px;padding-top:21px;border-top:1px solid #243044;"><div style="font-size:14px;color:#edeff3;">Dr. M. Rodriguez</div><div style="font-family:'JetBrains Mono',monospace;font-size:9.9px;letter-spacing:1.2px;color:#7c8698;margin-top:6px;">Internal Medicine · Miami, FL</div></figcaption>
        </figure>
        <figure class="ast-fig" style="margin:0;border-radius:16px;background:linear-gradient(180deg,rgba(26,36,56,0.72),rgba(19,27,44,0.6));box-shadow:inset 0 0 0 1px #243044;padding:25px;display:flex;flex-direction:column;transition:box-shadow .35s ease;">
          <div style="font-size:48px;line-height:.6;color:rgba(201,164,92,0.6);font-family:Manrope;">“</div>
          <blockquote style="margin:22px 0 0;font-size:15.2px;line-height:1.62;color:#b8c0cc;flex:1;">I joined because of the network, but I stayed because of the platform. The quality reporting used to take my staff hours every week. Now it's automated. I can actually focus on my patients instead of chasing paperwork and CMS deadlines.</blockquote>
          <figcaption style="margin-top:24px;padding-top:21px;border-top:1px solid #243044;"><div style="font-size:14px;color:#edeff3;">Dr. K. Patel</div><div style="font-family:'JetBrains Mono',monospace;font-size:9.9px;letter-spacing:1.2px;color:#7c8698;margin-top:6px;">Family Medicine · St. Petersburg, FL</div></figcaption>
        </figure>
        <figure class="ast-fig" style="margin:0;border-radius:16px;background:linear-gradient(180deg,rgba(26,36,56,0.72),rgba(19,27,44,0.6));box-shadow:inset 0 0 0 1px #243044;padding:25px;display:flex;flex-direction:column;transition:box-shadow .35s ease;">
          <div style="font-size:48px;line-height:.6;color:rgba(201,164,92,0.6);font-family:Manrope;">“</div>
          <blockquote style="margin:22px 0 0;font-size:15.2px;line-height:1.62;color:#b8c0cc;flex:1;">What impressed me most was the data. My consultant showed me patients who had been receiving home health services for two years that I wasn't adequately tracking. That level of visibility is what separates a high-performing network from an average one.</blockquote>
          <figcaption style="margin-top:24px;padding-top:21px;border-top:1px solid #243044;"><div style="font-size:14px;color:#edeff3;">Dr. I. Braverman</div><div style="font-family:'JetBrains Mono',monospace;font-size:9.9px;letter-spacing:1.2px;color:#7c8698;margin-top:6px;">Geriatric Medicine · San Diego, CA</div></figcaption>
        </figure>
      </div>
    </div>
  </section>

  <!-- ============ SECURITY & COMPLIANCE ============ -->
  <section id="security" style="position:relative;width:100%;overflow:hidden;scroll-margin-top:90px;">
    <div style="position:absolute;left:50%;top:30%;transform:translateX(-50%);width:760px;max-width:82%;height:340px;border-radius:9999px;background:radial-gradient(50% 50% at 50% 50%,rgba(201,164,92,0.09) 0%,rgba(201,164,92,0) 72%);pointer-events:none;"></div>
    <div class="ast-wrap" style="position:relative;padding:120px 24px;text-align:center;">
      <div class="ast-eyebrow ast-reveal" style="font-family: Rubik; text-transform: uppercase">Security &amp; compliance</div>
      <h2 class="ast-h2 ast-reveal" style="margin-top:22px;font-family:'Inter',-apple-system,sans-serif;letter-spacing:-1.4px;">Industry-grade security and compliance</h2>
      <p class="ast-reveal" style="max-width:780px;margin:22px auto 0;font-family:'Rubik',sans-serif;font-weight:300;font-size:18px;line-height:1.625;color:#b8c0cc;">Astrello gives value-based care organizations everything they need to build smarter, faster, and fully scalable AI solutions, with industry-grade security and compliance built in from day one.</p>
      <div class="ast-cert-grid" style="margin-top:60px;">
        <div class="ast-cert ast-card ast-reveal" style="padding:36px 22px 30px;display:flex;flex-direction:column;align-items:center;">
          <div class="ast-cert-plinth" style="width:124px;height:124px;border-radius:50%;background:radial-gradient(62% 62% at 50% 40%,rgba(201,164,92,0.05),rgba(201,164,92,0));box-shadow:inset 0 0 0 1px #243044;display:flex;align-items:center;justify-content:center;">
            <img src="/assets/cert-hipaa.png" alt="HIPAA compliance badge" width="86" height="86" style="display:block;width:86px;height:86px;object-fit:contain;">
          </div>
          <div style="margin-top:24px;font-family:'Rubik',sans-serif;font-weight:500;font-size:16px;letter-spacing:-0.2px;color:#edeff3;">HIPAA</div>
          <p style="margin:9px 0 0;font-family:'Rubik',sans-serif;font-weight:300;font-size:13px;line-height:1.55;color:#8b95a5;">Protected health information safeguarded across every workflow.</p>
        </div>
        <div class="ast-cert ast-card ast-reveal" style="padding:36px 22px 30px;display:flex;flex-direction:column;align-items:center;">
          <div class="ast-cert-plinth" style="width:124px;height:124px;border-radius:50%;background:radial-gradient(62% 62% at 50% 40%,rgba(201,164,92,0.05),rgba(201,164,92,0));box-shadow:inset 0 0 0 1px #243044;display:flex;align-items:center;justify-content:center;">
            <img src="/assets/cert-hitrust.png" alt="HITRUST CSF certified badge" width="86" height="86" style="display:block;width:86px;height:86px;object-fit:contain;">
          </div>
          <div style="margin-top:24px;font-family:'Rubik',sans-serif;font-weight:500;font-size:16px;letter-spacing:-0.2px;color:#edeff3;">HITRUST</div>
          <p style="margin:9px 0 0;font-family:'Rubik',sans-serif;font-weight:300;font-size:13px;line-height:1.55;color:#8b95a5;">Certified against the HITRUST CSF risk-management framework.</p>
        </div>
        <div class="ast-cert ast-card ast-reveal" style="padding:36px 22px 30px;display:flex;flex-direction:column;align-items:center;">
          <div class="ast-cert-plinth" style="width:124px;height:124px;border-radius:50%;background:radial-gradient(62% 62% at 50% 40%,rgba(201,164,92,0.05),rgba(201,164,92,0));box-shadow:inset 0 0 0 1px #243044;display:flex;align-items:center;justify-content:center;">
            <img src="/assets/cert-soc2.png" alt="AICPA SOC 2 service organization control report badge" width="86" height="86" style="display:block;width:86px;height:86px;object-fit:contain;">
          </div>
          <div style="margin-top:24px;font-family:'Rubik',sans-serif;font-weight:500;font-size:16px;letter-spacing:-0.2px;color:#edeff3;">AICPA SOC 2</div>
          <p style="margin:9px 0 0;font-family:'Rubik',sans-serif;font-weight:300;font-size:13px;line-height:1.55;color:#8b95a5;">Independently audited controls for security and availability.</p>
        </div>
        <div class="ast-cert ast-card ast-reveal" style="padding:36px 22px 30px;display:flex;flex-direction:column;align-items:center;">
          <div class="ast-cert-plinth" style="width:124px;height:124px;border-radius:50%;background:radial-gradient(62% 62% at 50% 40%,rgba(201,164,92,0.05),rgba(201,164,92,0));box-shadow:inset 0 0 0 1px #243044;display:flex;align-items:center;justify-content:center;">
            <img src="/assets/cert-ncqa-hedis.png" alt="NCQA Certified HEDIS Measures badge" width="86" height="86" style="display:block;width:86px;height:86px;object-fit:contain;">
          </div>
          <div style="margin-top:24px;font-family:'Rubik',sans-serif;font-weight:500;font-size:16px;letter-spacing:-0.2px;color:#edeff3;">NCQA / HEDIS</div>
          <p style="margin:9px 0 0;font-family:'Rubik',sans-serif;font-weight:300;font-size:13px;line-height:1.55;color:#8b95a5;">Quality measurement aligned to NCQA HEDIS standards.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ CTA ============ -->
  <section style="position:relative;width:100%;overflow:hidden;">
    <div style="position:absolute;inset:0;background:url(assets/cta-bg.png) 50% 50% / cover no-repeat;"></div>
    <div style="position:absolute;inset:0;background:radial-gradient(70% 75% at 50% 42%,rgba(13,19,32,0.72) 0%,rgba(13,19,32,0.35) 55%,rgba(13,19,32,0) 85%);"></div>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,#0d1320 0%,rgba(13,19,32,0.2) 22%,rgba(13,19,32,0.2) 78%,#0d1320 100%);"></div>
    <div aria-hidden="true" style="position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden;">
      <div class="ast-cta-spin" style="position:absolute;left:50%;top:50%;width:160%;aspect-ratio:1;transform-origin:center;background:conic-gradient(from 0deg, rgba(201,164,92,0) 0deg, rgba(201,164,92,0.10) 70deg, rgba(91,141,217,0) 150deg, rgba(91,141,217,0.10) 220deg, rgba(201,164,92,0) 320deg);transform:translate(-50%,-50%);animation:ast-ctaspin 48s linear infinite;opacity:.55;"></div>
      <div class="ast-cta-blob" style="position:absolute;left:8%;top:-30%;width:560px;max-width:60%;aspect-ratio:1;border-radius:9999px;background:radial-gradient(50% 50% at 50% 50%,rgba(201,164,92,0.20),rgba(201,164,92,0) 70%);filter:blur(8px);animation:ast-blobA 22s ease-in-out infinite;"></div>
      <div class="ast-cta-blob" style="position:absolute;right:6%;bottom:-34%;width:600px;max-width:64%;aspect-ratio:1;border-radius:9999px;background:radial-gradient(50% 50% at 50% 50%,rgba(91,141,217,0.18),rgba(91,141,217,0) 70%);filter:blur(8px);animation:ast-blobB 28s ease-in-out infinite;"></div>
    </div>
    <div class="ast-wrap" style="position:relative;z-index:2;padding:150px 24px;text-align:center;">
      <div class="ast-eyebrow ast-reveal" style="font-family: Rubik; text-transform: uppercase">Insight to action</div>
      <h2 class="ast-h2 ast-reveal" style="margin-top:22px;">Ready to put it to work?</h2>
      <p class="ast-reveal" style="max-width:600px;margin:22px auto 0;font-size:18px;line-height:1.6;color:#b8c0cc;">See Care Compass run on your own population — across every value-based contract you manage. Thirty minutes, your data, no slideware.</p>
      <div class="ast-reveal" style="margin-top:34px;"><a class="ast-cta ast-cta-primary" href="#demo" style="display:inline-flex;align-items:center;justify-content:center;height:56px;padding:0 34px;border-radius:9999px;background:#c9a45c;color:#0d1320;font-size:16px;font-weight:600;text-decoration:none;box-shadow:0 14px 50px -16px rgba(201,164,92,0.6);">Book your free demo</a></div>
      <div class="ast-reveal" style="display:flex;flex-wrap:wrap;gap:12px 26px;justify-content:center;margin-top:26px;font-family:'JetBrains Mono',monospace;font-size:10.6px;letter-spacing:1.3px;color:#7c8698;">
        <span style="display: inline-flex; align-items: center; gap: 7px; font-family: Rubik"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.3l2.2 2.2 4.8-5" stroke="#5fb98e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>A walkthrough on your own data</span>
        <span style="display: inline-flex; align-items: center; gap: 7px; font-family: Rubik"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.3l2.2 2.2 4.8-5" stroke="#5fb98e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>Your top savings opportunities</span>
        <span style="display: inline-flex; align-items: center; gap: 7px; font-family: Rubik"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.3l2.2 2.2 4.8-5" stroke="#5fb98e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>A clear rollout plan</span>
      </div>
    </div>
  </section>

  <!-- ============ FOOTER ============ -->
  <footer style="width:100%;background:rgba(19,27,44,0.4);border-top:1px solid #243044;">
    <div class="ast-wrap" style="padding:64px 24px 40px;">
      <div class="ast-foot-grid">
        <div>
          <div style="display:flex;align-items:center;gap:10px;"><span style="display:inline-flex;width:24px;height:24px;color:#c9a45c;"><svg viewBox="0 0 25 24" width="24" height="24" fill="currentColor"><path d="M 10.816 0.006 L 15.17 8.287 L 0 23.999 Z"></path><path d="M 20.162 17.555 L 24.361 23.999 L 16.602 23.999 L 11.126 14.324 Z"></path></svg></span><span style="font-weight:600;font-size:20px;letter-spacing:-0.2px;color:#edeff3;">Astrello</span></div>
          <p style="margin:20px 0 0;max-width:300px;font-size:14px;line-height:1.65;color:#7c8698;">The population health platform that turns insight into action. Care Compass is built by Astrello, born inside a value-based care network operating since 2012.</p>
        </div>
        <div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:10.6px;font-weight:500;letter-spacing:1.9px;color:#7c8698;text-transform:uppercase;">Platform</div>
          <div style="margin-top:18px;display:flex;flex-direction:column;gap:13px;">
            <a class="ast-flink" href="#platform">Command center</a>
            <a class="ast-flink" href="#intelligence">Care Compass GPT</a>
            <a class="ast-flink" href="#audiences">Who it's for</a>
            <a class="ast-flink" href="#proof">Proof</a>
          </div>
        </div>
        <div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:10.6px;font-weight:500;letter-spacing:1.9px;color:#7c8698;text-transform:uppercase;">Company</div>
          <div style="margin-top:18px;display:flex;flex-direction:column;gap:13px;">
            <a class="ast-flink" href="#company">Our story</a>
            <a class="ast-flink" href="#demo">Book a demo</a>
            <a class="ast-flink" href="mailto:support@astrello.ai">Email support@astrello.ai</a>
            <a class="ast-flink" href="tel:5614760400">(561) 476-0400</a>
          </div>
        </div>
        <div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:10.6px;font-weight:500;letter-spacing:1.9px;color:#7c8698;text-transform:uppercase;">Legal</div>
          <div style="margin-top:18px;display:flex;flex-direction:column;gap:13px;">
            <a class="ast-flink" href="#">Privacy Policy</a>
            <a class="ast-flink" href="#">Terms &amp; Conditions</a>
            <a class="ast-flink" href="#">SMS Terms</a>
          </div>
        </div>
      </div>
      <div style="margin-top:48px;padding-top:25px;border-top:1px solid #243044;font-size:12px;color:#7c8698;">© 2026 Astrello. All rights reserved.</div>
    </div>
  </footer>

  <!-- sticky mobile demo CTA -->
  <div class="ast-mcta">
    <div style="min-width:0;">
      <div style="font-size:14px;font-weight:600;color:#edeff3;font-family:'Rubik',sans-serif;line-height:1.1;">See it on your data</div>
      <div style="font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:1px;color:#7c8698;margin-top:4px;">30-min walkthrough · no slideware</div>
    </div>
    <a class="ast-cta ast-cta-primary" href="#demo" style="flex:none;display:inline-flex;align-items:center;justify-content:center;height:44px;padding:0 20px;border-radius:9999px;background:#c9a45c;color:#0d1320;font-size:14px;font-weight:600;text-decoration:none;">Book a demo</a>
  </div>

  <!-- ============ FLOATING ASK BUTTON ============ -->
  <a class="ast-float" href="#intelligence" aria-label="Ask Care Compass" style="position:fixed;right:24px;bottom:24px;z-index:90;width:56px;height:56px;border-radius:50%;background:#c9a45c;display:flex;align-items:center;justify-content:center;box-shadow:0 12px 40px -10px rgba(201,164,92,0.6);">
    <span style="display:inline-flex;width:24px;height:24px;color:#0d1320;"><svg viewBox="0 0 25 24" width="24" height="24" fill="currentColor"><path d="M 10.816 0.006 L 15.17 8.287 L 0 23.999 Z"></path><path d="M 20.162 17.555 L 24.361 23.999 L 16.602 23.999 L 11.126 14.324 Z"></path></svg></span>
  </a>

  <!-- ============ DEMO / WAITLIST MODAL ============ -->
  <div class="ast-modal" data-modal="" role="dialog" aria-modal="true" aria-labelledby="ast-modal-title" aria-hidden="true">
    <div class="ast-modal-backdrop" data-modal-backdrop=""></div>
    <div class="ast-modal-card">
      <button type="button" class="ast-modal-close" data-modal-close="" aria-label="Close dialog">
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="M3 3l9 9M12 3l-9 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg>
      </button>

      <div data-modal-form="">
        <div class="ast-eyebrow" data-modal-eyebrow="">Book a demo</div>
        <h3 id="ast-modal-title" data-modal-title="" style="font-family:'Inter',-apple-system,sans-serif;font-weight:300;font-size:clamp(24px,4vw,28px);line-height:1.15;letter-spacing:-0.9px;color:#edeff3;margin:16px 0 0;">Book your personalized demo</h3>
        <p data-modal-sub="" style="font-family:'Rubik',sans-serif;font-weight:300;font-size:14.5px;line-height:1.6;color:#b8c0cc;margin:11px 0 0;">Tell us about your organization and our team will reach out within one business day.</p>

        <form data-modal-formel="" novalidate="" style="margin-top:24px;">
          <div class="ast-form-grid">
            <div class="ast-field-wrap">
              <label class="ast-flabel" for="ast-f-name">Full name</label>
              <input class="ast-field" id="ast-f-name" name="name" type="text" autocomplete="name" placeholder="Jane Doe">
              <div class="ast-err">Please enter your name.</div>
            </div>
            <div class="ast-field-wrap">
              <label class="ast-flabel" for="ast-f-email">Work email</label>
              <input class="ast-field" id="ast-f-email" name="email" type="email" autocomplete="email" placeholder="jane@network.org">
              <div class="ast-err">Enter a valid work email.</div>
            </div>
            <div class="ast-field-wrap ast-col-2">
              <label class="ast-flabel" for="ast-f-org">Organization name</label>
              <input class="ast-field" id="ast-f-org" name="organization" type="text" autocomplete="organization" placeholder="Ascend Health Partners">
              <div class="ast-err">Please enter your organization.</div>
            </div>
            <div class="ast-field-wrap">
              <label class="ast-flabel" for="ast-f-type">Organization type</label>
              <select class="ast-field" id="ast-f-type" name="orgType">
                <option value="" disabled="" selected="">Select type…</option>
                <option value="IPA">IPA</option>
                <option value="ACO">ACO</option>
                <option value="Health Plan">Health Plan</option>
                <option value="Provider Group">Provider Group</option>
                <option value="Risk-Bearing Organization">Risk-Bearing Organization</option>
                <option value="Other">Other</option>
              </select>
              <div class="ast-err">Please select an organization type.</div>
            </div>
            <div class="ast-field-wrap">
              <label class="ast-flabel" for="ast-f-role">Role / title</label>
              <input class="ast-field" id="ast-f-role" name="role" type="text" autocomplete="organization-title" placeholder="VP, Population Health">
              <div class="ast-err">Please enter your role.</div>
            </div>
            <div class="ast-field-wrap ast-col-2">
              <label class="ast-flabel" for="ast-f-notes">Message or notes <span style="color:#5d6679;">(optional)</span></label>
              <textarea class="ast-field" id="ast-f-notes" name="notes" placeholder="What are you hoping to solve?"></textarea>
            </div>
          </div>
          <button type="submit" class="ast-modal-submit" data-modal-submit="" style="margin-top:22px;width:100%;height:50px;border:none;border-radius:9999px;background:#c9a45c;color:#0d1320;font-family:'Rubik',sans-serif;font-size:15px;font-weight:600;cursor:pointer;">Request demo</button>
          <p style="margin:14px 0 0;text-align:center;font-family:'JetBrains Mono',monospace;font-size:9.6px;letter-spacing:1.1px;color:#7c8698;">No spam. Your details stay private.</p>
        </form>
      </div>

      <div data-modal-success="" style="display:none;text-align:center;padding:26px 6px 16px;">
        <div style="width:64px;height:64px;margin:0 auto;border-radius:50%;background:rgba(95,185,142,0.12);box-shadow:inset 0 0 0 1px rgba(95,185,142,0.42);display:flex;align-items:center;justify-content:center;">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M7 14.5l4.2 4.2L21 9" stroke="#5fb98e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
        </div>
        <h3 style="font-family:'Inter',-apple-system,sans-serif;font-weight:300;font-size:25px;letter-spacing:-0.7px;color:#edeff3;margin:22px 0 0;">Thank you</h3>
        <p style="margin:12px auto 0;max-width:380px;font-family:'Rubik',sans-serif;font-weight:300;font-size:15px;line-height:1.6;color:#b8c0cc;">Thank you — our team will contact you shortly.</p>
        <button type="button" class="ast-cta" data-modal-close="" style="margin-top:26px;height:46px;padding:0 28px;border:none;border-radius:9999px;background:rgba(255,255,255,0.05);box-shadow:inset 0 0 0 1px #243044;color:#edeff3;font-family:'Rubik',sans-serif;font-size:14px;font-weight:500;cursor:pointer;">Close</button>
      </div>
    </div>
  </div>

</div>
`;

class DCLogic {}
class Component extends DCLogic {
  componentDidMount() {
    this.setupHeroVideo();
    this.setupHeroText();
    this.setupMarquee();
    this.setupPatients();
    this.setupFacilities();
    this.setupQueue();
    this.setupReveal();
    this.setupCounts();
    this.setupTabs();
    this.setupTextReveal();
    this.setupTour();
    this.setupModal();
    this._onResize = () => { if (this._tourUpdate) this._tourUpdate(); };
    window.addEventListener('resize', this._onResize);
  }
  componentWillUnmount() {
    if (this._io) this._io.disconnect();
    if (this._onResize) window.removeEventListener('resize', this._onResize);
    if (this._fillRAF) cancelAnimationFrame(this._fillRAF);
    if (this._tourRAF) cancelAnimationFrame(this._tourRAF);
    if (this._onModalKeydown) document.removeEventListener('keydown', this._onModalKeydown);
  }
  // ---- Demo / waitlist modal ----
  setupModal() {
    const modal = document.querySelector('[data-modal]');
    if (!modal || modal.dataset.built) return; modal.dataset.built = '1';
    const card = modal.querySelector('.ast-modal-card');
    const formView = modal.querySelector('[data-modal-form]');
    const successView = modal.querySelector('[data-modal-success]');
    const formEl = modal.querySelector('[data-modal-formel]');
    const titleEl = modal.querySelector('[data-modal-title]');
    const eyebrowEl = modal.querySelector('[data-modal-eyebrow]');
    const subEl = modal.querySelector('[data-modal-sub]');
    const submitBtn = modal.querySelector('[data-modal-submit]');
    if (!card || !formEl) return;
    let lastFocus = null;
    const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const COPY = {
      demo: { eyebrow: 'Book a demo', title: 'Book your personalized demo', sub: 'Tell us about your organization and our team will reach out within one business day.', submit: 'Request demo' },
      waitlist: { eyebrow: 'Join waitlist', title: 'Join the waitlist', sub: "Tell us about your organization and we'll save your spot \u2014 you'll hear from us as access opens.", submit: 'Join waitlist' }
    };
    const setMode = (mode) => {
      const c = COPY[mode] || COPY.demo;
      eyebrowEl.textContent = c.eyebrow; titleEl.textContent = c.title; subEl.textContent = c.sub; submitBtn.textContent = c.submit;
    };
    const clearErrors = () => {
      modal.querySelectorAll('.ast-field-wrap').forEach(w => w.classList.remove('ast-show-err'));
      modal.querySelectorAll('.ast-field').forEach(f => f.classList.remove('ast-invalid'));
    };

    const open = (mode) => {
      setMode(mode);
      clearErrors();
      successView.style.display = 'none';
      formView.style.display = '';
      lastFocus = document.activeElement;
      modal.style.display = 'flex';
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      void modal.offsetWidth;
      modal.classList.add('ast-modal-open');
      const first = formEl.querySelector('.ast-field');
      if (first) setTimeout(() => { try { first.focus(); } catch (e) {} }, 70);
    };
    const close = () => {
      if (!modal.classList.contains('ast-modal-open')) return;
      modal.classList.remove('ast-modal-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      const done = () => { modal.style.display = 'none'; clearErrors(); try { formEl.reset(); } catch (e) {} };
      if (reduceMotion()) done(); else setTimeout(done, 430);
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    };

    // Triggers: every demo CTA (href="#demo") plus any explicit [data-cta-modal]
    const triggers = Array.from(document.querySelectorAll('a[href="#demo"], [data-cta-modal]'));
    triggers.forEach(t => {
      t.addEventListener('click', (e) => {
        e.preventDefault();
        const explicit = t.getAttribute('data-cta-modal');
        const txt = (explicit || t.textContent || '').toLowerCase();
        const mode = /wait\s*list/.test(txt) ? 'waitlist' : 'demo';
        open(mode);
      });
    });

    // Open automatically when arriving via a cross-page link (e.g. About.dc.html#demo)
    if (location.hash === '#demo') setTimeout(() => open('demo'), 240);

    modal.querySelectorAll('[data-modal-close]').forEach(b => b.addEventListener('click', close));
    const backdrop = modal.querySelector('[data-modal-backdrop]');
    if (backdrop) backdrop.addEventListener('click', close);
    this._onModalKeydown = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', this._onModalKeydown);

    // Basic focus trap within the dialog
    modal.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const f = Array.from(modal.querySelectorAll('button, [href], input, select, textarea')).filter(el => el.offsetParent !== null && !el.disabled);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    // Clear a field's error as the user corrects it
    formEl.querySelectorAll('.ast-field').forEach(f => {
      const clr = () => { f.classList.remove('ast-invalid'); const w = f.closest('.ast-field-wrap'); if (w) w.classList.remove('ast-show-err'); };
      f.addEventListener('input', clr);
      f.addEventListener('change', clr);
    });

    const validate = () => {
      clearErrors();
      let firstBad = null;
      const checks = [
        ['ast-f-name', v => v.trim().length >= 2],
        ['ast-f-email', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())],
        ['ast-f-org', v => v.trim().length >= 1],
        ['ast-f-type', v => v.trim().length >= 1],
        ['ast-f-role', v => v.trim().length >= 1]
      ];
      checks.forEach(([id, test]) => {
        const field = formEl.querySelector('#' + id);
        if (!field) return;
        if (!test(field.value || '')) {
          field.classList.add('ast-invalid');
          const w = field.closest('.ast-field-wrap'); if (w) w.classList.add('ast-show-err');
          if (!firstBad) firstBad = field;
        }
      });
      if (firstBad) firstBad.focus();
      return !firstBad;
    };

    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate()) return;
      // Frontend-only handling: surface the success state.
      formView.style.display = 'none';
      successView.style.display = '';
      if (card) card.scrollTop = 0;
    });
  }
  // ---- Logo wall ----
  setupHeroText() {
    const h = document.querySelector('[data-hero-title]');
    if (!h || h.dataset.split) return; h.dataset.split = '1';
    h.classList.remove('ast-reveal', 'ast-hidden');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const words = [];
    // Walk child nodes, wrapping each word in a span while preserving <br> and the gold <span>.
    const wrap = (container) => {
      const nodes = Array.from(container.childNodes);
      nodes.forEach((node) => {
        if (node.nodeType === 3) {
          const frag = document.createDocumentFragment();
          const parts = node.textContent.split(/(\s+)/);
          parts.forEach((part) => {
            if (part === '') return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span');
            w.className = 'ast-word';
            w.textContent = part;
            w.style.display = 'inline-block';
            w.style.willChange = 'transform, opacity, filter';
            words.push(w);
            frag.appendChild(w);
          });
          container.replaceChild(frag, node);
        } else if (node.nodeName === 'BR') {
          // keep
        } else if (node.nodeType === 1) {
          wrap(node);
        }
      });
    };
    wrap(h);
    if (!words.length) return;
    if (reduce) return;
    words.forEach((w) => {
      w.style.opacity = '0';
      w.style.transform = 'translateY(0.5em)';
      w.style.filter = 'blur(6px)';
      w.style.transition = 'opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1), filter .7s cubic-bezier(.16,1,.3,1)';
    });
    requestAnimationFrame(() => {
      words.forEach((w, i) => {
        setTimeout(() => {
          w.style.opacity = '1';
          w.style.transform = 'translateY(0)';
          w.style.filter = 'blur(0)';
        }, 120 + i * 65);
      });
    });
  }

  setupHeroVideo() {
    const v = document.querySelector('section#top video');
    if (!v || v.dataset.built) return; v.dataset.built = '1';
    v.muted = true;
    v.defaultMuted = true;
    v.loop = true;
    const tryPlay = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    tryPlay();
    v.addEventListener('canplay', tryPlay);
    // safety net: if it ever ends or stalls, restart the loop
    v.addEventListener('ended', () => { try { v.currentTime = 0; } catch (e) {} tryPlay(); });
    v.addEventListener('stalled', tryPlay);
    v.addEventListener('pause', () => { if (!v.ended && document.visibilityState === 'visible') tryPlay(); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') tryPlay(); });
  }

  setupMarquee() {
    const track = this.$ && this.$('[data-marquee]') ? this.$('[data-marquee]') : document.querySelector('[data-marquee]');
    const el = document.querySelector('[data-marquee]');
    if (!el || el.dataset.built) return;
    el.dataset.built = '1';
    const logos = [
      {src:'assets/logos/ascend.png',   alt:'Ascend Clinical Partners ACO',        h:32},
      {src:'assets/logos/orion.png',    alt:'Orion Accountable Care Organization', h:46},
      {src:'assets/logos/horizon.png',  alt:'Horizon Clinical Partners ACO',       h:34},
      {src:'assets/logos/ccp.png',      alt:'California Clinical Partners ACO',     h:40},
      {src:'assets/logos/choice.png',   alt:'Choice ACO',                          h:48},
      {src:'assets/logos/nhealth.png',  alt:'N Health Network Partners',           h:40},
      {src:'assets/logos/assurity.png', alt:'Assurity DCE',                        h:46},
      {src:'assets/logos/pbaco.png',    alt:'Palm Beach ACO',                      h:48},
      {src:'assets/logos/nj.png',       alt:'NJ Physicians ACO',                   h:48},
    ];
    const make = (lg) => {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'flex:none;display:flex;align-items:center;justify-content:center;height:54px;opacity:.78;';
      const im = document.createElement('img'); im.src = lg.src; im.alt = lg.alt || '';
      im.style.cssText = 'height:' + (lg.h || 36) + 'px;width:auto;max-width:210px;display:block;object-fit:contain;';
      wrap.appendChild(im);
      return wrap;
    };
    const seq = document.createElement('div');
    seq.style.cssText = 'display:flex;gap:64px;padding-right:64px;';
    logos.forEach(l => seq.appendChild(make(l)));
    el.appendChild(seq);
    el.appendChild(seq.cloneNode(true));
  }
  // ---- Scroll reveal ----
  setupReveal() {
    const els = Array.from(document.querySelectorAll('.ast-reveal'));
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) return; // content is visible by default
    els.forEach(e => e.classList.add('ast-hidden'));
    const reveal = (el, delay) => { el.style.transitionDelay = (delay || 0) + 'ms'; el.classList.remove('ast-hidden'); el.classList.add('ast-in'); };
    this._io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const el = en.target;
          const sibs = Array.from(el.parentElement ? el.parentElement.querySelectorAll(':scope > .ast-reveal') : []);
          const idx = Math.max(0, sibs.indexOf(el));
          reveal(el, Math.min(idx * 70, 350));
          this._io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(e => this._io.observe(e));
    // Safety net: if the observer never fires (throttled/sandboxed env), reveal everything.
    setTimeout(() => {
      if (!els.some(e => e.classList.contains('ast-in'))) {
        els.forEach(e => { e.classList.remove('ast-hidden'); e.classList.add('ast-in'); });
      }
    }, 1400);
  }
  // ---- Stat count-up ----
  setupCounts() {
    const els = Array.from(document.querySelectorAll('[data-count]'));
    if (!els.length) return;
    const fmt = (n) => Math.round(n).toLocaleString('en-US');
    const run = (el) => {
      if (el.dataset.done) return; el.dataset.done = '1';
      const target = parseFloat(el.dataset.count);
      const prefix = el.dataset.prefix || ''; const suffix = el.dataset.suffix || '';
      const dur = 1400; const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + fmt(target * e) + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = prefix + fmt(target) + suffix;
      };
      requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
    const io = new IntersectionObserver((ents) => {
      ents.forEach(en => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.6 });
    els.forEach(e => io.observe(e));
  }
  // ---- Patient panel rows ----
  setupPatients() {
    const host = document.querySelector('[data-patient-list]');
    if (!host || host.dataset.built) return; host.dataset.built = '1';
    const data = [
      {ini:'TH', name:'Thomas, Bollinger', age:'88F', mbi:'6MJ6', badges:['TCM','AWV','HCC'], status:'TCM contact due · Day 1 of 2'},
      {ini:'MO', name:'Morales, Gabriel', age:'75M', mbi:'9CDC', badges:['TCM','HCC'], status:'TCM contact due · Day 1 of 2'},
      {ini:'PA', name:'Parker, Zoey', age:'67F', mbi:'NNN1', badges:['TCM','HCC'], status:'TCM contact due · Day 1 of 2'},
      {ini:'CO', name:'Collins, Lily', age:'65F', mbi:'258C', badges:['TCM','HCC','Future AWV'], status:'TCM contact due today'},
      {ini:'DO', name:'Doe, Andrew', age:'71M', mbi:'8597', badges:['TCM','HCC','Future AWV'], status:'TCM contact due today'},
    ];
    const bc = {TCM:['#c9a45c','rgba(201,164,92,0.12)'],AWV:['#4d8bf5','rgba(77,139,245,0.13)'],HCC:['#34d6c6','rgba(52,214,198,0.12)'],'Future AWV':['#93a1bd','rgba(255,255,255,0.05)']};
    host.innerHTML = data.map(p => {
      const badges = p.badges.map(b => `<span style="font-family:'JetBrains Mono',monospace;font-size:7.6px;letter-spacing:.5px;color:${bc[b][0]};background:${bc[b][1]};border-radius:5px;padding:2px 6px;">${b}</span>`).join('');
      return `<div class="ast-prow" style="display:flex;align-items:center;gap:11px;background:#0c1526;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);border-radius:10px;padding:9px 11px;transition:background .2s ease,box-shadow .2s ease;">
        <span style="flex:none;width:30px;height:30px;border-radius:50%;background:#1a2438;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.08);color:#aebbd4;font-family:'JetBrains Mono',monospace;font-size:9.6px;display:flex;align-items:center;justify-content:center;">${p.ini}</span>
        <div style="flex:1;min-width:0;"><div style="display:flex;align-items:baseline;gap:7px;"><span style="font-size:11.5px;color:#dce3f0;white-space:nowrap;">${p.name}</span><span style="font-family:'JetBrains Mono',monospace;font-size:8.4px;color:#7c8ba6;">${p.age}</span></div><div style="font-family:'JetBrains Mono',monospace;font-size:8.4px;color:#5b6b86;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">MBI ${p.mbi}••••••• · MSSP</div></div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;flex:none;"><div style="display:flex;gap:4px;">${badges}</div><span style="font-family:'JetBrains Mono',monospace;font-size:7.8px;color:#7c8ba6;white-space:nowrap;">${p.status}</span></div>
      </div>`;
    }).join('');
  }
  // ---- Post-acute directory rows ----
  setupFacilities() {
    const host = document.querySelector('[data-facility-list]');
    if (!host || host.dataset.built) return; host.dataset.built = '1';
    const data = [
      ['Bayview Skilled Nursing','SNF'],['Coastal Home Health','HHA'],['Serenity Hospice','Hospice'],['Magnolia Rehabilitation','IRF'],
      ['Harbor Point Nursing','SNF'],['Gulfside Home Health','HHA'],['Evergreen Hospice','Hospice'],['Tidewater Rehab Institute','IRF'],
    ];
    host.innerHTML = data.map(([name,type]) => `<div class="ast-frow" style="display:flex;align-items:center;gap:10px;background:rgba(19,32,58,0.7);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.05);border-radius:11px;padding:8px 11px;transition:box-shadow .2s ease,transform .2s ease;">
        <span style="flex:none;width:7px;height:7px;border-radius:50%;background:#34d6c6;"></span>
        <div style="flex:1;min-width:0;"><div style="font-size:11px;color:#dce3f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${name}</div><div style="font-family:'JetBrains Mono',monospace;font-size:8.6px;color:#7c8ba6;margin-top:1px;">Demo City, FL</div></div>
        <span style="flex:none;font-family:'JetBrains Mono',monospace;font-size:8.6px;letter-spacing:.6px;color:#34d6c6;background:rgba(52,214,198,0.12);box-shadow:inset 0 0 0 1px rgba(52,214,198,0.2);border-radius:6px;padding:3px 7px;">${type}</span>
      </div>`).join('');
  }
  // ---- UR queue rows ----
  setupQueue() {
    const host = document.querySelector('[data-queue-list]');
    if (!host || host.dataset.built) return; host.dataset.built = '1';
    const bc = {HHA:['#34d6c6','rgba(52,214,198,0.12)'],LOS:['#c9a45c','rgba(201,164,92,0.12)'],Hospice:['#93a1bd','rgba(255,255,255,0.06)']};
    const data = [
      ['Smith, Mary','HHA','Skilled nursing','Home health','$7,400'],
      ['Johnson, Robert','LOS','SNF · 21 days','SNF · 12 days','$4,200'],
      ['Williams, Patricia','Hospice','Curative','Hospice','$9,100'],
    ];
    host.innerHTML = data.map(([name,badge,from,to,val]) => `<div class="ast-frow" style="background:rgba(19,32,58,0.5);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.05);border-radius:9px;padding:9px 10px;transition:box-shadow .2s ease,transform .2s ease;">
        <div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:11px;color:#dce3f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${name}</span><span style="flex:none;font-family:'JetBrains Mono',monospace;font-size:8px;letter-spacing:.5px;color:${bc[badge][0]};background:${bc[badge][1]};border-radius:5px;padding:2px 6px;margin-left:8px;">${badge}</span></div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;gap:8px;"><span style="font-family:'JetBrains Mono',monospace;font-size:8.4px;color:#7c8ba6;white-space:nowrap;">${from} <span style="color:#34d6c6;">→</span> ${to}</span><span style="font-size:11px;color:#34d6c6;">${val}</span></div>
      </div>`).join('');
  }
  // ---- Scroll-linked color reveal (last-mile heading) ----
  setupTextReveal() {
    const el = document.querySelector('[data-fill]');
    if (!el || el.dataset.filled) return; el.dataset.filled = '1';
    const raw = el.textContent;
    el.textContent = '';
    const spans = [];
    const GOLD = new Set(['insights', 'bridge', 'insight', 'action.']);
    raw.split(/(\s+)/).forEach(part => {
      if (part === '' || /^\s+$/.test(part)) { el.appendChild(document.createTextNode(part)); return; }
      const s = document.createElement('span');
      s.textContent = part;
      s.style.transition = 'color .12s linear';
      if (GOLD.has(part)) { s.style.color = '#C9A45C'; s.dataset.gold = '1'; }
      el.appendChild(s);
      spans.push(s);
    });
    const N = spans.length; if (!N) return;
    const LO = 0.16, HI = 1;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.84, end = vh * 0.34;
      let p = (start - rect.top) / (start - end);
      p = p < 0 ? 0 : (p > 1 ? 1 : p);
      const head = p * (N + 2);
      for (let i = 0; i < N; i++) {
        let wp = head - i; wp = wp < 0 ? 0 : (wp > 1 ? 1 : wp);
        const a = (LO + (HI - LO) * wp).toFixed(3);
        const rgb = spans[i].dataset.gold ? '201,164,92' : '237,239,243';
        spans[i].style.color = 'rgba(' + rgb + ',' + a + ')';
      }
    };
    let lastTop = null; let frames = 0;
    const loop = () => {
      frames++;
      const top = el.getBoundingClientRect().top;
      if (top !== lastTop) { lastTop = top; update(); }
      this._fillRAF = requestAnimationFrame(loop);
    };
    const onScroll = () => { if (!this._fillTick) { this._fillTick = true; requestAnimationFrame(() => { this._fillTick = false; update(); }); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    loop();
    // Safety: if rAF is throttled/frozen (no real animation frames), don't leave the text dim.
    setTimeout(() => {
      if (frames < 3) { for (let i = 0; i < N; i++) { spans[i].style.color = spans[i].dataset.gold ? 'rgba(201,164,92,1)' : 'rgba(237,239,243,1)'; } }
    }, 1500);
  }
  // ---- Audience tabs ----
  setupTabs() {
    const wrap = document.querySelector('[data-tabs]');
    if (!wrap || wrap.dataset.built) return; wrap.dataset.built = '1';
    const tabs = Array.from(wrap.querySelectorAll('.ast-tab'));
    const host = document.querySelector('[data-aud-content]');
    const AUD = {
      'ACOs': {title:"Run the shared-savings playbook without the spreadsheets.", sub:"MSSP, Enhanced, and ACO REACH performance in one command center. Quality submitted on your network's behalf.", items:["Real-time shared savings and benchmark tracking","Automated CMS quality measure submission","ADT-driven transitions of care across the network"], stats:[["90%","Avg quality score"],["$200M+","Shared savings"],["900K+","Lives managed"]]},
      'IPAs': {title:"Keep every independent practice aligned and rewarded.", sub:"Give affiliated practices the same real-time scorecard, and the support to act on it, without adding back-office headcount.", items:["Practice-level performance and gap scorecards","Centralized HCC recapture across affiliated panels","Shared-savings distribution tracked by practice"], stats:[["1,323","Aligned clinicians"],["24%","Avg gap-closure lift"],["115","Practices managed"]]},
      'MSOs': {title:"Run value-based operations as a managed service.", sub:"Standardize workflows, reporting, and care coordination across every client network from a single control plane.", items:["Multi-network administration from one console","White-labeled reporting for each client","Quality submission automated at scale"], stats:[["37","States covered"],["8.1%","Avg savings rate"],["99.9%","Reporting uptime"]]},
      'Health Plans': {title:"See risk and quality across the whole book.", sub:"Connect claims, ADT, and clinical data to catch rising risk early and close gaps before the measurement year ends.", items:["Real-time ADT admit and discharge alerts","RAF accuracy and recapture monitoring","Stars and HEDIS gaps closed at the member level"], stats:[["900K+","Lives covered"],["+0.03","Avg RAF accuracy"],["90%","Avg quality score"]]},
      'Self-Funded Employers': {title:"Bend the cost curve for your covered population.", sub:"Steer members to the right site of care and the highest-value providers, with every dollar of savings made visible.", items:["High-cost claimant identification and outreach","Site-of-care steerage and utilization review","Transparent savings and trend reporting"], stats:[["$1.2M","Avoided cost · YTD"],["38%","Redirect rate"],["2,140","SNF days avoided"]]}
    };
    const checkSVG = '<svg width="9" height="9" viewBox="0 0 10 10" fill="none"><path d="M2 5.2l2 2 4-4.4" stroke="#c9a45c" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const item = (t) => '<div style="display:flex;align-items:center;gap:13px;"><span style="flex:none;width:16px;height:16px;border-radius:50%;background:rgba(201,164,92,0.15);display:flex;align-items:center;justify-content:center;">'+checkSVG+'</span><span style="font-size:15.2px;color:#b8c0cc;">'+t+'</span></div>';
    const stat = (v,l) => '<div style="border-radius:16px;background:linear-gradient(180deg,#1a2438,#131b2c);box-shadow:inset 0 0 0 1px #243044;padding:21px;text-align:center;"><div style="font-size:30px;font-weight:300;color:#c9a45c;">'+v+'</div><div style="font-family:\'JetBrains Mono\',monospace;font-size:9.3px;letter-spacing:1.1px;color:#7c8698;margin-top:8px;">'+l+'</div></div>';
    const panel = (d) => '<div class="ast-split" style="grid-template-columns:1.15fr 0.85fr;gap:44px;"><div><h3 style="margin:0;font-size:clamp(24px,2.6vw,30px);font-weight:300;line-height:1.37;letter-spacing:-0.75px;color:#edeff3;">'+d.title+'</h3><p style="margin:20px 0 0;font-size:16px;line-height:1.625;color:#b8c0cc;">'+d.sub+'</p><div style="margin-top:26px;display:flex;flex-direction:column;gap:14px;">'+d.items.map(item).join('')+'</div></div><div style="display:flex;flex-direction:column;gap:14px;justify-content:center;">'+d.stats.map(s=>stat(s[0],s[1])).join('')+'</div></div>';
    const setOn = (el, on) => {
      if (on) { el.style.background = '#c9a45c'; el.style.color = '#0d1320'; el.style.boxShadow = 'none'; el.classList.add('on'); }
      else { el.style.background = 'transparent'; el.style.color = '#c9a45c'; el.style.boxShadow = 'inset 0 0 0 1px #c9a45c'; el.classList.remove('on'); }
    };
    const render = (aud) => {
      if (!host || !AUD[aud]) return;
      host.style.opacity = '0';
      setTimeout(() => { host.innerHTML = panel(AUD[aud]); host.style.opacity = '1'; }, 170);
    };
    tabs.forEach(t => t.addEventListener('click', () => { tabs.forEach(o => setOn(o, o === t)); render(t.dataset.aud); }));
  }
  // ---- Pinned tour ----
  setupTour() {
    const root = document.querySelector('[data-tour-root]');
    if (!root || root.dataset.restructured) return;
    const sticky = root.querySelector('.ast-tour-sticky');
    const panels = Array.from(root.querySelectorAll('.ast-panel'));
    if (!sticky || !panels.length) return;
    root.dataset.restructured = '1';
    const grid = document.createElement('div');
    grid.className = 'ast-tour-grid';
    const steps = [], dashes = [];
    panels.forEach((panel, i) => {
      const inner = panel.querySelector('.ast-panel-inner');
      const textBlock = inner.children[0];
      const mock = panel.querySelector('.ast-mock');
      const step = document.createElement('div');
      step.className = 'ast-step';
      step.dataset.step = i;
      step.appendChild(textBlock);
      mock.classList.add('ast-dash');
      mock.style.justifySelf = '';
      grid.appendChild(step);
      grid.appendChild(mock);
      steps.push(step); dashes.push(mock);
    });
    sticky.replaceWith(grid);
    const mq = window.matchMedia('(min-width:920px)');
    let current = -1;
    const setActive = (idx) => {
      if (idx === current) return; current = idx;
      dashes.forEach((d, i) => d.classList.toggle('ast-on', i === idx));
      steps.forEach((s, i) => { s.style.opacity = (i === idx ? '1' : '0.3'); });
    };
    const update = () => {
      if (!mq.matches) { current = -1; dashes.forEach(d => d.classList.remove('ast-on')); steps.forEach(s => { s.style.opacity = ''; }); return; }
      const mid = window.innerHeight / 2;
      let best = 0, bestDist = Infinity;
      steps.forEach((s, i) => { const r = s.getBoundingClientRect(); const c = r.top + r.height / 2; const dist = Math.abs(c - mid); if (dist < bestDist) { bestDist = dist; best = i; } });
      setActive(best);
    };
    this._tourUpdate = update;
    steps.forEach(s => { s.style.transition = 'opacity .4s ease'; });
    update();
    let lastY = null;
    const loop = () => {
      const y = root.getBoundingClientRect().top;
      if (y !== lastY) { lastY = y; update(); }
      this._tourRAF = requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener('scroll', () => { if (!this._tourTick) { this._tourTick = true; requestAnimationFrame(() => { this._tourTick = false; update(); }); } }, { passive: true });
    if (mq.addEventListener) mq.addEventListener('change', update);
  }
}

export default function HomeClient() {
  useEffect(() => {
    const instance = new Component();
    instance.componentDidMount();
    return () => instance.componentWillUnmount();
  }, []);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div dangerouslySetInnerHTML={{ __html: HTML }} />
    </>
  );
}

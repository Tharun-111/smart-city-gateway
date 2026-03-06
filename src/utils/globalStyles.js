export const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=JetBrains+Mono:wght@300;400;500;600&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body,#root{height:100%;scroll-behavior:smooth}
body{background:#020817;color:#e2e8f0;font-family:'JetBrains Mono',monospace;overflow-x:hidden}
::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-track{background:#020817}
::-webkit-scrollbar-thumb{background:linear-gradient(#00d4ff,#0066ff);border-radius:3px}
.orb{font-family:'Orbitron',monospace}

@keyframes grid-move{from{background-position:0 0}to{background-position:50px 50px}}
@keyframes float{0%,100%{transform:translateY(0) rotate(0deg)}33%{transform:translateY(-18px) rotate(1deg)}66%{transform:translateY(-8px) rotate(-1deg)}}
@keyframes float2{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes pulse-ring{0%,100%{opacity:.3;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}
@keyframes neon-flicker{0%,100%{opacity:1}92%{opacity:1}93%{opacity:.3}95%{opacity:1}97%{opacity:.2}98%{opacity:1}}
@keyframes scan{from{transform:translateY(-4px)}to{transform:translateY(100vh)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes data-in{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:translateX(0)}}
@keyframes glow-pulse{0%,100%{box-shadow:0 0 20px rgba(0,212,255,.15)}50%{box-shadow:0 0 50px rgba(0,212,255,.55),0 0 100px rgba(0,212,255,.12)}}
@keyframes particle-float{0%{transform:translateY(100vh) translateX(0);opacity:0}10%{opacity:.8}90%{opacity:.3}100%{transform:translateY(-10vh) translateX(30px);opacity:0}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
@keyframes bounce-in{0%{opacity:0;transform:scale(.3)}50%{transform:scale(1.12)}70%{transform:scale(.95)}100%{opacity:1;transform:scale(1)}}
@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}
@keyframes ring-rotate{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes ring-rotate-rev{from{transform:rotate(0deg)}to{transform:rotate(-360deg)}}
@keyframes slide-shimmer{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
@keyframes matrix-rain{0%{transform:translateY(-20px);opacity:.8}100%{transform:translateY(100vh);opacity:0}}
@keyframes counter-up{from{opacity:0;transform:scale(.5) translateY(10px)}to{opacity:1;transform:scale(1) translateY(0)}}

.glass{background:rgba(15,23,42,.72);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(0,212,255,.15);border-radius:14px}
.glass-strong{background:rgba(10,16,34,.94);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border:1px solid rgba(0,212,255,.28);border-radius:16px}
.neon-text{animation:neon-flicker 5s infinite}
.fade-up{animation:fadeUp .55s cubic-bezier(.22,1,.36,1) forwards}
.fade-up-d1{animation:fadeUp .55s .1s cubic-bezier(.22,1,.36,1) both}
.fade-up-d2{animation:fadeUp .55s .22s cubic-bezier(.22,1,.36,1) both}
.fade-up-d3{animation:fadeUp .55s .36s cubic-bezier(.22,1,.36,1) both}
.fade-up-d4{animation:fadeUp .55s .50s cubic-bezier(.22,1,.36,1) both}
.fade-up-d5{animation:fadeUp .55s .64s cubic-bezier(.22,1,.36,1) both}

.btn-primary{background:linear-gradient(135deg,#00d4ff,#0055ff);color:#fff;border:none;border-radius:10px;font-family:'Orbitron',monospace;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer;transition:all .3s cubic-bezier(.22,1,.36,1);text-transform:uppercase;position:relative;overflow:hidden}
.btn-primary:hover{transform:translateY(-3px) scale(1.02);box-shadow:0 12px 36px rgba(0,212,255,.4)}
.btn-primary:active{transform:translateY(0) scale(.98)}
.btn-primary:disabled{opacity:.5;cursor:not-allowed;transform:none}
.btn-secondary{background:transparent;color:#00d4ff;border:1px solid rgba(0,212,255,.4);border-radius:10px;font-family:'Orbitron',monospace;font-size:11px;font-weight:700;letter-spacing:1.5px;cursor:pointer;transition:all .3s cubic-bezier(.22,1,.36,1);text-transform:uppercase;overflow:hidden;position:relative}
.btn-secondary:hover{border-color:#00d4ff;box-shadow:0 0 20px rgba(0,212,255,.25);transform:translateY(-2px)}

.api-card{background:rgba(15,23,42,.82);border-radius:16px;cursor:pointer;transition:all .35s cubic-bezier(.22,1,.36,1);position:relative;overflow:hidden}
.api-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--cc,#00d4ff),transparent);transform:scaleX(0);transition:transform .4s cubic-bezier(.22,1,.36,1)}
.api-card:hover{transform:translateY(-8px) scale(1.01)}
.api-card:hover::after{transform:scaleX(1)}

input,select{background:rgba(0,212,255,.05);border:1px solid rgba(0,212,255,.18);border-radius:10px;color:#e2e8f0;padding:11px 15px;font-family:'JetBrains Mono',monospace;font-size:13px;width:100%;outline:none;transition:all .25s}
input:focus,select:focus{border-color:#00d4ff;background:rgba(0,212,255,.08);box-shadow:0 0 0 3px rgba(0,212,255,.1)}
input::placeholder{color:rgba(148,163,184,.4)}
select option{background:#0d1426}

.sdot{width:8px;height:8px;border-radius:50%;display:inline-block;flex-shrink:0;margin-right:0}
.sdot-green{background:#00ff9d;box-shadow:0 0 8px #00ff9d;animation:pulse-ring 2s ease-in-out infinite}
.sdot-blue{background:#00d4ff;box-shadow:0 0 8px #00d4ff;animation:pulse-ring 2.2s ease-in-out infinite .3s}
.sdot-red{background:#ff4444;box-shadow:0 0 8px #ff4444}
.sdot-yellow{background:#ffd700;box-shadow:0 0 8px #ffd700;animation:pulse-ring 2.5s ease-in-out infinite .6s}

.scan-line{position:fixed;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(0,212,255,.25),#00d4ff,rgba(0,212,255,.25),transparent);animation:scan 8s linear infinite;pointer-events:none;z-index:9999}

@media(max-width:900px){
  .nav-full-title{display:none!important}
  .nav-short-title{display:block!important}
  .nav-op-badge{display:none!important}
}
@media(max-width:640px){
  .hero-cta{flex-direction:column;align-items:center}
  .hero-cta button{width:100%;max-width:280px}
  .modal-wrap{padding:12px!important}
  .modal-box{padding:24px 18px!important}
  .dash-stats{grid-template-columns:1fr 1fr!important}
}
@media(max-width:420px){
  .dash-stats{grid-template-columns:1fr!important}
  .nav-user-name{display:none!important}
}
.nav-short-title{display:none}
`;

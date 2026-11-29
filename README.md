[index.html](https://github.com/user-attachments/files/35579424/index.html)
# Belanger-appraisal
appraisal company site
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Belanger Appraisal Company</title>
<meta name="description" content="Home and vehicle appraisals for insurance. Schedule with Belanger Appraisal Company in person, by phone, or on FaceTime.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800&family=Nunito+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<style>
/* VOICE: warm, neighborly, plain-spoken. A local appraiser you'd trust with your home.
   IDEA: a friendly front porch: open, bright, easy to walk up to.
   PICTURE: a soft illustrated house scene in a rounded green panel beside the welcome.
   COLOUR and TYPE: white and mint ground, leaf green #2E7D55, deep pine #1D4A35, sunny accent #F2B544; Nunito + Nunito Sans.
   LAYOUT: header, hero + scene, what we appraise, steps, booking form, FAQ, contact, footer. */
:root{color-scheme:light;--bg:#FFFFFF;--mint:#EEF6F0;--mint2:#DCEDE2;--line:#D6E6DB;--ink:#1F2A24;--muted:#4D5C53;--dim:#5F6E65;--green:#2E7D55;--green-d:#1D4A35;--sun:#F2B544;--err:#B3261E}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:84px}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 "Nunito Sans",system-ui,sans-serif;overflow-x:clip}
a{color:var(--green)}a:hover{color:var(--green-d)}
h1,h2,h3{font-family:Nunito,sans-serif;margin:0;line-height:1.1;text-wrap:balance;color:var(--green-d)}
.wrap{max-width:1200px;margin:0 auto;padding:0 max(4vw,16px)}
.band{padding:clamp(44px,6vw,88px) 0}
.tint{background:var(--mint)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:0 26px;border-radius:999px;font:700 17px "Nunito Sans",sans-serif;text-decoration:none;cursor:pointer;border:2px solid transparent;transition:background .2s,transform .2s}
.btn-primary{background:var(--green);color:#fff}
.btn-primary:hover{background:var(--green-d);color:#fff}
.btn-ghost{background:#fff;color:var(--green);border-color:var(--green)}
.btn-ghost:hover{background:var(--mint);color:var(--green-d)}
.btn:focus-visible,a:focus-visible,button:focus-visible,summary:focus-visible{outline:3px solid var(--sun);outline-offset:3px}
.lead{font-size:clamp(18px,1.6vw,20px);color:var(--muted);max-width:54ch;margin:0}
.pill{display:inline-flex;align-items:center;gap:8px;background:#FDF1D6;color:#6B4A0E;font-weight:700;font-size:15px;padding:7px 14px;border-radius:999px}
.card{background:#fff;border:1px solid var(--line);border-radius:22px;padding:26px;display:grid;gap:10px;align-content:start}
.card h3{font-size:21px}
.card p{margin:0;color:var(--muted)}
.ico{width:52px;height:52px;border-radius:16px;background:var(--mint);display:grid;place-items:center}

/* header */
header{position:sticky;top:0;z-index:10;background:rgba(255,255,255,.95);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px;padding-block:14px}
.brand{display:flex;align-items:center;gap:12px;text-decoration:none;color:var(--green-d)}
.brand:hover{color:var(--green-d)}
.brand b{display:block;font:800 21px/1.1 Nunito,sans-serif}
.brand small{display:block;font-size:14px;color:var(--dim);font-weight:600}
.links{display:flex;flex-wrap:wrap;align-items:center;gap:6px 22px;font-weight:700;font-size:16px}
.links a{color:var(--muted);text-decoration:none}.links a:hover{color:var(--green)}
.links .btn{min-height:46px;padding:0 18px;font-size:16px;color:#fff}

/* hero */
.hero{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(32px,5vw,64px);align-items:center}
.hero h1{font-size:clamp(40px,5vw,58px);margin:18px 0 20px}
.hero .ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.scene{border-radius:32px;overflow:hidden;background:#DDF0E4;aspect-ratio:5/4}
.scene svg{display:block;width:100%;height:100%}
.ways{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.ways a{display:inline-flex;align-items:center;gap:8px;background:var(--mint);color:var(--green-d);text-decoration:none;font-weight:700;font-size:15px;padding:10px 16px;border-radius:999px;min-height:44px}
.ways a:hover{background:var(--mint2)}

.sec-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:16px;margin-bottom:28px}
.sec-head h2{font-size:clamp(30px,3.6vw,42px)}
.grid4{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:18px}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:18px}
.grid2 .card{padding:32px}.grid2 h3{font-size:26px}
.ticks{margin:6px 0 0;padding:0;list-style:none;display:grid;gap:8px}
.ticks li{display:flex;gap:10px;align-items:flex-start;color:var(--ink);font-weight:600}
.ticks li::before{content:"";flex:none;width:20px;height:20px;margin-top:3px;border-radius:50%;background:var(--mint) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%232E7D55' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 12 4 4 8-8'/%3E%3C/svg%3E") center/14px no-repeat}
#vehLabel[hidden]{display:none}
.step-n{width:44px;height:44px;border-radius:50%;background:var(--green);color:#fff;font:800 19px Nunito,sans-serif;display:grid;place-items:center}

/* booking */
.book{background:#fff;border:1px solid var(--line);border-radius:32px;padding:clamp(24px,4vw,52px);box-shadow:0 24px 60px rgba(29,74,53,.10)}
.book h2{font-size:clamp(30px,3.6vw,42px);margin-top:10px}
.modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:14px;margin:28px 0 18px}
.mode{display:grid;gap:10px;text-align:left;font:inherit;color:var(--ink);cursor:pointer;padding:20px;border-radius:20px;background:#fff;border:2px solid var(--line);transition:border-color .2s,background .2s}
.mode:hover{border-color:#9CC7AE}
.mode[aria-checked=true]{background:var(--mint);border-color:var(--green)}
.mode-top{display:flex;justify-content:space-between;align-items:center}
.radio{width:22px;height:22px;border-radius:50%;border:2px solid #9DB5A6;display:grid;place-items:center;background:#fff}
.radio::after{content:"";width:10px;height:10px;border-radius:50%}
.mode[aria-checked=true] .radio{border-color:var(--green)}.mode[aria-checked=true] .radio::after{background:var(--green)}
.mode[aria-checked=true] .ico{background:#fff}
.mode b{font:800 19px Nunito,sans-serif;color:var(--green-d)}
.mode span.d{color:var(--muted);font-size:15px;line-height:1.5}
.note{display:flex;gap:12px;align-items:flex-start;padding:14px 18px;border-radius:16px;background:#FDF6E3;color:#5A4410;font-size:16px;margin-bottom:26px}
.note svg{flex:none;margin-top:3px}
form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.full{grid-column:1/-1}
label{display:grid;gap:8px;font-weight:700;font-size:15px;color:#33433A}
label .opt{font-weight:400;color:var(--dim)}
input,select,textarea{font:inherit;font-size:16px;color:var(--ink);background:#fff;border:1.5px solid #C9D9CF;border-radius:12px;padding:13px 14px;width:100%}
textarea{resize:vertical;min-height:96px}
input::placeholder,textarea::placeholder{color:#7B8A81}
input:focus,select:focus,textarea:focus{outline:3px solid rgba(46,125,85,.25);border-color:var(--green)}
input[aria-invalid=true]{border-color:var(--err);background:#FFF7F6}
.hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.form-foot{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between;padding-top:18px;border-top:1px solid var(--line)}
.form-foot small{color:var(--dim);font-size:15px}
.err{grid-column:1/-1;color:var(--err);font-weight:600;margin:0}
.btn[disabled]{opacity:.6;cursor:progress}
.done{display:grid;justify-items:center;text-align:center;gap:14px;padding:32px 0}
.done .ring{width:84px;height:84px;border-radius:50%;background:var(--mint);display:grid;place-items:center}
.done h2{font-size:38px}
.done p{margin:0;color:var(--muted);max-width:52ch}
.demo{font-size:14px;color:var(--dim)}

.faq{display:grid;gap:12px;max-width:860px}
details{background:#fff;border:1px solid var(--line);border-radius:18px;padding:0 22px}
summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:62px;font:800 18px Nunito,sans-serif;color:var(--green-d)}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";color:var(--green);font-size:26px;line-height:1}
details[open] summary::after{content:"–"}
details p{margin:0 0 20px;color:var(--muted)}
.contact{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:16px}
.contact .card{text-decoration:none}
.contact .card span{color:var(--dim);font-size:15px;font-weight:600}
.contact .card b{font:800 20px Nunito,sans-serif;color:var(--green-d);overflow-wrap:anywhere}
footer{background:var(--green-d);color:#DCEDE2;padding:30px 0;font-size:15px}
footer .wrap{display:flex;flex-wrap:wrap;gap:12px 24px;justify-content:space-between}

@media(max-width:860px){.hero{grid-template-columns:minmax(0,1fr)}.scene{aspect-ratio:16/10}}
@media(max-width:600px){form{grid-template-columns:minmax(0,1fr)}.links a:not(.btn){display:none}.hero .ctas .btn,.form-foot .btn{width:100%}.brand small{display:none}}
@media(prefers-reduced-motion:no-preference){.sunray{animation:spin 60s linear infinite;transform-origin:452px 92px}@keyframes spin{to{transform:rotate(360deg)}}}
</style>
</head>
<body>

<header>
  <div class="wrap nav">
    <a class="brand" href="#top" aria-label="Belanger Appraisal Company home">
      <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><rect width="44" height="44" rx="14" fill="#2E7D55"/><path d="M10 22 22 12l12 10v11H10z" fill="none" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><path d="m17 26 3.5 3.5L28 22" fill="none" stroke="#F2B544" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span><b>Belanger Appraisal</b><small>Company</small></span>
    </a>
    <nav class="links" aria-label="Main">
      <a href="#services">Services</a>
      <a href="#how">How it works</a>
      <a href="#book">Schedule</a>
      <a href="#contact">Contact</a>
      <a class="btn btn-primary" data-tel href="#">Call <span data-c="phone"></span></a>
    </nav>
  </div>
</header>

<main id="top">
  <section class="band">
    <div class="wrap hero">
      <div>
        <span class="pill">Home &amp; vehicle appraisals for insurance</span>
        <h1>Schedule your appraisal the easy way.</h1>
        <p class="lead">We appraise homes and vehicles for insurance. Meet us in person, talk it through on the phone, or show us around on FaceTime. Booking takes about two minutes, and a real person gets back to you.</p>
        <div class="ctas">
          <a class="btn btn-primary" href="#book">Schedule an appraisal</a>
          <a class="btn btn-ghost" data-tel href="#">Call <span data-c="phone"></span></a>
        </div>
        <div class="ways" aria-label="Ways to meet">
          <a href="#book" data-pick="home">In person</a>
          <a href="#book" data-pick="phone">Phone call</a>
          <a href="#book" data-pick="video">FaceTime</a>
        </div>
      </div>
      <div class="scene" aria-hidden="true">
        <svg viewBox="0 0 560 448" preserveAspectRatio="xMidYMid slice">
          <rect width="560" height="448" fill="#DDF0E4"/>
          <g class="sunray" opacity=".35" stroke="#F2B544" stroke-width="6" stroke-linecap="round">
            <path d="M452 30v20M452 134v20M390 92h20M494 92h20M408 48l14 14M482 122l14 14M496 48l-14 14M422 122l-14 14"/>
          </g>
          <circle cx="452" cy="92" r="34" fill="#F2B544"/>
          <ellipse cx="140" cy="96" rx="58" ry="20" fill="#fff" opacity=".9"/><ellipse cx="176" cy="84" rx="38" ry="20" fill="#fff" opacity=".9"/>
          <path d="M0 320 Q140 270 280 300 T560 290 V448 H0z" fill="#A9D8B8"/>
          <path d="M0 360 Q160 320 300 350 T560 340 V448 H0z" fill="#7CC197"/>
          <g transform="translate(150 170)">
            <rect x="10" y="80" width="230" height="140" rx="6" fill="#FFFDF7"/>
            <rect x="10" y="80" width="230" height="16" fill="#EFE7D6"/>
            <path d="M-6 92 125 0l131 92z" fill="#2E7D55"/>
            <path d="M-6 92 125 0l131 92" fill="none" stroke="#1D4A35" stroke-width="6" stroke-linejoin="round"/>
            <rect x="176" y="24" width="26" height="44" fill="#1D4A35"/>
            <rect x="100" y="140" width="50" height="80" rx="25 25 0 0" fill="#F2B544"/>
            <circle cx="140" cy="182" r="4" fill="#1D4A35"/>
            <rect x="34" y="122" width="46" height="42" rx="6" fill="#BFE3F2" stroke="#1D4A35" stroke-width="4"/>
            <rect x="170" y="122" width="46" height="42" rx="6" fill="#BFE3F2" stroke="#1D4A35" stroke-width="4"/>
            <path d="M57 122v42M34 143h46M193 122v42M170 143h46" stroke="#1D4A35" stroke-width="3"/>
            <rect x="90" y="218" width="70" height="10" rx="3" fill="#C9BFA9"/>
          </g>
          <g><rect x="82" y="300" width="12" height="70" rx="4" fill="#7A5A3A"/><circle cx="88" cy="282" r="44" fill="#3E9A68"/><circle cx="66" cy="300" r="26" fill="#2E7D55"/></g>
          <g><rect x="466" y="296" width="10" height="60" rx="4" fill="#7A5A3A"/><circle cx="471" cy="282" r="34" fill="#3E9A68"/></g>
          <path d="M260 398 q20 -20 40 0" fill="none" stroke="#1D4A35" stroke-width="0"/>
          <g fill="#F2B544"><circle cx="190" cy="392" r="6"/><circle cx="212" cy="404" r="5"/><circle cx="372" cy="396" r="6"/><circle cx="394" cy="388" r="5"/></g>
        </svg>
      </div>
    </div>
  </section>

  <section class="band tint" id="services">
    <div class="wrap">
      <div class="sec-head"><h2>What we appraise</h2><p class="lead" style="max-width:46ch">Clear, honest appraisals your insurance company can rely on, for new policies, renewals and claims.</p></div>
      <div class="grid2">
        <div class="card"><span class="ico"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2E7D55" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 12 4l9 7v9H3z"/><path d="M10 20v-5h4v5"/></svg></span><h3>Homes</h3><p>Houses, condos and townhouses, appraised for homeowners insurance: what it's worth, its condition, and what it would take to rebuild.</p>
          <ul class="ticks"><li>New or renewing homeowners policies</li><li>Property damage claims</li><li>Coverage reviews after upgrades</li></ul></div>
        <div class="card"><span class="ico"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2E7D55" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 16h14l-1.8-6.2a2 2 0 0 0-1.9-1.3H8.7a2 2 0 0 0-1.9 1.3z"/><path d="M4 16v3h3v-3M17 16v3h3v-3"/><circle cx="8" cy="13" r=".6"/><circle cx="16" cy="13" r=".6"/></svg></span><h3>Vehicles</h3><p>Cars, trucks and other vehicles, appraised for auto insurance: value, condition and any damage, documented clearly.</p>
          <ul class="ticks"><li>Vehicle damage and total-loss claims</li><li>Classic, custom or modified vehicles</li><li>Agreed-value and new policies</li></ul></div>
      </div>
    </div>
  </section>

  <section class="band" id="how">
    <div class="wrap">
      <div class="sec-head"><h2>Three simple steps</h2></div>
      <div class="grid4">
        <div class="card"><span class="step-n">1</span><h3>Pick how we meet</h3><p>At your property, over the phone, or face to face on FaceTime.</p></div>
        <div class="card"><span class="step-n">2</span><h3>Choose a time</h3><p>Tell us a day and time window. We'll confirm by text or email.</p></div>
        <div class="card"><span class="step-n">3</span><h3>Get your appraisal</h3><p>A friendly walkthrough, plain-English answers, and a clear report.</p></div>
      </div>
    </div>
  </section>

  <section class="band tint" id="book">
    <div class="wrap">
      <div class="book">
        <div id="formView">
          <span class="pill">Schedule an appraisal</span>
          <h2>How would you like to meet?</h2>
          <div class="modes" role="radiogroup" aria-label="How would you like to meet?" id="modes"></div>
          <div class="note" aria-live="polite"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8A6512" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg><span id="modeNote"></span></div>
          <form id="bookForm" name="appraisal-request" method="POST" data-netlify="true" netlify-honeypot="website" novalidate>
            <input type="hidden" name="form-name" value="appraisal-request">
            <input type="hidden" name="subject" data-remove-prefix value="New appraisal request from the website">
            <input type="hidden" name="meeting" id="f-mode" value="In-person visit">
            <label>Full name<input id="f-name" name="name" type="text" autocomplete="name" required placeholder="First and last name"></label>
            <label>Phone<input id="f-phone" name="phone" type="tel" autocomplete="tel" required placeholder="(555) 555-5555"></label>
            <label>Email <span class="opt">(optional)</span><input id="f-email" name="email" type="email" autocomplete="email" placeholder="you@example.com"></label>
            <label>What needs appraising?<select id="f-kind" name="kind"><option>Home</option><option>Vehicle</option><option>Home and vehicle</option><option>Other</option></select></label>
            <label class="full" id="vehLabel" hidden>Vehicle (year, make, model)<input id="f-vehicle" name="vehicle" type="text" placeholder="e.g. 2019 Ford F-150"></label>
            <label class="full" id="addrLabel">Property address<input id="f-address" name="address" type="text" autocomplete="street-address" placeholder="Street, city, ZIP"></label>
            <label>Preferred day<input id="f-date" name="date" type="date"></label>
            <label>Time window<select id="f-time" name="time"><option>Morning (8–11am)</option><option>Midday (11am–2pm)</option><option>Afternoon (2–5pm)</option><option>Evening (5–7pm)</option></select></label>
            <label class="full">What's the appraisal for? <span class="opt">(optional)</span><textarea id="f-notes" name="notes" rows="3" placeholder="New policy, renewal, damage claim, your insurance company and claim number… plus gate codes or pets on site."></textarea></label>
            <div class="hp" aria-hidden="true"><label>Website<input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>
            <p class="err" id="formErr" role="alert" hidden></p>
            <div class="form-foot">
              <small>No obligation. We'll confirm within one business day.</small>
              <button class="btn btn-primary" type="submit" id="submitBtn">Request my visit</button>
            </div>
          </form>
        </div>
        <div id="doneView" class="done" hidden>
          <span class="ring"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2E7D55" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg></span>
          <h2 tabindex="-1" id="doneTitle">Thank you, you're all set!</h2>
          <p id="doneNote"></p>
          <p class="demo" id="demoNote" hidden>Preview mode: nothing was sent. Requests go through once the site is live on Netlify.</p>
          <button class="btn btn-ghost" type="button" id="againBtn">Book another</button>
        </div>
      </div>
    </div>
  </section>

  <section class="band" id="faq">
    <div class="wrap">
      <div class="sec-head"><h2>Good to know</h2></div>
      <div class="faq">
        <details><summary>Can an appraisal start over FaceTime or the phone?</summary><p>Yes. A call or FaceTime walkthrough is a great way to get started, answer questions and see your home or vehicle. Some insurance companies still require an in-person inspection, and we'll tell you up front if yours does.</p></details>
        <details><summary>What do I need for a FaceTime call?</summary><p>An iPhone, iPad or Mac with FaceTime. We'll call the number you give us and guide you around the home or vehicle. Not on Apple? Mention it in the notes and we'll send a video link that works on any phone.</p></details>
        <details><summary>What should I have ready?</summary><p>Your insurance company's name and any claim or policy number. For a vehicle, the year, make, model and VIN help, and photos of any damage.</p></details>
        <details><summary>How long does a visit take?</summary><p>Most vehicle appraisals are quick, and most home visits take under an hour, depending on the size of the home.</p></details>
        <details><summary>When will I hear back?</summary><p>Within one business day, by text or email, to confirm your time.</p></details>
      </div>
    </div>
  </section>

  <section class="band tint" id="contact">
    <div class="wrap">
      <div class="sec-head"><h2>Say hello</h2></div>
      <div class="contact">
        <a class="card" data-tel href="#"><span>Call or text</span><b data-c="phone"></b></a>
        <a class="card" data-mail href="#"><span>Email</span><b data-c="email"></b></a>
        <a class="card" href="#book"><span>Availability</span><b data-c="hours"></b></a>
      </div>
    </div>
  </section>
</main>

<footer>
  <div class="wrap">
    <span>© <span id="yr"></span> Belanger Appraisal Company</span>
    <span><span data-c="phone"></span> · <span data-c="email"></span></span>
  </div>
</footer>

<script>
{
  /* ====== EDIT THESE ====== */
  const CONFIG = {
    phone: "(707) 758-8239",
    email: "belangerappraisalco@yahoo.com",
    hours: "Schedule anytime"
  };
  /* ======================== */

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  $$("[data-c]").forEach(el => { el.textContent = CONFIG[el.dataset.c] || ""; });
  $$("[data-tel]").forEach(a => a.href = "tel:" + CONFIG.phone.replace(/[^\d+]/g, ""));
  $$("[data-mail]").forEach(a => a.href = "mailto:" + CONFIG.email);
  $("#yr").textContent = new Date().getFullYear();

  const ICON = d => `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2E7D55" stroke-width="2" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const MODES = [
    { id: "home", title: "In-person visit", desc: "We come to your property and walk through it with you.",
      note: "We'll arrive at your address during the window you choose.",
      btn: "Request my visit", thanks: "We'll reach out within one business day to confirm your visit. We look forward to meeting you!",
      icon: '<path d="M3 11 12 4l9 7v9H3z"/><path d="M10 20v-5h4v5"/>' },
    { id: "phone", title: "Phone call", desc: "A friendly call to talk through your property and questions.",
      note: "We'll call the number below at your chosen time.",
      btn: "Request my call", thanks: "We'll confirm your call time within one business day. Talk soon!",
      icon: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>' },
    { id: "video", title: "FaceTime video", desc: "Show us around live from your phone. No visit needed to start.",
      note: "We'll FaceTime the number below (iPhone, iPad or Mac). Not on Apple? Mention it in the notes and we'll send a video link instead.",
      btn: "Request my FaceTime", thanks: "We'll confirm your FaceTime time within one business day. See you on screen!",
      icon: '<rect x="2" y="6" width="14" height="12" rx="3"/><path d="m16 10 6-3v10l-6-3z"/>' }
  ];
  let mode = "home";

  const modesEl = $("#modes");
  modesEl.innerHTML = MODES.map(m => `
    <button type="button" class="mode" role="radio" id="mode-${m.id}" data-id="${m.id}" aria-checked="false" tabindex="-1">
      <span class="mode-top"><span class="ico">${ICON(m.icon)}</span><span class="radio" aria-hidden="true"></span></span>
      <b>${m.title}</b><span class="d">${m.desc}</span>
    </button>`).join("");

  function setMode(id, focus) {
    mode = id;
    const m = MODES.find(x => x.id === id);
    $$(".mode", modesEl).forEach(b => {
      const on = b.dataset.id === id;
      b.setAttribute("aria-checked", on);
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    $("#modeNote").textContent = m.note;
    $("#submitBtn").textContent = m.btn;
    $("#f-mode").value = m.title;
    updateAddr();
  }
  const kindSel = $("#f-kind");
  function updateAddr() {
    const k = kindSel.value;
    $("#vehLabel").hidden = !k.includes("ehicle");
    const label = k === "Vehicle" ? "Where is the vehicle?" : "Property address";
    $("#addrLabel").firstChild.textContent = mode === "home" ? label : label + " (optional)";
    $("#f-address").placeholder = k === "Vehicle" ? "Street, city, ZIP where we can see it" : "Street, city, ZIP";
  }
  kindSel.addEventListener("change", updateAddr);
  modesEl.addEventListener("click", e => { const b = e.target.closest(".mode"); if (b) setMode(b.dataset.id); });
  modesEl.addEventListener("keydown", e => {
    const i = MODES.findIndex(m => m.id === mode);
    let n = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % MODES.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + MODES.length) % MODES.length;
    if (n !== null) { e.preventDefault(); setMode(MODES[n].id, true); }
  });
  $$("[data-pick]").forEach(a => a.addEventListener("click", () => setMode(a.dataset.pick)));
  setMode("home");

  const t = new Date(); t.setDate(t.getDate() + 1);
  $("#f-date").min = t.toISOString().slice(0, 10);

  const form = $("#bookForm"), errEl = $("#formErr"), btn = $("#submitBtn");
  function showErr(msg) { errEl.textContent = msg; errEl.hidden = !msg; }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    showErr("");
    const name = $("#f-name"), phone = $("#f-phone"), email = $("#f-email"), addr = $("#f-address");
    const bad = [];
    [name, phone, email, addr].forEach(i => i.removeAttribute("aria-invalid"));
    if (!name.value.trim()) bad.push(name);
    if (phone.value.replace(/\D/g, "").length < 7) bad.push(phone);
    if (email.value && !email.checkValidity()) bad.push(email);
    if (mode === "home" && !addr.value.trim()) bad.push(addr);
    if (bad.length) {
      bad.forEach(i => i.setAttribute("aria-invalid", "true"));
      showErr("Please check the highlighted fields: your name, a valid phone number" + (mode === "home" ? ", and the address where we'll meet." : "."));
      bad[0].focus();
      return;
    }

    const m = MODES.find(x => x.id === mode);
    // Preview inside Claude can't submit; on Netlify (or your own domain) it submits for real.
    const preview = /claude/.test(location.hostname);

    btn.disabled = true; btn.textContent = "Sending…";
    try {
      if (!preview) {
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(new FormData(form)).toString()
        });
        if (!res.ok) throw new Error("bad status");
      }
      $("#doneNote").textContent = m.thanks;
      $("#demoNote").hidden = !preview;
      $("#formView").hidden = true;
      $("#doneView").hidden = false;
      $("#doneTitle").focus();
    } catch (err) {
      showErr("Sorry, we couldn't send your request. Please try again, or call us at " + CONFIG.phone + ".");
    } finally {
      btn.disabled = false; btn.textContent = m.btn;
    }
  });

  $("#againBtn").addEventListener("click", () => {
    form.reset(); setMode("home"); updateAddr();
    $("#doneView").hidden = true; $("#formView").hidden = false;
    $("#f-name").focus();
  });
}
</script>
</body>
</html>

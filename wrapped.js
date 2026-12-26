/*  2026 WRAPPED  (temporary New Year feature)
 *  ------------------------------------------------------------
 *  Everything for Wrapped lives in this one file: the floating
 *  pop-up, the story, the hero button and all the styles.
 *
 *  It switches itself off on 7 January 2027 (see END below).
 *
 *  To remove it by hand: delete the line
 *      <script src="wrapped.js" defer></script>
 *  from the bottom of index.html (and optionally delete this file).
 *  Nothing else on the site depends on it.
 */
(function () {
  'use strict';

  var END = new Date('2027-01-07T00:00:00+05:30');
  if (Date.now() >= END.getTime()) return;

  var SLIDE_MS = 5500;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- content ---------- */
  var S = [
    { t: 'red', html:
      '<div class="k">Monish S M</div><div class="big yr">2026</div><div class="word">Wrapped</div>' +
      '<p class="sub">A year of building, competing and learning. Tap to see how it went.</p>' },
    { t: 'dark', html:
      '<div class="k">Built</div><div class="big"><b data-to="5">0</b></div><div class="lbl">projects</div>' +
      '<div class="chips"><span>AquaRide AI</span><span>Gesture Command Mapper</span><span>TurmeriScan-AI</span><span>CineVerdict</span><span>This portfolio</span></div>' },
    { t: 'pearl', img: 'images/innowah-finals-team.jpg', cap: 'Innowah Grand Finale, IIT Madras and BMS Institute', html:
      '<div class="k">Competed</div><div class="big"><b data-to="8">0</b></div><div class="lbl">hackathons and challenges</div>' },
    { t: 'dark', img: 'images/sih-team-photo.jpg', cap: 'Our team, Smart India Hackathon 2026 (college round)', html:
      '<div class="k">Smart India Hackathon</div><div class="mid">Took AquaRide AI to the college round.</div>' },
    { t: 'gold', img: 'images/kcg-hackathon-win.jpg', cap: 'Team Gryffindor, KCG College of Technology', html:
      '<div class="k">Won</div><div class="big">1st</div><div class="lbl">prize at Brain Train</div>' },
    { t: 'red', img: 'images/emerge-for-good-pondicherry.jpg', cap: 'Emerge for Good, Pondicherry University', html:
      '<div class="k">Selected</div><div class="big">Top <b data-to="50">0</b></div><div class="lbl">of 300+ teams</div>' },
    { t: 'dark', fan: ['images/cert-hackerrank-orchestrate-sep-2026.jpg', 'images/cert-hackerrank-orchestrate-oct-2026.jpg', 'images/cert-hackerrank-orchestrate-dec-2026.jpg'], html:
      '<div class="k">HackerRank Orchestrate</div><div class="big"><b data-to="3">0</b></div><div class="lbl">editions, 24 hours each</div>' +
      '<p class="sub">Best rank #926 of 3,062, top 31%.</p>' },
    { t: 'pearl', grid: ['images/cert-gemini-certified-student.jpg', 'images/cert-ibm-llm-systems.jpg', 'images/cert-ibm-reliable-ai-mellea.jpg', 'images/cert-ieee-membership-2026.jpg', 'images/cert-ieee-computer-society-2026.jpg', 'images/cert-linkedin-github-copilot.jpg'], html:
      '<div class="k">Earned</div><div class="big"><b data-to="10">0</b></div><div class="lbl">certificates</div>' },
    { t: 'dark', img: 'images/pals-student-leader-iitm.jpg', cap: 'PALS Student Leader, IIT Madras', html:
      '<div class="k">Led</div><div class="mid">2nd term as PALS Student Leader.</div>' +
      '<p class="sub">And Vice Chair of the IEEE Student Branch at SCSVMV.</p>' },
    { t: 'red', last: true, html:
      '<div class="k">2026 in short</div>' +
      '<div class="recap"><div><b data-to="5">0</b><span>projects</span></div><div><b data-to="8">0</b><span>challenges</span></div><div><b>1st</b><span>prize</span></div>' +
      '<div><b data-to="10">0</b><span>certificates</span></div><div><b>2nd</b><span>PALS term</span></div><div><b data-to="8.09" data-dec="2">0</b><span>CGPA</span></div></div>' +
      '<div class="word small">On to 2027.</div>' +
      '<p class="sub">Internships, more computer vision and machine learning, and bigger projects.</p>' +
      '<div class="acts"><a class="wr-b solid" data-act="close" href="#home">Explore my portfolio</a><a class="wr-b" href="mailto:monishmsm2128@gmail.com?subject=Hello%20Monish">Say hello</a></div>' }
  ];

  /* ---------- styles ---------- */
  var css = [
    '.wr-launch{position:fixed;left:18px;bottom:18px;z-index:900;display:flex;align-items:center;gap:12px;max-width:min(340px,calc(100vw - 100px));padding:10px 14px 10px 10px;border:0;border-radius:18px;cursor:pointer;text-align:left;font:inherit;color:#fff;background:linear-gradient(135deg,#B3202A,#8E1B25);box-shadow:0 18px 36px -12px rgba(142,27,37,.65),0 0 0 1px rgba(255,255,255,.12) inset;opacity:0;transform:translateY(24px) scale(.92);pointer-events:none;}',
    '.wr-launch.show{opacity:1;transform:none;pointer-events:auto;transition:opacity .5s,transform .6s cubic-bezier(.2,1.3,.4,1);}',
    '.wr-launch.show .wr-in{animation:wrFloat 3.4s ease-in-out .7s infinite;}',
    '.wr-launch .wr-in{display:flex;align-items:center;gap:12px;}',
    '.wr-badge{position:relative;flex:none;width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-weight:800;font-size:15px;letter-spacing:-.02em;color:#1F2430;background:linear-gradient(135deg,#F2C265,#D9A441);}',
    '.wr-badge::after{content:"";position:absolute;inset:-5px;border-radius:18px;border:1.5px solid rgba(242,194,101,.7);animation:wrPulse 2.4s ease-out infinite;}',
    '.wr-lt b{display:block;font-size:14px;line-height:1.25;}',
    '.wr-lt span{display:block;font-size:12px;opacity:.85;margin-top:1px;}',
    '.wr-x{position:absolute;top:-9px;right:-9px;width:24px;height:24px;border-radius:50%;border:0;cursor:pointer;background:#fff;color:#1F2430;font-size:14px;line-height:1;box-shadow:0 4px 10px rgba(0,0,0,.25);display:grid;place-items:center;padding:0;}',
    '.wr-pill{display:inline-flex;align-items:center;gap:8px;margin-top:20px;padding:7px 16px;border:1px solid rgba(179,32,42,.25);border-radius:999px;font:inherit;font-size:13px;font-weight:600;color:#B3202A;background:#F6DADC;cursor:pointer;transition:transform .25s,background .25s;}',
    '.wr-pill i{font-style:normal;color:#D9A441;}',
    '.wr-pill:hover{transform:translateY(-2px);background:#f2c9cd;}',
    '@keyframes wrFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}',
    '@keyframes wrPulse{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(1.28)}}',

    '.wr-ov{position:fixed;inset:0;z-index:2000;display:none;align-items:center;justify-content:center;background:rgba(14,16,22,.82);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);opacity:0;transition:opacity .35s;}',
    '.wr-ov.open{display:flex;}.wr-ov.vis{opacity:1;}',
    'body.wr-lock{overflow:hidden;}',
    '.wr-st{position:relative;width:min(420px,100vw);height:min(780px,100vh);height:min(780px,100dvh);border-radius:26px;overflow:hidden;background:#1F2430;color:#fff;box-shadow:0 40px 80px -20px rgba(0,0,0,.7);user-select:none;-webkit-user-select:none;touch-action:pan-y;transform:scale(.94) translateY(16px);transition:transform .5s cubic-bezier(.2,1.1,.3,1);}',
    '.wr-ov.vis .wr-st{transform:none;}',
    '.wr-bars{position:absolute;z-index:6;left:14px;right:14px;top:14px;display:flex;gap:5px;}',
    '.wr-bars i{flex:1;height:3px;border-radius:3px;background:rgba(255,255,255,.28);overflow:hidden;display:block;}',
    '.wr-bars i b{display:block;height:100%;width:0;background:#fff;}',
    '.wr-bars i.done b{width:100%;}',
    '.wr-bars i.cur b{animation:wrFill linear forwards;}',
    '.wr-st.hold .wr-bars i.cur b{animation-play-state:paused;}',
    '@keyframes wrFill{from{width:0}to{width:100%}}',
    '.wr-st.lite .wr-bars i{background:rgba(31,36,48,.2)}.wr-st.lite .wr-bars i b{background:#1F2430}.wr-st.lite .wr-top,.wr-st.lite .wr-hint{color:#1F2430}.wr-st.lite .wr-close{background:rgba(31,36,48,.1);color:#1F2430}',
    '.wr-top{position:absolute;z-index:6;top:26px;left:16px;right:14px;display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;opacity:.9;}',
    '.wr-close{width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:18px;cursor:pointer;display:grid;place-items:center;padding:0;}',
    '.wr-close:hover{background:rgba(255,255,255,.28);}',
    '.wr-sl{position:absolute;inset:0;padding:84px 26px 30px;display:flex;flex-direction:column;justify-content:center;opacity:0;visibility:hidden;transition:opacity .45s,visibility 0s .45s;overflow:hidden;}',
    '.wr-sl.on{opacity:1;visibility:visible;transition:opacity .45s;}',
    '.wr-sl.red{background:radial-gradient(circle at 85% 8%,#D2434C 0,#B3202A 38%,#7C161F 100%);}',
    '.wr-sl.dark{background:radial-gradient(circle at 15% 6%,#3A4156 0,#262B38 42%,#161A23 100%);}',
    '.wr-sl.gold{background:radial-gradient(circle at 85% 6%,#FBDE9C 0,#F2C265 40%,#D9A441 100%);color:#1F2430;}',
    '.wr-sl.pearl{background:radial-gradient(circle at 80% 6%,#FFFFFF 0,#F5F2EF 45%,#E8E1DB 100%);color:#1F2430;}',
    '.wr-sl::before{content:"";position:absolute;right:-70px;top:-70px;width:240px;height:240px;border-radius:50%;border:1.5px solid currentColor;opacity:.12;}',
    '.wr-sl::after{content:"";position:absolute;left:-50px;bottom:-60px;width:180px;height:180px;border-radius:50%;border:1.5px solid currentColor;opacity:.1;}',
    '.wr-sl > *{position:relative;z-index:1;opacity:0;transform:translateY(18px);}',
    '.wr-sl.on > *{animation:wrUp .7s cubic-bezier(.2,.8,.2,1) forwards;}',
    '.wr-sl.on > *:nth-child(1){animation-delay:.1s}.wr-sl.on > *:nth-child(2){animation-delay:.25s}.wr-sl.on > *:nth-child(3){animation-delay:.4s}.wr-sl.on > *:nth-child(4){animation-delay:.55s}.wr-sl.on > *:nth-child(5){animation-delay:.7s}.wr-sl.on > *:nth-child(6){animation-delay:.85s}',
    '@keyframes wrUp{to{opacity:1;transform:none}}',
    '.k{font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;opacity:.8;margin-bottom:6px;}',
    '.big{font-size:clamp(76px,22vw,104px);font-weight:800;line-height:.95;letter-spacing:-.04em;}',
    '.sl-dark .big,.dark .big{color:#F2C265;}.pearl .big{color:#B3202A;}',
    '.big.yr{font-size:clamp(92px,28vw,128px);}',
    '.word{font-size:40px;font-weight:800;letter-spacing:-.02em;line-height:1.05;margin-top:4px;}',
    '.word.small{font-size:30px;margin-top:20px;}',
    '.lbl{font-size:20px;font-weight:700;margin-top:8px;line-height:1.25;}',
    '.mid{font-size:30px;font-weight:800;line-height:1.15;letter-spacing:-.02em;}',
    '.sub{font-size:15px;line-height:1.55;opacity:.85;margin:12px 0 0;max-width:330px;color:inherit;}',
    '.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px;}',
    '.chips span{padding:7px 14px;border-radius:999px;font-size:13px;font-weight:600;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);}',
    '.ph{margin-top:22px;border-radius:18px;overflow:hidden;border:5px solid #fff;box-shadow:0 22px 34px -14px rgba(0,0,0,.55);transform:rotate(-2deg);background:#fff;}',
    '.wr-sl.on .ph{animation:wrUp .7s cubic-bezier(.2,.8,.2,1) .7s forwards;}',
    '.ph img{display:block;width:100%;height:200px;object-fit:cover;object-position:50% 25%;}',
    '.ph em{display:block;font-style:normal;font-size:12px;line-height:1.4;font-weight:600;padding:8px 12px;color:#1F2430;background:#fff;}',
    '.fan{position:relative;height:150px;margin-top:22px;}',
    '.fan img{position:absolute;top:0;width:62%;border-radius:10px;border:3px solid #fff;box-shadow:0 14px 24px -8px rgba(0,0,0,.6);}',
    '.fan img:nth-child(1){left:0;transform:rotate(-9deg);}.fan img:nth-child(2){left:19%;top:10px;transform:rotate(1deg);z-index:2;}.fan img:nth-child(3){right:0;transform:rotate(9deg);z-index:1;}',
    '.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:22px;}',
    '.grid img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px;border:2px solid #fff;box-shadow:0 8px 14px -6px rgba(0,0,0,.4);}',
    '.recap{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px;}',
    '.recap div{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22);border-radius:14px;padding:14px 8px;text-align:center;}',
    '.recap b{display:block;font-size:26px;font-weight:800;color:#F2C265;line-height:1;}',
    '.recap span{display:block;margin-top:6px;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;opacity:.9;}',
    '.acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px;}',
    '.wr-b{display:inline-flex;align-items:center;padding:12px 20px;border-radius:999px;font-size:14px;font-weight:700;text-decoration:none;color:#fff;border:1.5px solid rgba(255,255,255,.7);}',
    '.wr-b.solid{background:#fff;color:#8E1B25;border-color:#fff;}',
    '.wr-ov .wr-b{color:#fff!important}.wr-ov .wr-b.solid{color:#8E1B25!important}.wr-ov :focus-visible{outline:2px solid #F2C265;outline-offset:2px}',
    '.wr-nav{position:absolute;z-index:5;top:70px;bottom:0;width:34%;border:0;background:none;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent;}',
    '.wr-nav.p{left:0}.wr-nav.n{right:0;width:66%}',
    '.wr-sl .wr-b,.wr-sl a{position:relative;z-index:7;}',
    '.wr-hint{position:absolute;z-index:6;left:0;right:0;bottom:10px;text-align:center;font-size:11px;letter-spacing:.1em;text-transform:uppercase;opacity:.55;pointer-events:none;}',
    '@media (max-width:480px){.wr-ov{align-items:stretch}.wr-st{width:100vw;height:100vh;height:100dvh;border-radius:0}.wr-sl{padding-top:88px}.ph img{height:min(200px,26vh)}}',
    '@media (max-width:480px){.wr-launch{left:14px;bottom:14px;max-width:calc(100vw - 96px)}}',
    '@media (prefers-reduced-motion:reduce){.wr-launch .wr-in,.wr-badge::after{animation:none!important}.wr-sl>*{opacity:1;transform:none}.wr-sl.on>*{animation:none}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- markup ---------- */
  function slideHTML(x, i) {
    var extra = '';
    if (x.img) extra = '<div class="ph"><img data-src="' + x.img + '" alt="" ><em>' + x.cap + '</em></div>';
    if (x.fan) extra = '<div class="fan">' + x.fan.map(function (u) { return '<img data-src="' + u + '" alt="">'; }).join('') + '</div>';
    if (x.grid) extra = '<div class="grid">' + x.grid.map(function (u) { return '<img data-src="' + u + '" alt="">'; }).join('') + '</div>';
    // wrap html parts so every child animates in turn
    var body = x.html;
    return '<section class="wr-sl ' + x.t + '" data-i="' + i + '" aria-hidden="true">' + body + extra + '</section>';
  }

  var ov = document.createElement('div');
  ov.className = 'wr-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Monish S M, 2026 Wrapped');
  ov.innerHTML =
    '<div class="wr-st" id="wrSt">' +
      '<div class="wr-bars">' + S.map(function () { return '<i><b></b></i>'; }).join('') + '</div>' +
      '<div class="wr-top"><span>2026 Wrapped</span><button type="button" class="wr-close" aria-label="Close">&#10005;</button></div>' +
      S.map(slideHTML).join('') +
      '<button type="button" class="wr-nav p" aria-label="Previous"></button><button type="button" class="wr-nav n" aria-label="Next"></button>' +
      '<div class="wr-hint">Tap to continue</div>' +
    '</div>';
  document.body.appendChild(ov);

  var launch = document.createElement('div');
  launch.className = 'wr-launch'; launch.setAttribute('role', 'button'); launch.tabIndex = 0;
  launch.setAttribute('aria-label', "Open Monish's 2026 Wrapped");
  launch.innerHTML = '<div class="wr-in"><span class="wr-badge">26</span><span class="wr-lt"><b>My 2026 Wrapped</b><span>Tap to open, about a minute</span></span></div>' +
    '<button type="button" class="wr-x" aria-label="Dismiss">&#10005;</button>';
  document.body.appendChild(launch);

  var heroCta = document.querySelector('.hero-cta');
  var pill = null;
  if (heroCta && heroCta.parentNode) {
    pill = document.createElement('button');
    pill.type = 'button'; pill.className = 'wr-pill'; pill.innerHTML = '<i>&#10022;</i> See my 2026 Wrapped';
    heroCta.parentNode.insertBefore(pill, heroCta);
  }

  /* ---------- logic ---------- */
  var stEl = ov.querySelector('#wrSt');
  var slides = [].slice.call(ov.querySelectorAll('.wr-sl'));
  var bars = [].slice.call(ov.querySelectorAll('.wr-bars i'));
  var cur = -1, isOpen = false, loaded = false, lastFocus = null;

  function store(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} return null; }

  function countUp(root) {
    [].forEach.call(root.querySelectorAll('b[data-to]'), function (el) {
      var to = parseFloat(el.dataset.to), dec = parseInt(el.dataset.dec || '0', 10);
      if (reduce) { el.textContent = to.toFixed(dec); return; }
      var t0 = null, dur = 1100;
      el.textContent = (0).toFixed(dec);
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
        el.textContent = (to * e).toFixed(dec);
        if (p < 1) requestAnimationFrame(step);
      }
      setTimeout(function () { requestAnimationFrame(step); }, 350);
    });
  }

  function show(i) {
    if (i < 0) i = 0;
    if (i >= S.length) { i = S.length - 1; }
    cur = i;
    slides.forEach(function (s, k) {
      var on = k === i;
      s.classList.toggle('on', on); s.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    bars.forEach(function (b, k) {
      b.classList.remove('done', 'cur'); b.firstChild.style.animationDuration = '';
      if (k < i) b.classList.add('done');
    });
    var b = bars[i], isLast = i === S.length - 1;
    if (isLast || reduce) { b.classList.add('done'); }
    else { void b.offsetWidth; b.firstChild.style.animationDuration = SLIDE_MS + 'ms'; b.classList.add('cur'); }
    stEl.classList.toggle('lite', slides[i].classList.contains('pearl') || slides[i].classList.contains('gold'));
    countUp(slides[i]);
    ov.querySelector('.wr-hint').style.display = i === 0 ? '' : 'none';
  }
  function next() { if (cur < S.length - 1) show(cur + 1); }
  function prev() { if (cur > 0) show(cur - 1); }

  function loadImages() {
    if (loaded) return; loaded = true;
    [].forEach.call(ov.querySelectorAll('img[data-src]'), function (im) { im.src = im.dataset.src; });
  }

  function open() {
    if (isOpen) return; isOpen = true;
    lastFocus = document.activeElement;
    loadImages();
    hideLaunch(true);
    ov.classList.add('open'); document.body.classList.add('wr-lock');
    requestAnimationFrame(function () { ov.classList.add('vis'); });
    show(0);
    ov.querySelector('.wr-close').focus({ preventScroll: true });
  }
  function close() {
    if (!isOpen) return; isOpen = false;
    ov.classList.remove('vis'); document.body.classList.remove('wr-lock');
    bars.forEach(function (b) { b.classList.remove('cur'); });
    setTimeout(function () { if (!isOpen) ov.classList.remove('open'); }, 380);
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }
  function hideLaunch(remember) {
    launch.classList.remove('show');
    if (remember) store('wrSeen', '1');
    setTimeout(function () { launch.style.display = 'none'; }, 500);
  }

  // auto-advance: each filled bar finishing moves on
  bars.forEach(function (b, k) {
    b.firstChild.addEventListener('animationend', function () { if (isOpen && k === cur) next(); });
  });

  ov.querySelector('.wr-nav.n').addEventListener('click', next);
  ov.querySelector('.wr-nav.p').addEventListener('click', prev);
  ov.querySelector('.wr-close').addEventListener('click', close);
  ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
  ov.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-act="close"]');
    if (a) {
      e.preventDefault(); close();
      var home = document.getElementById('home'); if (home) home.scrollIntoView({ behavior: 'smooth' });
    }
  });
  // hold to pause
  stEl.addEventListener('pointerdown', function (e) { if (!e.target.closest('a,button.wr-close')) stEl.classList.add('hold'); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { stEl.addEventListener(ev, function () { stEl.classList.remove('hold'); }); });
  // swipe
  var sx = null;
  stEl.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  stEl.addEventListener('touchend', function (e) {
    if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) { dx < 0 ? next() : prev(); }
  }, { passive: true });
  document.addEventListener('keydown', function (e) {
    if (!isOpen) return;
    if (e.key !== 'Tab' && !e.ctrlKey && !e.metaKey) e.stopPropagation();
    if (e.key === 'Escape') { e.stopPropagation(); close(); }
    else if (e.key === 'ArrowRight') next();
    else if (e.key === 'ArrowLeft') prev();
  }, true);

  launch.addEventListener('click', function (e) { if (e.target.closest('.wr-x')) { e.stopPropagation(); hideLaunch(true); return; } open(); });
  launch.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  if (pill) pill.addEventListener('click', open);

  // appear a moment after the site has loaded (once per visit)
  function arm() {
    if (store('wrSeen')) { launch.style.display = 'none'; return; }
    setTimeout(function () { if (!isOpen) launch.classList.add('show'); }, 1800);
  }
  if (document.readyState === 'complete') arm(); else window.addEventListener('load', arm);
})();

/* ==========================================================================
   A BIRTHDAY SURPRISE — script.js
   --------------------------------------------------------------------------
   1. CONFIG ........... ★ EDIT HERE: all names, photos, and messages ★
   2. Helpers
   3. Ambient particles (floating dust behind everything)
   4. Confetti engine
   5. Opening screen → main experience
   6. Hero typography
   7. Scroll: reveal, progress, chapter mood
   8. Gallery + lightbox
   9. Letter (envelope)
  10. Gift box + birthday cake
  11. Finale (text sequence, lanterns, fireworks)
  ========================================================================== */

(() => {
  'use strict';

  document.documentElement.classList.replace('no-js', 'js');

  /* ========================================================================
     1 · CONFIG  ★ ЗӨВХӨН ЭНЭ ХЭСГИЙГ ЗАСНА ★
     ------------------------------------------------------------------------
     • {name} гэж бичвэл friendName-ийн оронд, {from} гэж бичвэл fromName-ийн
       оронд автоматаар орно.
     • Бүх текстийг хүссэнээрээ солиж болно (кирилл бүрэн дэмжигдэнэ).

     ЗУРАГ ОРУУЛАХ ЗАМ:
       1) index.html-тэй НЭГ ХАВТАСТ "images" нэртэй хавтас үүсгэ.
       2) Зургуудаа тэнд хуулаад Латин нэрээр, зайгүй нэрлэ:
          photo-01.jpg, photo-02.jpg ... (jpg / png / webp болно)
       3) Доорх memories жагсаалтад src-ийг ингэж бич:
          src: 'images/photo-01.jpg'
       4) src: '' хэвээр үлдээвэл "ЗУРАГ ЭНД ОРНО" гэсэн түр зураг харагдана.
       Зөвлөгөө: зураг бүрийг ~1600px өргөнтой, 500KB-аас бага болгож жижгэрүүл.
       Хүрээний хэлбэр (дарааллаар): 1 өндөр · 2 дөрвөлжин · 3 өндөр ·
       4 ХАВТГАЙ (хөндлөн зураг тохирно) · 5 дөрвөлжин · 6 өндөр · 7 өндөр.
       Зураг хэдий ч нэмж болно — 7 тутамд хэв маяг давтагдана.
     ======================================================================== */
  const CONFIG = {

    friendName: 'Алтансүлд',            // ← мэндчилж буй хүний нэр
    fromName:   'Найз чинь',            // ← чиний нэр / гарын үсэг

    /* ----- Нүүр хэсэг ----- */
    headline: 'Төрсөн өдрийн|мэнд хүргэе!',   // "|" тэмдэг мөр таслана
    eyebrow:  'Өнөөдөр бүхэн чинийх',   // гарчгийн дээрх жижиг мөр
    heroSubtitle: '{name}, чи жирийн өдрүүдийг бидний дахин дахин ярьдаг түүх болгодог хүн.',
    dateLine: '',                       // жишээ нь '12-р сарын 7' — хоосон бол харагдахгүй

    /* ----- Дурсамжийн зургууд ----- */
    memories: [
      { src: 'images/photo_1.jpg', title:'Zail pizda min', },
      { src: 'images/photo_2.jpg', title:'Guts pizda min',  },
      { src: 'images/photo_3.jpg', title:'Medkue pizda min',  },
      { src: 'images/photo_4.jpg', title:'Aa pizda min',  },
      { src: 'images/photo_5.jpg', title:'Hen medhu pizda min', },
      { src: 'images/photo_6.jpg', title:'Alishu pizda min',  },
      { src: 'images/photo_7.jpg', title:'Zaa medkue', },
    ],

    /* ----- Захидал ----- */
    sealInitial: 'А',                   // лацны тамга дээрх үсэг
    letter: {
      date:     'Зөвхөн чамд зориулав',
      greeting: 'Хайрт {name} минь,',
      paragraphs: [
        'Энэ захидлыг бичихдээ зөв үгээ хайсаар байгаад, эцэст нь санамсаргүй нэг дурсамжаа санаад инээмсэглэж суулаа.',
        'Чи орж ирсэн өрөө бүрийг дулаахан болгодог. Шөнө дөлөөрх яриа, зөвхөн бидэнд ойлгогдох хошин, хэцүү үед ч холдохгүй хамт байсанд баярлалаа.',
        'Энэ жил чамд зөөлөн, өгөөмөр байг. Чимээгүйхэн хүсч явсан бүхэн, бүр зүрхлээгүй хүслүүд чинь ч биелэг.',
        'Цаашид юу ч тохиолдсон би чиний хажууд байна. Үргэлж.'
      ],
      closing:   'Хайраар,',
      signature: 'Pizdagas'
    },

    /* ----- Бэлгийн хайрцаг + бялуу ----- */
    surprise: {
      kicker:  'Бэлэг',
      title:   'Дахиад нэг жил, чамтай хамт.',
      message: '{name} чамайг ертөнцийг жаахан гэрэлтэй болгодог. Инээд баясгалан, хараахан төлөвлөөгүй төлөвлөгөөнүүд, чам руу ирж яваа бүх сайхны төлөө!',
      candles: 5,                       // бялуун дээрх лааны тоо (1–9)
      wishDone: 'Хүсэл тавигдлаа. Хэнд ч хэлэхгүй бол биелнэ шүү.'
    },

    /* ----- Төгсгөл ----- */
    final: {
      lines: [
        'Зарим хүн амьдралд чинь чимээгүй гэрэл шиг орж ирдэг.',
        'Чи үлдсэн. Чи гэрэлтсэн. Бүхнийг илүү гэгээтэй болгосон.',
        'Тиймээс өнөө шөнө бүх тэнгэр чинийх.'
      ],
      pre:     'Төрсөн өдрийн мэнд,',   // нэрний дээрх жижиг мөр
      closing: 'Энэ жил чиний хамгийн гэрэлтэй жил байг.',
      sign:    'Claude, chatgpt, bazo 3aas'
    }
  };
  /* ======================== END OF CONFIG ================================ */


  /* ========================================================================
     2 · HELPERS
     ======================================================================== */
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rand  = (a, b) => a + Math.random() * (b - a);
  const pick  = (arr) => arr[(Math.random() * arr.length) | 0];
  const pad2  = (n) => String(n).padStart(2, '0');
  const TAU   = Math.PI * 2;

  const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reduced  = () => reduceMQ.matches;

  /* Promise-based delay. Returns instantly for people who prefer reduced motion. */
  const wait = (ms) => new Promise((res) => setTimeout(res, reduced() ? 0 : ms));

  const fmt = (s) => String(s)
    .replace(/\{name\}/g, CONFIG.friendName)
    .replace(/\{from\}/g, CONFIG.fromName);

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Splits text into masked, animatable letters.
     opts.lines → each word on its own line (used by the hero headline). */
  function splitChars(node, text, opts = {}) {
    node.textContent = '';
    node.setAttribute('aria-label', text.replace(/\|/g, ' '));
    let i = 0;
    const makeWord = (w) => {
      const word = document.createElement('span');
      word.className = 'word';
      word.setAttribute('aria-hidden', 'true');
      Array.from(w).forEach((ch) => {
        const c = document.createElement('span');
        c.className = 'char';
        c.style.setProperty('--i', i++);
        c.textContent = ch;
        word.append(c);
      });
      return word;
    };
    const fill = (target, str) => {
      str.split(' ').forEach((w, wi, arr) => {
        target.append(makeWord(w));
        if (wi < arr.length - 1) target.append(document.createTextNode(' '));
      });
    };
    if (opts.lines) {                       // "|" in the text starts a new line
      text.split('|').forEach((ln) => {
        const line = document.createElement('span');
        line.className = 'line';
        fill(line, ln.trim());
        node.append(line);
      });
    } else {
      fill(node, text);
    }
  }


  /* ========================================================================
     3 · AMBIENT PARTICLES — soft glowing motes drifting upward
     ======================================================================== */
  function initAmbient() {
    const canvas = $('#ambient');
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1;
    let motes = [];
    let px = 0, py = 0, tx = 0, ty = 0;          // smoothed pointer parallax

    /* Pre-rendered glow sprites keep this very cheap */
    const makeSprite = (rgb) => {
      const s = 64, c = document.createElement('canvas');
      c.width = c.height = s;
      const g = c.getContext('2d');
      const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      gr.addColorStop(0, `rgba(${rgb},1)`);
      gr.addColorStop(0.25, `rgba(${rgb},.5)`);
      gr.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = gr;
      g.fillRect(0, 0, s, s);
      return c;
    };
    const sprites = ['255,214,170', '246,170,180', '190,170,240', '255,240,215'].map(makeSprite);

    const spawn = (anywhere) => ({
      x: rand(0, w), y: anywhere ? rand(0, h) : h + 30,
      r: rand(2, 6), z: rand(0.3, 1),
      vy: rand(0.12, 0.42),
      sway: rand(0, TAU), swaySpd: rand(0.003, 0.01),
      a: rand(0.25, 0.85), tw: rand(0, TAU), twSpd: rand(0.01, 0.03),
      s: pick(sprites)
    });

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = clamp(Math.round((w * h) / 20000), 26, 80);
      while (motes.length < n) motes.push(spawn(true));
      motes.length = n;
      if (reduced()) draw(0);
    }

    function draw(step) {
      ctx.clearRect(0, 0, w, h);
      px += (tx - px) * 0.04; py += (ty - py) * 0.04;
      for (const m of motes) {
        m.y -= m.vy * m.z * step;
        m.sway += m.swaySpd * step;
        m.tw += m.twSpd * step;
        if (m.y < -30) Object.assign(m, spawn(false), { x: rand(0, w) });
        const x = m.x + Math.sin(m.sway) * 14 * m.z - px * 70 * m.z;
        const y = m.y - py * 40 * m.z;
        const size = m.r * m.z * 4.2;
        ctx.globalAlpha = m.a * (0.55 + 0.45 * Math.sin(m.tw));
        ctx.drawImage(m.s, x - size / 2, y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    }

    let last = performance.now();
    function frame(now) {
      const step = clamp((now - last) / 16.67, 0.2, 3);
      last = now;
      if (!reduced()) draw(step);
      requestAnimationFrame(frame);
    }

    window.addEventListener('pointermove', (e) => {
      tx = e.clientX / w - 0.5; ty = e.clientY / h - 0.5;
    }, { passive: true });
    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(frame);
  }

  /* Soft light that follows the mouse (desktop / fine pointers only) */
  function initCursorGlow() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const g = $('#cursorGlow');
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
    window.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; g.style.opacity = 1; }, { passive: true });
    document.addEventListener('pointerleave', () => { g.style.opacity = 0; });
    (function loop() {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12;
      g.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      requestAnimationFrame(loop);
    })();
  }


  /* ========================================================================
     4 · CONFETTI — rectangles, discs and streamers with a little flutter
     ======================================================================== */
  const Confetti = (() => {
    const canvas = $('#confetti');
    const ctx = canvas.getContext('2d');
    const colors = ['#f2d28b', '#e9a3ab', '#ffd2b0', '#f6ecdc', '#b9a7e6', '#c9973f', '#ffffff'];
    let w = 0, h = 0, dpr = 1, parts = [], raf = 0, last = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', resize);
    resize();

    function add(p) {
      parts.push(p);
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }

    function piece(x, y, vx, vy, g, ttl) {
      return {
        x, y, vx, vy, g, drag: 0.985,
        size: rand(6, 12), shape: pick(['rect', 'rect', 'disc', 'streamer']),
        color: pick(colors), rot: rand(0, TAU), vr: rand(-0.3, 0.3),
        wob: rand(0, TAU), wobS: rand(0.05, 0.16), life: 0, ttl
      };
    }

    /* A burst from a point. angle −π/2 = straight up. */
    function burst(x, y, { count = 120, power = 14, spread = TAU, angle = -Math.PI / 2 } = {}) {
      if (reduced()) return;
      for (let i = 0; i < count; i++) {
        const a = angle + rand(-spread / 2, spread / 2);
        const v = rand(0.35, 1) * power;
        add(piece(x, y, Math.cos(a) * v, Math.sin(a) * v, 0.28, rand(110, 230)));
      }
    }

    /* A gentle shower from the top of the screen */
    function rain(duration = 2800) {
      if (reduced()) return;
      const end = performance.now() + duration;
      (function drop() {
        for (let i = 0; i < 4; i++) add(piece(rand(0, w), -14, rand(-1.2, 1.2), rand(1.5, 4), 0.06, rand(220, 340)));
        if (performance.now() < end) setTimeout(drop, 45);
      })();
    }

    function tick(now) {
      const dt = clamp((now - last) / 16.67, 0.2, 3);
      last = now;
      ctx.clearRect(0, 0, w, h);

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.vx *= Math.pow(p.drag, dt);
        p.vy = p.vy * Math.pow(p.drag, dt) + p.g * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.rot += p.vr * dt; p.wob += p.wobS * dt; p.life += dt;
        if (p.y > h + 30 || p.life > p.ttl) { parts.splice(i, 1); continue; }

        const fade = p.life > p.ttl - 40 ? (p.ttl - p.life) / 40 : 1;
        ctx.save();
        ctx.globalAlpha = clamp(fade, 0, 1);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        const flip = Math.cos(p.wob);
        if (p.shape === 'disc') {
          ctx.beginPath(); ctx.arc(0, 0, p.size / 3, 0, TAU); ctx.fill();
        } else if (p.shape === 'streamer') {
          ctx.scale(1, flip); ctx.fillRect(-p.size * 1.2, -1.2, p.size * 2.4, 2.4);
        } else {
          ctx.scale(1, flip); ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
      }

      if (parts.length) raf = requestAnimationFrame(tick);
      else { raf = 0; ctx.clearRect(0, 0, w, h); }
    }

    return { burst, rain };
  })();


  /* ========================================================================
     5 · OPENING SCREEN → MAIN EXPERIENCE
     ======================================================================== */
  function initIntro() {
    const intro = $('#intro');
    const btn   = $('#openBtn');
    const bloom = $('#bloom');
    const exp   = $('#experience');
    const root  = document.documentElement;

    root.classList.add('is-locked');          // no scrolling until the surprise is opened

    btn.addEventListener('click', async (e) => {
      if (btn.disabled) return;
      btn.disabled = true;

      /* Where the light blooms from: the click, or the button centre for keyboard users */
      const r = btn.getBoundingClientRect();
      const keyboard = e.detail === 0;
      const cx = keyboard ? r.left + r.width / 2 : e.clientX;
      const cy = keyboard ? r.top + r.height / 2 : e.clientY;
      bloom.style.setProperty('--x', cx + 'px');
      bloom.style.setProperty('--y', cy + 'px');

      intro.classList.add('is-leaving');
      bloom.classList.add('is-expanding');
      Confetti.burst(cx, cy, { count: 50, power: 10, spread: Math.PI * 1.4 });

      await wait(1150);                        // screen is fully covered by light

      intro.hidden = true;
      exp.hidden = false;
      document.body.classList.add('is-live');
      document.body.dataset.mood = 'hero';
      root.classList.remove('is-locked');
      window.scrollTo(0, 0);

      await wait(450);
      bloom.classList.add('is-fading');        // light melts away…
      $('#hero').classList.add('is-in');       // …as the headline rises in
      $('#heroTitle').classList.add('is-in');

      await wait(1700);
      bloom.hidden = true;
    });
  }


  /* ========================================================================
     6 · HERO TYPOGRAPHY + TEXT FROM CONFIG
     ======================================================================== */
  function initHero() {
    document.title = 'Чамд зориулсан жаахан бэлэг';
    $('#heroEyebrow').textContent = CONFIG.eyebrow;
    splitChars($('#heroTitle'), CONFIG.headline, { lines: true });
    $('#heroSub').textContent = fmt(CONFIG.heroSubtitle);
    if (CONFIG.dateLine) {
      const d = $('#heroDate');
      d.textContent = CONFIG.dateLine;
      d.hidden = false;
    }
  }


  /* ========================================================================
     7 · SCROLL — reveal, progress line, chapter mood, nav dots
     ======================================================================== */
  function initScroll() {
    /* Reveal elements as they enter the viewport */
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      $$('[data-reveal]').forEach((el) => io.observe(el));

      /* Which chapter crosses the centre line? → backdrop mood + nav highlight */
      const links = $$('#dots a');
      const mood = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const id = en.target.dataset.chapter;
          document.body.dataset.mood = id;
          links.forEach((a) => a.setAttribute('aria-current', String(a.dataset.target === id)));
        });
      }, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });
      $$('[data-chapter]').forEach((s) => mood.observe(s));
    } else {
      $$('[data-reveal]').forEach((el) => el.classList.add('is-in'));
    }

    /* Progress line */
    const bar = $('#progress span');
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? clamp(window.scrollY / max, 0, 1) : 0})`;
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
  }


  /* ========================================================================
     8 · GALLERY + LIGHTBOX
     ======================================================================== */

  /* Clearly-marked placeholder photo (an inline SVG, so nothing to download) */
  const PLACEHOLDER_TONES = [
    ['#3a2a5e', '#c98aa5'], ['#2b3560', '#e6b7a0'], ['#4a2547', '#f0c08b'], ['#23394f', '#b7a6e3'],
    ['#51303f', '#f2d28b'], ['#2c2850', '#e9a3ab'], ['#3b2d4f', '#ffd2b0']
  ];
  function placeholderSrc(i) {
    const [a, b] = PLACEHOLDER_TONES[i % PLACEHOLDER_TONES.length];
    const svg =
      `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000'>` +
      `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient>` +
      `<pattern id='p' width='28' height='28' patternUnits='userSpaceOnUse' patternTransform='rotate(45)'><rect width='2' height='28' fill='rgba(255,255,255,.07)'/></pattern></defs>` +
      `<rect width='800' height='1000' fill='url(#g)'/><rect width='800' height='1000' fill='url(#p)'/>` +
      `<rect x='60' y='60' width='680' height='880' fill='none' stroke='rgba(255,255,255,.5)' stroke-width='2' stroke-dasharray='14 10'/>` +
      `<text x='400' y='480' text-anchor='middle' font-family='Georgia,serif' font-style='italic' font-size='170' fill='white' fill-opacity='.92'>${pad2(i + 1)}</text>` +
      `<text x='400' y='550' text-anchor='middle' font-family='Arial,sans-serif' font-size='30' letter-spacing='8' fill='white'>ЗУРАГ ЭНД ОРНО</text>` +
      `<text x='400' y='596' text-anchor='middle' font-family='Arial,sans-serif' font-size='24' fill='white' fill-opacity='.75'>script.js дотор солино</text>` +
      `</svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function initGallery() {
    const grid = $('#gallery');
    const items = CONFIG.memories.map((m, i) => ({
      src:     m.src || placeholderSrc(i),
      title:   m.title || `Memory ${i + 1}`,
      caption: m.caption || '',
      alt:     m.alt || m.title || `Memory ${i + 1}`
    }));

    items.forEach((m, i) => {
      const fig = document.createElement('figure');
      fig.className = 'memory';
      fig.dataset.pos = String(i % 7);
      fig.setAttribute('data-reveal', '');
      fig.style.setProperty('--d', (i % 3) * 120 + 'ms');
      fig.innerHTML =
        `<button class="memory__btn" type="button" aria-label="${esc(`${i + 1}-р зургийг нээх: ${m.title}`)}">` +
          `<span class="memory__frame"><img alt="${esc(m.alt)}" loading="lazy" decoding="async" draggable="false"></span>` +
          `<span class="memory__outline" aria-hidden="true"></span>` +
          `<span class="memory__view" aria-hidden="true">Харах</span>` +
        `</button>` +
        `<figcaption class="memory__cap">` +
          `<span class="memory__no">${pad2(i + 1)}</span>` +
          `<span class="memory__txt"><strong>${esc(m.title)}</strong>${esc(m.caption)}</span>` +
        `</figcaption>`;
      $('img', fig).src = m.src;
      const btn = $('.memory__btn', fig);
      btn.addEventListener('click', () => Lightbox.open(i, $('.memory__frame', fig)));
      grid.append(fig);
    });

    Lightbox.init(items);
  }

  const Lightbox = (() => {
    let items = [], index = 0, isOpen = false, trigger = null, busy = false;
    let lb, img, count, title, cap, fig;

    function init(list) {
      items = list;
      lb = $('#lightbox'); img = $('#lbImg'); count = $('#lbCount');
      title = $('#lbTitle'); cap = $('#lbCaption'); fig = $('.lb__fig', lb);

      $('#lbClose').addEventListener('click', close);
      $('#lbPrev').addEventListener('click', () => go(-1));
      $('#lbNext').addEventListener('click', () => go(1));

      /* Click on the dark area closes */
      lb.addEventListener('click', (e) => {
        if (e.target === lb || e.target.id === 'lbStage' || e.target === fig) close();
      });

      /* Swipe left / right on touch screens */
      let sx = 0, sy = 0;
      lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      lb.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
      }, { passive: true });

      document.addEventListener('keydown', onKey);
    }

    function fill(i) {
      const m = items[i];
      img.src = m.src; img.alt = m.alt;
      title.textContent = m.title; cap.textContent = m.caption;
      count.textContent = `${pad2(i + 1)} / ${pad2(items.length)}`;
    }

    async function open(i, from) {
      if (isOpen) return;
      isOpen = true; index = i; trigger = from ? from.closest('button') : null;
      fill(i);
      document.documentElement.classList.add('is-lightbox');
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      $('#lbClose').focus({ preventScroll: true });

      /* FLIP: the photo grows out of its thumbnail */
      if (!reduced() && from) {
        try { await img.decode(); } catch (_) { /* image may be cached/svg — fine */ }
        const a = from.getBoundingClientRect(), b = img.getBoundingClientRect();
        if (a.width && b.width) {
          const dx = a.left + a.width / 2 - (b.left + b.width / 2);
          const dy = a.top + a.height / 2 - (b.top + b.height / 2);
          const s = a.width / b.width;
          img.animate(
            [{ transform: `translate(${dx}px, ${dy}px) scale(${s})`, opacity: 0.35 }, { transform: 'none', opacity: 1 }],
            { duration: 720, easing: 'cubic-bezier(.2,.8,.2,1)' }
          );
        }
      }
    }

    function close() {
      if (!isOpen) return;
      isOpen = false;
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove('is-lightbox');
      if (trigger) trigger.focus({ preventScroll: true });
    }

    async function go(dir) {
      if (!isOpen || busy || items.length < 2) return;
      busy = true;
      fig.classList.add(dir > 0 ? 'is-swapping-out' : 'is-swapping-in');
      await wait(260);
      index = (index + dir + items.length) % items.length;
      fill(index);
      try { await img.decode(); } catch (_) { /* ignore */ }
      fig.classList.remove('is-swapping-out', 'is-swapping-in');
      /* enter from the opposite side */
      fig.classList.add(dir > 0 ? 'is-swapping-in' : 'is-swapping-out');
      void fig.offsetWidth;                        // restart transition
      fig.classList.remove('is-swapping-out', 'is-swapping-in');
      await wait(260);
      busy = false;
    }

    function onKey(e) {
      if (!isOpen) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab') {                  // keep focus inside the dialog
        const f = $$('button', lb);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }

    return { init, open };
  })();


  /* ========================================================================
     9 · LETTER — envelope opens, paper unfolds, lines write themselves in
     ======================================================================== */
  function initLetter() {
    const L = CONFIG.letter;
    const stage = $('#letterStage');
    const btn   = $('#envelopeBtn');
    const paper = $('#letterPaper');
    const fold  = $('#foldBtn');
    let busy = false;

    $('#sealInitial').textContent = CONFIG.sealInitial;

    /* Build the letter body from CONFIG */
    const rows = [];
    rows.push(`<p class="paper__row paper__date">${esc(fmt(L.date))}</p>`);
    rows.push(`<p class="paper__row paper__greet">${esc(fmt(L.greeting))}</p>`);
    L.paragraphs.forEach((p) => rows.push(`<p class="paper__row">${esc(fmt(p))}</p>`));
    rows.push(`<p class="paper__row paper__close">${esc(fmt(L.closing))}</p>`);
    rows.push(
      `<p class="paper__row paper__sig"><span>${esc(fmt(L.signature))}</span>` +
      `<svg viewBox="0 0 220 24" aria-hidden="true" preserveAspectRatio="none"><path d="M4 16 C 40 4, 70 22, 110 12 S 180 6, 216 14"/></svg></p>`
    );
    $('#letterBody').innerHTML = rows.join('');
    $$('.paper__row', paper).forEach((row, i) => row.style.setProperty('--i', i));

    btn.addEventListener('click', async () => {
      if (busy || stage.classList.contains('is-open')) return;
      busy = true;
      stage.classList.add('is-open');                       // flap opens, paper rises
      btn.setAttribute('aria-expanded', 'true');
      await wait(1900);
      stage.classList.add('is-read');                       // envelope tucks away, letter unfolds
      await wait(900);
      paper.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' });
      paper.focus({ preventScroll: true });
      await wait(700);
      busy = false;
    });

    fold.addEventListener('click', async () => {
      if (busy) return;
      busy = true;
      stage.classList.remove('is-read');                    // letter folds away
      await wait(1300);
      stage.classList.remove('is-open');                    // envelope closes
      btn.setAttribute('aria-expanded', 'false');
      await wait(900);
      btn.focus({ preventScroll: true });
      busy = false;
    });
  }


  /* ========================================================================
     10 · GIFT BOX + BIRTHDAY CAKE
     ======================================================================== */

  /* Builds the cake as inline SVG so candles can be real, focusable buttons */
  function cakeMarkup(count) {
    /* Scalloped frosting edge: top line, then a row of soft drips */
    const drips = (x0, x1, y, w, base) => {
      const depths = [18, 34, 14, 28];
      let d = `M${x0} ${y} H${x1} V${y + base} `;
      const n = Math.round((x1 - x0) / w);
      for (let k = 0; k < n; k++) d += `q ${-w / 2} ${depths[k % 4]} ${-w} 0 `;
      return d + 'Z';
    };
    const pearls = (x0, x1, y, step) => {
      let s = '';
      for (let x = x0 + step / 2; x < x1; x += step) s += `<circle cx="${x.toFixed(1)}" cy="${y}" r="2.6" fill="#f2d28b"/>`;
      return s;
    };

    let candles = '';
    for (let i = 0; i < count; i++) {
      const cx = count === 1 ? 180 : 122 + i * (116 / (count - 1));
      const fd = (-(i * 0.37) % 1.6).toFixed(2);
      candles +=
        `<g class="candle" tabindex="0" role="button" data-i="${i}" style="--fd:${fd}s" aria-label="${i + 1}-р лаа асаалттай. Үлээж унтраа.">` +
          `<rect class="hit" x="${cx - 16}" y="38" width="32" height="102" fill="transparent"/>` +
          `<circle class="glow" cx="${cx}" cy="76" r="22" fill="url(#glowG)"/>` +
          `<rect x="${cx - 4}" y="98" width="8" height="40" fill="url(#waxG)"/>` +
          `<path d="M${cx - 4} 108 l8 -5 M${cx - 4} 120 l8 -5 M${cx - 4} 132 l8 -5" stroke="#e9a3ab" stroke-width="2" opacity=".7"/>` +
          `<line x1="${cx}" y1="98" x2="${cx}" y2="92" stroke="#3a2a2a" stroke-width="1.6"/>` +
          `<path class="smoke" d="M${cx} 88 c-4 -9 6 -15 0 -26 c-5 -9 5 -16 0 -24"/>` +
          `<path class="flame" d="M${cx} 92 c-6 -8 -5 -17 0 -27 c5 10 6 19 0 27z" fill="url(#flameG)"/>` +
        `</g>`;
    }

    return `
      <defs>
        <linearGradient id="tierB" x1="0" x2="1"><stop offset="0" stop-color="#e7a0ae"/><stop offset=".5" stop-color="#f1b6bf"/><stop offset="1" stop-color="#d88598"/></linearGradient>
        <linearGradient id="tierT" x1="0" x2="1"><stop offset="0" stop-color="#f4c4a2"/><stop offset=".5" stop-color="#fbdcc3"/><stop offset="1" stop-color="#e9ad87"/></linearGradient>
        <linearGradient id="frost" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7ec"/><stop offset="1" stop-color="#f4dcc8"/></linearGradient>
        <linearGradient id="plateG" x1="0" x2="1"><stop offset="0" stop-color="#d8c7b0"/><stop offset=".5" stop-color="#f6ecdc"/><stop offset="1" stop-color="#d8c7b0"/></linearGradient>
        <linearGradient id="waxG" x1="0" x2="1"><stop offset="0" stop-color="#f6ecdc"/><stop offset="1" stop-color="#e9a3ab"/></linearGradient>
        <radialGradient id="flameG" cx=".5" cy=".75" r=".6"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#ffe29a"/><stop offset="1" stop-color="#ff9b4a"/></radialGradient>
        <radialGradient id="glowG"><stop offset="0" stop-color="#ffd18a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd18a" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="180" cy="304" rx="160" ry="14" fill="rgba(0,0,0,.35)"/>
      <ellipse cx="180" cy="296" rx="152" ry="14" fill="url(#plateG)"/>
      <path d="M50 206 H310 V290 Q310 296 304 296 H56 Q50 296 50 290 Z" fill="url(#tierB)"/>
      <path d="${drips(50, 310, 206, 20, 6)}" fill="url(#frost)"/>
      ${pearls(50, 310, 284, 16)}
      <path d="M95 140 H265 V206 H95 Z" fill="url(#tierT)"/>
      <path d="${drips(95, 265, 138, 17, 4)}" fill="url(#frost)"/>
      ${pearls(95, 265, 198, 17)}
      <rect x="50" y="206" width="30" height="90" fill="#fff" opacity=".07"/>
      <rect x="95" y="140" width="22" height="66" fill="#fff" opacity=".08"/>
      ${candles}`;
  }

  function initSurprise() {
    const S = CONFIG.surprise;
    const stage   = $('#giftStage');
    const giftBtn = $('#giftBtn');
    const reveal  = $('#reveal');
    const cake    = $('#cakeStage');
    const svg     = $('#cakeSvg');
    const status  = $('#cakeStatus');
    const relight = $('#relightBtn');
    const count   = clamp(Math.round(S.candles) || 5, 1, 9);

    /* Message text */
    $('#revealKicker').textContent = S.kicker;
    splitChars($('#revealTitle'), S.title);
    $('#revealText').textContent = fmt(S.message);

    /* ----- Gift box ----- */
    let opened = false;
    giftBtn.addEventListener('click', async () => {
      const r = giftBtn.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height * 0.38;

      if (opened) {                                          // extra taps = extra confetti
        Confetti.burst(cx, cy, { count: 50, power: 12, spread: Math.PI });
        return;
      }
      opened = true;
      stage.classList.add('is-open');
      giftBtn.setAttribute('aria-expanded', 'true');
      giftBtn.setAttribute('aria-label', 'Хайрцаг нээгдсэн. Дахин товшвол дахиад конфетти цацарна.');
      $('#giftHint').style.opacity = 0;

      Confetti.burst(cx, cy, { count: 150, power: 18, spread: Math.PI * 1.2 });
      setTimeout(() => Confetti.burst(cx, cy, { count: 90, power: 13, spread: Math.PI * 1.7 }), 260);

      await wait(500);
      reveal.classList.add('is-open');
      $('#revealTitle').classList.add('is-in');

      await wait(1500);
      cake.classList.add('is-shown');
    });

    /* ----- Cake ----- */
    svg.innerHTML = cakeMarkup(count);
    const candles = $$('.candle', svg);
    let lit = count;

    function updateStatus() {
      cake.style.setProperty('--lit', String(lit / count));
      if (lit === count) status.textContent = count === 1 ? 'Лааг товшиж үлээгээрэй.' : 'Лаа бүрийг товшиж үлээгээрэй.';
      else if (lit > 0)  status.textContent = lit === 1 ? 'Дахиад нэг…' : `Үлдсэн: ${lit}…`;
      else               status.textContent = S.wishDone;
    }

    function blow(c) {
      if (c.classList.contains('is-out')) return;
      c.classList.add('is-out');
      c.setAttribute('aria-label', `${Number(c.dataset.i) + 1}-р лаа унтарсан.`);
      lit--;

      const r = c.getBoundingClientRect();
      Confetti.burst(r.left + r.width / 2, r.top + r.height * 0.2, { count: 16, power: 6, spread: Math.PI * 0.9 });
      updateStatus();

      if (lit === 0) {                                       // the wish!
        setTimeout(() => {
          Confetti.rain(3200);
          const cr = svg.getBoundingClientRect();
          Confetti.burst(cr.left + cr.width * 0.15, cr.top + cr.height * 0.5, { count: 80, power: 15, spread: Math.PI * 0.7, angle: -Math.PI / 3 });
          Confetti.burst(cr.left + cr.width * 0.85, cr.top + cr.height * 0.5, { count: 80, power: 15, spread: Math.PI * 0.7, angle: (-2 * Math.PI) / 3 });
        }, 450);
        relight.hidden = false;
      }
    }

    svg.addEventListener('click', (e) => {
      const c = e.target.closest('.candle');
      if (c) blow(c);
    });
    svg.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const c = e.target.closest('.candle');
      if (c) { e.preventDefault(); blow(c); }
    });

    relight.addEventListener('click', () => {
      candles.forEach((c, i) => {
        c.classList.remove('is-out');
        c.setAttribute('aria-label', `${i + 1}-р лаа асаалттай. Үлээж унтраа.`);
      });
      lit = count;
      relight.hidden = true;
      updateStatus();
      candles[0].focus({ preventScroll: true });
    });

    updateStatus();
  }


  /* ========================================================================
     11 · FINALE — subtitles, glowing name, rising lanterns, fireworks
     ======================================================================== */
  const Fireworks = (() => {
    let canvas, ctx, w = 0, h = 0, dpr = 1;
    let rockets = [], sparks = [], raf = 0, last = 0, nextLaunch = 0;
    let enabled = false, visible = false;
    const palette = [[255, 214, 150], [255, 170, 170], [190, 170, 255], [255, 240, 215], [255, 190, 120]];

    function init(el) {
      canvas = el; ctx = canvas.getContext('2d');
      window.addEventListener('resize', resize);
      resize();
    }
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function launch() {
      const g = 0.16;
      const rise = rand(0.45, 0.75) * h;
      rockets.push({ x: rand(0.12, 0.88) * w, y: h, vy: -Math.sqrt(2 * g * rise), g, c: pick(palette) });
    }

    function explode(x, y, c) {
      const ring = Math.random() < 0.4;
      const n = Math.round(rand(55, 85));
      const base = rand(2.6, 4.6);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + rand(-0.05, 0.05);
        const v = ring ? base : Math.sqrt(Math.random()) * base * 1.25;
        const tint = Math.random() < 0.25 ? pick(palette) : c;
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: tint, life: 0, ttl: rand(55, 95) });
      }
    }

    function frame(now) {
      raf = 0;
      if (!enabled || !visible) return;
      const dt = clamp((now - last) / 16.67, 0.2, 3);
      last = now;

      /* fade previous frame → glowing trails */
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = `rgba(0,0,0,${clamp(0.2 * dt, 0.1, 0.5)})`;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      if (now > nextLaunch) { launch(); nextLaunch = now + rand(700, 1500); }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.vy += r.g * dt; r.y += r.vy * dt;
        ctx.fillStyle = `rgb(${r.c[0]},${r.c[1]},${r.c[2]})`;
        ctx.beginPath(); ctx.arc(r.x, r.y, 2, 0, TAU); ctx.fill();
        if (r.vy >= -0.6) { explode(r.x, r.y, r.c); rockets.splice(i, 1); }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vx *= Math.pow(0.98, dt); s.vy = s.vy * Math.pow(0.98, dt) + 0.045 * dt;
        s.x += s.vx * dt; s.y += s.vy * dt; s.life += dt;
        if (s.life > s.ttl) { sparks.splice(i, 1); continue; }
        const a = 1 - s.life / s.ttl;
        ctx.fillStyle = `rgba(${s.c[0]},${s.c[1]},${s.c[2]},${a.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, 1.7, 0, TAU); ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }

    function sync() {
      if (enabled && visible && !raf && !reduced()) {
        last = performance.now(); nextLaunch = last + 200;
        raf = requestAnimationFrame(frame);
      }
    }
    return {
      init,
      enable()   { enabled = true; resize(); sync(); },
      disable()  { enabled = false; rockets = []; sparks = []; if (ctx) ctx.clearRect(0, 0, w, h); },
      setVisible(v) { visible = v; sync(); }
    };
  })();

  function initFinale() {
    const F = CONFIG.final;
    const sec = $('#finale');
    const linesBox = $('#finaleLines');
    const pre = $('#finalePre'), name = $('#finaleName'), closing = $('#finaleClosing');
    const sign = $('#finaleSign'), actions = $('#finaleActions');
    const lanternBox = $('#lanterns');
    let playing = false, played = false, runId = 0;

    /* Text from CONFIG */
    F.lines.forEach((t) => {
      const p = document.createElement('p');
      p.className = 'finale__line';
      p.textContent = fmt(t);
      linesBox.append(p);
    });
    pre.textContent = fmt(F.pre);
    name.textContent = CONFIG.friendName;
    closing.textContent = fmt(F.closing);
    sign.textContent = fmt(F.sign);

    /* Lanterns (CSS-animated; they only run while the finale is on screen) */
    const total = window.innerWidth < 720 ? 12 : 20;
    for (let i = 0; i < total; i++) {
      const l = document.createElement('span');
      l.className = 'lantern';
      l.innerHTML = '<i></i>';
      l.style.setProperty('--x', rand(3, 94).toFixed(1) + '%');
      l.style.setProperty('--sc', rand(0.7, 1.5).toFixed(2));
      l.style.setProperty('--dur', rand(15, 28).toFixed(1) + 's');
      l.style.setProperty('--delay', (-rand(0, 20)).toFixed(1) + 's');
      l.style.setProperty('--drift', rand(-60, 60).toFixed(0) + 'px');
      lanternBox.append(l);
    }

    Fireworks.init($('#fireworks'));

    const allBits = [pre, name, closing, sign, actions];
    const lineEls = $$('.finale__line', linesBox);

    function reset() {
      lineEls.forEach((l) => l.classList.remove('is-shown'));
      [pre, closing, sign, actions].forEach((e) => e.classList.remove('is-shown'));
      name.classList.remove('is-lit');
      sec.classList.remove('is-playing');
      lanternBox.classList.remove('is-flying');
      Fireworks.disable();
    }

    async function play() {
      if (playing) return;
      playing = true;
      const id = ++runId;
      const alive = () => id === runId;

      reset();
      void sec.offsetWidth;

      if (reduced()) {                                       // everything at once, no motion
        lineEls.forEach((l) => l.classList.add('is-shown'));
        allBits.forEach((e) => e.classList.add(e === name ? 'is-lit' : 'is-shown'));
        playing = false;
        return;
      }

      sec.classList.add('is-playing');                       // letterbox bars slide in
      lanternBox.classList.add('is-flying');
      await wait(1800);

      for (const l of lineEls) {                             // subtitles, one by one
        if (!alive()) return;
        l.classList.add('is-shown');
        await wait(2900);
      }
      if (!alive()) return;
      pre.classList.add('is-shown');
      await wait(1500);
      if (!alive()) return;
      name.classList.add('is-lit');                          // the name ignites…
      Fireworks.enable();                                    // …and the sky answers
      await wait(2600);
      if (!alive()) return;
      closing.classList.add('is-shown');
      await wait(1800);
      if (!alive()) return;
      sign.classList.add('is-shown');
      await wait(1200);
      if (!alive()) return;
      actions.classList.add('is-shown');
      playing = false;
    }

    /* Start the sequence when the finale crosses the middle of the screen */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting && !played) { played = true; play(); } });
      }, { rootMargin: '-35% 0px -35% 0px', threshold: 0 }).observe(sec);

      /* Pause lanterns + fireworks whenever the section is off-screen */
      new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          lanternBox.classList.toggle('is-paused', !en.isIntersecting);
          Fireworks.setVisible(en.isIntersecting);
        });
      }, { threshold: 0 }).observe(sec);
    } else {
      play();
    }

    $('#replayBtn').addEventListener('click', () => {
      runId++; playing = false;                              // cancel any running sequence
      play();
    });
    $('#topBtn').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
    });
  }


  /* ========================================================================
     BOOT
     ======================================================================== */
  initHero();
  initAmbient();
  initCursorGlow();
  initIntro();
  initGallery();
  initLetter();
  initSurprise();
  initFinale();
  initScroll();          // last: observes every [data-reveal] element created above
})();
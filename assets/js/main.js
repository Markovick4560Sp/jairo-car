/* Auto Mecânica Jairo Car */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;

  /* ---------- título com scramble ---------- */
  const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*';
  const scramble = (el, delay) => {
    const final = el.dataset.text; let frame = 0;
    const total = 22 + final.length;
    setTimeout(() => {
      const tick = () => {
        el.textContent = final.split('').map((c, i) => {
          if (c === ' ' || c === ',' || c === '.') return c;
          return frame > 10 + i * 0.9 ? c : CH[(Math.random() * CH.length) | 0];
        }).join('');
        if (++frame < total) requestAnimationFrame(tick); else el.textContent = final;
      };
      tick();
    }, delay);
  };

  // fotos do fundo do hero: duplica cada fileira para o loop infinito
  $$('.hb-track').forEach((t) => [...t.children].forEach((c) => t.appendChild(c.cloneNode())));

  /* ---------- preloader ---------- */
  const loader = $('#loader');
  const start = () => {
    document.body.classList.remove('loading');
    if (!reduce) $$('.scr').forEach((el, i) => scramble(el, 150 + i * 260));
  };
  if (reduce) { loader.remove(); start(); }
  else {
    let ready = false, timeOk = false;
    const go = () => { if (ready && timeOk) { loader.classList.add('done'); start(); setTimeout(() => loader.remove(), 600); } };
    addEventListener('load', () => { ready = true; go(); });
    setTimeout(() => { timeOk = true; go(); }, 1600);
    setTimeout(() => { ready = true; go(); }, 4500);
  }

  /* ---------- header, progresso, menu ---------- */
  const prog = $('#progress');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
  });
  $$('a', nav).forEach((a) => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));

  const navObs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) $$('a', nav).forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => navObs.observe(s));

  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href'); const t = id === '#inicio' ? null : $(id);
    if (id !== '#inicio' && !t) return; e.preventDefault();
    scrollTo({ top: t ? t.getBoundingClientRect().top + scrollY - 76 : 0, behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------- aberto agora (fuso de São Luís) ---------- */
  const hours = { 0: null, 1: [8, 18], 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 18], 6: null };
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Fortaleza' }));
  const day = now.getDay(), hr = now.getHours() + now.getMinutes() / 60, today = hours[day];
  const st = $('#openStatus');
  if (today && hr >= today[0] && hr < today[1]) { st.classList.add('open'); st.lastElementChild.textContent = `Aberto até ${today[1]}h`; }
  else {
    st.classList.add('closed');
    let d = day, n = 0; do { d = (d + 1) % 7; n++; } while (!hours[d] && n < 7);
    const names = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
    st.lastElementChild.textContent = today && hr < today[0] ? `Fechado · abre às ${today[0]}h` : `Fechado · abre ${n === 1 ? 'amanhã' : names[d]} às ${hours[d][0]}h`;
  }
  const li = $(`#hoursList li[data-day="${day}"]`); if (li) li.classList.add('today');
  $('#year').textContent = now.getFullYear();

  /* ---------- reveal + contadores ---------- */
  const count = (el) => {
    const to = +el.dataset.to, dec = +(el.dataset.dec || 0), t0 = performance.now();
    const fmt = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    if (reduce) { el.textContent = fmt(to); return; }
    const tick = (t) => { const p = Math.min(1, (t - t0) / 900); el.textContent = fmt(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); $$('.count', e.target).forEach(count); io.unobserve(e.target);
  }), { threshold: 0.12 });
  $$('.reveal').forEach((el, i) => { if (el.classList.contains('rev')) el.style.transitionDelay = (i % 3) * 0.08 + 's'; io.observe(el); });

  /* ---------- parallax ---------- */
  const par = $$('.parallax');
  const runPar = () => par.forEach((img) => {
    const r = img.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    img.style.transform = `translateY(${(-(r.top + r.height / 2 - innerHeight / 2) * (+img.dataset.speed || 0.05)).toFixed(1)}px)`;
  });

  /* ---------- linha do "como funciona" ---------- */
  const tl = $('#timeline'), fill = $('#tlFill'), steps = $$('.tl-step');
  const runTl = () => {
    const r = tl.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
    fill.style.transform = `scaleY(${p})`;
    steps.forEach((s) => s.classList.toggle('lit', s.getBoundingClientRect().top + 28 < innerHeight * 0.6));
  };

  /* ---------- galeria: scroll horizontal fixado ---------- */
  const gal = $('#galeria'), track = $('#gTrack'), gImgs = $$('.g-item img');
  const pinOn = () => innerWidth > 900 && !reduce;
  const sizeGal = () => {
    if (!pinOn()) { gal.style.height = ''; track.style.transform = ''; return; }
    const dist = track.scrollWidth - innerWidth;
    gal.style.height = innerHeight + Math.max(0, dist) + 'px';
  };
  const runGal = () => {
    if (!pinOn()) return;
    const r = gal.getBoundingClientRect();
    const dist = track.scrollWidth - innerWidth;
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    track.style.transform = `translate3d(${-dist * p}px,0,0)`;
    gImgs.forEach((img) => {
      const b = img.parentElement.getBoundingClientRect();
      const c = (b.left + b.width / 2 - innerWidth / 2) / innerWidth;
      img.style.transform = `translateX(${(-c * 6).toFixed(2)}%)`;
    });
  };
  addEventListener('resize', sizeGal); addEventListener('load', sizeGal); sizeGal();

  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { if (!reduce) runPar(); runTl(); runGal(); ticking = false; });
  }, { passive: true });
  runPar(); runTl(); runGal();

  /* ---------- serviços: foto seguindo o mouse ---------- */
  const fl = $('#svcFloat'), flImg = $('#svcFloatImg');
  if (fine) {
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => { cx += (x - cx) * 0.18; cy += (y - cy) * 0.18; fl.style.left = cx + 'px'; fl.style.top = cy + 'px'; raf = requestAnimationFrame(loop); };
    $$('.svc').forEach((s) => {
      s.addEventListener('mouseenter', (e) => {
        flImg.src = s.dataset.img; fl.classList.add('on');
        if (!raf) { cx = x = e.clientX + 170; cy = y = e.clientY; loop(); }
      });
      s.addEventListener('mousemove', (e) => { x = e.clientX + 170; y = e.clientY; });
      s.addEventListener('mouseleave', () => fl.classList.remove('on'));
    });
    $('#svcList').addEventListener('mouseleave', () => { cancelAnimationFrame(raf); raf = 0; });
  }

  /* ---------- botões magnéticos ---------- */
  if (fine && !reduce) $$('.magnetic').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener('pointerleave', () => (b.style.transform = ''));
  });

  /* ---------- mira (crosshair) no hero ---------- */
  const hero = $('.hero'), cross = $('#cross');
  if (fine && !reduce) {
    hero.addEventListener('pointermove', (e) => { cross.style.setProperty('--x', e.clientX + 'px'); cross.style.setProperty('--y', e.clientY + 'px'); cross.classList.add('on'); });
    hero.addEventListener('pointerleave', () => cross.classList.remove('on'));
  }

  /* ---------- faíscas de esmerilhadeira no hero ---------- */
  const cv = $('#sparks'), ctx = cv.getContext('2d');
  let W = 0, H = 0, sparks = [], mx = -999, my = -999, visible = true;
  const dpr = Math.min(2, devicePixelRatio || 1);
  const resize = () => { W = hero.clientWidth; H = hero.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  resize(); addEventListener('resize', resize);
  const emit = (x, y, n, power) => {
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
      const v = (2 + Math.random() * 5) * power;
      sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, decay: 0.012 + Math.random() * 0.025 });
    }
  };
  if (!reduce) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect(); const nx = e.clientX - r.left, ny = e.clientY - r.top;
      const d = Math.hypot(nx - mx, ny - my); mx = nx; my = ny;
      if (d > 4) emit(nx, ny, Math.min(4, 1 + d / 25), 0.8);
    });
    new IntersectionObserver((es) => (visible = es[0].isIntersecting)).observe(hero);
    let last = 0;
    const draw = (t) => {
      requestAnimationFrame(draw);
      if (!visible) return;
      // faíscas ambiente saindo do pé da foto
      if (t - last > (innerWidth < 600 ? 160 : 90)) {
        last = t;
        const px = Math.random() * W;
        emit(px, H - 2, 2, 1.1);
      }
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      sparks = sparks.filter((s) => s.life > 0);
      for (const s of sparks) {
        const ox = s.x, oy = s.y;
        s.vy += 0.12; s.vx *= 0.985; s.x += s.vx; s.y += s.vy; s.life -= s.decay;
        ctx.strokeStyle = `rgba(255,${(150 + s.life * 90) | 0},${(60 * s.life) | 0},${Math.max(0, s.life)})`;
        ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(s.x, s.y); ctx.stroke();
      }
      ctx.globalCompositeOperation = 'source-over';
      if (sparks.length > 400) sparks.splice(0, sparks.length - 400);
    };
    requestAnimationFrame(draw);
  }

  /* ---------- formulário para WhatsApp ---------- */
  const form = $('#form'), btn = $('#fBtn');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    $$('[required]', form).forEach((f) => {
      const bad = !f.value.trim(); f.parentElement.classList.toggle('err', bad);
      if (bad) { ok = false; f.parentElement.classList.remove('shake'); void f.offsetWidth; f.parentElement.classList.add('shake'); }
    });
    if (!ok) return;
    const msg = `Olá, Jairo Car! Vim pelo site.\n\n*Nome:* ${form.nome.value}\n*Carro:* ${form.carro.value}\n*Problema:* ${form.msg.value}`;
    btn.classList.add('done');
    setTimeout(() => window.open('https://wa.me/5598982116978?text=' + encodeURIComponent(msg), '_blank', 'noopener'), 450);
    setTimeout(() => { btn.classList.remove('done'); form.reset(); }, 2400);
  });
  $$('[required]', form).forEach((f) => f.addEventListener('input', () => f.parentElement.classList.remove('err')));
})();

// Faz 5: ana menü, hikâye sunusu ve oyun içi arayüz düzeni.
// Oyunun kurallarına dokunmaz. Oyunun çizdiği DOM parçalarını (#crew, #list, #queue ...) yeni yerlerine taşır.
//
// faz5(sahne, oyun)
//   sahne = { scene, camera, controls }
//   oyun  = { kayit(): { gun, puan } | null, devam(), yeni(adlar), rehber(), durdur() }
import { HIKAYE, HAKKINDA } from './hikaye.js';

const MEDYA = './medya/';
const AZ_HAREKET = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (id) => document.getElementById(id);
const el = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};
const ikon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

const KATEGORILER = [
  ['yasam', 'Yaşam alanı', 'M3 19v-3a9 9 0 0 1 18 0v3zM9 19v-3.500a3 3 0 0 1 6 0V19M12 7v2.500'],
  ['guc', 'Güç', 'M13 2 5 13.500h6L10 22l9-12.500h-6.500z'],
  ['sanayi', 'Sanayi', 'M3 21V10l6 4v-4l6 4V4h5v17zM7 17.500h2M12 17.500h2'],
  ['lojistik', 'Lojistik', 'M3 7.500 12 3l9 4.500v9L12 21l-9-4.500zM3 7.500l9 4.500 9-4.500M12 12v9'],
  ['koruma', 'Koruma ve bilim', 'M12 2.500 20 5.500v6c0 5-3.400 8.400-8 10-4.600-1.600-8-5-8-10v-6zM8.500 12l2.500 2.500 4.500-5'],
];
const IKON = {
  gorev: 'M8 4H5v17h14V4h-3M8 2.500h8v4H8zM8.500 13l2.500 2.500 4.500-5',
  basari: 'M7 3h10v6a5 5 0 0 1-10 0zM7 5H3.500c0 3 1.500 5 3.800 5M17 5h3.500c0 3-1.500 5-3.800 5M12 14v4M8 21h8M9.500 18h5',
  us: 'M3 11.500 12 4l9 7.500M6 9.500V20h12V9.500',
  soru: 'M9 9a3 3 0 1 1 4.200 2.700c-.8.400-1.200 1-1.200 2.300M12 17.500v.1M12 21.500a9.500 9.500 0 1 0 0-19 9.500 9.500 0 0 0 0 19z',
  menu: 'M4 6h16M4 12h16M4 18h16',
};

export function faz5(sahne, oyun) {
  arayuz(sahne);
  const menu = anaMenu(oyun);
  $('f5-menu-ac').addEventListener('click', () => { oyun.durdur(); menu.ac(); });
  menu.ac();
}

/* ---------- Ana menü ve hikâye ---------- */

function anaMenu(oyun) {
  const perde = el(`<div id="f5-perde" role="dialog" aria-label="Ana menü" hidden>
    <video muted loop playsinline preload="auto" poster="${MEDYA}menu.jpg" src="${MEDYA}menu.mp4"></video>
    <div id="f5-resimler" aria-hidden="true"></div>
    <div id="f5-golge"></div>
    <section id="f5-menu"></section>
    <section id="f5-hikaye" hidden></section>
  </div>`);
  document.body.append(perde);
  const [video, menu, hikaye] = [perde.querySelector('video'), perde.querySelector('#f5-menu'), perde.querySelector('#f5-hikaye')];
  const resimler = perde.querySelector('#f5-resimler');
  const arkasi = ['hud', 'badges', 'scene', 'guide'].map($);
  let sayfa = 0;

  function goster(hangisi) {
    menu.hidden = hangisi !== menu;
    hikaye.hidden = hangisi !== hikaye;
    perde.classList.toggle('hikayede', hangisi === hikaye);
    if (hangisi === hikaye) { video.pause(); menu.innerHTML = ''; }
    else {
      resimler.innerHTML = '';
      if (!AZ_HAREKET) video.play().catch(() => {});
    }
  }

  function ac() {
    perde.hidden = false;
    document.body.classList.add('f5-menude');
    arkasi.forEach((e) => { e.inert = true; });
    menuCiz();
  }

  function kapat() {
    video.pause();
    perde.hidden = true;
    document.body.classList.remove('f5-menude');
    arkasi.forEach((e) => { e.inert = false; });
  }

  function menuCiz() {
    const kayit = oyun.kayit();
    menu.innerHTML = `
      <p class="f5-ust">EarthBase Hackathon · Takım Aegis</p>
      <h1>Moonshield<span>Beyond Earth</span></h1>
      <p class="f5-slogan">Atmosfer yok. Kalkanı sen kur.</p>
      <nav>
        ${kayit ? `<button data-m="devam">Devam et<small>${kayit.gun}. gün${kayit.puan ? ` · Başarı ${kayit.puan}` : ''}</small></button>` : ''}
        <button data-m="yeni">Yeni oyun</button>
        <button data-m="nasil" aria-expanded="false">Nasıl oynanır</button>
        <button data-m="bolge" aria-expanded="false">Görev bölgesi</button>
        <button data-m="hakkinda" aria-expanded="false">Hakkında</button>
      </nav>
      <div id="f5-yan" aria-live="polite"></div>`;
    goster(menu);
    menu.querySelector('nav button').focus({ preventScroll: true });
  }

  const YAN = {
    nasil: () => `<h2>Nasıl oynanır</h2>
      <dl><dt>Seç</dt><dd>Sol tuş ya da dokun</dd><dt>Haritayı kaydır</dt><dd>Sol tuşla sürükle ya da iki parmak</dd>
      <dt>Döndür</dt><dd>Sağ tuşla sürükle ya da tek parmak</dd><dt>Yakınlaş</dt><dd>Tekerlek ya da iki parmak</dd>
      <dt>Yapıyı çevir</dt><dd>R</dd><dt>Üsse dön</dt><dd>H</dd><dt>Vazgeç</dt><dd>Esc</dd></dl>
      <p>Yeni oyunda hikâyeden sonra adım adım rehber açılır.</p>`,
    bolge: () => {
      const b = HIKAYE.find((s) => s.veri);
      return `<h2>${b.baslik}</h2><p>${b.metin}</p>${veriler(b)}<p>Su eşdeğeri buz kanıtı değildir.</p>`;
    },
    hakkinda: () => `<h2>Hakkında</h2>${HAKKINDA}`,
    yeni: () => `<h2>Baştan başlansın mı?</h2><p>Yeni oyun başlayınca kayıtlı oyunun silinir.</p>
      <p class="f5-onay"><button data-m="basla">Yeni oyuna başla</button><button data-m="kapat">Vazgeç</button></p>`,
  };

  menu.addEventListener('click', (e) => {
    const m = e.target.closest('[data-m]')?.dataset.m;
    if (!m) return;
    if (m === 'devam') { kapat(); oyun.devam(); return; }
    if (m === 'basla' || (m === 'yeni' && !oyun.kayit())) { hikayeCiz(0); return; }
    const yan = menu.querySelector('#f5-yan');
    const acik = yan.dataset.ne === m || m === 'kapat';
    yan.dataset.ne = acik ? '' : m;
    yan.innerHTML = acik ? '' : YAN[m]();
    menu.querySelectorAll('nav button').forEach((b) => {
      b.classList.toggle('on', !acik && b.dataset.m === m);
      if (b.hasAttribute('aria-expanded')) b.setAttribute('aria-expanded', !acik && b.dataset.m === m);
    });
  });

  function veriler({ veri, kaynak }) {
    return `<dl class="f5-veri">${veri.map(([a, d]) => `<div><dt>${a}</dt><dd>${d}</dd></div>`).join('')}</dl>
      ${kaynak ? `<p class="f5-kaynak">Kaynak: <a href="${kaynak[1]}" target="_blank" rel="noopener">${kaynak[0]}</a></p>` : ''}`;
  }

  function hikayeCiz(n) {
    sayfa = n;
    const ekip = n === HIKAYE.length;
    const s = HIKAYE[n];
    const resim = ekip ? HIKAYE[1].resim : s.resim;
    const yeni = el(`<img src="${MEDYA}${resim}" alt="">`);
    resimler.append(yeni);
    while (resimler.children.length > 2) resimler.firstElementChild.remove();
    hikaye.classList.toggle('f5-ekip', ekip);
    hikaye.innerHTML = `
      ${ekip ? `<h2>Ekibini tanı</h2><p>Astronotlarına ad ver. Boş bırakırsan “Astronot 1” gibi görünürler.</p>
        <div class="f5-kartlar">${['kirmizi', 'mavi', 'sari', 'yesil'].map((r, i) => `<label class="${r}">
          <img src="${MEDYA}astronot-${r}.webp" alt=""><input maxlength="14" placeholder="Astronot ${i + 1}" aria-label="Astronot ${i + 1} adı"></label>`).join('')}</div>`
    : `<h2>${s.baslik}</h2><p>${s.metin}</p>${s.veri ? veriler(s) : ''}`}
      <div class="f5-ilerle">
        <span class="f5-nokta" role="img" aria-label="${n + 1} / ${HIKAYE.length + 1}">${[...HIKAYE, 0].map((_, i) => `<i class="${i === n ? 'on' : ''}"></i>`).join('')}</span>
        <button data-h="geri">${n ? 'Geri' : 'Menü'}</button>
        ${ekip ? '' : '<button data-h="atla">Hikâyeyi geç</button>'}
        <button class="main" data-h="ileri">${ekip ? 'Göreve başla' : 'İleri'}</button>
      </div>`;
    goster(hikaye);
    hikaye.querySelector('.main').focus({ preventScroll: true });
  }

  hikaye.addEventListener('click', (e) => {
    const h = e.target.closest('[data-h]')?.dataset.h;
    if (h === 'geri') { if (sayfa) hikayeCiz(sayfa - 1); else menuCiz(); }
    if (h === 'atla') hikayeCiz(HIKAYE.length);
    if (h === 'ileri') {
      if (sayfa < HIKAYE.length) { hikayeCiz(sayfa + 1); return; }
      const adlar = [...hikaye.querySelectorAll('input')].map((i) => i.value);
      kapat();
      oyun.yeni(adlar);
      oyun.rehber();
    }
  });

  perde.addEventListener('keydown', (e) => {
    e.stopPropagation(); // oyunun kısayolları menüde çalışmasın
    if (!hikaye.hidden) {
      if (e.target.matches('input')) { if (e.key === 'Enter') hikaye.querySelector('.main').click(); return; }
      if (e.key === 'ArrowRight' && sayfa < HIKAYE.length) hikayeCiz(sayfa + 1);
      if (e.key === 'ArrowLeft' && sayfa) hikayeCiz(sayfa - 1);
      if (e.key === 'Escape' && sayfa < HIKAYE.length) hikayeCiz(HIKAYE.length);
      return;
    }
    const d = [...menu.querySelectorAll('nav button')];
    const yon = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (yon) {
      e.preventDefault();
      d[(d.indexOf(document.activeElement) + yon + d.length) % d.length].focus();
    }
  });

  return { ac };
}

/* ---------- Oyun içi arayüz ---------- */

function arayuz({ scene, camera, controls }) {
  const hud = $('hud');
  const tray = $('tray');
  document.body.classList.add('f5');
  for (const r of ['kirmizi', 'mavi', 'sari', 'yesil']) {
    document.body.style.setProperty(`--portre-${r}`, `url("${new URL(`${MEDYA}portre-${r}.webp`, document.baseURI)}")`);
  }

  // Üst çubuk: gün, saat, zaman düğmeleri, puan
  const ust = el(`<header id="f5-ust">
    <button id="f5-gun" data-panel="mission"></button>
    <button id="f5-puan" data-panel="mission"></button>
  </header>`);
  ust.insertBefore($('clock-tab'), ust.lastElementChild);
  ust.insertBefore($('time'), ust.lastElementChild);
  const sag = el(`<div id="f5-sag">
    <button id="f5-don" type="button" title="Üsse dön (H)" aria-label="Üsse dön">${ikon(IKON.us)}</button>
    <button data-act="guide" title="Rehber" aria-label="Rehber">${ikon(IKON.soru)}</button>
    <button id="f5-menu-ac" type="button" title="Ana menü" aria-label="Ana menü">${ikon(IKON.menu)}</button>
  </div>`);
  hud.append(ust, sag);

  // Alt orta: yapı kategorileri ve görevler. Alt sağ: ihtiyaç çubukları.
  const arac = el(`<nav id="f5-arac" aria-label="İnşaat ve görevler">
    ${KATEGORILER.map(([k, ad, d]) => `<button type="button" data-kat="${k}">${ikon(d)}<span>${ad}</span></button>`).join('')}
    <i></i>
    <button data-panel="tasks">${ikon(IKON.gorev)}<span>Görevler</span><b id="f5-is"></b></button>
    <button data-panel="mission">${ikon(IKON.basari)}<span>Başarı</span></button>
  </nav>`);
  const ihtiyac = el(`<div id="f5-ihtiyac">
    <button data-panel="life" aria-label="Yaşam ayrıntıları"></button>
    <button data-panel="energy" aria-label="Enerji ayrıntıları"></button>
  </div>`);
  tray.append(arac, ihtiyac);

  const seciliKat = () => document.querySelector('#cats .on')?.dataset.cat;
  arac.addEventListener('click', (e) => {
    const kat = e.target.closest('[data-kat]')?.dataset.kat;
    if (!kat) return;
    const acik = !$('build').hidden;
    if (acik && kat === seciliKat()) { document.querySelector('#build .close').click(); return; }
    if (!acik) document.querySelector('#tabs [data-panel="build"]').click();
    document.querySelector(`#cats [data-cat="${kat}"]`).click();
    $('list').scrollLeft = 0;
  });

  // Oyunun çizdiği sayıları yeni yerlerine yansıt.
  const yaz = (hedef, html) => { if (hedef.dataset.son !== html) { hedef.dataset.son = html; hedef.innerHTML = html; } };
  const cubuk = (g) => {
    const deger = g.querySelector('strong').textContent;
    return `<span class="${g.classList.contains('alert') ? 'az' : ''}"><small>${g.querySelector('span').textContent}</small>
      <i><b style="${g.querySelector('.bar b').getAttribute('style')}"></b></i><em>${deger}</em></span>`;
  };
  function yansit() {
    const [yasam, enerji] = ihtiyac.children;
    yaz(yasam, [...document.querySelectorAll('#life .gauge')].map(cubuk).join(''));
    yaz(enerji, [...document.querySelectorAll('#energy .gauge')].map(cubuk).join(''));
    const sayi = document.querySelectorAll('#mission p strong');
    yaz($('f5-gun'), `<small>Gün</small><b>${sayi[0]?.textContent ?? ''}</b>`);
    yaz($('f5-puan'), `<small>Başarı</small><b>${document.querySelector('#mission .gauge strong')?.textContent ?? ''}</b>`);
    const is = document.querySelector('#tabs [data-panel="tasks"].mark small')?.textContent.match(/\d+/)?.[0] ?? '';
    yaz($('f5-is'), is);
    const acik = !$('build').hidden;
    const kat = seciliKat();
    arac.querySelectorAll('[data-kat]').forEach((b) => {
      b.classList.toggle('on', acik && b.dataset.kat === kat);
      b.setAttribute('aria-expanded', acik && b.dataset.kat === kat);
    });
    hud.querySelectorAll('#f5-ust [data-panel], #f5-arac [data-panel], #f5-ihtiyac [data-panel]').forEach((b) => {
      b.classList.toggle('on', !$(b.dataset.panel).hidden);
    });
    const ad = KATEGORILER.find(([k]) => k === kat)?.[1];
    if (ad) document.querySelector('#build h2').textContent = ad;
  }
  let sirada = false;
  const izle = new MutationObserver(() => {
    if (sirada) return;
    sirada = true;
    queueMicrotask(() => { sirada = false; yansit(); });
  });
  for (const id of ['life', 'energy', 'mission', 'tabs', 'cats']) izle.observe($(id), { childList: true });
  for (const id of ['build', 'tasks', 'life', 'energy', 'mission', 'clock', 'person']) izle.observe($(id), { attributes: true, attributeFilter: ['hidden'] });
  yansit();

  // Paneller tepsinin gerçek yüksekliğinin üstünde açılsın.
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--tray', `${tray.offsetHeight}px`);
  }).observe(tray);

  // Katalog yatay: tekerlek yana kaydırır, yapı ipucu kartın üstünde açılır.
  const liste = $('list');
  liste.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    e.preventDefault();
    liste.scrollLeft += e.deltaY;
  }, { passive: false });
  const ipucu = (e) => {
    const kart = e.target.closest?.('[data-tip]');
    const tip = $('tip');
    if (!kart || tip.hidden) return;
    const r = kart.getBoundingClientRect();
    const t = tip.getBoundingClientRect();
    tip.style.left = `${Math.max(8, Math.min(innerWidth - t.width - 8, r.left + r.width / 2 - t.width / 2))}px`;
    tip.style.top = `${Math.max(8, $('build').getBoundingClientRect().top - t.height - 8)}px`;
  };
  for (const id of ['list', 'advice']) for (const olay of ['pointermove', 'focusin']) $(id).addEventListener(olay, ipucu);

  // Telefonda yapı seçilince katalog haritayı kapatmasın.
  $('build').addEventListener('click', (e) => {
    const d = e.target.closest('[data-build]');
    if (!d || d.disabled || !matchMedia('(max-width: 700px), (max-height: 480px)').matches) return;
    setTimeout(() => { if (!$('preview').hidden) document.querySelector('#build .close').click(); });
  });

  usseDon({ scene, camera, controls });
}

function usseDon({ scene, camera, controls }) {
  const ilk = { yer: camera.position.clone(), hedef: controls.target.clone() };
  let kayma = 0;
  function git(yer, hedef) {
    cancelAnimationFrame(kayma);
    const [y0, h0, t0] = [camera.position.clone(), controls.target.clone(), performance.now()];
    const adim = (t) => {
      const k = Math.max(0, Math.min(1, (t - t0) / (AZ_HAREKET ? 1 : 700)));
      const e = k * k * (3 - 2 * k);
      camera.position.lerpVectors(y0, yer, e);
      controls.target.lerpVectors(h0, hedef, e);
      if (k < 1) kayma = requestAnimationFrame(adim);
    };
    kayma = requestAnimationFrame(adim);
  }
  function don() {
    const yerler = [];
    scene.traverse((o) => { if (o.userData.uid !== undefined) yerler.push(o.position); });
    const hedef = ilk.hedef.clone();
    if (yerler.length) {
      const orta = (x) => {
        const d = yerler.map((p) => p[x]);
        return (Math.min(...d) + Math.max(...d)) / 2;
      };
      hedef.set(orta('x'), 0, orta('z'));
    }
    git(ilk.yer.clone().sub(ilk.hedef).add(hedef), hedef);
  }
  controls.addEventListener('start', () => cancelAnimationFrame(kayma));
  $('f5-don').addEventListener('click', don);
  window.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() !== 'h' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.querySelector('dialog[open]') || e.target.closest?.('input')) return;
    don();
  });
}

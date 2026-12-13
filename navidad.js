/* Decoración navideña de Kosmeto. Se muestra sola del 1 de diciembre al 6 de enero. */

// Promociones de temporada. Mientras la lista esté vacía, la sección no aparece.
// antes: opcional (precio tachado). hasta: último día de vigencia (AAAA-MM-DD); al pasar, la promo se oculta sola.
// Ejemplo: { titulo: 'Nombre de la promo', antes: '$00', ahora: '$00', desc: 'Qué incluye.', hasta: '2026-12-31' },
const PROMOS = [
];

(() => {
  const hoy = new Date();
  const mes = hoy.getMonth() + 1;
  const esTemporada = mes === 12 || (mes === 1 && hoy.getDate() <= 6);
  if (!esTemporada) return;

  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ESFERAS = [['#F3DC9B', '#C5A059', '#8A6A2E'], ['#C9536A', '#8E1B2E', '#4F0C18'], ['#FFFFFF', '#EFE6D3', '#BDAE8E']];

  const estilos = document.createElement('style');
  estilos.textContent = `
    .nv-guirnalda { position: absolute; left: 0; width: 100%; height: 64px; pointer-events: none; transition: opacity .4s ease; }
    .nv-guirnalda canvas { display: block; width: 100%; height: 100%; }
    .nv-luz { position: absolute; width: 5px; height: 5px; margin: -2.5px; border-radius: 50%; background: #FFF3C4; box-shadow: 0 0 6px 2px rgba(255, 205, 96, .85); animation: nvLuz 2.6s ease-in-out infinite; }
    @keyframes nvLuz { 50% { opacity: .25; } }
    #header .nv-guirnalda { top: calc(100% - 10px); }
    #header.scrolled .nv-guirnalda { opacity: 0; }
    #inicio > .nv-contenido { padding-top: 10rem; }
    #nv-nieve { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 30; pointer-events: none; }
    .nv-colgante { position: absolute; top: 80px; display: none; flex-direction: column; align-items: center; transform-origin: top center; animation: nvVaiven 5s ease-in-out infinite alternate; pointer-events: none; }
    .nv-colgante i { width: 1px; background: linear-gradient(#A8843F, #E6CF8B); }
    @keyframes nvVaiven { from { transform: rotate(-2.2deg); } to { transform: rotate(2.2deg); } }
    @media (min-width: 1024px) { .nv-colgante { display: flex; } }
    @media (prefers-reduced-motion: reduce) { .nv-luz, .nv-colgante { animation: none; } }`;
  document.head.append(estilos);

  // Guirnalda de pino con esferas y luces, dibujada al ancho de su contenedor
  const dibujarGuirnalda = (caja) => {
    const ancho = caja.clientWidth, alto = 64;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const lienzo = document.createElement('canvas');
    lienzo.width = ancho * dpr; lienzo.height = alto * dpr;
    const c = lienzo.getContext('2d');
    c.scale(dpr, dpr);
    caja.replaceChildren(lienzo);

    let semilla = 7;
    const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
    const tramos = Math.max(2, Math.round(ancho / 230));
    const largo = ancho / tramos;
    const curva = (x) => { const t = (x % largo) / largo; return 12 + 4 * 20 * t * (1 - t); };

    c.lineCap = 'round';
    for (let x = -6; x < ancho + 6; x += 1.1) {
      const y = curva(Math.max(0, x)), a = azar() * Math.PI * 2, l = 5 + azar() * 7;
      c.strokeStyle = ['#1F4D3A', '#2F6B4F', '#3F8062', '#173B2C'][Math.floor(azar() * 4)];
      c.lineWidth = .9 + azar() * .6;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l * .75); c.stroke();
    }
    const esfera = (x, y, r, [claro, medio, oscuro]) => {
      const g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
      g.addColorStop(0, claro); g.addColorStop(.55, medio); g.addColorStop(1, oscuro);
      c.fillStyle = '#A8843F'; c.fillRect(x - 1.5, y - r - 2.5, 3, 3.5);
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    };
    for (let i = 0; i < tramos; i++) {
      [.22, .5, .78].forEach((t, j) => {
        const x = (i + t) * largo;
        esfera(x, curva(x) + (j === 1 ? 13 : 9), j === 1 ? 8 : 6, ESFERAS[(i + j) % 3]);
      });
      [.08, .36, .64, .92].forEach((t, j) => {
        const x = (i + t) * largo, luz = document.createElement('span');
        luz.className = 'nv-luz';
        luz.style.cssText = `left:${x}px;top:${curva(x) + 3}px;animation-delay:${-(i * .7 + j * .65)}s`;
        caja.append(luz);
      });
    }
  };
  const guirnaldas = [];
  const ponerGuirnalda = (padre, estilo = '') => {
    const caja = document.createElement('div');
    caja.className = 'nv-guirnalda';
    caja.setAttribute('aria-hidden', 'true');
    caja.style.cssText = estilo;
    padre.append(caja);
    guirnaldas.push({ caja, ancho: 0 });
  };
  const redibujar = () => guirnaldas.forEach((g) => {
    if (g.caja.clientWidth === g.ancho) return;
    g.ancho = g.caja.clientWidth;
    dibujarGuirnalda(g.caja);
  });

  ponerGuirnalda(document.getElementById('header'));
  const pie = document.querySelector('footer');
  pie.classList.add('relative');
  pie.style.paddingTop = '6.5rem';
  ponerGuirnalda(pie, 'top:-8px');
  redibujar();
  window.addEventListener('resize', redibujar);

  // Portada: saludo y esferas colgantes (solo en pantallas grandes)
  const portada = document.getElementById('inicio');
  const contenido = portada.lastElementChild;
  contenido.classList.add('nv-contenido');
  contenido.querySelector('p').insertAdjacentHTML('beforebegin',
    '<p class="mb-3 font-serif text-3xl italic text-[#8E1B2E]">Felices fiestas</p>');
  [[7, 150, 46, 0], [14, 250, 60, 1], [21, 110, 38, 2]].forEach(([derecha, hilo, d, color], i) => {
    const [claro, medio, oscuro] = ESFERAS[color];
    contenido.insertAdjacentHTML('beforebegin', `
      <div class="nv-colgante" aria-hidden="true" style="right:${derecha}%;animation-delay:${-i * 1.7}s">
        <i style="height:${hilo}px"></i>
        <span style="width:9px;height:7px;background:#A8843F;border-radius:2px 2px 0 0"></span>
        <span style="width:${d}px;height:${d}px;border-radius:50%;background:radial-gradient(circle at 33% 28%, ${claro}, ${medio} 55%, ${oscuro});box-shadow:0 14px 24px -10px rgba(43,38,32,.45)"></span>
      </div>`);
  });

  pie.querySelector('.h-px').insertAdjacentHTML('beforebegin',
    '<p class="font-serif text-2xl italic text-gold-light">Te deseamos una feliz Navidad y un próspero Año Nuevo</p>');

  // Promociones vigentes, antes de los tratamientos
  const vigentes = PROMOS.filter((p) => !p.hasta || hoy <= new Date(`${p.hasta}T23:59:59`));
  if (vigentes.length) {
    const fecha = (f) => new Date(`${f}T12:00:00`).toLocaleDateString('es-EC', { day: 'numeric', month: 'long' });
    document.getElementById('tratamientos').insertAdjacentHTML('beforebegin', `
      <section id="promociones" class="bg-[#FBF6EC] py-20 lg:py-28">
        <div class="mx-auto max-w-7xl px-5 lg:px-8">
          <div class="mx-auto max-w-2xl text-center">
            <p class="divider text-xs font-semibold uppercase tracking-[0.4em]">Navidad</p>
            <h2 class="mt-5 font-serif text-4xl font-medium text-ink sm:text-5xl">Promociones de temporada</h2>
          </div>
          <div class="mt-12 flex flex-wrap justify-center gap-6">
            ${vigentes.map((p) => `
              <article class="card flex w-full flex-col rounded-3xl border border-gold/40 bg-white p-8 shadow-soft sm:w-[22rem]">
                <h3 class="font-serif text-2xl font-medium leading-snug text-ink">${p.titulo}</h3>
                <p class="mt-4 flex-1 text-sm leading-relaxed text-ink/65">${p.desc}</p>
                <p class="mt-6 font-serif text-4xl text-[#8E1B2E]">${p.antes ? `<s class="mr-2 text-2xl text-ink/40">${p.antes}</s>` : ''}${p.ahora}<span class="font-sans text-sm text-ink/50"> USD</span></p>
                ${p.hasta ? `<p class="mt-1 text-[11px] uppercase tracking-widest text-ink/50">Válido hasta el ${fecha(p.hasta)}</p>` : ''}
                <a href="${waLink(`Hola Kosmeto, me interesa la promoción de Navidad: ${p.titulo}.`)}" target="_blank" rel="noopener" class="btn-gold mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  <svg class="h-4 w-4"><use href="#i-whatsapp"/></svg> Quiero esta promo
                </a>
              </article>`).join('')}
          </div>
        </div>
      </section>`);
  }

  // Nieve dorada
  if (sinMovimiento) return;
  const nieve = document.createElement('canvas');
  nieve.id = 'nv-nieve';
  nieve.setAttribute('aria-hidden', 'true');
  document.body.append(nieve);
  const n = nieve.getContext('2d');
  let w, h, copos = [];
  const medir = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    nieve.width = w * dpr; nieve.height = h * dpr;
    n.setTransform(dpr, 0, 0, dpr, 0, 0);
    const total = w < 768 ? 14 : 32;
    if (copos.length !== total) copos = Array.from({ length: total }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: 3.5 + Math.random() * 3.5,
      v: 14 + Math.random() * 22, f: Math.random() * 6.28, a: .25 + Math.random() * .3,
    }));
  };
  medir();
  window.addEventListener('resize', medir);
  let antes = 0;
  const caer = (t) => {
    const dt = Math.min((t - antes) / 1000, .05); antes = t;
    n.clearRect(0, 0, w, h);
    n.strokeStyle = '#C5A059';
    n.lineWidth = 1;
    copos.forEach((p) => {
      p.y += p.v * dt; p.f += dt * .6;
      if (p.y > h + 8) { p.y = -8; p.x = Math.random() * w; }
      const x = p.x + Math.sin(p.f) * 14;
      n.globalAlpha = p.a;
      n.beginPath();
      for (let k = 0; k < 3; k++) {
        const g = p.f * .5 + k * Math.PI / 3, dx = Math.cos(g) * p.r, dy = Math.sin(g) * p.r;
        n.moveTo(x - dx, p.y - dy); n.lineTo(x + dx, p.y + dy);
      }
      n.stroke();
    });
    requestAnimationFrame(caer);
  };
  requestAnimationFrame(caer);
})();

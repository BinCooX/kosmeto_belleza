/* Decoración navideña de Kosmeto. Se muestra sola del 1 de diciembre al 6 de enero. */

// Promociones de temporada, en el orden en que aparecen. Con la lista vacía, el recuadro no se muestra.
// hasta: opcional, último día de vigencia (AAAA-MM-DD); al pasar, la promo se oculta sola.
const PROMOS = [
  { nombre: 'Hollywood Glow', incluye: 'Hollywood Peeling + Hidratación facial', precio: '$45', img: 'hollywood-glow', desc: 'Piel luminosa, poros más refinados y efecto glow.' },
  { nombre: 'Diamond Glow', incluye: 'Dermaplaning + Hidratación facial', precio: '$35', img: 'diamond-glow', desc: 'Piel suave, uniforme y radiante.' },
  { nombre: 'Christmas Glow', incluye: 'Limpieza facial profunda + Mascarilla revitalizante', precio: '$30', img: 'christmas-glow', desc: 'Piel fresca, purificada y revitalizada.' },
  { nombre: 'Luxury Glow', incluye: 'Skinbooster + Limpieza facial', precio: '$50', img: 'luxury-glow', desc: 'Hidratación profunda, mayor elasticidad y luminosidad.' },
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
    .nv-guirnalda { position: absolute; left: 0; width: 100%; height: 64px; overflow: hidden; pointer-events: none; transition: opacity .4s ease; }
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
    .nv-marco { position: relative; border-radius: 2rem; border: 2px solid #C5A059; background: radial-gradient(120% 70% at 50% 0%, #7A1830 0%, #54101F 48%, #38091A 100%); box-shadow: 0 40px 80px -36px rgba(84,16,31,.7); }
    .nv-marco::before { content: ''; position: absolute; inset: 12px; border: 1px solid rgba(230,207,139,.4); border-radius: 1.5rem; pointer-events: none; }
    .nv-marco > .nv-guirnalda { top: -16px; left: -1.5%; width: 103%; }
    .nv-foco { position: absolute; width: 10px; height: 10px; margin: -5px; border-radius: 50%; background: #FFF0BF; box-shadow: 0 0 10px 3px rgba(255,200,90,.9), 0 0 24px 8px rgba(255,190,80,.35); animation: nvLuz 2.4s ease-in-out infinite; pointer-events: none; }
    .nv-lazo { position: absolute; top: -34px; left: 50%; width: 132px; margin-left: -66px; filter: drop-shadow(0 8px 8px rgba(43,38,32,.35)); pointer-events: none; }
    .nv-oro { background: linear-gradient(180deg, #FFF1C9, #E6CF8B 45%, #C5A059); -webkit-background-clip: text; background-clip: text; color: transparent; }
    .nv-foto { overflow: hidden; border-radius: 50%; border: 3px solid #D9B869; }
    .nv-foto img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.07); }
    @media (prefers-reduced-motion: reduce) { .nv-luz, .nv-foco, .nv-colgante { animation: none; } }`;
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
  const alCambiarAncho = new ResizeObserver(redibujar);
  guirnaldas.forEach((g) => alCambiarAncho.observe(g.caja));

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

  // Promociones vigentes: recuadro iluminado antes de los tratamientos
  const vigentes = PROMOS.filter((p) => !p.hasta || hoy <= new Date(`${p.hasta}T23:59:59`));
  if (vigentes.length) {
    const fecha = (f) => new Date(`${f}T12:00:00`).toLocaleDateString('es-EC', { day: 'numeric', month: 'long' });
    document.getElementById('tratamientos').insertAdjacentHTML('beforebegin', `
      <section id="promociones" class="bg-cream px-4 pb-16 pt-20 sm:px-6 lg:pb-20 lg:pt-28">
        <div class="nv-marco mx-auto max-w-6xl px-4 pb-12 min-[360px]:px-6 pt-20 sm:px-10 lg:px-14 lg:pb-16 lg:pt-24">
          <svg class="nv-lazo" viewBox="0 0 132 110" aria-hidden="true">
            <defs><linearGradient id="nvOro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1C9"/><stop offset=".45" stop-color="#D4AF37"/><stop offset="1" stop-color="#94702C"/></linearGradient></defs>
            <g fill="url(#nvOro)" stroke="#8A6A2E" stroke-width=".8" stroke-linejoin="round">
              <path d="M62 42 C52 62 42 78 26 100 L42 97 L50 108 C60 84 66 64 69 46 Z"/>
              <path d="M70 42 C80 62 90 78 106 100 L90 97 L82 108 C72 84 66 64 63 46 Z"/>
              <path d="M64 38 C46 8 14 2 6 16 C0 30 10 58 24 58 C40 58 54 48 64 42 Z"/>
              <path d="M68 38 C86 8 118 2 126 16 C132 30 122 58 108 58 C92 58 78 48 68 42 Z"/>
              <rect x="55" y="29" width="22" height="23" rx="7"/>
            </g>
            <g fill="none" stroke="#8A6A2E" stroke-opacity=".55" stroke-linecap="round"><path d="M56 38 C42 26 28 22 18 26M56 43 C44 42 34 44 26 50M76 38 C90 26 104 22 114 26M76 43 C88 42 98 44 106 50"/></g>
          </svg>
          <div class="relative text-center">
            <p class="font-serif text-xl italic leading-snug text-[#F6E7CF] sm:text-2xl">Esta Navidad, regálate belleza, bienestar y confianza</p>
            <h2 class="mt-4 font-serif text-5xl font-semibold leading-none sm:text-6xl lg:text-7xl"><span class="nv-oro">Christmas Glow</span>
              <span class="mt-3 block font-sans text-sm font-medium uppercase tracking-[0.5em] text-gold-light sm:text-base">Collection</span></h2>
          </div>
          <div class="relative mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[19rem_1fr] lg:gap-10">
            <img src="img/navidad/portada.jpg" alt="Mujer con piel luminosa junto a un regalo de Navidad" class="h-72 w-full rounded-3xl border border-gold/60 object-cover object-[50%_18%] sm:h-[32rem] sm:object-[50%_6%] lg:h-0 lg:min-h-full lg:object-[50%_60%]" loading="lazy" />
            <ul class="space-y-4">
              ${vigentes.map((p) => `
                <li class="grid grid-cols-[4.5rem_1fr] items-center gap-x-3 min-[360px]:grid-cols-[5.5rem_1fr] min-[360px]:gap-x-4 gap-y-4 rounded-3xl border border-gold/50 bg-[#FFFAF1] p-4 sm:grid-cols-[6.5rem_1fr_auto] sm:gap-x-6 sm:p-5">
                  <div class="nv-foto h-[4.5rem] w-[4.5rem] min-[360px]:h-[5.5rem] min-[360px]:w-[5.5rem] sm:h-[6.5rem] sm:w-[6.5rem]"><img src="img/navidad/${p.img}.jpg" alt="" loading="lazy" /></div>
                  <div>
                    <h3 class="font-serif text-xl font-semibold uppercase min-[360px]:text-2xl leading-none tracking-wide text-[#6B1226]">${p.nombre}</h3>
                    <p class="mt-2 text-sm font-semibold leading-snug text-ink">${p.incluye}</p>
                    <p class="mt-1 text-sm leading-snug text-ink/70">${p.desc}</p>
                    ${p.hasta ? `<p class="mt-1 text-xs text-ink/60">Válido hasta el ${fecha(p.hasta)}</p>` : ''}
                  </div>
                  <div class="col-span-2 flex items-center justify-between gap-4 sm:col-span-1 sm:flex-col sm:items-stretch sm:gap-3">
                    <p class="rounded-full border-2 border-[#D9B869] bg-[#6B1226] px-5 py-1 text-center font-serif text-3xl font-semibold text-white" aria-label="${p.precio} dólares">${p.precio}</p>
                    <a href="${waLink(`Hola Kosmeto, me interesa la promoción de Navidad ${p.nombre} (${p.incluye}) de ${p.precio}.`)}" target="_blank" rel="noopener" aria-label="Agendar ${p.nombre} por WhatsApp" class="btn-gold inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                      <svg class="h-4 w-4"><use href="#i-whatsapp"/></svg> Agendar
                    </a>
                  </div>
                </li>`).join('')}
            </ul>
          </div>
        </div>
      </section>`);

    const marco = document.querySelector('.nv-marco');
    ponerGuirnalda(marco);
    alCambiarAncho.observe(guirnaldas[guirnaldas.length - 1].caja);
    marco.append(marco.querySelector('.nv-lazo'));

    // Focos encendidos a lo largo de los lados y la base del recuadro
    const focos = document.createElement('div');
    focos.setAttribute('aria-hidden', 'true');
    marco.append(focos);
    const ponerFocos = () => {
      const w = marco.offsetWidth, h = marco.offsetHeight, curva = 34, puntos = [];
      const repartir = (largo, punto) => {
        const total = Math.round(largo / 58);
        for (let i = 0; i <= total; i++) puntos.push(punto(largo * i / total));
      };
      const alto = h - 90 - curva;
      repartir(alto, (d) => [-1, 90 + d]);
      repartir(w - curva * 2, (d) => [curva + d, h - 3]);
      repartir(alto, (d) => [w - 3, 90 + d]);
      focos.innerHTML = puntos.map(([x, y], i) => `<span class="nv-foco" style="left:${x}px;top:${y}px;animation-delay:${-(i % 3) * .8}s"></span>`).join('');
    };
    new ResizeObserver(ponerFocos).observe(marco);

    // Accesos a las promociones desde la portada y el menú del celular
    contenido.querySelector('p').insertAdjacentHTML('beforeend',
      ' <a href="#promociones" class="block w-fit border-b sm:ml-2 sm:inline-block border-[#8E1B2E]/40 py-1 align-middle font-sans text-xs font-semibold not-italic tracking-wide transition hover:border-[#8E1B2E]">Ver promociones de Navidad</a>');
    const enlace = document.querySelector('#mobileMenu a[href="#tratamientos"]').parentElement.cloneNode(true);
    enlace.firstElementChild.href = '#promociones';
    enlace.firstElementChild.textContent = 'Promociones de Navidad';
    enlace.firstElementChild.classList.add('text-[#8E1B2E]');
    enlace.firstElementChild.addEventListener('click', () => toggleMenu(false));
    document.querySelector('#mobileMenu li').after(enlace);
  }
  redibujar();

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

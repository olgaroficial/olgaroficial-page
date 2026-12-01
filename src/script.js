/* ============================================================
   OLGAR IMPORTS — script.js
   Usado nas duas páginas (index.html e camisas.html).
   As camisas ficam cadastradas em camisas.js.
   ============================================================ */

/* ── LOGOS ── */
const LOGO_NAV_CLARA    = 'img/site/logo_colorido.png';
const LOGO_NAV_ESCURA   = 'img/site/logo_branca.png';
const LOGO_SOBRE_FOOTER = 'img/site/logo_preta.png';

/* ── EMAILJS ── */
const EMAILJS_SERVICE  = 'service_ahah9dk';
const EMAILJS_TEMPLATE = 'template_3s1da5l';
const EMAILJS_KEY      = 'aSf1AcDjvfLJ7pE63';

/* ============================================================
   TEMA — inicializa antes do DOM para evitar flash
   ============================================================ */
(function initTema() {
  const salvo = localStorage.getItem('olgar-tema');
  const prefEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.setAttribute('data-theme', salvo || (prefEscuro ? 'dark' : 'light'));
})();

/* ============================================================
   MODAL — TABELA DE MEDIDAS (carrossel manual)
   Setas, bolinhas, teclado (← →) e arrastar com o dedo.
   Para adicionar outra tabela: basta incluir mais uma <img data-titulo="...">
   dentro de #medidasTrack no HTML.
   ============================================================ */
let medidasAtual = 0;

function medidasImgs() {
  return document.querySelectorAll('#medidasTrack img');
}

function atualizarMedidas() {
  const track  = document.getElementById('medidasTrack');
  const titulo = document.getElementById('medidasTitulo');
  const imgs   = medidasImgs();
  if (!track || !imgs.length) return;

  track.style.transform = `translateX(-${medidasAtual * 100}%)`;
  if (titulo) titulo.textContent = 'Medidas — ' + (imgs[medidasAtual].dataset.titulo || '');

  document.querySelectorAll('#medidasDots .medidas-dot').forEach((d, i) => {
    d.classList.toggle('ativo', i === medidasAtual);
  });
}

window.irParaMedida = function(i) {
  const total = medidasImgs().length;
  if (!total) return;
  medidasAtual = (i + total) % total;   /* volta ao início/fim */
  atualizarMedidas();
};

window.moverMedidas = function(dir) {
  window.irParaMedida(medidasAtual + dir);
};

window.abrirMedidas = function() {
  document.getElementById('medidasModal')?.classList.add('aberto');
  document.body.style.overflow = 'hidden';
  window.irParaMedida(0);               /* sempre abre na primeira tabela */
};

window.fecharMedidas = function() {
  document.getElementById('medidasModal')?.classList.remove('aberto');
  document.body.style.overflow = '';
};

document.addEventListener('keydown', (e) => {
  const aberto = document.getElementById('medidasModal')?.classList.contains('aberto');
  if (!aberto) return;
  if (e.key === 'Escape')     window.fecharMedidas();
  if (e.key === 'ArrowLeft')  window.moverMedidas(-1);
  if (e.key === 'ArrowRight') window.moverMedidas(1);
});

document.addEventListener('DOMContentLoaded', () => {
  /* Bolinhas */
  const dotsEl = document.getElementById('medidasDots');
  if (dotsEl) {
    medidasImgs().forEach((img, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'medidas-dot' + (i === 0 ? ' ativo' : '');
      dot.setAttribute('aria-label', 'Ver tabela ' + (img.dataset.titulo || (i + 1)));
      dot.addEventListener('click', () => window.irParaMedida(i));
      dotsEl.appendChild(dot);
    });
  }

  /* Arrastar com o dedo (celular) */
  const viewport = document.getElementById('medidasViewport');
  let inicioX = null;
  viewport?.addEventListener('touchstart', (e) => { inicioX = e.touches[0].clientX; }, { passive: true });
  viewport?.addEventListener('touchend', (e) => {
    if (inicioX === null) return;
    const dx = e.changedTouches[0].clientX - inicioX;
    inicioX = null;
    if (Math.abs(dx) > 40) window.moverMedidas(dx < 0 ? 1 : -1);
  });

  atualizarMedidas();
});

/* ============================================================
   DOM PRONTO
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ── Logos e tema ── */
  const btnTema    = document.getElementById('btn-tema');
  const logoNav    = document.getElementById('logo-nav');
  const logoSobre  = document.getElementById('logo-sobre');
  const logoFooter = document.querySelector('.footer-logo-img');

  if (logoSobre)  logoSobre.src  = LOGO_SOBRE_FOOTER;
  if (logoFooter) logoFooter.src = LOGO_SOBRE_FOOTER;

  function aplicarLogoNav() {
    const tema = document.documentElement.getAttribute('data-theme');
    if (logoNav) logoNav.src = tema === 'dark' ? LOGO_NAV_ESCURA : LOGO_NAV_CLARA;
    if (btnTema) btnTema.textContent = tema === 'dark' ? '☀️' : '🌙';
  }

  if (btnTema) {
    btnTema.addEventListener('click', () => {
      const novo = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', novo);
      localStorage.setItem('olgar-tema', novo);
      aplicarLogoNav();
    });
  }
  aplicarLogoNav();

  /* ── Asterisco em campos obrigatórios ── */
  document.querySelectorAll('input[required], select[required], textarea[required]').forEach(campo => {
    const label = document.querySelector(`label[for="${campo.id}"]`);
    if (label && !label.querySelector('.obrigatorio')) {
      const ast = document.createElement('span');
      ast.className = 'obrigatorio';
      ast.textContent = ' *';
      ast.style.cssText = 'color:#e74c3c;font-weight:700;';
      label.appendChild(ast);
    }
  });

  /* ── EmailJS (só existe na página inicial) ── */
  const form = document.querySelector('.contato-form');
  if (form && typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_KEY);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const orig = btn.textContent;
      const params = {
        nome:      document.getElementById('nome').value.trim(),
        telefone:  document.getElementById('tel').value.trim(),
        email:     document.getElementById('email').value.trim(),
        interesse: document.getElementById('interesse').value,
        mensagem:  document.getElementById('msg').value.trim(),
      };
      btn.textContent = '⏳ Enviando...';
      btn.style.background = '#555';
      btn.disabled = true;
      emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, params)
        .then(() => {
          btn.textContent = '✅ Mensagem enviada!';
          btn.style.background = '#1a8a4a';
          form.reset();
          setTimeout(() => { btn.textContent = orig; btn.style.background = ''; btn.disabled = false; }, 4000);
        })
        .catch(() => {
          btn.textContent = '❌ Erro ao enviar. Tente novamente.';
          btn.style.background = '#c0392b';
          setTimeout(() => { btn.textContent = orig; btn.style.background = ''; btn.disabled = false; }, 4000);
        });
    });
  }

  /* ── Navbar sombra ao rolar ── */
  const navEl = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    navEl?.classList.toggle('nav-scrolled', window.scrollY > 60);
  });

  /* ============================================================
     CARROSSEL DA PÁGINA INICIAL
     Mostra as camisas marcadas com  carrossel:true  no camisas.js.
     Sem destaque: todas aparecem do mesmo jeito, passando sozinhas.
     ============================================================ */
  const track = document.getElementById('carrosselTrack');
  if (track && typeof TODAS_CAMISAS !== 'undefined') {
    TODAS_CAMISAS.filter(c => c.carrossel).forEach(c => {
      const slide = document.createElement('a');
      slide.className = 'carrossel-slide';
      slide.href = 'camisas.html';
      slide.innerHTML = `
        <div class="slide-img"><img src="${c.img}" alt="${c.bandeira} ${c.nome}" loading="lazy"></div>
        <div class="slide-nome">${c.bandeira} ${c.nome}</div>
      `;
      track.appendChild(slide);
    });

    const passo = () => {
      const s = track.querySelector('.carrossel-slide');
      return s ? s.offsetWidth + 16 : 300;   /* 16 = gap do CSS */
    };
    const proximo = () => {
      const fim = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      if (fim) track.scrollTo({ left: 0, behavior: 'smooth' });
      else track.scrollBy({ left: passo(), behavior: 'smooth' });
    };
    const anterior = () => {
      if (track.scrollLeft <= 4) track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
      else track.scrollBy({ left: -passo(), behavior: 'smooth' });
    };

    document.getElementById('carrosselDir')?.addEventListener('click', proximo);
    document.getElementById('carrosselEsq')?.addEventListener('click', anterior);

    /* Passa sozinho a cada 3,5s; pausa com mouse/dedo em cima */
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = null;
    const iniciar = () => { if (!reduzir && !timer) timer = setInterval(proximo, 3500); };
    const parar   = () => { clearInterval(timer); timer = null; };
    track.addEventListener('mouseenter', parar);
    track.addEventListener('mouseleave', iniciar);
    track.addEventListener('touchstart', parar, { passive: true });
    track.addEventListener('touchend', () => setTimeout(iniciar, 4000), { passive: true });
    iniciar();
  }

  /* ============================================================
     PÁGINA DO CATÁLOGO (camisas.html)
     Gera os cards a partir do camisas.js + filtros + busca.
     ============================================================ */
  const grid = document.getElementById('produtosGrid');
  if (grid && typeof TODAS_CAMISAS !== 'undefined') {
    const contador = document.getElementById('catalogoContador');
    const vazio    = document.getElementById('catalogoVazio');
    const busca    = document.getElementById('buscaCamisa');
    let filtroAtual = 'Todos';

    TODAS_CAMISAS.forEach(c => {
      const card = document.createElement('div');
      card.className = 'produto-card';
      card.dataset.categoria = c.cat;
      card.dataset.busca = (c.nome + ' ' + c.cat).toLowerCase();
      card.innerHTML = `
        <div class="produto-img">
          <img src="${c.img}" alt="${c.bandeira} ${c.nome}" loading="lazy">
        </div>
        <div class="produto-info">
          <div class="produto-cat">${c.cat}</div>
          <h3 class="produto-nome">${c.bandeira} ${c.nome}</h3>
          <div class="produto-footer">
            <div class="produto-footer-topo">
              <div class="produto-preco">${c.preco}</div>
              <button type="button" class="btn-medidas" onclick="abrirMedidas()">📏 Tabela de medidas</button>
            </div>
            <div class="tamanhos">
              <div class="tam">P</div><div class="tam">M</div><div class="tam">G</div><div class="tam">GG</div><div class="tam">2XL</div><div class="tam">3XL</div>
            </div>
            <a class="btn-primario btn-encomendar" href="${linkWhatsapp((c.bandeira + ' ' + c.nome).trim())}" target="_blank" rel="noopener">Encomendar no WhatsApp</a>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    function aplicarFiltros() {
      const termo = (busca?.value || '').trim().toLowerCase();
      let visiveis = 0;
      grid.querySelectorAll('.produto-card').forEach(card => {
        const okCat   = filtroAtual === 'Todos' || card.dataset.categoria === filtroAtual;
        const okBusca = !termo || card.dataset.busca.includes(termo);
        const mostra  = okCat && okBusca;
        card.style.display = mostra ? '' : 'none';
        if (mostra) visiveis++;
      });
      if (contador) contador.textContent = visiveis + (visiveis === 1 ? ' camisa' : ' camisas');
      if (vazio) vazio.hidden = visiveis !== 0;
    }

    document.querySelectorAll('.filtro-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('ativo'));
        btn.classList.add('ativo');
        filtroAtual = btn.textContent.trim();
        aplicarFiltros();
      });
    });
    busca?.addEventListener('input', aplicarFiltros);
    aplicarFiltros();
  }
});

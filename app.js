const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const FONE = '5519994893504', calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, filme = $('#filme'), vivo = () => filme.classList.contains('viva'), raiz = $('#mundo').style;
let cena3d = null, cena = 0;

// Pedido ao vivo: celular, cozinha e caixa usam os mesmos dados.
const pratos = [['Coxinha', 9, 'prato-coxinha'], ['Pizza', 48, 'prato-pizza'], ['Crepe', 22, 'prato-crepe'], ['Espeto', 18, 'prato-espeto']];
let total = 1284, visto = total, qtd = 31, mexeu = false, viu = false;
let fila = [{ m: 'Mesa 3', p: '2 pizzas', o: 'Sem cebola', t: 312 }, { m: 'Delivery', p: '6 coxinhas', o: 'Enviar guardanapos', t: 95 }, { m: 'Mesa 11', p: '4 espetos', o: 'Ao ponto', t: 61 }, { m: 'Retirada', p: '3 crepes', o: 'Paga no Pix', t: 22 }];
const status = (t, p) => { $('#status').textContent = t; $('#barra').style.setProperty('--p', p + '%'); }, tempo = t => `${String(t / 60 | 0).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
$('#menu').innerHTML = pratos.map(([n, v, f], i) => `<button class="item" data-i="${i}" aria-label="Pedir ${n} R$ ${v}"><img src="img/${f}.webp" alt="" width="72" height="72"><span><b>${n}</b> R$ ${v}</span><i aria-hidden="true">+</i></button>`).join('');
function pintar() {
  $('#fila').innerHTML = fila.map((p, i) => `<article class="ped${p.seu ? ' seu' : ''}"><div><span>${p.m}</span><time>${tempo(p.t)}</time></div><p>${p.p}</p><small>${p.o}</small><button data-pronto="${i}" aria-label="Marcar pronto: ${p.m}, ${p.p}">Marcar pronto</button></article>`).join('');
  $('#n').textContent = fila.length ? `${fila.length} ${fila.length > 1 ? 'pedidos' : 'pedido'} na fila` : 'Fila vazia';
}
async function pedir(i) {
  const [n, v] = pratos[i], nome = '1 ' + n.toLowerCase(); status(`${n}: pedido enviado`, 35);
  // A comanda sai do celular e atravessa a profundidade até a cozinha.
  if (!calmo) {
    const c = document.createElement('div'), r = $(`[data-i="${i}"]`), x = $('.fone').offsetLeft + 90, y = $('.fone').offsetTop + r.offsetTop + 20, cz = $('.coz'); c.className = 'voa'; c.textContent = nome; $('#mundo').append(c);
    await c.animate([{ transform: `translate3d(${x}px,${y}px,215px) scale(.7)` }, { transform: `translate3d(${(x + cz.offsetLeft) / 2 + 60}px,-190px,430px) scale(1.25)`, offset: .45 }, { transform: `translate3d(${cz.offsetLeft + 60}px,${cz.offsetTop + 120}px,12px) scale(1)` }], { duration: 950, easing: 'cubic-bezier(.4,0,.2,1)' }).finished; c.remove();
  }
  fila = [{ m: 'Mesa 7', p: nome, o: 'Seu pedido', t: 0, seu: true }, ...fila].slice(0, 6); total += v; qtd++; $('#qt').textContent = qtd + ' pedidos'; if (!vivo()) $('#total').textContent = 'R$ ' + total.toLocaleString('pt-BR'); pintar(); cena3d?.pulsar();
  if (!calmo) $('#fila').firstElementChild.animate([{ transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 450, easing: 'cubic-bezier(.2,1.6,.4,1)' });
  status('Na cozinha. Marque pronto na comanda verde', 65);
}
$('#menu').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { mexeu = true; pedir(+b.dataset.i); } });
$('#fila').addEventListener('click', e => { const b = e.target.closest('[data-pronto]'); if (!b) return; mexeu = true; const [p] = fila.splice(+b.dataset.pronto, 1); pintar(); $('#fila button')?.focus({ preventScroll: true }); status(p.seu ? 'Seu pedido está pronto!' : `${p.m}: pedido entregue`, p.seu ? 100 : 0); });
pintar(); setInterval(() => { if (cena !== 2 && vivo()) return; fila.forEach(p => p.t++); $$('.ped time').forEach((t, i) => { t.textContent = tempo(fila[i].t); }); }, 1000);

// Sem 3D, cada escolha troca a foto da cena.
function trocar(qual, nome) {
  const p = $(`[data-troca=${qual}]`), i = p.lastElementChild, novo = `img/sem3d-${nome}.webp`; if (i.getAttribute('src') === novo) return;
  p.firstElementChild.srcset = `img/sem3d-${nome}-m.webp`; i.src = novo;
}
// Escolhas que viram mensagem
function atualizar() {
  const m = $('input[name=madeira]:checked').value;
  $('[data-msg=madeira]').textContent = `Oi! Quero um orçamento de cozinha planejada ${{ nogueira: 'em nogueira', carvalho: 'em carvalho', verde: 'na cor verde', branco: 'na cor branca' }[m]}.`;
  if (!vivo()) trocar('cozinha', 'cozinha-' + m);
  cena3d?.madeira(m);
}
filme.addEventListener('input', atualizar); atualizar();
$$('[data-zap]').forEach(a => { a.href = `https://wa.me/${FONE}?text=${encodeURIComponent('Oi, Jhonatan! Vi seu portfólio e quero conversar sobre um projeto.')}`; });

const final = $('.final'), msgFinal = () => {
  const q = $('input[name=quero]:checked').value, m = q ? `Oi, Jhonatan! Vi seu portfólio e quero criar ${q}.` : 'Oi, Jhonatan! Vi seu portfólio e quero sua ajuda para decidir o que criar.';
  $('#msg-final').textContent = m; $('#zap-final').href = `https://wa.me/${FONE}?text=${encodeURIComponent(m)}`;
};
final.addEventListener('input', msgFinal); msgFinal();

// Duração de cada cena, em alturas de tela. A cena 1 (festa) saiu do filme: duração zero.
const DUR = [2.1, 0, 1.4, 1.2], INI = DUR.map((_, i) => DUR.slice(0, i).reduce((a, b) => a + b, 0)), FIM = 4.7;
const falas = $$('.fala').map(e => ({ e, c: +e.dataset.cena, de: +e.dataset.de, ate: +e.dataset.ate })), palco = $('#palco'), quadro = $('.quadro');
const BASE = [[9, 38, 36], [48, 14, 45], [50, 19, 11], [9, 24, 84]]; // cor atrás do texto no celular, por cena
const VEU = [[22, 70, 66], [86, 30, 78], [98, 38, 22], [20, 54, 166]], veu = $('#veu'), mistura = (p, q, k) => p.map((v, n) => Math.round(v + (q[n] - v) * k));
let rumo = 1, antesS = 0; // 1 = descendo, 0 = subindo
const suave = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const posicao = () => Math.max(0, Math.min(FIM, -filme.getBoundingClientRect().top / quadro.offsetHeight));
let mx = 0, my = 0, x = 0, y = 0; addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; } });
// O painel é montado já no tamanho final (zoom) em vez de esticado pelo 3D: é o que deixa letras e números nítidos.
const nitido = CSS.supports('zoom', '2');
const escala = () => { const w = innerWidth, h = vivo() ? quadro.offsetHeight : w / innerHeight < .9 ? 1e4 : palco.offsetHeight; const k = w / h < .9 ? Math.min(1, w / 690, h / 1230) : Math.min(2.6, Math.max(.5, Math.min(w / 1600, h / 890))); raiz.setProperty('--k', k); if (nitido) raiz.setProperty('--z', Math.max(1, k * 1.3).toFixed(3)); };
function aoQuadro(s, dt = .016) {
  let i = 3; while (i && s < INI[i]) i--; cena = i; const d = s - INI[i], D = DUR[i];
  // No fim de uma cena entra a cor da próxima; na volta, a cor da anterior.
  const luz = (i ? suave(0, .26, d) : 1) * (i < 3 ? 1 - suave(D - .26, D, d) : 1), j = d > D / 2 ? i : i - 1;
  if (Math.abs(s - antesS) > .0005) { const r = s > antesS ? 1 : 0; rumo = luz > .98 ? r : rumo + (r - rumo) * Math.min(1, dt * 7); } antesS = s;
  const cor = j < 2 ? mistura(VEU[0], VEU[2], rumo) : mistura(VEU[j], VEU[Math.min(3, j + 1)], rumo); veu.style.opacity = 1 - luz; if (luz < 1) veu.style.background = `rgb(${cor})`;
  quadro.style.setProperty('--limpo', i ? 0 : (1 - suave(.1, .4, d)).toFixed(3)); // no celular, a cartela da abertura aparece sem véu
  quadro.style.setProperty('--fim', i === 3 ? luz : 0); // o azul da Platô termina na mesma cor em que o Apotraining começa
  quadro.style.setProperty('--base', mistura(cor, BASE[i], luz).join(' '));
  falas.forEach(({ e, c, de, ate }) => {
    const a = de * D, b = ate * D, o = c !== i ? 0 : (de || i ? suave(a + .06, a + .26, d) : 1) * (ate < 1 || i < 3 ? 1 - suave(b - .28, b - .06, d) : 1);
    e.style.opacity = o; e.style.pointerEvents = o > .5 ? 'auto' : 'none'; e.style.transform = calmo ? '' : `translateY(${((a + b) / 2 - d) * (o ? 26 : 0)}px)`;
  });
  // Opacidade nunca zero: o painel fica pintado desde o início e aparece sem engasgo.
  const p = i === 2 ? luz : 0; palco.style.opacity = Math.max(p, .001); palco.style.pointerEvents = p > .5 ? 'auto' : 'none';
  if (p) {
    x += (mx - x) * .06; y += (my - y) * .06; if (!calmo) { raiz.setProperty('--x', x.toFixed(4)); raiz.setProperty('--y', y.toFixed(4)); }
    visto = Math.abs(total - visto) > .5 ? visto + (total - visto) * .12 : total; $('#total').textContent = 'R$ ' + Math.round(visto).toLocaleString('pt-BR');
    if (!viu && d > .25) { viu = true; if (!calmo) setTimeout(() => mexeu || pedir(1), 900); }
  }
  return { i, k: d / D, luz };
}
// Quem navega pelo teclado é levado à cena do campo em foco.
filme.addEventListener('focusin', e => {
  if (!filme.classList.contains('viva') || !e.target.matches(':focus-visible')) return; const f = e.target.closest('.fala'), i = f ? +f.dataset.cena : e.target.closest('.palco') ? 2 : -1; if (i < 0 || (f ? +getComputedStyle(f).opacity > .5 : cena === 2)) return;
  scrollTo({ top: filme.offsetTop + (INI[i] + DUR[i] * (f ? (+f.dataset.de + +f.dataset.ate) / 2 : .5)) * quadro.offsetHeight, behavior: 'instant' });
});
// Links da própria página: destino longe troca a tela inteira de uma vez, em vez de rolar por todas as cenas do caminho.
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; const alvo = document.getElementById(a.hash.slice(1)); if (!alvo) return; e.preventDefault();
  const topo = a.hash === '#conteudo', anda = topo ? -scrollY : alvo.getBoundingClientRect().top, longe = Math.abs(anda) > innerHeight * 1.2, url = topo ? location.pathname + location.search : a.hash;
  const ir = modo => { scrollBy({ top: anda, behavior: modo }); if (modo === 'instant') cena3d?.saltar(); if (!alvo.hasAttribute('tabindex')) alvo.tabIndex = -1; alvo.focus({ preventScroll: true }); };
  if ((topo ? location.hash : location.hash !== a.hash)) history.pushState(null, '', url);
  if (Math.abs(anda) < 2) return; if (!longe && !calmo) return ir('smooth'); if (calmo || !document.startViewTransition) return ir('instant');
  document.documentElement.classList.toggle('sobe', anda < 0); document.startViewTransition(() => ir('instant'));
});
const quieto = () => { if (vivo() && !cena3d) aoQuadro(posicao()); };
const simples = () => { filme.classList.add('simples'); atualizar(); escala(); };
addEventListener('resize', escala); if (!vivo()) simples();
if (vivo()) { escala(); addEventListener('scroll', quieto, { passive: true }); quieto(); }
async function ligar() {
  if (!vivo()) return;
  try {
    const m = await import('./cenas.js?v=18');
    cena3d = await m.filme($('#tela'), { calmo, posicao, aoQuadro, aoEscolher: cor => { $(`[value=${cor}]`).checked = true; atualizar(); } }); atualizar();
  } catch (e) { filme.classList.remove('viva'); falas.forEach(({ e }) => e.removeAttribute('style')); palco.removeAttribute('style'); simples(); console.info('3D indisponível, usando imagens'); }
}
ligar();

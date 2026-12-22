const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const FONE = '5519994893504';
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const nomes = { inicio: '', plato: ' o Platô', festa: ' o exemplo de festas', moveis: ' o exemplo de marcenaria', unhas: ' o exemplo de unhas', solar: ' o exemplo de energia solar', guarita: ' o Guarita' };
const paradas = $$('.parada');
let ramo = 'inicio', cenas = null;
const real = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const val = n => $(`input[name=${n}]:checked`).value;

function estado() {
  return { menu: val('menu'), gente: +$('#gente').value, ambiente: val('ambiente'), madeira: val('madeira'),
    portas: $('#portas').checked, cor: $('input[name=cor]:checked').dataset.c, nomeCor: val('cor'), formato: val('formato'),
    conta: +$('#conta').value, queda: +$('#queda').value };
}
function mensagem(ramo, e) {
  if (ramo === 'festa') return `Oi! Quero uma festa para ${e.gente} convidados com cardápio de ${e.menu}. Vocês têm data?`;
  if (ramo === 'moveis') return `Oi! Quero um orçamento de ${{ cozinha: 'cozinha planejada', quarto: 'guarda-roupa planejado', sala: 'painel para sala' }[e.ambiente]} em madeira ${e.madeira}.`;
  if (ramo === 'unhas') return `Oi! Quero marcar unhas na cor ${e.nomeCor} com formato ${e.formato}. Qual horário você tem?`;
  return `Oi! Minha conta de luz é ${real(e.conta)} por mês. Quero saber se faz sentido instalar energia solar.`;
}
function atualizar() {
  const e = estado();
  $('#v-gente').value = e.gente;
  $('#v-conta').value = real(e.conta);
  $('#v-queda').value = `${e.queda}% (${real(e.conta * e.queda / 100)})`;
  $$('[data-msg]').forEach(m => { const t = mensagem(m.dataset.msg, e);
  if (m.textContent.trim() !== t) { m.textContent = t; m.classList.remove('novo'); void m.offsetWidth; m.classList.add('novo'); } });
  cenas?.mudar(e);
}
function links() {
  $$('[data-zap]').forEach(a => a.href = `https://wa.me/${FONE}?text=${encodeURIComponent(`Oi, Jhonatan! Vi seu portfólio${nomes[ramo] && ' e gostei d' + nomes[ramo].trim()}. Quero conversar sobre um site.`)}`);
}
// Mostra só o painel da parada em que a câmera está.
function andar(p) {
  const largo = innerWidth > 900;
  paradas.forEach((s, i) => { const x = $('.painel', s); if (!x) return; const o = Math.max(0, 1 - Math.abs(p - i) * 2.6); x.style.opacity = largo ? o : ''; x.inert = largo && o < .05; });
  const n = paradas[Math.round(p)].dataset.ramo;
  if (n !== ramo) { ramo = n; links(); $('meta[name=theme-color]').content = getComputedStyle(paradas[Math.round(p)]).getPropertyValue('--fundo').trim(); }
}
$('#viagem').addEventListener('input', atualizar);

// Guarita: simulação local, sem dados reais
let vez = 0, condo = null;
const espera = ms => new Promise(r => setTimeout(r, ms));
async function entregar(i) {
  const v = ++vez, diz = t => $('#estado').textContent = t;
  $$('[data-casa]').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  diz(`Pedido enviado ao morador da casa ${i + 1}.`); condo?.casa(i, 'espera');
  await espera(1600); if (v !== vez) return;
  diz('Morador liberou. Entregador a caminho.'); condo?.casa(i, 'livre');
  await (condo ? condo.levar(i) : espera(1500)); if (v !== vez) return;
  diz(`Entrega feita na casa ${i + 1}.`);
}
$$('[data-casa]').forEach(b => b.addEventListener('click', () => entregar(+b.dataset.casa)));

links(); atualizar();
async function ligar3d() {
  const v = $('#viagem');
  try {
    const m = await import('./cenas.js');
    const ancora = paradas.find(s => '#' + s.id === location.hash);
    v.classList.add('viva');
    cenas = m.mundo($('#tela'), paradas, estado(), calmo, { aoTocar: entregar, aoAndar: andar, aoIr: n => paradas.find(s => s.dataset.ramo === n).scrollIntoView() });
    condo = cenas.condo; ancora?.scrollIntoView();
  } catch (x) { v.classList.remove('viva'); console.info('3D indisponível, usando imagens'); }
}
document.readyState === 'complete' ? ligar3d() : addEventListener('load', ligar3d);

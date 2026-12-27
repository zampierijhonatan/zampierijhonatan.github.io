// Ateliê: 5 ramos x 4 jeitos. O ramo traz cores, textos e desenho; o jeito traz letra e composição.
const $ = s => document.querySelector(s), caixa = $('#vitrine'), form = $('#crie-form'), campo = $('#crie-nome'), zap = $('#crie-zap');
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const F = 'fill="var(--f)"', V = 'fill="var(--v)"', P = 'fill="var(--p)"', B = 'fill="#fff"';
const petalas = (x, y, r, cor, n = 8) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x}" cy="${y - r}" rx="${r * .42}" ry="${r * .72}" ${cor} transform="rotate(${i * 360 / n} ${x} ${y})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${r * .46}" ${F}/>`;
const ramos = {
  cafe: { diz: 'cafeteria', nome: 'Café da Praça', cor: ['#3b1410', '#ff6b4a', '#ffd9e0'], tx: 'Café passado na hora e bolo saindo do forno', bt: 'Ver o cardápio', mn: ['Cardápio', 'Encomendas', 'Onde fica'], it: [['Café coado', 'R$ 8'], ['Bolo de fubá', 'R$ 12'], ['Pão na chapa', 'R$ 9']],
    svg: `<ellipse cx="196" cy="332" rx="168" ry="28" ${F}/><ellipse cx="196" cy="324" rx="168" ry="26" ${P}/><path d="M296 182h22a50 50 0 0 1 0 100h-46v-28h44a22 22 0 0 0 0-44h-20z" ${P}/><path d="M76 160h228v72c0 58-42 98-114 98S76 290 76 232z" ${B}/><path d="M76 206h228v26q0 12-2 22H78q-2-10-2-22z" ${F}/><ellipse cx="190" cy="160" rx="114" ry="26" ${P}/><ellipse cx="190" cy="163" rx="96" ry="18" ${F}/><path d="M138 122c-22-26 20-38 0-70 34 26-4 42 14 70zM188 112c-24-32 24-46 0-86 40 32-4 52 16 86zM240 122c-22-26 20-38 0-70 34 26-4 42 14 70z" ${P}/>` },
  barbearia: { diz: 'barbearia', nome: 'Barbearia do Léo', cor: ['#0d2240', '#ff4a3d', '#d6e6ff'], tx: 'Corte, barba e uma boa conversa', bt: 'Marcar horário', mn: ['Serviços', 'Equipe', 'Onde fica'], it: [['Corte', 'R$ 45'], ['Barba', 'R$ 35'], ['Corte e barba', 'R$ 70']],
    svg: `<rect x="66" y="40" width="34" height="320" rx="8" ${F}/>${Array.from({ length: 15 }, (_, i) => `<rect x="96" y="${50 + i * 20.5}" width="52" height="11" rx="5" ${F}/>`).join('')}<circle cx="262" cy="50" r="34" ${B}/><rect x="196" y="76" width="132" height="30" rx="12" ${F}/><rect x="210" y="106" width="104" height="194" ${B}/><path d="M210 106h40l-40 46zM314 106v40l-104 118v-48L306 106zM314 180v48l-64 72h-40v-2zM314 262v38h-34z" ${F}/><rect x="196" y="300" width="132" height="30" rx="12" ${F}/><path d="M222 330h80l-14 34h-52z" ${B}/>` },
  flores: { diz: 'floricultura', nome: 'Flor de Maio', cor: ['#123f2c', '#ff8fc1', '#eef5b8'], tx: 'Buquês montados no dia e entregues na sua porta', bt: 'Escolher um buquê', mn: ['Buquês', 'Assinatura', 'Entrega'], it: [['Girassóis', 'R$ 90'], ['Rosas', 'R$ 120'], ['Flores do campo', 'R$ 75']],
    svg: `<path d="M196 260Q120 190 104 120M200 260V90M204 260Q286 190 300 130" fill="none" stroke="var(--f)" stroke-width="9"/><path d="M150 226q-74 4-96-46 70-14 96 46zM250 226q74 4 96-46-70-14-96 46z" ${F}/>${petalas(104, 122, 52, B)}${petalas(300, 132, 50, P)}${petalas(202, 92, 62, B, 10)}<path d="M96 206l104 34 104-34-66 172h-76z" ${P}/><path d="M96 206l104 34-38 138z" ${B}/><path d="M156 296h90l-7 24h-74z" ${F}/>` },
  pet: { diz: 'pet shop', nome: 'Patas e Cia', cor: ['#3b1c78', '#ffc929', '#cdefff'], tx: 'Banho, tosa e carinho para o seu cachorro', bt: 'Agendar banho', mn: ['Banho e tosa', 'Loja', 'Contato'], it: [['Banho', 'R$ 60'], ['Tosa', 'R$ 80'], ['Banho e tosa', 'R$ 120']],
    svg: `<path d="M108 88C40 70 18 150 34 226c10 46 62 44 78 2zM292 88c68-18 90 62 74 138-10 46-62 44-78 2z" ${F}/><path d="M200 60c84 0 118 62 118 140s-46 148-118 148S82 278 82 200 116 60 200 60z" ${B}/><path d="M212 61c70 4 104 58 106 128-40 22-92 6-104-36-8-30-8-62-2-92z" ${P}/><circle cx="150" cy="176" r="17" ${F}/><circle cx="252" cy="176" r="17" ${F}/><path d="M172 284h56v36a28 28 0 0 1-56 0z" fill="#ff6f7d"/><path d="M200 262c-14 30-62 32-74 2l14-8c10 18 46 14 52-14h16c6 28 42 32 52 14l14 8c-12 30-60 28-74-2z" ${F}/><path d="M160 214q40-20 80 0-6 40-40 40t-40-40z" ${F}/>` },
  advocacia: { diz: 'escritório de advocacia', nome: 'Moura Advocacia', cor: ['#4a0f24', '#e2b13c', '#e9e3f5'], tx: 'Direito de família explicado em palavras simples', bt: 'Agendar uma conversa', mn: ['Atuação', 'Escritório', 'Contato'], it: [['Divórcio', 'Entenda'], ['Pensão', 'Entenda'], ['Inventário', 'Entenda']],
    svg: `<path d="M86 104L36 238M86 104l50 134M314 104l-50 134M314 104l50 134" fill="none" stroke="var(--f)" stroke-width="5"/><path d="M190 70h20l8 250h-36z" ${F}/><path d="M70 96q70 10 130-12 60 22 130 12v18q-70 12-130-8-60 20-130 8z" ${F}/><circle cx="200" cy="58" r="24" ${B}/><path d="M20 236h132q-10 52-66 52t-66-52zM248 236h132q-10 52-66 52t-66-52z" ${B}/><path d="M130 320h140v22H130zM104 342h192v24H104z" ${F}/>` },
};
const jeitos = { ousado: 'ousado', elegante: 'elegante', divertido: 'divertido', direto: 'direto ao ponto' };
const limpo = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const letra = (n, max) => `--t:${Math.max(4.6, Math.min(max, max * 15 / Math.max(15, n.length)))}cqw`;
// No ousado, nome comprido vira duas ou três linhas equilibradas.
function linhas(n) {
  const largo = caixa.clientWidth > caixa.clientHeight;
  const p = n.split(/\s+/), q = Math.min(p.length, largo ? 1 : n.length > 22 ? 3 : n.length > 8 ? 2 : 1), alvo = n.length / q, r = [''];
  p.forEach((w, i) => { const u = r[r.length - 1]; if (u && r.length < q && (u.length + w.length / 2 > alvo || p.length - i <= q - r.length)) r.push(w); else r[r.length - 1] = (u + ' ' + w).trim(); });
  return r;
}
const molde = {
  ousado: (r, n, d) => `<p class="nm">${linhas(n).map(l => `<b>${limpo(l)}</b>`).join('')}</p><div class="des">${d}</div><div class="tx">${r.tx}<br><span class="bt">${r.bt}</span></div><div class="fx">${`<span>${Array(4).fill(r.it.map(i => i.join(' ')).join(' &nbsp; ')).join(' &nbsp; ')}</span>`.repeat(2)}</div>`,
  elegante: (r, n, d) => `<div class="des">${d}</div><div class="mn">${r.mn.map(m => `<span>${m}</span>`).join('')}</div><div class="ct"><p class="nm">${limpo(n)}</p><p class="tx">${r.tx}</p><span class="bt">${r.bt}</span></div>`,
  divertido: (r, n, d) => `<div class="bl"></div>${`<div class="ad">${d}</div>`.repeat(4)}<div class="ct"><p class="nm">${n.split(/\s+/).map((w, j) => `<span>${[...w].map((c, i) => `<i style="--r:${[-7, 5, -3, 8, -5][(i + j) % 5]}deg;--y:${[0, -.05, .04][(i + j) % 3]}em">${limpo(c)}</i>`).join('')}</span>`).join(' ')}</p><p class="tx">${r.tx}</p><span class="bt">${r.bt}</span></div>`,
  direto: (r, n, d) => `<div class="ld"><div class="cb"><span>Aberto agora</span><span class="mn">${r.mn.map(m => `<span>${m}</span>`).join('')}</span></div><div><p class="nm">${limpo(n)}</p><p class="tx">${r.tx}</p></div><ul>${r.it.map(i => `<li><span>${i[0]}</span><span>${i[1]}</span></li>`).join('')}</ul></div><div class="pn"><div class="des">${d}</div><span class="bt"><span>${r.bt}</span></span></div>`,
};
const tam = { ousado: 9, elegante: 9.5, divertido: 8, direto: 6.2 }, tamCel = { ousado: 15, elegante: 15, divertido: 16, direto: 11.5 };
const marcado = q => form.querySelector(`[name=${q}]:checked`), nome = () => campo.value.trim().replace(/\s+/g, ' ') || ramos[marcado('ramo').value].nome;
function encaixar(s) {
  const nm = s.querySelector('.nm'); if (!s.classList.contains('ousado')) return;
  const W = nm.clientWidth, H = caixa.clientHeight, bs = [...nm.children], teto = H * (W > H ? .56 : .46) / bs.length;
  bs.forEach(b => { b.style.fontSize = '100px'; b.style.fontSize = Math.min(W / b.offsetWidth * 100, teto / .96) + 'px'; });
  s.style.setProperty('--fim', nm.offsetTop + nm.offsetHeight + 14 + (/ç/i.test(bs[bs.length - 1].textContent) ? parseFloat(bs[bs.length - 1].style.fontSize) * .16 : 0) + 'px');
}
let ponto = null;
function desenhar(anima) {
  const k = marcado('ramo').value, j = marcado('jeito').value, r = ramos[k], n = nome(), s = document.createElement('div'), cel = caixa.clientWidth < caixa.clientHeight;
  s.className = 's ' + j; s.style.cssText = `--f:${r.cor[0]};--v:${r.cor[1]};--p:${r.cor[2]};${letra(n, (cel ? tamCel : tam)[j])}`;
  s.innerHTML = molde[j](r, n, `<svg viewBox="0 0 400 400">${r.svg}</svg>`);
  const velhos = [...caixa.children]; caixa.append(s); encaixar(s);
  caixa.setAttribute('aria-label', `Exemplo de site ${jeitos[j]} para ${r.diz}, com o nome ${n}`);
  campo.placeholder = r.nome; zap.textContent = campo.value.trim() ? `Quero um site para ${n}` : 'Quero um site para o meu negócio';
  zap.href = 'https://wa.me/5519994893504?text=' + encodeURIComponent(campo.value.trim() ? `Oi, Jhonatan! Testei no seu portfólio um site ${jeitos[j]} para ${n} (${r.diz}) e quero conversar.` : `Oi, Jhonatan! Testei no seu portfólio um site ${jeitos[j]} para ${r.diz} e quero conversar.`);
  const fim = () => velhos.forEach(v => v.remove());
  if (!anima || calmo) return fim();
  // O site novo abre em círculo a partir de onde a pessoa tocou.
  const c = caixa.getBoundingClientRect(), x = ponto ? Math.max(0, Math.min(c.width, ponto[0] - c.left)) : c.width / 2, y = ponto ? Math.max(0, Math.min(c.height, ponto[1] - c.top)) : c.height;
  s.animate([{ clipPath: `circle(0 at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(c.width, c.height)}px at ${x}px ${y}px)` }], { duration: 750, easing: 'cubic-bezier(.6,0,.2,1)' }).finished.then(fim, fim);
  s.querySelector('.des,.ad:nth-of-type(3)')?.animate([{ scale: '.6', rotate: '-14deg' }, { scale: '1', rotate: '0deg' }], { duration: 950, easing: 'cubic-bezier(.2,1.5,.4,1)' });
}
const escolher = (q, v) => { form.querySelector(`[name=${q}][value=${v}]`).checked = true; };
let mexeu = false; const mexer = () => { mexeu = true; clearInterval(demo); };
let demo = 0;
form.addEventListener('submit', e => { e.preventDefault(); campo.blur(); });
form.addEventListener('pointerdown', e => { mexer(); ponto = [e.clientX, e.clientY]; });
form.addEventListener('keydown', mexer);
form.addEventListener('change', e => { if (e.target.type === 'radio') { mexer(); e.target.closest('label').scrollIntoView({ block: 'nearest', inline: 'center', behavior: calmo ? 'instant' : 'smooth' }); desenhar(true); } });
campo.addEventListener('input', () => { mexer(); desenhar(false); });
$('#crie-surpresa').addEventListener('click', () => {
  mexer(); const a = marcado('ramo').value + marcado('jeito').value, um = o => { const k = Object.keys(o); return k[Math.random() * k.length | 0]; }; let r, j;
  do { r = campo.value.trim() ? marcado('ramo').value : um(ramos); j = um(jeitos); } while (r + j === a); escolher('ramo', r); escolher('jeito', j); desenhar(true);
});
new ResizeObserver(() => desenhar(false)).observe(caixa); desenhar(false); document.fonts?.ready.then(() => desenhar(false));
// Ao entrar na tela, mostra três sites sozinho, uma vez só, e para.
if (!calmo) new IntersectionObserver((es, o) => { if (!es[0].isIntersecting || mexeu) return; o.disconnect();
  const roteiro = [['flores', 'elegante'], ['pet', 'divertido'], ['barbearia', 'direto'], ['cafe', 'ousado']]; let i = 0;
  demo = setInterval(() => { ponto = null; const [r, j] = roteiro[i++]; escolher('ramo', r); escolher('jeito', j); desenhar(true); if (i === roteiro.length) clearInterval(demo); }, 2600);
}, { threshold: .6 }).observe(caixa);

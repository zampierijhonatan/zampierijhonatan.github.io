// Ateliê: uma fila de sites de exemplo que a pessoa arrasta. O ramo traz cores, textos e desenho; o jeito traz letra e composição.
const $ = s => document.querySelector(s), trilho = $('#trilho'), bolso = $('#vitrine-cel'), form = $('#crie-form'), campo = $('#crie-nome'), zap = $('#crie-zap'), pontos = $('#pontos');
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const F = 'fill="var(--f)"', V = 'fill="var(--v)"', P = 'fill="var(--p)"', B = 'fill="#fff"';
const petalas = (x, y, r, cor, n = 8) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x}" cy="${y - r}" rx="${r * .42}" ry="${r * .72}" ${cor} transform="rotate(${i * 360 / n} ${x} ${y})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${r * .46}" ${F}/>`;
const ramos = {
  cafe: { diz: 'cafeteria', nome: 'Café da Praça', cor: ['#3b1410', '#ff6b4a', '#ffd9e0'], tx: 'Café passado na hora e bolo saindo do forno', bt: 'Ver o cardápio', mn: ['Cardápio', 'Encomendas', 'Onde fica'], it: [['Café coado', 'R$ 8'], ['Bolo de fubá', 'R$ 12'], ['Pão na chapa', 'R$ 9']],
    ic: `<path d="M200 40c96 0 150 74 150 160S296 360 200 360 50 286 50 200 104 40 200 40z" ${F}/><path d="M222 44c-70 66 38 108-24 176-46 50-20 100-12 138" fill="none" stroke="var(--p)" stroke-width="20" stroke-linecap="round"/>`,
    svg: `<ellipse cx="196" cy="332" rx="168" ry="28" ${F}/><ellipse cx="196" cy="324" rx="168" ry="26" ${P}/><path d="M296 182h22a50 50 0 0 1 0 100h-46v-28h44a22 22 0 0 0 0-44h-20z" ${P}/><path d="M76 160h228v72c0 58-42 98-114 98S76 290 76 232z" ${B}/><path d="M76 206h228v26q0 12-2 22H78q-2-10-2-22z" ${F}/><ellipse cx="190" cy="160" rx="114" ry="26" ${P}/><ellipse cx="190" cy="163" rx="96" ry="18" ${F}/><path d="M138 122c-22-26 20-38 0-70 34 26-4 42 14 70zM188 112c-24-32 24-46 0-86 40 32-4 52 16 86zM240 122c-22-26 20-38 0-70 34 26-4 42 14 70z" ${P}/>` },
  barbearia: { diz: 'barbearia', nome: 'Barbearia do Léo', cor: ['#0d2240', '#ff4a3d', '#d6e6ff'], tx: 'Corte, barba e uma boa conversa', bt: 'Marcar horário', mn: ['Serviços', 'Equipe', 'Onde fica'], it: [['Corte', 'R$ 45'], ['Barba', 'R$ 35'], ['Corte e barba', 'R$ 70']],
    ic: `<path d="M200 168c-34-46-96-40-112 6-8 24-34 30-58 14 6 74 122 92 170 24 48 68 164 50 170-24-24 16-50 10-58-14-16-46-78-52-112-6z" ${F}/>`,
    svg: `<rect x="66" y="40" width="34" height="320" rx="8" ${F}/>${Array.from({ length: 15 }, (_, i) => `<rect x="96" y="${50 + i * 20.5}" width="52" height="11" rx="5" ${F}/>`).join('')}<circle cx="262" cy="50" r="34" ${B}/><rect x="196" y="76" width="132" height="30" rx="12" ${F}/><rect x="210" y="106" width="104" height="194" ${B}/><path d="M210 106h40l-40 46zM314 106v40l-104 118v-48L306 106zM314 180v48l-64 72h-40v-2zM314 262v38h-34z" ${F}/><rect x="196" y="300" width="132" height="30" rx="12" ${F}/><path d="M222 330h80l-14 34h-52z" ${B}/>` },
  flores: { diz: 'floricultura', nome: 'Flor de Maio', cor: ['#123f2c', '#ff8fc1', '#eef5b8'], tx: 'Buquês montados no dia e entregues na sua porta', bt: 'Escolher um buquê', mn: ['Buquês', 'Assinatura', 'Entrega'], it: [['Girassóis', 'R$ 90'], ['Rosas', 'R$ 120'], ['Flores do campo', 'R$ 75']],
    ic: `${petalas(200, 200, 118, B, 9)}`,
    svg: `<path d="M196 260Q120 190 104 120M200 260V90M204 260Q286 190 300 130" fill="none" stroke="var(--f)" stroke-width="9"/><path d="M150 226q-74 4-96-46 70-14 96 46zM250 226q74 4 96-46-70-14-96 46z" ${F}/>${petalas(104, 122, 52, B)}${petalas(300, 132, 50, P)}${petalas(202, 92, 62, B, 10)}<path d="M96 206l104 34 104-34-66 172h-76z" ${P}/><path d="M96 206l104 34-38 138z" ${B}/><path d="M156 296h90l-7 24h-74z" ${F}/>` },
  pet: { diz: 'pet shop', nome: 'Patas e Cia', cor: ['#3b1c78', '#ffc929', '#cdefff'], tx: 'Banho, tosa e carinho para o seu cachorro', bt: 'Agendar banho', mn: ['Banho e tosa', 'Loja', 'Contato'], it: [['Banho', 'R$ 60'], ['Tosa', 'R$ 80'], ['Banho e tosa', 'R$ 120']],
    ic: `<path d="M200 196c56 0 108 62 98 112-10 46-58 26-98 26s-88 20-98-26c-10-50 42-112 98-112z" ${F}/><ellipse cx="88" cy="176" rx="34" ry="46" ${F} transform="rotate(-24 88 176)"/><ellipse cx="156" cy="108" rx="36" ry="50" ${F} transform="rotate(-8 156 108)"/><ellipse cx="244" cy="108" rx="36" ry="50" ${F} transform="rotate(8 244 108)"/><ellipse cx="312" cy="176" rx="34" ry="46" ${F} transform="rotate(24 312 176)"/>`,
    svg: `<path d="M124 84C46 58 18 150 34 226c10 46 62 44 84 2zM276 84c78-26 106 66 90 142-10 46-62 44-84 2z" ${F}/><path d="M200 60c84 0 118 62 118 140s-46 148-118 148S82 278 82 200 116 60 200 60z" ${B}/><path d="M213 60.600C287 65 318 125 318 189c-40 22-92 6-104-36-8-30-8-62-1-92.400z" fill="#c4a6f2"/><circle cx="150" cy="176" r="17" ${F}/><circle cx="252" cy="176" r="17" ${F}/><path d="M172 284h56v36a28 28 0 0 1-56 0z" fill="#ff6f7d"/><path d="M200 262c-14 30-62 32-74 2l14-8c10 18 46 14 52-14h16c6 28 42 32 52 14l14 8c-12 30-60 28-74-2z" ${F}/><path d="M160 214q40-20 80 0-6 40-40 40t-40-40z" ${F}/>` },
  advocacia: { diz: 'escritório de advocacia', nome: 'Moura Advocacia', cor: ['#4a0f24', '#e2b13c', '#e9e3f5'], tx: 'Direito de família explicado em palavras simples', bt: 'Agendar uma conversa', mn: ['Atuação', 'Escritório', 'Contato'], it: [['Divórcio', 'Entenda'], ['Pensão', 'Entenda'], ['Inventário', 'Entenda']],
    ic: `<path d="M44 60h312a24 24 0 0 1 24 24v168a24 24 0 0 1-24 24H196l-84 74v-74H44a24 24 0 0 1-24-24V84a24 24 0 0 1 24-24z" ${F}/><path d="M78 124h244M78 168h244M78 212h150" fill="none" stroke="var(--p)" stroke-width="16" stroke-linecap="round"/>`,
    svg: `<path d="M86 104L36 238M86 104l50 134M314 104l-50 134M314 104l50 134" fill="none" stroke="var(--f)" stroke-width="5"/><path d="M190 70h20l8 250h-36z" ${F}/><path d="M70 96q70 10 130-12 60 22 130 12v18q-70 12-130-8-60 20-130 8z" ${F}/><circle cx="200" cy="58" r="24" ${B}/><path d="M20 236h132q-10 52-66 52t-66-52zM248 236h132q-10 52-66 52t-66-52z" ${B}/><path d="M130 320h140v22H130zM104 342h192v24H104z" ${F}/>` },
};
const jeitos = { ousado: 'ousado', elegante: 'elegante', divertido: 'divertido', direto: 'direto ao ponto' };
const limpo = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const letra = (n, max) => `--t:${Math.max(4.6, Math.min(max, max * 15 / Math.max(15, n.length)))}cqw`;
// No ousado, nome comprido vira duas ou três linhas equilibradas.
function linhas(n, cx) {
  const largo = cx.clientWidth > cx.clientHeight;
  const p = n.split(/\s+/), q = Math.min(p.length, largo ? 1 : n.length > 22 ? 3 : n.length > 8 ? 2 : 1), alvo = n.length / q, r = [''];
  p.forEach((w, i) => { const u = r[r.length - 1]; if (u && r.length < q && (u.length + w.length / 2 > alvo || p.length - i <= q - r.length)) r.push(w); else r[r.length - 1] = (u + ' ' + w).trim(); });
  return r;
}
const molde = {
  ousado: (r, n, d, cx) => `<p class="nm">${linhas(n, cx).map(l => `<b>${limpo(l)}</b>`).join('')}</p><div class="des">${d}</div><div class="tx">${r.tx}<br><span class="bt">${r.bt}</span></div><div class="fx">${`<span>${Array(4).fill(r.it.map(i => /\d/.test(i[1]) ? i.join(' ') : i[0]).join(' &nbsp; ')).join(' &nbsp; ')}</span>`.repeat(2)}</div>`,
  elegante: (r, n, d) => `<div class="des">${d}</div><div class="mn">${r.mn.map(m => `<span>${m}</span>`).join('')}</div><div class="ct"><p class="nm">${limpo(n)}</p><p class="tx">${r.tx}</p><span class="bt">${r.bt}</span></div>`,
  divertido: (r, n, d) => `<div class="bl"></div>${[r.ic, r.svg, r.svg, r.ic].map(x => `<div class="ad"><svg viewBox="0 0 400 400">${x}</svg></div>`).join('')}<div class="mn">${r.mn.map(m => `<span>${m}</span>`).join('')}</div><div class="ct"><p class="nm">${n.split(/\s+/).map((w, j) => `<span>${[...w].map((c, i) => `<i style="--r:${[-7, 5, -3, 8, -5][(i + j) % 5]}deg;--y:${[0, -.05, .04][(i + j) % 3]}em">${limpo(c)}</i>`).join('')}</span>`).join(' ')}</p><p class="tx">${r.tx}</p><span class="bt">${r.bt}</span></div>`,
  direto: (r, n, d) => `<div class="ld"><div class="cb"><span>Aberto agora</span><span class="mn">${r.mn.map(m => `<span>${m}</span>`).join('')}</span></div><div><p class="nm">${limpo(n)}</p><p class="tx">${r.tx}</p></div><ul>${r.it.map(i => `<li><span>${i[0]}</span><span>${i[1]}</span></li>`).join('')}</ul></div><div class="pn"><div class="des">${d}</div><span class="bt"><span>${r.bt}</span></span></div>`,
};
const tam = { ousado: 9, elegante: 9.5, divertido: 8, direto: 6.2 }, tamCel = { ousado: 15, elegante: 12.6, divertido: 16, direto: 11.5 };
// A fila: vizinhos sempre mudam de ramo, de cor e de jeito.
const fila = [['cafe', 'ousado'], ['flores', 'elegante'], ['pet', 'divertido'], ['barbearia', 'direto'], ['advocacia', 'elegante'], ['cafe', 'divertido'], ['flores', 'direto'], ['barbearia', 'ousado']];
trilho.innerHTML = fila.map(() => '<div class="vitrine" role="img"></div>').join(''); pontos.innerHTML = fila.map(() => '<i></i>').join('');
const folhas = [...trilho.children], digitado = () => campo.value.trim().replace(/\s+/g, ' ');
let atual = 0;
function encaixar(s, cx) {
  const nm = s.querySelector('.nm'); if (!s.classList.contains('ousado')) return;
  const W = nm.clientWidth, H = cx.clientHeight, bs = [...nm.children], teto = H * (W > H ? .56 : .46) / bs.length;
  bs.forEach(b => { b.style.fontSize = '100px'; b.style.fontSize = Math.min(W / b.offsetWidth * 100, teto / .96) + 'px'; });
  s.style.setProperty('--fim', nm.offsetTop + nm.offsetHeight + H * .02 + (/ç/i.test(bs[bs.length - 1].textContent) ? parseFloat(bs[bs.length - 1].style.fontSize) * .16 : 0) + 'px');
}
function pintar(cx, [k, j], anima) {
  if (!cx.clientWidth) return; // no celular do visitante só existe uma das duas telas
  const r = ramos[k], n = digitado() || r.nome, s = document.createElement('div'), cel = cx.clientWidth < cx.clientHeight;
  s.className = 's ' + j; s.style.cssText = `--f:${r.cor[0]};--v:${r.cor[1]};--p:${r.cor[2]};${letra(n, (cel ? tamCel : tam)[j])}`;
  s.innerHTML = molde[j](r, n, `<svg viewBox="0 0 400 400">${r.svg}</svg>`, cx);
  const velhos = [...cx.children]; cx.append(s); encaixar(s, cx);
  if (cx !== bolso) cx.setAttribute('aria-label', `Exemplo de site ${jeitos[j]} para ${r.diz}, com o nome ${n}`);
  const fim = () => velhos.forEach(v => v.remove());
  if (!anima || calmo) return fim();
  // No aparelho ao lado, o site novo entra subindo.
  s.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.3,.9,.3,1)' }).finished.then(fim, fim);
}
// Tudo o que acompanha o exemplo que está na frente: cor da sala, endereço, pontos e mensagem.
function mostrar(anima) {
  const [k, j] = fila[atual], r = ramos[k], seu = digitado();
  document.documentElement.style.setProperty('--sala', r.cor[0]); pintar(bolso, fila[atual], anima);
  [...pontos.children].forEach((p, i) => p.classList.toggle('aqui', i === atual));
  // Com o nome da pessoa, a barra mostra como ficaria o endereço dela.
  const fino = seu.normalize('NFD').toLowerCase().replace(/&/g, 'e').replace(/[^a-z0-9]/g, '');
  $('#endereco').textContent = fino ? fino + '.com.br' : `Site de ${r.diz}`; campo.placeholder = r.nome;
  zap.href = 'https://wa.me/5519994893504?text=' + encodeURIComponent(`Oi, Jhonatan! Quero um site para ${seu || 'o meu negócio'}. Gostei do exemplo ${jeitos[j]} que vi no seu portfólio.`);
}
const tudo = () => { folhas.forEach((f, i) => pintar(f, fila[i])); mostrar(); };
const passo = () => trilho.clientWidth || 1;
const lugar = i => folhas[i].offsetLeft - folhas[0].offsetLeft;
let solta = 0, alvo = 0;
// O encaixe automático briga com a rolagem suave feita por código: sai antes dela e volta quando ela termina de verdade.
const encaixe = liga => { clearTimeout(solta); trilho.style.scrollSnapType = liga ? '' : 'none'; };
const chegou = () => { if (!trilho.classList.contains('puxando') && Math.abs(trilho.scrollLeft - lugar(alvo)) < 2) encaixe(true); };
trilho.addEventListener('scrollend', chegou);
function ir(i, macio = !calmo) {
  alvo = (i + fila.length) % fila.length; encaixe(false);
  trilho.scrollTo({ left: lugar(alvo), behavior: macio ? 'smooth' : 'instant' });
  // Se a rolagem não chegar ao fim (aba em segundo plano, aparelho sem o aviso de fim), termina sem animação.
  solta = setTimeout(() => { trilho.scrollTo({ left: lugar(alvo), behavior: 'instant' }); encaixe(true); }, macio ? 1800 : 50);
}
trilho.addEventListener('scroll', () => { const i = Math.max(0, Math.min(fila.length - 1, Math.round(trilho.scrollLeft / passo()))); if (i !== atual) { atual = i; mostrar(true); } if (!trilho.style.scrollSnapType) alvo = i; }, { passive: true });

let demo = 0, mexeu = false; const mexer = () => { mexeu = true; clearInterval(demo); };
$('#volta').addEventListener('click', () => { mexer(); ir(alvo - 1); }); $('#avanca').addEventListener('click', () => { mexer(); ir(alvo + 1); });
['pointerdown', 'wheel', 'keydown'].forEach(e => trilho.addEventListener(e, mexer, { passive: true }));
// No toque, a rolagem do próprio aparelho já arrasta. Com o mouse, o arraste é feito aqui.
trilho.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse') return encaixe(true); if (e.button) return; const x = e.clientX, de = trilho.scrollLeft, i = atual; let dx = 0;
  trilho.setPointerCapture(e.pointerId); encaixe(false); trilho.classList.add('puxando');
  const move = v => { dx = v.clientX - x; trilho.scrollLeft = de - dx; };
  const fim = () => { trilho.removeEventListener('pointermove', move); trilho.classList.remove('puxando'); const k = Math.abs(dx) > Math.min(90, passo() * .15) ? i - Math.sign(dx) : i; ir(Math.max(0, Math.min(fila.length - 1, k))); };
  trilho.addEventListener('pointermove', move); trilho.addEventListener('lostpointercapture', fim, { once: true });
});
form.addEventListener('submit', e => { e.preventDefault(); campo.blur(); });
campo.addEventListener('focus', mexer); campo.addEventListener('input', () => { mexer(); tudo(); });
// Ao mudar o tamanho da tela, redesenha e mantém o mesmo exemplo na frente.
let largo = 0; const medida = new ResizeObserver(() => { const i = atual; tudo(); if (passo() !== largo) { largo = passo(); ir(i, false); } }); medida.observe(trilho); medida.observe(bolso);
document.fonts?.ready.then(tudo);
// Ao entrar na tela, passa sozinho por três exemplos, uma vez só, para mostrar que dá para arrastar.
if (!calmo) new IntersectionObserver((es, o) => { if (!es[0].isIntersecting || mexeu) return; o.disconnect(); let n = 0;
  demo = setInterval(() => { ir(atual + 1); if (++n === 3) clearInterval(demo); }, 2600);
}, { threshold: .6 }).observe(trilho);

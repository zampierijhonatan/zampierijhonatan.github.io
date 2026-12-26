// Demonstrações do Apotraining e da Guarita. Funcionam com ou sem placa de vídeo.
const $ = (s, e = document) => e.querySelector(s), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Apotraining: a coluna de hoje soma carga x repetições. O contorno é o treino planejado; o preenchido, o que já foi feito.
{
  const antes = [1180, 1290, 1350, 1480, 1600], recorde = Math.max(...antes), teto = 2500, passo = 5, num = v => v.toLocaleString('pt-BR');
  const series = [{ kg: 50, r: 12 }, { kg: 60, r: 10 }, { kg: 65, r: 8 }], lista = $('#series'), barras = $('#barras'), soma = l => l.reduce((t, s) => t + s.kg * s.r, 0);
  lista.innerHTML = series.map((s, i) => `<li><b>${i + 1}</b><button data-menos="${i}" aria-label="Diminuir carga da série ${i + 1}">−</button><output>${s.kg} kg</output><button data-mais="${i}" aria-label="Aumentar carga da série ${i + 1}">+</button><small>${s.r} rep.</small><button class="feito" data-feito="${i}" aria-pressed="false" aria-label="Marcar série ${i + 1} como feita"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button></li>`).join('');
  barras.innerHTML = antes.map(v => `<i style="--v:${v / teto}"><span>${num(v)}</span></i>`).join('') + '<i class="hoje"><em></em><span></span></i>'; barras.style.setProperty('--r', recorde / teto);
  const pintar = () => {
    const feitas = series.filter(s => s.ok), feito = soma(feitas), plano = soma(series), bateu = feito > recorde, hoje = $('.hoje', barras);
    [...lista.children].forEach((li, i) => { const s = series[i]; li.classList.toggle('ok', !!s.ok); $('output', li).value = s.kg + ' kg'; $('.feito', li).setAttribute('aria-pressed', !!s.ok); });
    hoje.style.setProperty('--v', plano / teto); $('em', hoje).style.setProperty('--f', plano ? feito / plano : 0); hoje.classList.toggle('bateu', bateu); $('span', hoje).textContent = num(plano);
    const t = $('#treino-status'); t.classList.toggle('bateu', bateu);
    t.textContent = bateu ? `Novo recorde: ${num(feito)} kg` : feitas.length ? `${feitas.length} de ${series.length} séries, ${num(feito)} kg` : 'Marque a primeira série';
  };
  lista.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const { menos, mais, feito } = b.dataset;
    if (feito) series[feito].ok = !series[feito].ok; else { const s = series[mais ?? menos]; s.kg = Math.max(5, Math.min(80, s.kg + (mais ? passo : -passo))); }
    pintar();
  });
  pintar();
}

// Guarita: maquete em 3D. Sem placa de vídeo, a mesma maquete aparece em foto e a rota é desenhada por cima.
{
  const RUA = 5.8, casas = [3.2, 8.4, 13.6].flatMap((x, i) => [{ n: i + 1, x, y: .9 }, { n: i + 4, x, y: 7.9 }]).sort((a, b) => a.n - b.n);
  const camera = { fov: 26, pos: [8.07, 22.9, 25.08], alvo: [.05, -.45, .41] }, PROP = 1.6, mapa = $('#mapa'), viva = document.getElementById('filme').classList.contains('viva');
  // Posição na tela, em %, de um ponto da maquete.
  const projetar = (x, y, z, pos = camera.pos) => {
    const s = (a, b) => a.map((v, i) => v - b[i]), e = (a, b) => a.reduce((t, v, i) => t + v * b[i], 0), n = a => a.map(v => v / Math.hypot(...a)), c = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const f = n(s(camera.alvo, pos)), d = n(c(f, [0, 1, 0])), u = c(d, f), p = s([x - 9.5, z, y - 6], pos), t = Math.tan(camera.fov * Math.PI / 360) * e(p, f); return [50 + e(p, d) / t / PROP * 50, 50 - e(p, u) / t * 50];
  };
  mapa.innerHTML = `<img src="img/sem3d-condominio.webp" alt="Maquete de um condomínio com seis casas, portaria e um entregador de moto" width="1704" height="1065" loading="lazy"><canvas id="maquete" aria-hidden="true"></canvas><svg viewBox="0 0 160 100" aria-hidden="true"><polyline id="rota"/><circle id="ponto" r="1.3"/></svg>` + casas.map(({ n }) => `<button class="pino" data-casa="${n}" aria-label="Entrega para a casa ${n}">${n}</button>`).join('');
  let olho; const pinos = [...mapa.querySelectorAll('.pino')], pinar = pos => { olho = pos; pinos.forEach((b, i) => { const { x, y } = casas[i], [l, t] = projetar(x + 1.5, y + 1.4, 3.25, pos); b.style.left = l.toFixed(2) + '%'; b.style.top = t.toFixed(2) + '%'; }); }; pinar();
  const log = $('#conversa'), acoes = $('#autoriza'), tela2 = p => projetar(p[0], p[1], .12).map((v, i) => (i ? v : v * PROP).toFixed(2)).join();
  let m3 = null, vez = 0, alvo = null, tipo = 0, aqui = null, est = {};
  const mover = (x, y, ang, pontos) => { aqui = [x, y, ang, pontos]; if (m3) return m3.mover(x, y, ang, pontos); $('#rota').setAttribute('points', pontos ? pontos.map(tela2).join(' ') : ''); const [cx, cy] = tela2([x, y]).split(','); $('#ponto').setAttribute('cx', cx); $('#ponto').setAttribute('cy', cy); };
  const estado = e => { Object.assign(est, e); m3?.estado(est); };
  if (viva) new IntersectionObserver((e, o) => { if (!e.at(-1).isIntersecting) return; o.disconnect(); (async () => { try { const m = await import('./cenas.js?v=15'); m3 = await m.condominio($('#maquete'), { calmo, camera, casas, RUA, aoMover: pinar }); m3.estado(est); m3.mover(...aqui); mapa.classList.add('em3d'); } catch (x) { m3 = null; console.info('Maquete em foto', x.message); } })(); }, { rootMargin: '250% 0px' }).observe(mapa);

  const cargas = ['da farmácia', 'do mercado', 'da padaria'], marcar = (n, c) => pinos.forEach((b, i) => b.classList.toggle(c, i === n - 1));
  const falar = (quem, t) => { const p = document.createElement('p'); p.className = quem; p.textContent = t; log.append(p); while (log.scrollHeight > log.clientHeight + 1 && log.children.length > 1) log.firstChild.remove(); if (!calmo) p.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' }); return p; };
  const parar = () => { vez++; estado({ aberta: 0, acesa: 0, alvo: 0 }); mover(1.4, RUA + .1, 0); marcar(0, 'alvo'); marcar(0, 'recebeu'); };
  const escolher = n => { parar(); alvo = casas[n - 1]; marcar(n, 'alvo'); estado({ alvo: n }); log.replaceChildren(); falar('porteiro', `Oi! Chegou uma entrega ${cargas[tipo++ % 3]} para a casa ${n}. Pode entrar?`); acoes.hidden = false; };
  async function entrar() {
    const minha = vez, { n, x, y } = alvo, pontos = [[1.4, RUA + .1], ...(n < 4 ? [[x + 1.5, RUA], [x + 1.5, y + 3.75]] : [[x + 3.75, RUA], [x + 3.75, y + 1.4]])];
    const trechos = pontos.slice(1).map((p, i) => Math.hypot(p[0] - pontos[i][0], p[1] - pontos[i][1])), soma = trechos.reduce((a, b) => a + b), metros = Math.round(soma * 9), vira = n < 4 ? -Math.PI / 2 : Math.PI / 2;
    acoes.hidden = true; falar('morador', 'Pode entrar!'); estado({ aberta: 1 }); const s = falar('porteiro', `Cancela aberta. Faltam ${metros} m até a casa ${n}.`);
    if (!calmo) {
      await new Promise(r => setTimeout(r, 700)); if (minha !== vez) return; const dur = 1300 + soma * 190;
      const chegou = await new Promise(r => { let t0; const q = t => {
        if (minha !== vez) return r(false); t0 ??= t; const k = Math.min(1, (t - t0) / dur), e = k * k * (3 - 2 * k); let d = e * soma, i = 0; while (i < trechos.length - 1 && d > trechos[i]) d -= trechos[i++];
        const f = Math.min(1, d / trechos[i]), a = pontos[i], b = pontos[i + 1], c = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], curva = Math.max(0, Math.min(1, i ? .5 + d / .9 : .5 - (trechos[0] - d) / .9));
        mover(...c, vira * curva, [...pontos.slice(0, i + 1), c]); const texto = `Cancela aberta. Faltam ${Math.round(metros * (1 - e) / 5) * 5} m até a casa ${n}.`; if (s.textContent !== texto) s.textContent = texto; k < 1 ? requestAnimationFrame(q) : r(true); }; requestAnimationFrame(q); });
      if (!chegou) return;
    } else mover(...pontos[2], vira, pontos);
    s.textContent = 'Cancela aberta.'; estado({ aberta: 0, acesa: n }); marcar(n, 'recebeu'); falar('porteiro', `Entrega feita na casa ${n}. Toque em outra casa para repetir.`);
  }
  // A casa inteira responde ao mouse e ao toque, não só o número: as janelas acendem e o clique escolhe.
  const casaEm = e => {
    const b = e.target.closest('[data-casa]'); if (b) return +b.dataset.casa; const q = mapa.getBoundingClientRect(), px = (e.clientX - q.left) / q.width * 100, py = (e.clientY - q.top) / q.height * 100;
    const [p] = casas.map(({ n, x, y }) => { const [l, t] = projetar(x + 1.5, y + 1.4, 1.5, olho); return { n, d: Math.hypot(px - l, (py - t) / PROP) }; }).sort((a, b) => a.d - b.d); return p.d < 8 ? p.n : 0;
  };
  const sobre = n => { if (n === (est.sobre || 0)) return; estado({ sobre: n }); marcar(n, 'sobre'); mapa.style.cursor = n ? 'pointer' : ''; };
  mapa.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') sobre(casaEm(e)); }); mapa.addEventListener('pointerleave', () => sobre(0));
  mapa.addEventListener('click', e => { const n = casaEm(e); if (n) escolher(n); });
  acoes.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.value === 'sim') return entrar(); acoes.hidden = true; falar('morador', 'Não é para mim.'); falar('porteiro', 'Certo. A cancela continua fechada.'); });
  parar();
  // A primeira entrega já chega com a pergunta feita; quem visita só precisa responder.
  new IntersectionObserver((e, o) => { if (e.at(-1).isIntersecting) { o.disconnect(); if (!alvo) escolher(5); } }, { threshold: .4 }).observe(mapa);
}

// Troca de cursor entre as partes do site: o atual encolhe, como num clique, e volta transformado no próximo.
// Parado, quem aparece é o cursor do sistema (estilo.css), que não tem atraso. O desenho animado só entra durante a troca.
// Nome: ponto do clique (igual ao do estilo.css) e cor da onda.
const TIPOS = { martelo: [7, 14, '#fff3e4'], pincel: [7, 7, '#ff8a3d'], alfinete: [7, 7, '#ff5c4d'], garfo: [8, 8, '#ffb066'], cloche: [20, 6, '#c5ff80'], halter: [20, 20, '#c79bff'], chave: [8, 8, '#ffd166'], lapis: [7, 7, '#ffb03a'], aviao: [3, 4, '#1d1210'] };
const CENAS = ['martelo', 'alfinete', 'garfo', 'cloche'], PARTES = { outros: 'halter', guarita: 'chave', como: 'lapis', sobre: '', contato: 'aviao' };

if (matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const raiz = document.documentElement, filme = document.getElementById('filme'), tela = document.getElementById('tela');
  const caixa = document.createElement('div'); caixa.className = 'troca'; caixa.setAttribute('aria-hidden', 'true'); caixa.innerHTML = '<i></i>'; document.body.append(caixa);
  const onda = caixa.firstChild, figs = {}; let x = -1, y = -1, atual = null, vez = 0, saindo = 0;
  const buscar = () => { for (const [n, [px, py]] of Object.entries(TIPOS)) { const g = new Image(40, 40); g.alt = ''; g.src = `cursores/${n}-2x.png`; g.style.cssText = `left:${-px}px;top:${-py}px;transform-origin:${px}px ${py}px`; caixa.append(g); figs[n] = g; } };
  addEventListener('pointermove', buscar, { once: true });

  // null = botão, link ou menu: ali vale a mão ou a seta de sempre, sem animação.
  const qual = e => {
    if (!e || e.closest('a,button,.quero label,input[type=range],.topo')) return null; if (e.closest('.tons')) return 'pincel';
    if (e.closest('.filme')) return CENAS[filme.classList.contains('viva') ? tela.dataset.cena : e.closest('.palco') ? 2 : e.closest('[data-cena]')?.dataset.cena] ?? null;
    return PARTES[e.closest('section')?.id] ?? '';
  };
  const seguir = () => { caixa.style.transform = `translate(${x}px,${y}px)`; };
  const parar = () => { vez++; saindo = 0; raiz.classList.remove('trocando'); caixa.classList.remove('viva'); caixa.getAnimations({ subtree: true }).forEach(a => a.cancel()); };
  const trocar = async (de, para) => {
    parar(); const eu = vez, a = figs[de], b = figs[para]; if (!(a || b) || (a && !a.complete) || (b && !b.complete)) return;
    seguir(); caixa.classList.add('viva'); raiz.classList.add('trocando'); onda.style.color = TIPOS[para || de][2];
    const fim = q => q.finished.catch(() => {});
    if (a) await fim(a.animate([{ opacity: 1, transform: 'none' }, { opacity: 1, transform: 'scale(.42) rotate(-28deg)' }], { duration: 130, easing: 'cubic-bezier(.5,0,.9,.5)' })); if (eu !== vez) return;
    onda.animate([{ opacity: .95, transform: 'scale(.15)' }, { opacity: 0, transform: 'scale(1)' }], { duration: 460, easing: 'cubic-bezier(.1,.7,.3,1)' });
    if (b) await fim(b.animate([{ opacity: 1, transform: 'scale(.42) rotate(32deg)', easing: 'cubic-bezier(.2,.8,.4,1)' }, { opacity: 1, transform: 'scale(1.22) rotate(-7deg)', offset: .55, easing: 'ease-in-out' }, { opacity: 1, transform: 'none' }], { duration: 330, fill: 'forwards' })); if (eu !== vez) return;
    // O desenho espera o cursor do sistema voltar ao mesmo lugar, para não piscar.
    raiz.classList.remove('trocando'); saindo = 1; setTimeout(() => { if (eu === vez) parar(); }, b ? 130 : 330);
  };
  const ver = e => {
    if (x < 0) return; const n = qual(e || document.elementFromPoint(x, y)); if (n === null) { if (raiz.classList.contains('trocando')) parar(); return; }
    if (n === atual) return; const de = atual; atual = n; if (de !== null) trocar(de, n);
  };
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; x = e.clientX; y = e.clientY; if (saindo) parar(); else if (caixa.classList.contains('viva')) seguir(); ver(e.target); }, { passive: true });
  raiz.addEventListener('pointerleave', () => { x = -1; parar(); });
  // Rolando com o mouse parado: no filme quem avisa é a troca de cena; no resto, o que passou por baixo do ponteiro.
  new MutationObserver(() => ver()).observe(tela, { attributeFilter: ['data-cena'] });
  addEventListener('scroll', () => { if (x >= 0 && (!filme.classList.contains('viva') || filme.getBoundingClientRect().bottom < y || !CENAS.includes(atual))) ver(); }, { passive: true });
}

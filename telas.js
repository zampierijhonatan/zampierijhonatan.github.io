// Telas que passam para o lado, nas páginas da Platô e do Apotraining.
const telas = document.querySelector('#telas'), abas = [...document.querySelectorAll('.abas button')], legenda = document.querySelector('#legenda')
const calmo = matchMedia('(prefers-reduced-motion: reduce)')
let atual = 0
const marcar = n => {
  if (n === atual) return
  atual = n
  abas.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)))
  if (legenda) legenda.textContent = abas[n].dataset.legenda
}
const ir = n => telas.scrollTo({ left: n * telas.clientWidth, behavior: calmo.matches ? 'instant' : 'smooth' })
// A aba acompanha a tela que está mais visível, tanto no arraste quanto no clique.
telas.addEventListener('scroll', () => marcar(Math.max(0, Math.min(abas.length - 1, Math.round(telas.scrollLeft / telas.clientWidth)))), { passive: true })
abas.forEach((b, i) => b.addEventListener('click', () => ir(i)))
telas.addEventListener('keydown', e => {
  const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
  if (d) { e.preventDefault(); ir(Math.max(0, Math.min(abas.length - 1, atual + d))) }
})
new ResizeObserver(() => { telas.scrollLeft = atual * telas.clientWidth }).observe(telas)
// No computador, o mouse também arrasta.
let preso = null
telas.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.button) { preso = { x: e.clientX, s: telas.scrollLeft, n: atual }; telas.setPointerCapture(e.pointerId); telas.classList.add('presa') } })
telas.addEventListener('pointermove', e => { if (preso) telas.scrollLeft = preso.s - (e.clientX - preso.x) })
const soltar = e => {
  if (!preso) return
  const d = preso.x - e.clientX, n = Math.abs(d) > 50 ? preso.n + Math.sign(d) : preso.n
  preso = null; ir(Math.max(0, Math.min(abas.length - 1, n))); setTimeout(() => telas.classList.remove('presa'), calmo.matches ? 0 : 450)
}
telas.addEventListener('pointerup', soltar); telas.addEventListener('pointercancel', soltar)

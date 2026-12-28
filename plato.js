// Página da Platô: carrossel com as telas do sistema e o caixa de exemplo.
const telas = document.querySelector('#telas'), abas = [...document.querySelectorAll('.abas button')], legenda = document.querySelector('#legenda')
const calmo = matchMedia('(prefers-reduced-motion: reduce)')
let atual = 0
const marcar = n => {
  if (n === atual) return
  atual = n
  abas.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)))
  legenda.textContent = abas[n].dataset.legenda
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

// Cada pedido: falta receber → recebido → devolvido → falta receber.
const ESTADO = { falta: ['Falta receber', 'Receber', 'recebido'], recebido: ['Recebido', 'Devolver', 'devolvido'], devolvido: ['Devolvido', 'Refazer', 'falta'] }
const pedidos = [...document.querySelectorAll('#conta li')], soma = estado => pedidos.filter(l => l.dataset.estado === estado).reduce((t, l) => t + +l.dataset.valor, 0)
const contar = () => {
  const recebido = soma('recebido'), falta = soma('falta'), vendido = recebido + falta
  for (const [id, v] of Object.entries({ vendido, recebido, falta, devolvido: soma('devolvido') })) document.querySelector('#' + id).textContent = 'R$ ' + v
  document.querySelector('.faixa i').style.width = (vendido ? recebido / vendido * 100 : 0) + '%'
}
pedidos.forEach(l => l.querySelector('button').addEventListener('click', e => {
  l.dataset.estado = ESTADO[l.dataset.estado][2]
  const [nome, acao] = ESTADO[l.dataset.estado]
  l.querySelector('em').textContent = nome; e.currentTarget.textContent = acao; e.currentTarget.setAttribute('aria-label', acao + ': ' + l.querySelector('strong').textContent)
  contar()
}))
contar()

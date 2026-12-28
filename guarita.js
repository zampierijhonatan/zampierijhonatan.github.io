// Página da Guarita: as telas do sistema e o entregador que dá para arrastar.
import './telas.js'

// O mapa de exemplo mede 340 x 220 metros. A rota sai da portaria, sobe a avenida e vira para a casa 12.
const ROTA = [[170, 206], [170, 100], [285, 100]], LIMITE = 25
const bairro = document.querySelector('#bairro'), moto = document.querySelector('#moto'), aviso = document.querySelector('#aviso-rota'), fio = document.querySelector('#fio')
let x = 170, y = 180

// Ponto da rota mais perto do entregador e quanto falta de lá até a casa.
const medir = () => {
  let melhor = { longe: Infinity }
  ROTA.slice(1).forEach(([bx, by], i) => {
    const [ax, ay] = ROTA[i], dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)))
    const px = ax + t * dx, py = ay + t * dy, longe = Math.hypot(x - px, y - py)
    if (longe < melhor.longe) melhor = { longe, px, py, falta: Math.hypot(bx - px, by - py) + ROTA.slice(i + 2).reduce((s, [cx, cy], j) => s + Math.hypot(cx - ROTA[i + 1 + j][0], cy - ROTA[i + 1 + j][1]), 0) }
  })
  return melhor
}
const mostrar = () => {
  const { longe, px, py, falta } = medir(), fora = longe > LIMITE, chegou = !fora && falta < 15
  moto.style.left = x / 3.4 + '%'; moto.style.top = y / 2.2 + '%'
  for (const [k, v] of Object.entries({ x1: x, y1: y, x2: px, y2: py })) fio.setAttribute(k, v)
  bairro.dataset.estado = fora ? 'fora' : chegou ? 'chegou' : 'rota'
  aviso.innerHTML = fora ? `<strong>Fora da rota autorizada</strong>${Math.round(longe)} m longe do caminho combinado.` : chegou ? '<strong>Chegou à casa 12</strong>A portaria acompanha a entrega na tela.' : `<strong>Tudo certo</strong>Faltam ${Math.round(falta / 5) * 5} m até a casa 12.`
}
const mover = (nx, ny) => { x = Math.max(12, Math.min(328, nx)); y = Math.max(12, Math.min(208, ny)); mostrar() }
const seguir = e => { const r = bairro.getBoundingClientRect(); mover((e.clientX - r.left) / r.width * 340, (e.clientY - r.top) / r.height * 220) }
moto.addEventListener('pointerdown', e => { moto.setPointerCapture(e.pointerId); moto.classList.add('presa') })
moto.addEventListener('pointermove', e => { if (moto.hasPointerCapture(e.pointerId)) seguir(e) })
for (const fim of ['pointerup', 'pointercancel']) moto.addEventListener(fim, () => moto.classList.remove('presa'))
// Quem prefere pode tocar direto no lugar do mapa ou usar as setas do teclado.
bairro.addEventListener('click', e => { if (!moto.contains(e.target)) seguir(e) })
moto.addEventListener('keydown', e => {
  const d = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key]
  if (d) { e.preventDefault(); mover(x + d[0], y + d[1]) }
})
mostrar()

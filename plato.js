// Página da Platô: as telas do sistema e o caixa de exemplo.
import './telas.js'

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

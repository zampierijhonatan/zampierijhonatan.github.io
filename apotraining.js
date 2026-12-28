// Página do Apotraining: as telas do app e o ranking de exemplo.
import './telas.js'

const placar = document.querySelector('#placar'), lista = placar.querySelector('ol'), recado = placar.querySelector('output')
const series = [...placar.querySelectorAll('button')], linhas = [...lista.children], eu = lista.querySelector('.eu')
const calmo = matchMedia('(prefers-reduced-motion: reduce)'), kg = n => n.toLocaleString('pt-BR') + ' kg'
const total = l => +l.dataset.total
const somar = () => {
  eu.dataset.total = series.filter(b => b.getAttribute('aria-pressed') === 'true').reduce((t, b) => t + +b.dataset.valor, 0)
  const antes = new Map(linhas.map(l => [l, l.getBoundingClientRect().top]))
  const ordem = [...linhas].sort((a, b) => total(b) - total(a)), maior = total(ordem[0])
  lista.append(...ordem)
  for (const l of linhas) {
    l.querySelector('b').textContent = kg(total(l))
    l.querySelector('i').style.width = total(l) / maior * 100 + '%'
    const salto = antes.get(l) - l.getBoundingClientRect().top
    if (salto && !calmo.matches) l.animate([{ transform: `translateY(${salto}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' })
  }
  const pos = ordem.indexOf(eu), acima = ordem[pos - 1]
  recado.textContent = acima ? `Você está em ${pos + 1}º. Faltam ${kg(total(acima) - total(eu))} para alcançar ${acima.dataset.nome}.` : 'Você passou todo mundo.'
}
series.forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); somar() }))

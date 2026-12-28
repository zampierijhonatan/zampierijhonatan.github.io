function choose(selector, update) {
  const buttons = document.querySelectorAll(selector)
  for (const button of buttons) button.addEventListener('click', () => {
    for (const option of buttons) option.setAttribute('aria-pressed', String(button === option))
    update(button)
  })
}

choose('.paleta button', button => {
  const name = button.title
  const photo = document.querySelector('.ambiente img')
  photo.src = '../../img/sem3d-cozinha-' + name.toLowerCase() + '.webp'
  photo.alt = 'Armários de cozinha em ' + name
  document.querySelector('.paleta output').textContent = name
})
choose('.troca button', button => {
  const sheet = button.textContent === 'Planilha'
  document.querySelector('.painel').classList.toggle('planilha',sheet)
  document.querySelector('#aviso').textContent = sheet ? 'Selecione Sistema para registrar um pagamento.' : ''
})
const pay = document.querySelector('#baixar')
let paid = false
pay?.addEventListener('click', () => {
  paid = !paid
  document.querySelector('.painel').classList.toggle('pago',paid)
  document.querySelector('#resumo small').textContent = paid ? 'R$ 8.450 recebidos · R$ 0 em aberto' : 'R$ 5.200 recebidos · R$ 3.250 em aberto'
  document.querySelector('tbody td:last-child').textContent = paid ? 'Pago' : 'Em aberto'
  document.querySelector('#aviso').textContent = paid ? 'Pagamento registrado na simulação.' : 'Pagamento desfeito.'
  pay.textContent = paid ? 'Desfazer pagamento' : 'Registrar pagamento de #024'
})
const reserve = document.querySelector('#reservar')
const time = document.querySelector('.celular output')
let slot = '10:30'
choose('.horas button',button => {
  slot = button.textContent
  time.textContent = 'Terça às ' + slot
})
reserve?.addEventListener('click',()=>{
  const confirmed = document.querySelector('.celular').classList.toggle('confirmada')
  reserve.textContent = confirmed ? 'Escolher outro horário' : 'Simular reserva'
  time.textContent = (confirmed ? 'Reserva simulada ✓ Terça às ' : 'Terça às ') + slot
})


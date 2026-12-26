
(() => {
  const id = 'G-P0FQW0XW9T', key = 'jz-medicao-v1';
  const panel = document.querySelector('#metricas');
  const settings = document.querySelector('#privacidade');
  const production = location.hostname === 'jhonatanzampieri.com.br';
  let choice, active = false, loaded = false;
  try { choice = localStorage.getItem(key); } catch {}
  const service = () => document.body.dataset.service;
  function tag(){ window.dataLayer.push(arguments); }
  function enable(){
    if (!production || active) return;
    active = true;
    window['ga-disable-' + id] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    tag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  if (choice === 'yes') enable();
  panel.hidden = !!choice || !production;
  settings.addEventListener('click', () => {
    panel.classList.add('completo'); // quem abre pelo rodapé lê o texto inteiro, também no celular
    panel.hidden = false;
    settings.closest('footer').scrollIntoView({block:'end',behavior:'instant'}); // a faixa não tapa os links
    panel.querySelector('button').focus({preventScroll:true});
  });
  panel.addEventListener('click', e => {
    if (!e.target.matches('button')) return;
    panel.hidden = true;
    choice = e.target.value;
    try { localStorage.setItem(key,choice); } catch {}
    if (choice === 'yes') enable();
    else {
      active = false;
      window['ga-disable-' + id] = true;
      for (const cookie of ['_ga','_ga_' + id.slice(2)]) {
        document.cookie = cookie + '=; Max-Age=0; Path=/; Domain=' + location.hostname;
        document.cookie = cookie + '=; Max-Age=0; Path=/';
      }
    }
  });
  document.addEventListener('change', e => {
    if (active && e.target.matches('input[name="quero"]'))
      tag('event','select_content',{content_type:'servico',content_id:service(),servico:service()});
  });
  document.addEventListener('click', e => {
    const link = e.target.closest('a[data-zap],a#zap-final');
    if (!active || !link || e.defaultPrevented || !e.isTrusted) return;
    const form = link.id === 'zap-final';
    const params = {servico:service(),
      posicao:form ? 'formulario' : link.closest('footer') ? 'rodape' : 'topo'};
    if (link.target !== '_blank' && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.cancelable) {
      e.preventDefault();
      let sent = false;
      const go = () => { if (!sent) { sent = true; location.assign(link.href); } };
      params.event_callback = go;
      setTimeout(go,450);
    }
    tag('event','whatsapp_click',params);
  });
})();

const quote=document.querySelector('#zap-final')
document.querySelectorAll('.escolha input').forEach(input=>input.addEventListener('change',()=>{
  document.querySelector('#explicacao').textContent=input.dataset.info
  quote.href=input.value
}))
document.querySelectorAll('.tons button').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.tons button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
  document.querySelector('.foto').src='../img/sem3d-cozinha-'+btn.dataset.cor+'.webp'
  document.querySelector('.foto').alt='Cozinha com armários em '+btn.title
  document.querySelector('.tons output').textContent=btn.title
}))

const head=document.querySelector('.site-head');
const burger=document.querySelector('.burger');
if(head&&burger){
  burger.addEventListener('click',()=>{
    const open=head.classList.toggle('open');
    burger.setAttribute('aria-expanded',open);
    burger.setAttribute('aria-label',open?'Zavřít menu':'Otevřít menu');
  });
  document.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>{
    head.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Otevřít menu');
  }));
}

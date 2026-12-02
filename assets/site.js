(()=>{
const toggle=document.querySelector('.nav-toggle'),nav=document.querySelector('#primary-nav'),trigger=document.querySelector('.menu-trigger'),drop=document.querySelector('#service-menu');
const sync=(el,open)=>el.setAttribute('aria-expanded',String(open));
function showServices(open){drop.hidden=!open;sync(trigger,open)}
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');sync(toggle,open);if(!open)showServices(false)});
trigger.addEventListener('click',()=>showServices(drop.hidden));
document.addEventListener('click',e=>{if(!e.target.closest('.navgroup'))showServices(false)});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(!drop.hidden){showServices(false);trigger.focus()}else if(nav.classList.contains('open')){nav.classList.remove('open');sync(toggle,false);toggle.focus()}});
for(const form of document.querySelectorAll('form[data-email-quote]')){
 const btn=form.querySelector('button');btn.disabled=false;btn.hidden=false;
 form.addEventListener('submit',e=>{
  e.preventDefault();const data=new FormData(form), status=form.querySelector('[role=status]');
  const service=data.get('service');const subject='Cleaning quote request — '+service;
  const body=['Service: '+service,'Name: '+data.get('name'),'Address or ZIP: '+data.get('location'),'Phone: '+data.get('phone'),'Contact via: '+data.get('method'),...(data.get('notes')?['Details: '+data.get('notes')]:[])].join('\n');
  status.textContent='Review and send the draft in your email app. If it does not open, call or email us directly.';
  window.location.href='mailto:hello@housecleaningnowirvine.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 });
}
})();

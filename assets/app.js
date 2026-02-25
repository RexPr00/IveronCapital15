const body=document.body;const focusable='a,button,input,select,textarea,[tabindex]:not([tabindex="-1"])';
document.querySelectorAll('.lang-active').forEach(btn=>btn.addEventListener('click',e=>{const w=e.target.closest('.lang-wrap');w.classList.toggle('open');}));
document.addEventListener('click',e=>{if(!e.target.closest('.lang-wrap'))document.querySelectorAll('.lang-wrap').forEach(w=>w.classList.remove('open'));});
const drawer=document.querySelector('.drawer');const burger=document.querySelector('.burger');const closeBtn=document.querySelector('.drawer-close');let lastFocus;
function lock(v){body.style.overflow=v?'hidden':''}
function trap(container,e){if(e.key!=='Tab')return;const items=[...container.querySelectorAll(focusable)].filter(el=>!el.disabled);const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
function openDrawer(){if(!drawer)return;lastFocus=document.activeElement;drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');lock(true);drawer.querySelector('button,a')?.focus()}
function closeDrawer(){if(!drawer)return;drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');lock(false);lastFocus?.focus()}
burger?.addEventListener('click',openDrawer);closeBtn?.addEventListener('click',closeDrawer);drawer?.addEventListener('click',e=>{if(e.target===drawer)closeDrawer()});
const modal=document.querySelector('.modal');const openModal=document.querySelector('.privacy-open');const closeModalBtns=document.querySelectorAll('.modal-close,.modal-x');
function openM(){lastFocus=document.activeElement;modal.classList.add('open');modal.setAttribute('aria-hidden','false');lock(true);modal.querySelector('.modal-x').focus()}
function closeM(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');lock(false);lastFocus?.focus()}
openModal?.addEventListener('click',openM);closeModalBtns.forEach(b=>b.addEventListener('click',closeM));modal?.addEventListener('click',e=>{if(e.target===modal)closeM()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawer();closeM()}if(drawer?.classList.contains('open'))trap(drawer,e);if(modal?.classList.contains('open'))trap(modal,e)});
document.querySelectorAll('.faq-item summary').forEach(sum=>sum.addEventListener('click',e=>{e.preventDefault();const item=sum.parentElement;document.querySelectorAll('.faq-item[open]').forEach(el=>{if(el!==item)el.removeAttribute('open')});item.toggleAttribute('open');}));
const amountBtns=[...document.querySelectorAll('.segmented button')],slider=document.querySelector('.month-slider'),vals=[...document.querySelectorAll('.val')],pill=document.querySelector('.pill b');let amount=50000;
function fmt(n){return '$'+Math.round(n).toLocaleString('en-US')}function calc(){if(!slider)return;const m=Number(slider.value);pill.textContent=m;vals.forEach(v=>{const rate=Number(v.dataset.m);v.textContent=fmt(amount*Math.pow(1+rate,m/12));});}
amountBtns.forEach(b=>b.addEventListener('click',()=>{amountBtns.forEach(x=>x.classList.remove('active'));b.classList.add('active');amount=Number(b.dataset.amount);calc();}));slider?.addEventListener('input',calc);calc();
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:450,fill:'forwards'});io.unobserve(en.target)}}),{threshold:.1});document.querySelectorAll('.section article,h2,p').forEach(el=>io.observe(el));

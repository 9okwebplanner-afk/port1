const header=document.querySelector('#header');
const update=()=>header.classList.toggle('scrolled',window.scrollY>18);
update();
addEventListener('scroll',update,{passive:true});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{
   if(isIntersecting){target.classList.remove('queued');observer.unobserve(target);}
 }),{threshold:.09});
 document.querySelectorAll('.reveal').forEach(el=>{
   if(el.getBoundingClientRect().top>innerHeight){el.classList.add('queued');observer.observe(el);}
 });
}

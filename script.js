const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.primary-nav');
if(menuButton&&nav){
  menuButton.addEventListener('click',()=>{
    const isOpen=nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded',String(isOpen));
    menuButton.setAttribute('aria-label',isOpen?'Close navigation':'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded','false');
    menuButton.setAttribute('aria-label','Open navigation');
  }));
}
const sections=[...document.querySelectorAll('main section[id]')];
const links=[...document.querySelectorAll('.primary-nav a[href^="#"]')];
if('IntersectionObserver'in window&&links.length){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        links.forEach(link=>{
          const active=link.getAttribute('href')==='#'+entry.target.id;
          link.classList.toggle('active',active);
        });
      }
    });
  },{rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(section=>observer.observe(section));
}
const year=document.getElementById('year');
if(year)year.textContent=new Date().getFullYear();
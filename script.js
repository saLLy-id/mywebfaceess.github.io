// Smooth anchors
document.addEventListener('click', (e)=>{
    const a = e.target.closest('a[href^="#"]');
    if(!a) return;
    const target = document.querySelector(a.getAttribute('href'));
    if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
});

// Year in footer (if element exists)
const yearEl = document.getElementById('year');
if(yearEl){ yearEl.textContent = new Date().getFullYear(); }

// Scroll reveal
const revealEls = Array.from(document.querySelectorAll('.section h2, .card, .stack__group, .lead, .hero__photo-wrap, .hero__text'));
revealEls.forEach(el=> el.setAttribute('data-reveal',''));
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){ entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
  });
},{ threshold:.14 });
revealEls.forEach(el=> io.observe(el));

// Parallax-ish decorative orbs on canvas
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let w, h, orbs=[];
function resize(){ w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
window.addEventListener('resize', resize); resize();

function createOrbs(){
  const count = Math.min(28, Math.ceil((w*h)/55000));
  orbs = new Array(count).fill(0).map(()=>({
    x: Math.random()*w, y: Math.random()*h,
    r: 18+Math.random()*42,
    dx: (-.5+Math.random())*.25, dy:(-.5+Math.random())*.25,
    hue: 140 + Math.random()*30,
    alpha: .05 + Math.random()*.12
  }));
}
createOrbs();

let t=0;
function tick(){
  t += .005;
  ctx.clearRect(0,0,w,h);
  orbs.forEach(o=>{
    o.x += o.dx + Math.sin(t + o.r)*.05; o.y += o.dy + Math.cos(t + o.r)*.05;
    if(o.x<-50) o.x=w+50; if(o.x>w+50) o.x=-50; if(o.y<-50) o.y=h+50; if(o.y>h+50) o.y=-50;
    const grad = ctx.createRadialGradient(o.x,o.y,0,o.x,o.y,o.r);
    grad.addColorStop(0, `hsla(${o.hue}, 35%, 65%, ${o.alpha*2})`);
    grad.addColorStop(1, `hsla(${o.hue}, 25%, 20%, 0)`);
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(o.x,o.y,o.r,0,Math.PI*2); ctx.fill();
  });
  requestAnimationFrame(tick);
}
tick();

// Contact form handling → compose mailto link
const form = document.getElementById('contact-form');
if(form){
  const hint = document.getElementById('form-hint');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = (form.name.value || '').trim();
    const email = (form.email.value || '').trim();
    const phone = (form.phone.value || '').trim();
    const message = (form.message.value || '').trim();

    if(!name || !email || !message){
      if(hint) hint.textContent = 'Заполните имя, email и сообщение.';
      return;
    }
    const to = 'sofiaelinasergeevna@gmail.com';
    const subject = encodeURIComponent(`Запрос с сайта — ${name}`);
    const body = encodeURIComponent(`Имя: ${name}\nEmail: ${email}\nТелефон: ${phone}\n\nСообщение:\n${message}`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}



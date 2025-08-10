/* ================== NAV TOGGLE ================== */
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

/* ================== TYPEWRITER (roles) ================== */
const roles = ["UI/UX Designer", "Entrepreneur", "Full Stack Enthusiast"];
const typeEl = document.getElementById('typewriter');
let r = 0, i = 0, forward = true;

function typeLoop(){
  const txt = roles[r];
  if(forward){
    i++;
    typeEl.textContent = txt.slice(0, i);
    if(i === txt.length){ forward = false; setTimeout(typeLoop, 1000); return; }
  } else {
    i--;
    typeEl.textContent = txt.slice(0, i);
    if(i === 0){ forward = true; r = (r+1) % roles.length; setTimeout(typeLoop, 300); return; }
  }
  setTimeout(typeLoop, 80);
}
typeLoop();

/* ================== REVEAL ON SCROLL ================== */
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if(en.isIntersecting){
      en.target.classList.add('show');
      observer.unobserve(en.target);
    }
  });
}, {threshold: 0.18});
reveals.forEach(rEl => observer.observe(rEl));

/* ================== PROJECT MODAL ================== */
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalImgWrap = document.getElementById('modalImgWrap');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.project .view-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const project = e.target.closest('.project');
    const title = project.dataset.title;
    const desc = project.dataset.desc;
    const img = project.dataset.img;

    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalImgWrap.innerHTML = `<img src="${img}" alt="${title}">`;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden','false');
  });
});
modalClose.addEventListener('click', () => {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden','true');
});
modal.addEventListener('click', (e) => {
  if(e.target === modal) { modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); }
});

/* ================== FOOTER YEAR ================== */
document.getElementById('yr').textContent = new Date().getFullYear();

/* ================== EMAILJS CONTACT FORM ================== */
(function(){
  // Replace with your EmailJS public key from dashboard
  emailjs.init('rYVSXafJ-AFbSXMf3');
})();

const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', function(e){
  e.preventDefault();
  // Replace with your service ID and template ID
  const serviceID = 'service_t0i3whl';
  const templateID = 'template_sitc6ws';

  emailjs.sendForm(serviceID, templateID, this)
    .then(() => {
      alert('Message sent — thank you!');
      contactForm.reset();
    }, (err) => {
      console.error(err);
      alert('Failed to send. Check console and EmailJS config.');
    });
});

import { templates } from './templates.js';
import { initFormValidation } from './formValidation.js';

// Simple client-side router for a hash-based SPA
const routes = {
  '/': templates.home,
  '/projetos': templates.projects,
  '/sobre': templates.about,
  '/contato': templates.contact
};

const app = document.getElementById('app');
const navLinks = document.querySelectorAll('[data-link]');

function setActiveLink(path){
  navLinks.forEach(a=>{
    const href = a.getAttribute('href').replace('#','');
    if(href === path) a.classList.add('active'); else a.classList.remove('active');
  });
}

function render(){
  const path = location.hash.replace('#','') || '/';
  const view = routes[path] || templates.notFound;
  app.innerHTML = view();
  setActiveLink(path);
  // Initialize any JS required by the view
  const contactForm = document.getElementById('contact-form');
  if(contactForm){
    initFormValidation(contactForm);
  }
}

window.addEventListener('hashchange', render);
window.addEventListener('load', render);

// Expose for debugging (optional)
window.__ONG_YUKI__ = { render };

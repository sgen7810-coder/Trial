// Small interactive behaviors: menu toggle, smooth scroll, modal, contact toast, card tilt
document.addEventListener('DOMContentLoaded', () => {
  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length > 1 && href.startsWith('#')) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
          nav.classList.remove('open');
        }
      }
    });
  });

  // Project modal
  const modal = document.getElementById('projectModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTech = document.getElementById('modalTech');

  function openModal(data){
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalTech.textContent = data.tech;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-card').forEach(card => {
    // Card click opens modal with dataset info
    card.addEventListener('click', () => {
      openModal({
        title: card.dataset.title || 'Project',
        desc: card.dataset.desc || 'Description',
        tech: card.dataset.tech || ''
      });
    });

    // Tilt effect
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const rx = dy / rect.height * -8;
      const ry = dx / rect.width * 8;
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  modalBackdrop.addEventListener('click', closeModal);
  modalClose.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });

  // Contact form fake submit with validation and toast
  const contact = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  contact.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    if (!form.checkValidity()) {
      // Show simple feedback
      Array.from(form.elements).forEach(el => {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.style.boxShadow = el.checkValidity() ? '' : '0 0 0 3px rgba(220,38,38,0.08)';
        }
      });
      return;
    }
    // Fake submit
    toast.classList.add('show');
    setTimeout(()=> toast.classList.remove('show'), 3500);
    form.reset();
  });

  // Accessible focus trap for modal (simple)
  modal.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      const focusable = modal.querySelectorAll('button, a, [href], input, textarea');
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        last.focus();
        e.preventDefault();
      } else if (!e.shiftKey && document.activeElement === last) {
        first.focus();
        e.preventDefault();
      }
    }
  });

  // Add subtle parallax effect on hero card
  const heroCard = document.getElementById('heroCard');
  if (heroCard) {
    document.addEventListener('mousemove', (e) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const nx = (e.clientX / w - 0.5) * 12;
      const ny = (e.clientY / h - 0.5) * 8;
      heroCard.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
    });
  }
});
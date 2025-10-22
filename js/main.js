document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.getAttribute('data-open') === 'true';
      nav.setAttribute('data-open', String(!open));
    });
  }

  const form = document.getElementById('contactForm');
  const notice = document.getElementById('formNotice');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      notice.textContent = 'Enviando...';
      setTimeout(() => {
        form.reset();
        notice.textContent = 'Mensagem enviada. Obrigado pelo contato!';
      }, 800);
    });
  }
});
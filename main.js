// ====== CONFIGURÁ ESTO ======
const WHATSAPP = '549XXXXXXXXXX'; // código de país + área + número, sin + ni espacios. Ej: 5491123456789
const EMAIL = 'tu@mail.com';
// ============================

(function () {
  const waBase = 'https://wa.me/' + WHATSAPP;

  // WhatsApp y mail
  document.querySelectorAll('.js-wa').forEach(a => {
    a.href = waBase + '?text=' + encodeURIComponent('¡Hola Ian! Quiero consultar por una web.');
  });
  document.querySelectorAll('.js-mail').forEach(a => {
    a.href = 'mailto:' + EMAIL;
    a.textContent = EMAIL;
  });

  // Menú mobile
  const btn = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Botones de servicio → preseleccionan el servicio en el formulario
  const form = document.getElementById('form');
  const select = form.elements.servicio;
  document.querySelectorAll('[data-servicio]').forEach(a => {
    a.addEventListener('click', () => { select.value = a.dataset.servicio; });
  });

  // Formulario → mensaje de WhatsApp
  const err = form.querySelector('.form-err');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = form.elements;
    const nombre = f.nombre.value.trim();
    if (!nombre) {
      err.hidden = false;
      f.nombre.setAttribute('aria-invalid', 'true');
      f.nombre.focus();
      return;
    }
    err.hidden = true;
    f.nombre.removeAttribute('aria-invalid');
    const lines = [
      '¡Hola Ian! Quiero pedir un presupuesto.',
      '',
      '• Nombre: ' + nombre,
      f.empresa.value.trim() ? '• Marca/empresa: ' + f.empresa.value.trim() : null,
      '• Servicio: ' + f.servicio.value,
      f.web.value.trim() ? '• Web actual: ' + f.web.value.trim() : null,
    ].filter(l => l !== null);
    window.open(waBase + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });

  // Año del footer
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Pausar el video cuando no está en pantalla (ahorra batería y datos)
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        const v = en.target;
        if (en.isIntersecting) v.play().catch(() => {});
        else v.pause();
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('video[autoplay]').forEach(v => io.observe(v));
  }
})();

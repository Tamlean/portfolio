document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active', 'text-sky-700', 'font-medium');
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.observe').forEach((el) => observer.observe(el));

  document.querySelectorAll('[data-project-img]').forEach((wrap) => {
    const img = wrap.querySelector('img');
    const fallback = wrap.querySelector('[data-img-fallback]');
    if (!img) return;

    const showFallback = () => {
      img.style.display = 'none';
      if (fallback) fallback.style.display = 'flex';
    };

    const hideFallback = () => {
      img.style.display = 'block';
      if (fallback) fallback.style.display = 'none';
    };

    if (img.complete) {
      img.naturalWidth > 0 ? hideFallback() : showFallback();
    } else {
      showFallback();
    }

    img.addEventListener('load', hideFallback);
    img.addEventListener('error', showFallback);
  });
});

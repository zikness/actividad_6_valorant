
const brandLink = document.querySelector('.navbar-brand');
if (brandLink) {
  brandLink.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


const navLinks = document.querySelectorAll('#mainNav .nav-link');

navLinks.forEach((link) => {
  if (link.getAttribute('href') === '#') {
    link.classList.add('active');
  }
  link.addEventListener('click', () => {
    navLinks.forEach((l) => l.classList.remove('active'));
    link.classList.add('active');
  });
});

const searchForm  = document.querySelector('form[role="search"]');
const searchInput = document.querySelector('.search-input');
const searchBtn   = document.querySelector('.btn-search');

if (searchForm) {
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const term = searchInput.value.trim();

    if (!term) {
      searchInput.style.borderColor = '#e8a217';
      searchInput.focus();
      setTimeout(() => {
        searchInput.style.borderColor = '';
      }, 1200);
      return;
    }

    alert(`Buscando: "${term}"`);
    searchInput.value = '';
  });
}

const animTargets = document.querySelectorAll(
  '.content-card, .widget, .cta-block, .list-block, .multimedia-block'
);

animTargets.forEach((el) => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(18px)';
  el.style.transition = 'opacity .45s ease, transform .45s ease';
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target); 
      }
    });
  },
  { threshold: 0.12 }
);

animTargets.forEach((el) => observer.observe(el));

const footerCopy = document.querySelector('.footer-copy');
if (footerCopy) {
  const currentYear = new Date().getFullYear();
  footerCopy.innerHTML = footerCopy.innerHTML.replace('2026', currentYear);
}

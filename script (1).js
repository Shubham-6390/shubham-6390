// ===== Mobile nav toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // close menu after clicking a link (mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ===== Project filter =====
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('#projectGrid .project-card');

function applyFilter(filter) {
  filterButtons.forEach(b => b.classList.toggle('active', b.dataset.filter === filter));
  projectCards.forEach(card => {
    const match = filter === 'all' || card.dataset.cat === filter;
    card.style.display = match ? '' : 'none';
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
});

// Hero links like "See cloud projects" / "See robotics projects"
// jump to the Projects section with the matching filter already applied
document.querySelectorAll('[data-goto-filter]').forEach(link => {
  link.addEventListener('click', () => applyFilter(link.dataset.gotoFilter));
});

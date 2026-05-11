const sections = document.querySelectorAll('section');
const navBtns = document.querySelectorAll('.nav-btn');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 80) {
      current = sec.id;
    }
  });

  navBtns.forEach(btn => {
    btn.classList.remove('active');

    if (btn.getAttribute('href') === '#' + current) {
      btn.classList.add('active');
    }
  });
});
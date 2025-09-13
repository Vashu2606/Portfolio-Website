var typed = new Typed('#element', {
  strings: ['Frontend Developer', 'Video Editor', 'B.Tech Student'],
  typeSpeed: 50,
  backSpeed: 30,
  loop: true
});
 const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.05)';
        card.style.transition = '0.3s';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});
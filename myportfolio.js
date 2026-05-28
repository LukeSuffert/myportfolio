// Auto-update the project count label
const grid = document.getElementById('projects-grid');
const countEl = document.getElementById('project-count');
 
function updateCount() {
  const n = grid.querySelectorAll('.project-card').length;
  countEl.textContent = String(n).padStart(2, '0') + ' project' + (n !== 1 ? 's' : '');
}
 
updateCount();
 
// Subtle parallax tilt on project cards
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
 
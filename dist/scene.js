(() => {
  const scene = document.querySelector('.art');
  const cube = document.querySelector('.cube');
  const turn = document.querySelector('#turn');
  const motion = document.querySelector('#motion');
  const label = document.querySelector('#cube-face');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const faces = ['Rithikraj A','SkillPath','TeamSync','Software & AI'];
  let angle = 0;
  function setPlaying(playing) {
    scene.classList.toggle('is-playing', playing);
    motion.textContent = playing ? 'Pause' : 'Play';
    motion.setAttribute('aria-label', playing ? 'Pause cube animation' : 'Play cube animation');
    label.textContent = playing ? 'Auto-rotating' : faces[angle % 4];
  }
  turn.addEventListener('click', () => {
    angle += 1;
    cube.style.setProperty('--spin', angle * -90 + 'deg');
    setPlaying(false);
  });
  motion.addEventListener('click', () => setPlaying(!scene.classList.contains('is-playing')));
  function syncPreference() { motion.hidden = reduced.matches; if (reduced.matches) setPlaying(false); }
  reduced.addEventListener('change', syncPreference);
  syncPreference();
  setPlaying(false);
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.project-visual').forEach(panel => {
      panel.addEventListener('pointermove', e => {
        if (reduced.matches || e.pointerType === 'touch') return;
        const b = panel.getBoundingClientRect();
        panel.style.setProperty('--rx', (-(e.clientY - b.top - b.height / 2) / b.height * 13) + 'deg');
        panel.style.setProperty('--ry', ((e.clientX - b.left - b.width / 2) / b.width * 16) + 'deg');
      });
      panel.addEventListener('pointerleave', () => {
        panel.style.removeProperty('--rx'); panel.style.removeProperty('--ry');
      });
    });
  }
})();

const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
function toggleMenu(on) {
  links.classList.toggle('open', on);
  menu.setAttribute('aria-expanded', String(on));
}
menu.onclick = () => toggleMenu(!links.classList.contains('open'));
links.onclick = () => toggleMenu(false);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && links.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
const scenes = document.querySelectorAll('.scenes img');
const names = ['Braided river', 'River bend', 'Estuary'];
let current = 0;
document.querySelectorAll('[data-delta]').forEach(b => b.onclick = () => {
  current = (current + Number(b.dataset.delta) + scenes.length) % scenes.length;
  scenes.forEach((img, i) => img.classList.toggle('shown', i === current));
  document.querySelector('.scene-name').textContent = names[current];
  document.querySelector('.num').textContent = '0'+ (current + 1) +' / 03';
  document.querySelector('.meter i').style.transform = 'translateX('+ current * 100 +'%)';
});
const dialog = document.querySelector('dialog');
if (dialog) {
  dialog.onclick = e => { if (e.target.tagName !== 'IMG') dialog.close(); };
  document.querySelectorAll('[data-detail]').forEach(btn => btn.onclick = () => {
    const image = btn.querySelector('img');
    Object.assign(dialog.querySelector('img'), {src:image.src, alt:image.alt});
    dialog.showModal();
  });
}
const search = document.querySelector('#filter');
if (search) {
  const groups = [...document.querySelectorAll('.paper-group')];
  search.oninput = () => {
    const query = search.value.toLowerCase().trim();
    let count = 0;
    for (const group of groups) {
      for (const row of group.querySelectorAll('li')) {
        row.hidden = !row.textContent.toLowerCase().includes(query);
        if (!row.hidden) count++;
      }
      group.hidden = !group.querySelector('li:not([hidden])');
    }
    document.querySelector('#found').textContent = count ? count + (count===1?' paper':' papers') : 'No matches';
  };
  search.oninput();
}

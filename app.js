const COLORS = ['#fff176', '#ffab91', '#a5d6a7', '#81d4fa', '#f48fb1'];
const KEY = 'stick-notes';
const board = document.getElementById('board');
let notes = JSON.parse(localStorage.getItem(KEY) || '[]');
let current = COLORS[0];
let topZ = notes.reduce((m, n) => Math.max(m, n.z), 1);

const save = () => localStorage.setItem(KEY, JSON.stringify(notes));

function render(n) {
  const el = document.createElement('div');
  el.className = 'note';
  el.innerHTML = `<header><span class="dots"></span><button class="del" title="Delete">×</button></header><textarea placeholder="Write here..."></textarea>`;
  const ta = el.querySelector('textarea');
  const header = el.querySelector('header');
  ta.value = n.text;

  const apply = () => {
    el.style.left = n.x + 'px';
    el.style.top = n.y + 'px';
    el.style.width = n.w + 'px';
    el.style.height = n.h + 'px';
    el.style.background = n.color;
    el.style.zIndex = n.z;
  };
  apply();

  const front = () => { n.z = ++topZ; el.style.zIndex = n.z; save(); };
  el.addEventListener('pointerdown', front);

  COLORS.forEach(c => {
    const d = document.createElement('span');
    d.className = 'dot';
    d.style.background = c;
    d.onclick = () => { n.color = c; apply(); save(); };
    el.querySelector('.dots').append(d);
  });

  ta.oninput = () => { n.text = ta.value; save(); };
  el.querySelector('.del').onclick = () => {
    notes = notes.filter(x => x !== n);
    el.remove();
    save();
  };

  header.addEventListener('pointerdown', e => {
    if (e.target.closest('button, .dot')) return;
    const ox = e.clientX - n.x, oy = e.clientY - n.y;
    header.setPointerCapture(e.pointerId);
    const move = ev => {
      n.x = Math.max(0, ev.clientX - ox);
      n.y = Math.max(0, ev.clientY - oy);
      apply();
    };
    const up = () => {
      header.removeEventListener('pointermove', move);
      header.removeEventListener('pointerup', up);
      save();
    };
    header.addEventListener('pointermove', move);
    header.addEventListener('pointerup', up);
  });

  new ResizeObserver(() => {
    const w = el.offsetWidth, h = el.offsetHeight;
    if (w !== n.w || h !== n.h) { n.w = w; n.h = h; save(); }
  }).observe(el);

  board.append(el);
  return ta;
}

function add(x = 40 + Math.random() * 200, y = 40 + Math.random() * 120) {
  const n = { id: Date.now(), x, y, w: 200, h: 200, color: current, text: '', z: ++topZ };
  notes.push(n);
  save();
  render(n).focus();
}

const colorsEl = document.getElementById('colors');
COLORS.forEach(c => {
  const s = document.createElement('span');
  s.className = 'swatch' + (c === current ? ' active' : '');
  s.style.background = c;
  s.onclick = () => {
    current = c;
    colorsEl.querySelectorAll('.swatch').forEach(x => x.classList.toggle('active', x === s));
  };
  colorsEl.append(s);
});

document.getElementById('add').onclick = () => add();
const themeBtn = document.getElementById('theme');
const showTheme = () => {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeBtn.textContent = dark ? '☀ Light' : '☾ Dark';
  themeBtn.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  themeBtn.setAttribute('aria-label', themeBtn.title);
};
themeBtn.onclick = () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('stick-note-theme', t); } catch (e) {}
  showTheme();
};
showTheme();

board.addEventListener('dblclick', e => {
  if (e.target === board) add(e.offsetX, e.offsetY);
});

notes.forEach(render);

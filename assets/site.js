'use strict';

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const root = document.documentElement;
const darkMode = matchMedia('(prefers-color-scheme: dark)');
const themeButton = $('#theme-button');
let manualTheme = root.hasAttribute('data-theme');

function applyTheme(value) {
  root.dataset.theme = value;
  const label = 'Switch to ' + (value === 'dark' ? 'light' : 'dark') + ' mode';
  themeButton.title = label;
  themeButton.setAttribute('aria-label', label);
}
function followSystem() {
  if (!manualTheme) applyTheme(darkMode.matches ? 'dark' : 'light');
}
applyTheme(root.dataset.theme || (darkMode.matches ? 'dark' : 'light'));
darkMode.addEventListener('change', followSystem);
themeButton.addEventListener('click', () => {
  manualTheme = true;
  applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
  try { localStorage.setItem('zlb-theme', root.dataset.theme); } catch (e) {}
});

const onHome = Boolean($('.intro'));
if (!/Mac|iPhone|iPad/.test(navigator.platform)) {
  $('#search-button kbd').textContent='Ctrl K';
}
const dialog = $('#search-dialog');

const query = $('#query');
const results = $('#results');
const cv = $('.cv-link');
const home = onHome ? '' : 'index.html';

$$('dialog').forEach(box => {
  $('[data-dismiss]', box).onclick = () => box.close();
  let pressedOutside;
  const outside = e => {
    const r = box.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  box.addEventListener('pointerdown', e => { pressedOutside = outside(e); });
  box.addEventListener('click', e => { if (pressedOutside && outside(e)) box.close(); });
});

// Keep links from the CV page and older bookmarks working.
function jump(id) {
  if (!onHome) { location.href = home + '#' + id; return; }
  const target = document.getElementById(id);
  if (!target) return;
  if (location.hash !== '#' + id) location.hash = id;
  if (id === 'about') window.scrollTo(0,0);
  else target.scrollIntoView({block:'center'});
}
if (onHome) {
  $('.brand').href = '#about';
  const legacy = {'talk-details':'montreal', earlier:'now', measurement:'research', tow:'about', explore:'research', graph:'research'};
  const oldId = location.hash.slice(1);
  if (Object.hasOwn(legacy,oldId)) jump(legacy[oldId]);
}

const entries = [
  ['About Zakari L. Billo','Page','about','bio profile columbia university aging center biostatistician tow scholar'],
  ['Recent news','Page','now','talks announcements updates'],
  ['Curriculum vitae','PDF','cv','cv resume education experience awards skills download'],
  ['Montréal · Biology of Aging Symposium V','Talk','montreal','montreal talk nov 2026 discordance across experts and populations in estimation of causal inflamm aging networks presentation'],
  ['Graphical models for causal inference','Research','interests','causal discovery semiparametric estimation statistics methods'],
  ['Causal discovery and inflammation','Research','networks','aging cytokines inflammatory proteins networks'],
  ['Aging across organ systems','Research','aging','biological aging biomarkers'],
  ['Dr. Allison Aiello','Columbia profile','faculty:allison-aiello','aging'],
  ['Dr. Daniel Malinsky','Columbia profile','faculty:daniel-malinsky','biostatistics'],
  ['Dr. Alan Cohen','Columbia profile','faculty:alan-cohen','aging'],
  ['Aiello Research Group','Position','aiello','biostatistician september 2026'],
  ['MPH in Epidemiology at Columbia Mailman','Education','mph','applied biostatistics and epidemiology master degree concentration may 2026'],
  ['Email Zakari','Contact','email','zlb2008@cumc.columbia.edu mail'],
  ['GitHub','Contact','github','code zakbillo'],
  ['LinkedIn','Contact','linkedin','zakaribillo'],
  ['Switch light / dark mode','Action','theme','theme appearance night day'],
  ['Pause background animation','Action','motion','graph particles movement play resume']
];
function normalize(str) {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[-–·/]/g,' ');
}
let filtered = [], active = 0;
function choose(n, scroll=true) {
  if (!filtered.length) return;
  active = (n+filtered.length) % filtered.length;
  const el = results.children[active];
  Array.from(results.children).forEach(elem => elem.setAttribute('aria-selected',String(elem === el)));
  query.setAttribute('aria-activedescendant',el.id);
  if (scroll) el.scrollIntoView({block:'nearest'});
}
function drawResults() {
  const keys = normalize(query.value.trim()).split(/\s+/);
  filtered = entries.filter(row => keys.every(k => normalize(row.join(' ')).includes(k)));
  filtered.sort((a,b) => keys.filter(k => normalize(b[0]).includes(k)).length - keys.filter(k => normalize(a[0]).includes(k)).length);
  results.replaceChildren();
  query.removeAttribute('aria-activedescendant');
  $('#no-results').hidden = Boolean(filtered.length);
  filtered.forEach(([label, kind],i) => {
    const li = document.createElement('li');
    const detail = document.createElement('span');
    li.id = 'result-' + i;
    li.setAttribute('role','option');
    li.textContent = label;
    detail.textContent = kind;
    li.append(detail);
    li.onpointermove = e => { if (e.pointerType === 'mouse' && active !== i) choose(i,false); };
    li.onclick = () => activate(i);
    results.append(li);
  });
  results.scrollTop = 0;
  choose(0,false);
}
function activate(i) {
  if (!filtered[i]) return;
  const id = filtered[i][2];
  dialog.close();
  if (id === 'theme') { themeButton.click(); return; }

  if (id === 'cv') { cv.click(); return; }

  if (id === 'motion') { toggleMotion(); return; }
  if (id.startsWith('faculty:')) {
    location.href = 'https://www.publichealth.columbia.edu/profile/' + id.slice(8) + '-phd';
    return;
  }
  if (['email','github','linkedin'].includes(id)) { $('nav .' + id).click(); return; }
  jump(id);
}
function toggleSearch() {
  if (dialog.open) { dialog.close(); return; }
  query.value = '';
  dialog.showModal();
  drawResults();
  query.focus();
}
$('#search-button').onclick = toggleSearch;
document.addEventListener('keydown',e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (!e.repeat) toggleSearch();
  }
});
query.addEventListener('input',drawResults);
query.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    choose(active + (e.key === 'ArrowDown' ? 1 : -1));
  } else if (e.key === 'Enter') {
    e.preventDefault();
    activate(active);
  }
});

// The original site’s particles.js network. Keep the graph visible when motion is off.
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const motionEntry = entries.find(row => row[2] === 'motion');
let paused = motionPreference.matches;
let manualMotion = false;
try {
  const saved = localStorage.getItem('zlb-motion');
  if (saved === 'paused' || saved === 'running') {
    manualMotion = true;
    paused = saved === 'paused';
  }
} catch (e) {}
function applyMotion() {
  const graph = window.pJSDom?.[0]?.pJS;
  if (!graph) return;
  motionEntry[0] = (paused ? 'Resume' : 'Pause') + ' background animation';
  cancelAnimationFrame(graph.fn.drawAnimFrame);
  graph.particles.move.enable = !paused;
  graph.interactivity.events.onhover.enable = !paused;
  graph.fn.vendors.draw();
}
function toggleMotion() {
  manualMotion = true;
  paused = !paused;
  applyMotion();
  try { localStorage.setItem('zlb-motion',paused ? 'paused' : 'running'); } catch (e) {}
}
motionPreference.addEventListener('change',() => {
  if (manualMotion) return;
  paused = motionPreference.matches;
  applyMotion();
});
if (typeof window.particlesJS === 'function') {
  particlesJS("particles-js", {
    "particles": {
      "number": { "value": 80, "density": { "enable": true, "value_area": 600 } },
      "color": { "value": "#666666" },
      "shape": { "type": "circle" },
      "opacity": { "value": 0.5, "random": true },
      "size": { "value": 2.5, "random": true },
      "line_linked": {
        "enable": true,
        "distance": 180,
        "color": "#aaaaaa",
        "opacity": 0.5,
        "width": 1
      },
      "move": {
        "enable": true,
        "speed": 0.3,
        "direction": "none",
        "random": true,
        "straight": false,
        "out_mode": "out",
        "bounce": false
      }
    },
    "interactivity": {
      "detect_on": "window",
      "events": {
        "onhover": {
          "enable": true,
          "mode": "grab"
        },
        "onclick": { "enable": false },
        "resize": true
      },
      "modes": {
        "grab": {
          "distance": 220,
          "line_linked": {
            "opacity": 0.8
          }
        }
      }
    },
    "retina_detect": true
  });
  applyMotion();
} else {
  entries.splice(entries.indexOf(motionEntry),1);
}

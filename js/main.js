/* =====================================================
   TGM-CTF — main.js
   ===================================================== */

// ── Nav toggle (all pages) ────────────────────────────
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');
if (navToggle) {
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );
}

// ── Scroll reveal (all pages) ────────────────────────
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.member-card, .writeup-card, .writeup-card-full, .timeline-item, .about-card'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObs.observe(el);
});

// ── Counter animation (home only) ────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const step   = target / (1800 / 16);
  let current  = 0;
  const tick = () => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current < target) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { animateCounter(e.target); counterObs.unobserve(e.target); }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-value[data-target]').forEach(el => counterObs.observe(el));

// ── Terminal typewriter (home only) ──────────────────
const termBody = document.getElementById('terminal-body');
if (termBody) {
  const lines = [
    { text: '$ whoami',                   cls: 'cmd',  delay: 0    },
    { text: 'tgm-ctf',                    cls: '',     delay: 600  },
    { text: '$ cat /etc/mission',         cls: 'cmd',  delay: 1400 },
    { text: '// Break. Learn. Document.', cls: 'info', delay: 2200 },
    { text: '$ nmap -sV target.ctf',      cls: 'cmd',  delay: 3200 },
    { text: 'PORT   STATE  SERVICE',      cls: '',     delay: 4000 },
    { text: '22/tcp open   ssh',          cls: '',     delay: 4300 },
    { text: '80/tcp open   http',         cls: '',     delay: 4600 },
    { text: '[+] Done. Let the games begin.', cls: 'ok', delay: 5400 },
    { text: '$ _',                        cls: 'cmd',  delay: 6200 },
  ];
  lines.forEach(({ text, cls, delay }) => {
    setTimeout(() => {
      const p = document.createElement('p');
      if (cls) p.className = cls;
      p.textContent = text;
      termBody.appendChild(p);
    }, delay);
  });
}

// ── Active nav highlight on scroll (home only) ───────
const homeSections = document.querySelectorAll('section[id]');
if (homeSections.length) {
  const navAs = document.querySelectorAll('.nav-links a[href^="#"]');
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) navAs.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  homeSections.forEach(s => secObs.observe(s));
}

// ── Writeup filter + search (writeups/index.html) ────
const filterBar = document.querySelector('.filter-bar');
if (filterBar) {
  const cards      = document.querySelectorAll('.writeup-card-full');
  const searchInput= document.querySelector('.filter-search');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const noResults  = document.querySelector('.no-results');
  let activeFilter = 'all';

  function applyFilters() {
    const query = searchInput ? searchInput.value.toLowerCase() : '';
    let visible = 0;
    cards.forEach(card => {
      const cat   = card.dataset.cat || '';
      const text  = card.textContent.toLowerCase();
      const catOk = activeFilter === 'all' || cat === activeFilter;
      const txtOk = !query || text.includes(query);
      const show  = catOk && txtOk;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (noResults) noResults.style.display = visible === 0 ? '' : 'none';
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  if (searchInput) searchInput.addEventListener('input', applyFilters);
}

// ── TOC generator (individual writeup pages) ─────────
const article = document.querySelector('.writeup-article');
const tocList  = document.getElementById('toc-list');
if (article && tocList) {
  const headings = article.querySelectorAll('h2, h3');
  headings.forEach((h, i) => {
    if (!h.id) h.id = 'section-' + i;
    const li = document.createElement('li');
    li.className = h.tagName === 'H3' ? 'toc-h3' : '';
    const a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    li.appendChild(a);
    tocList.appendChild(li);
  });

  // Highlight active TOC item on scroll
  const tocLinks = tocList.querySelectorAll('a');
  const tocObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  headings.forEach(h => tocObs.observe(h));
}

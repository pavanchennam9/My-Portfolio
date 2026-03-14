/* ============================
   PORTFOLIO SCRIPT
   Pavan Chennam Portfolio
============================= */

// ---- Theme Toggle ----
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function setTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio-theme', theme);
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Load saved theme
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
setTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

// ---- Hamburger Menu ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ---- Navbar Scroll Effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ---- Scroll Reveal ----
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ---- Animated Skill Bars ----
const skillBars = document.querySelectorAll('.bar-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const width = bar.getAttribute('data-width');
      setTimeout(() => {
        bar.style.width = width + '%';
      }, 200);
      skillObserver.unobserve(bar);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => skillObserver.observe(bar));

// ---- Count Up Animation ----
const statNums = document.querySelectorAll('.stat-num');

function animateCount(el) {
  const target = parseInt(el.getAttribute('data-count'));
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(num => countObserver.observe(num));

// ---- Back To Top ----
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 500);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Contact Form ----
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

  try {
    const formData = new FormData(contactForm);
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });
    if (response.ok) {
      formSuccess.classList.add('show');
      contactForm.reset();
    } else {
      alert('Oops! There was a problem submitting the form.');
    }
  } catch (err) {
    alert('Error sending message: ' + err);
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    setTimeout(() => formSuccess.classList.remove('show'), 4000);
  }
});

// ---- Download Resume Button ----
const downloadBtn = document.getElementById('downloadBtn');
downloadBtn.addEventListener('click', (e) => {
  e.preventDefault();
  alert('Resume download will be available once you add your resume PDF file to the project folder.');
});

// ---- DOCUMENT CARD CLICK HANDLER ----
const viewerModal = document.getElementById('viewerModal');
const viewerFrame = document.getElementById('viewerFrame');

function closeViewer() {
  viewerModal.style.display = 'none';
  viewerFrame.src = '';
  viewerImg.src = '';
  document.body.classList.remove('modal-open');
}

// open modal when a cert-card has data-doc
document.querySelectorAll('.cert-card[data-doc]').forEach(card => {
  card.addEventListener('click', () => {
    let doc = card.getAttribute('data-doc');
    if (doc) {
      doc = encodeURI(doc);
      // if image type, swap to img element
      if (/\.(jpe?g|png|gif)$/i.test(doc)) {
        viewerFrame.style.display = 'none';
        viewerImg.src = doc;
        viewerImg.style.display = 'block';
      } else {
        viewerImg.style.display = 'none';
        viewerFrame.src = doc;
        viewerFrame.style.display = 'block';
      }
      viewerModal.style.display = 'flex';
      document.body.classList.add('modal-open');
    }
  });
});

// make achievements open viewer
document.querySelectorAll('.achieve-item[data-doc]').forEach(item => {
  item.addEventListener('click', () => {
    const doc = encodeURI(item.getAttribute('data-doc'));
    if (/\.(jpe?g|png|gif)$/i.test(doc)) {
      viewerFrame.style.display = 'none';
      viewerImg.src = doc;
      viewerImg.style.display = 'block';
    } else {
      viewerImg.style.display = 'none';
      viewerFrame.src = doc;
      viewerFrame.style.display = 'block';
    }
    viewerModal.style.display = 'flex';
    document.body.classList.add('modal-open');
  });
});

// close modal on escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && viewerModal.style.display === 'flex') {
    closeViewer();
  }
});

viewerModal.addEventListener('click', (e) => {
  if (e.target === viewerModal || e.target.classList.contains('modal-close')) {
    closeViewer();
  }
});

// ---- Active Nav Highlight on Scroll ----
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => link.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

// ---- Smooth anchor hover cursor trail ----
document.addEventListener('mousemove', (e) => {
  // lightweight cursor trail for desktop
  if (window.innerWidth < 768) return;
  const trail = document.createElement('div');
  trail.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--accent); opacity: 0.4;
    left: ${e.clientX - 3}px; top: ${e.clientY - 3}px;
    transition: opacity 0.5s;
  `;
  document.body.appendChild(trail);
  requestAnimationFrame(() => { trail.style.opacity = '0'; });
  setTimeout(() => trail.remove(), 600);
});

// ---- Typing effect for greeting ----
(function () {
  const taglineText = document.querySelector('.tagline-text');
  if (!taglineText) return;
  const original = taglineText.textContent;
  taglineText.textContent = '';
  let i = 0;
  function type() {
    if (i < original.length) {
      taglineText.textContent += original[i++];
      setTimeout(type, 60);
    }
  }
  setTimeout(type, 1000);
})();

// ---- Parallax Hero Orbs ----
window.addEventListener('mousemove', (e) => {
  if (window.innerWidth < 768) return;
  const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;
  document.querySelectorAll('.orb').forEach((orb, i) => {
    const strength = (i + 1) * 12;
    orb.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
  });
});

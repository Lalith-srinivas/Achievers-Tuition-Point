// =============================================
// ACHIEVERS TUITION POINT — script.js
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- CONFIG ----
  const PHONE    = '919989831499';
  const PHONE_DISPLAY = '9989831499';

  // ---- NAVBAR SCROLL EFFECT ----
  const navbar = document.getElementById('navbar');
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ---- HAMBURGER MENU ----
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  // ---- SMOOTH SCROLL ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ---- SCROLL REVEAL ----
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // staggered delay for grid children
        const siblings = Array.from(entry.target.parentElement.children);
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${idx * 0.08}s`;
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ---- ANIMATED COUNTERS ----
  const counters = document.querySelectorAll('.counter-value');
  let countersStarted = false;

  function animateCounter(el) {
    const target  = parseInt(el.getAttribute('data-target'), 10);
    const suffix  = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const step     = target / (duration / 16);
    let current    = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + suffix;
    }, 16);
  }

  const resultsSection = document.getElementById('results');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        counters.forEach(animateCounter);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  if (resultsSection) counterObserver.observe(resultsSection);

  // ---- ADMISSION FORM → WHATSAPP ----
  const admissionForm = document.getElementById('admissionForm');
  const successPopup  = document.getElementById('successPopup');
  const popupClose    = document.getElementById('popupClose');

  if (admissionForm) {
    admissionForm.addEventListener('submit', e => {
      e.preventDefault();

      const studentName = document.getElementById('studentName').value.trim();
      const parentName  = document.getElementById('parentName').value.trim();
      const classVal    = document.getElementById('classSelect').value;
      const phone       = document.getElementById('phoneNum').value.trim();
      const message     = document.getElementById('msgField').value.trim();

      if (!studentName || !parentName || !classVal || !phone) {
        showToast('⚠️ Please fill all required fields.');
        return;
      }

      if (!/^[6-9]\d{9}$/.test(phone)) {
        showToast('⚠️ Enter a valid 10-digit mobile number.');
        return;
      }

      const waMsg = `🎓 *New Admission Enquiry — Achievers Tuition Point*

👤 *Student Name:* ${studentName}
👨‍👩‍👦 *Parent Name:* ${parentName}
📚 *Class / Standard:* ${classVal}
📞 *Contact Number:* ${phone}
${message ? `💬 *Message:* ${message}` : ''}

_Sent from achieverstuitionpoint.in_`;

      const waURL = `https://wa.me/${PHONE}?text=${encodeURIComponent(waMsg)}`;

      // Show success popup
      successPopup.classList.add('show');
      admissionForm.reset();

      // Redirect to WhatsApp after short delay
      setTimeout(() => {
        window.open(waURL, '_blank');
      }, 1200);
    });
  }

  if (popupClose) {
    popupClose.addEventListener('click', () => {
      successPopup.classList.remove('show');
    });
  }

  if (successPopup) {
    successPopup.addEventListener('click', e => {
      if (e.target === successPopup) successPopup.classList.remove('show');
    });
  }

  // ---- TOAST NOTIFICATION ----
  function showToast(msg) {
    const existing = document.querySelector('.toast-msg');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.textContent = msg;
    toast.style.cssText = `
      position:fixed; bottom:32px; left:50%; transform:translateX(-50%);
      background:#0b2a8c; color:#fff; padding:14px 28px; border-radius:50px;
      font-size:0.9rem; font-weight:600; z-index:99999;
      box-shadow:0 8px 32px rgba(0,0,0,0.25);
      animation:fadeInUp 0.4s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
  }

  // ---- WHATSAPP CTA BUTTONS (dynamic) ----
  document.querySelectorAll('[data-wa]').forEach(btn => {
    btn.addEventListener('click', () => {
      const txt = btn.getAttribute('data-wa') || 'Hello! I want to enquire about admissions at Achievers Tuition Point.';
      window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(txt)}`, '_blank');
    });
  });

  // ---- CALL BUTTON ----
  document.querySelectorAll('[data-call]').forEach(btn => {
    btn.addEventListener('click', () => {
      window.location.href = `tel:+${PHONE}`;
    });
  });

  // ---- GALLERY LIGHTBOX (simple) ----
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const label = item.querySelector('.gal-text')?.textContent || 'Gallery Image';
      // Simple visual flash effect
      item.style.outline = '3px solid #f58d0a';
      setTimeout(() => item.style.outline = 'none', 600);
    });
  });

  // ---- ACTIVE NAV HIGHLIGHT ON SCROLL ----
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  function highlightNav() {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navAnchors.forEach(a => {
          a.style.color = '';
          if (a.getAttribute('href') === '#' + id) {
            a.style.color = '#f58d0a';
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNav);

  // ---- HERO PARALLAX (subtle) ----
  const heroBg = document.querySelector('.hero-bg-img');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      if (window.scrollY < window.innerHeight) {
        heroBg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
      }
    });
  }

  // ---- COURSE CARD HOVER RIPPLE ----
  document.querySelectorAll('.course-card').forEach(card => {
    card.addEventListener('mouseenter', function(e) {
      const rect = card.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute; border-radius:50%;
        width:200px; height:200px;
        background:rgba(255,255,255,0.08);
        transform:scale(0); animation:rippleOut 0.6s ease;
        left:${e.clientX - rect.left - 100}px;
        top:${e.clientY - rect.top - 100}px;
        pointer-events:none; z-index:2;
      `;
      card.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // Inject ripple keyframes
  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `
    @keyframes rippleOut {
      to { transform: scale(3); opacity: 0; }
    }
  `;
  document.head.appendChild(rippleStyle);

  console.log('%c🎓 Achievers Tuition Point — Website Ready', 'background:#0b2a8c;color:#f58d0a;font-size:14px;font-weight:bold;padding:8px 16px;border-radius:8px;');
});

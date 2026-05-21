// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelector('.loader-screen').classList.add('hidden');
  }, 2000);
});

// ===== PARTICLE BACKGROUND =====
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  const PARTICLE_COUNT = 60;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 229, 158, ${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0, 229, 158, ${0.08 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    requestAnimationFrame(animate);
  }
  animate();
})();

// ===== TYPING EFFECT =====
(function initTyping() {
  const el = document.getElementById('typing-text');
  if (!el) return;
  const texts = [
    'Front-End Developer',
    'Python Programmer',
    'Web App Developer',
    'Full-Stack Enthusiast'
  ];
  let textIdx = 0, charIdx = 0, isDeleting = false;

  function type() {
    const current = texts[textIdx];
    if (isDeleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx === current.length) {
      speed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      textIdx = (textIdx + 1) % texts.length;
      speed = 500;
    }
    setTimeout(type, speed);
  }
  setTimeout(type, 2500);
})();

// ===== NAVBAR SCROLL BEHAVIOR =====
(function initNavbar() {
  const nav = document.querySelector('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > lastScroll && currentScroll > 100) {
      nav.classList.add('hide-nav');
    } else {
      nav.classList.remove('hide-nav');
    }
    lastScroll = currentScroll;

    // Active link highlight
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-links a');
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 150;
      if (currentScroll >= top) current = sec.id;
    });
    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
})();

// ===== HAMBURGER MENU =====
(function initHamburger() {
  const btn = document.querySelector('.hamburger');
  const links = document.querySelector('.nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
    });
  });
})();

// ===== SCROLL REVEAL ANIMATIONS =====
(function initScrollReveal() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Add stagger delay
        const siblings = entry.target.parentElement.querySelectorAll(
          '.about-card, .project-card, .edu-card, .timeline-item, .skill-tag'
        );
        const index = Array.from(siblings).indexOf(entry.target);
        entry.target.style.transitionDelay = `${index * 0.1}s`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(
    '.about-card, .project-card, .edu-card, .timeline-item, .skill-tag'
  ).forEach(el => observer.observe(el));
})();

// ===== BACK TO TOP =====
(function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ===== SMOOTH SCROLL FOR NAV =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== CURSOR GLOW (desktop) =====
(function initCursor() {
  if (window.innerWidth < 900) return;
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  document.body.appendChild(dot);

  document.addEventListener('mousemove', (e) => {
    dot.style.left = e.clientX - 4 + 'px';
    dot.style.top = e.clientY - 4 + 'px';
  });
})();

// ===== EMAILJS CONTACT FORM =====
(function initContactForm() {
  // ============================================
  // SETUP INSTRUCTIONS (takes 3 minutes):
  // 1. Go to https://www.emailjs.com and sign up (free)
  // 2. Add an Email Service (Gmail, Outlook, etc.)
  //    - Click "Email Services" > "Add New Service"
  //    - Note your SERVICE ID (e.g., "service_abc123")
  // 3. Create an Email Template:
  //    - Click "Email Templates" > "Create New Template"
  //    - Use these template variables:
  //      Subject: {{subject}}
  //      Body: From: {{from_name}} ({{reply_to}})
  //            Message: {{message}}
  //    - Note your TEMPLATE ID (e.g., "template_xyz789")
  // 4. Get your Public Key:
  //    - Click "Account" > copy "Public Key"
  // 5. Replace the 3 values below:
  // ============================================

  const EMAILJS_PUBLIC_KEY = 'i2uM4e9Hcq-pZ1sSM';    // Replace with your key
  const EMAILJS_SERVICE_ID = 'service_us0fzf9';    // Replace with your service ID
  const EMAILJS_TEMPLATE_ID = 'template_jbk152n';  // Replace with your template ID

  // Initialize EmailJS
  if (typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const statusEl = document.getElementById('form-status');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Check if EmailJS is configured
    if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
      statusEl.textContent = '⚠️ EmailJS not configured yet. Check script.js for setup instructions.';
      statusEl.className = 'form-status error';
      return;
    }

    // Disable button
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>⏳</span> Sending...';
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    try {
      const templateParams = {
        from_name: form.from_name.value,
        reply_to: form.reply_to.value,
        subject: form.subject.value,
        message: form.message.value,
      };

      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);

      statusEl.textContent = '✅ Message sent successfully! I\'ll get back to you soon.';
      statusEl.className = 'form-status success';
      form.reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      statusEl.textContent = '❌ Failed to send. Please try again or email me directly.';
      statusEl.className = 'form-status error';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>🚀</span> Send Message';
    }
  });
})();

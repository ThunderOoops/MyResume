/* =============================================
   RAM RESUME — script.js
   Scroll animations + micro-interactions
============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ── INTERSECTION OBSERVER: animate sections & cards in on scroll ──
  const sections = document.querySelectorAll('.section');
  const cards = document.querySelectorAll('.project-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger siblings slightly
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach(el => observer.observe(el));
  cards.forEach(el => observer.observe(el));


  // ── SKILL TAG: ripple click effect ──
  document.querySelectorAll('.tag-item').forEach(tag => {
    tag.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        width: 80px; height: 80px;
        background: rgba(0,220,150,0.15);
        transform: scale(0);
        animation: rippleAnim 0.5s linear;
        left: ${e.offsetX - 40}px;
        top: ${e.offsetY - 40}px;
        pointer-events: none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
    });
  });

  // Inject ripple keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleAnim {
      to { transform: scale(2.5); opacity: 0; }
    }
  `;
  document.head.appendChild(style);


  // ── PROJECT CARDS: animated number counter on hover (lines of code Easter egg) ──
  const projectData = {
    'proj-ironblood':  { stat: '2,400', label: 'lines of code' },
    'proj-gaming':     { stat: '1,800', label: 'lines of code' },
    'proj-portfolio':  { stat: '1,200', label: 'lines of code' },
  };

  Object.entries(projectData).forEach(([id, data]) => {
    const card = document.getElementById(id);
    if (!card) return;

    const badge = card.querySelector('.project-badge');
    const originalText = badge.textContent;

    card.addEventListener('mouseenter', () => {
      badge.style.transition = 'all 0.25s';
      badge.textContent = `~ ${data.stat} ${data.label}`;
    });

    card.addEventListener('mouseleave', () => {
      badge.textContent = originalText;
    });
  });


  // ── SMOOTH CURSOR GLOW (desktop only) ──
  if (window.matchMedia('(hover: hover)').matches) {
    const glow1 = document.querySelector('.glow-1');
    const glow2 = document.querySelector('.glow-2');

    let mouseX = 0, mouseY = 0;
    let g1X = 0, g1Y = 0;
    let g2X = 0, g2Y = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateGlow() {
      // Lazy follow — glow trails cursor smoothly
      g1X += (mouseX - g1X) * 0.06;
      g1Y += (mouseY - g1Y) * 0.06;
      g2X += (mouseX - g2X) * 0.03;
      g2Y += (mouseY - g2Y) * 0.03;

      if (glow1) {
        glow1.style.left = `${g1X - 300}px`;
        glow1.style.top  = `${g1Y - 300}px`;
      }
      if (glow2) {
        glow2.style.left = `${g2X - 250}px`;
        glow2.style.top  = `${g2Y - 250}px`;
      }

      requestAnimationFrame(animateGlow);
    }

    animateGlow();
  }


  // ── HEADER: staggered entry for contact items ──
  document.querySelectorAll('.contact-list li').forEach((li, i) => {
    li.style.opacity = '0';
    li.style.transform = 'translateX(20px)';
    li.style.transition = `opacity 0.4s ease ${0.4 + i * 0.1}s, transform 0.4s ease ${0.4 + i * 0.1}s`;
    setTimeout(() => {
      li.style.opacity = '1';
      li.style.transform = 'translateX(0)';
    }, 100);
  });


  // ── FOOTER: typing effect on "Open to Fresher Opportunities" ──
  const footerAccent = document.querySelector('.footer .mono.accent');
  if (footerAccent) {
    const fullText = footerAccent.textContent;
    footerAccent.textContent = '';
    footerAccent.style.borderRight = '2px solid #00dc96';

    let idx = 0;
    const typeInterval = setInterval(() => {
      footerAccent.textContent += fullText[idx];
      idx++;
      if (idx >= fullText.length) {
        clearInterval(typeInterval);
        // blink then remove cursor
        setTimeout(() => {
          footerAccent.style.borderRight = 'none';
        }, 1200);
      }
    }, 55);
  }


  // ── PRINT BUTTON: Ctrl+P or Cmd+P hint in console ──
  console.log('%c📄 RAM — Resume', 'font-size:16px; font-weight:bold; color:#00dc96;');
  console.log('%cPress Ctrl+P (or Cmd+P on Mac) to print / save as PDF.', 'font-size:13px; color:#8888a8;');

});
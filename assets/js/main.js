// Footer year
document.querySelectorAll('.year').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
}

// Reveal-on-scroll animation
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

// Terminal typing effect
const terminalBody = document.getElementById('terminal-body');
if (terminalBody) {
  let lines = [];
  try {
    lines = JSON.parse(terminalBody.getAttribute('data-lines') || '[]');
  } catch (e) {
    lines = [];
  }

  let lineIndex = 0;
  let charIndex = 0;

  function typeNextLine() {
    if (lineIndex >= lines.length) return;
    const line = lines[lineIndex];

    let lineEl = terminalBody.querySelector(`[data-line-index="${lineIndex}"]`);
    if (!lineEl) {
      lineEl = document.createElement('div');
      lineEl.className = 'term-line';
      lineEl.setAttribute('data-line-index', lineIndex);
      lineEl.innerHTML = `<span class="term-prompt">${line.prompt}</span><span class="term-text"></span>`;
      terminalBody.appendChild(lineEl);
    }

    const textSpan = lineEl.querySelector('.term-text');
    if (charIndex <= line.text.length) {
      textSpan.textContent = line.text.slice(0, charIndex);
      charIndex++;
      setTimeout(typeNextLine, 18 + Math.random() * 25);
    } else {
      charIndex = 0;
      lineIndex++;
      setTimeout(typeNextLine, 350);
    }
  }

  typeNextLine();
}

// Video: play/pause toggle for on-page video (in case custom controls are added later)
const introVideo = document.getElementById('intro-video');
if (introVideo) {
  introVideo.addEventListener('play', () => {
    console.log('Intro video started playing');
  });
}

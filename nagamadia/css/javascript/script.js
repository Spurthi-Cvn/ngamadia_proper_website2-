// === Navigation Toggle ===
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('show');
  });
}

// === Back to Top ===
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTop.style.display = 'block';
  } else {
    backToTop.style.display = 'none';
  }
});

// === Stats Counter Animation ===
  const counters = document.querySelectorAll('.stat-number');
  const speed = 200;

  const animateCounters = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-count');
        const count = +counter.innerText;
        const inc = target / speed;

        if (count < target) {
          counter.innerText = Math.ceil(count + inc);
          setTimeout(updateCount, 30);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  };

  // Trigger animation when the page loads
  window.addEventListener('DOMContentLoaded', animateCounters);


// Run counter when visible
const statsSection = document.querySelector('.stats-section');
if (statsSection) {
  window.addEventListener('scroll', () => {
    const sectionPos = statsSection.getBoundingClientRect().top;
    if (sectionPos < window.innerHeight) {
      animateCounters();
    }
  });
}

// === Lightbox for Clients Gallery ===
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const galleryImgs = document.querySelectorAll('.clients-gallery img');
const closeBtn = document.querySelector('.lightbox .close');

if (galleryImgs) {
  galleryImgs.forEach(img => {
    img.addEventListener('click', () => {
      lightbox.style.display = 'block';
      lightboxImg.src = img.src;
    });
  });
}

if (closeBtn) {
  closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
  });
}

// === Contact Form Validation ===
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you soon.');
    contactForm.reset();
  });
}

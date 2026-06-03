// ==================== GSAP & LENIS INITIALIZATION ====================

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Sync Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

// ==================== NAVBAR FUNCTIONALITY ====================

class Navbar {
  constructor() {
    this.navbar = document.querySelector('.navbar');
    this.navbarToggle = document.querySelector('.navbar-toggle');
    this.navbarMenu = document.querySelector('.navbar-menu');
    this.navbarLinks = document.querySelectorAll('.navbar-link');
    this.isScrolled = false;
    
    this.init();
  }

  init() {
    // Sticky navbar on scroll with throttle
    window.addEventListener('scroll', () => this.handleScroll());
    
    // Mobile menu toggle
    if (this.navbarToggle) {
      this.navbarToggle.addEventListener('click', () => this.toggleMenu());
    }
    
    // Close menu on link click
    this.navbarLinks.forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeMenu();
      }
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!this.navbar.contains(e.target) && this.navbarMenu.classList.contains('active')) {
        this.closeMenu();
      }
    });
  }

  handleScroll() {
    const scrollPosition = window.scrollY;
    
    if (scrollPosition > 50 && !this.isScrolled) {
      this.navbar.classList.add('scrolled');
      this.isScrolled = true;
    } else if (scrollPosition <= 50 && this.isScrolled) {
      this.navbar.classList.remove('scrolled');
      this.isScrolled = false;
    }
  }

  toggleMenu() {
    if (this.navbarMenu.classList.contains('active')) {
      this.closeMenu();
    } else {
      this.openMenu();
    }
  }

  openMenu() {
    this.navbarMenu.classList.add('active');
    if (this.navbarToggle) {
      this.navbarToggle.classList.add('active');
    }
    document.body.style.overflow = 'hidden';
  }

  closeMenu() {
    this.navbarMenu.classList.remove('active');
    if (this.navbarToggle) {
      this.navbarToggle.classList.remove('active');
    }
    document.body.style.overflow = 'auto';
  }
}

new Navbar();

// ==================== COUNTER ANIMATION ====================

class Counter {
  constructor(element, target) {
    this.element = element;
    this.target = parseInt(target);
    this.current = 0;
    this.duration = 2000; // 2 seconds
    this.startTime = null;
  }

  animate(timestamp) {
    if (!this.startTime) {
      this.startTime = timestamp;
    }

    const elapsed = timestamp - this.startTime;
    const progress = Math.min(elapsed / this.duration, 1);
    
    // Easing function
    const easeProgress = this.easeOutQuad(progress);
    this.current = Math.floor(this.target * easeProgress);

    // Format number based on size
    if (this.current >= 1000000) {
      this.element.textContent = (this.current / 1000000).toFixed(1) + 'M';
    } else if (this.current >= 1000) {
      this.element.textContent = (this.current / 1000).toFixed(0) + 'K';
    } else {
      this.element.textContent = this.current.toLocaleString();
    }

    if (progress < 1) {
      requestAnimationFrame((t) => this.animate(t));
    }
  }

  easeOutQuad(t) {
    return t * (2 - t);
  }

  start() {
    requestAnimationFrame((t) => this.animate(t));
  }
}

// Initialize counters on scroll
const initializeCounters = () => {
  const counters = document.querySelectorAll('.counter');
  const statsSection = document.querySelector('.stats');
  
  if (!statsSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.hasAttribute('data-counted')) {
        entry.target.setAttribute('data-counted', 'true');
        
        counters.forEach(counter => {
          const target = counter.getAttribute('data-target');
          const counterObj = new Counter(counter, target);
          counterObj.start();
        });
        
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(statsSection);
};

window.addEventListener('load', initializeCounters);

// ==================== GSAP ANIMATIONS ====================

// Hero section animations with GSAP
const heroTimeline = gsap.timeline();

heroTimeline
  .from('.hero-title', {
    duration: 0.8,
    opacity: 0,
    y: 50,
    ease: 'power3.out'
  }, 0)
  .from('.hero-subtitle', {
    duration: 0.8,
    opacity: 0,
    y: 30,
    ease: 'power3.out'
  }, 0.2)
  .from('.hero-cta .btn', {
    duration: 0.8,
    opacity: 0,
    y: 30,
    stagger: 0.2,
    ease: 'power3.out'
  }, 0.4);

// Scroll-triggered animations
gsap.utils.toArray('.card').forEach((card) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    duration: 0.6,
    opacity: 0,
    y: 30,
    ease: 'power3.out'
  });
});

// Animate sections on scroll
gsap.utils.toArray('section').forEach((section) => {
  const heading = section.querySelector('h2');
  if (heading) {
    gsap.from(heading, {
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        toggleActions: 'play none none none'
      },
      duration: 0.8,
      opacity: 0,
      x: -30,
      ease: 'power3.out'
    });
  }
});

// ==================== FAQ TOGGLE ====================

class FAQ {
  constructor() {
    this.faqItems = document.querySelectorAll('.faq-item');
    this.init();
  }

  init() {
    this.faqItems.forEach(item => {
      const header = item.querySelector('h4');
      header.addEventListener('click', () => this.toggle(item));
    });
  }

  toggle(item) {
    const paragraph = item.querySelector('p');
    const icon = item.querySelector('i');
    const isOpen = paragraph.style.display !== 'none' && paragraph.style.display !== '';

    // Close all others
    this.faqItems.forEach(faq => {
      if (faq !== item) {
        faq.querySelector('p').style.display = 'none';
        faq.querySelector('i').classList.remove('fa-minus');
        faq.querySelector('i').classList.add('fa-plus');
      }
    });

    // Toggle current
    if (isOpen) {
      paragraph.style.display = 'none';
      icon.classList.remove('fa-minus');
      icon.classList.add('fa-plus');
    } else {
      paragraph.style.display = 'block';
      icon.classList.remove('fa-plus');
      icon.classList.add('fa-minus');
      
      // Animate opening
      gsap.from(paragraph, {
        duration: 0.4,
        opacity: 0,
        height: 0,
        ease: 'power2.out'
      });
    }
  }
}

window.addEventListener('load', () => {
  const faqSection = document.querySelector('.faq');
  if (faqSection) {
    new FAQ();
  }
});

// ==================== PARALLAX EFFECT ====================

class ParallaxEffect {
  constructor() {
    this.elements = document.querySelectorAll('.parallax');
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => this.handleParallax());
  }

  handleParallax() {
    this.elements.forEach(element => {
      const scrollPosition = window.scrollY;
      const elementPosition = element.offsetTop;
      const distance = scrollPosition - elementPosition;
      const offset = distance * 0.5;

      gsap.to(element, {
        y: offset,
        duration: 0.5,
        overwrite: 'auto'
      });
    });
  }
}

new ParallaxEffect();

// ==================== SMOOTH REVEAL ANIMATIONS ====================

class RevealOnScroll {
  constructor() {
    this.elements = document.querySelectorAll('.reveal');
    this.init();
  }

  init() {
    this.elements.forEach(element => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            gsap.to(entry.target, {
              duration: 0.8,
              opacity: 1,
              y: 0,
              ease: 'power3.out'
            });
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });

      observer.observe(element);
    });
  }
}

new RevealOnScroll();

// ==================== BUTTON HOVER EFFECTS ====================

class ButtonHover {
  constructor() {
    this.buttons = document.querySelectorAll('.btn');
    this.init();
  }

  init() {
    this.buttons.forEach(btn => {
      btn.addEventListener('mouseenter', (e) => this.handleHover(e));
      btn.addEventListener('mouseleave', (e) => this.handleLeave(e));
    });
  }

  handleHover(e) {
    const btn = e.target.closest('.btn');
    gsap.to(btn, {
      duration: 0.3,
      scale: 1.05,
      ease: 'power2.out'
    });
  }

  handleLeave(e) {
    const btn = e.target.closest('.btn');
    gsap.to(btn, {
      duration: 0.3,
      scale: 1,
      ease: 'power2.out'
    });
  }
}

new ButtonHover();

// ==================== FORM VALIDATION ====================

class FormValidator {
  constructor() {
    this.forms = document.querySelectorAll('form');
    this.init();
  }

  init() {
    this.forms.forEach(form => {
      form.addEventListener('submit', (e) => this.handleSubmit(e, form));
    });
  }

  handleSubmit(e, form) {
    e.preventDefault();
    
    const isValid = this.validate(form);
    
    if (isValid) {
      this.showSuccess(form);
    } else {
      this.showError(form);
    }
  }

  validate(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        this.highlightError(input);
      } else {
        this.clearError(input);
      }
    });

    return isValid;
  }

  highlightError(input) {
    input.style.borderColor = 'var(--red)';
    input.style.boxShadow = '0 0 0 3px rgba(225, 6, 0, 0.1)';
  }

  clearError(input) {
    input.style.borderColor = '';
    input.style.boxShadow = '';
  }

  showSuccess(form) {
    this.showToast('Formulaire envoyé avec succès!', 'success');
    form.reset();
  }

  showError(form) {
    this.showToast('Veuillez remplir tous les champs', 'error');
  }

  showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type} toast-enter`;
    toast.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      padding: 1rem 1.5rem;
      background: ${type === 'success' ? 'var(--red)' : 'var(--black)'};
      color: white;
      border-radius: 4px;
      font-weight: 600;
      z-index: var(--z-toast);
      max-width: 400px;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-exit');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
}

new FormValidator();

// ==================== INTERSECTION OBSERVER FOR LAZY LOADING ====================

const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.classList.add('loaded');
      observer.unobserve(img);
    }
  });
});

document.querySelectorAll('img[data-src]').forEach(img => {
  imageObserver.observe(img);
});

// ==================== SCROLL-TO-TOP BUTTON ====================

class ScrollToTop {
  constructor() {
    this.button = document.getElementById('scrollToTop');
    if (!this.button) {
      this.createButton();
    }
    this.init();
  }

  createButton() {
    this.button = document.createElement('button');
    this.button.id = 'scrollToTop';
    this.button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    this.button.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 50px;
      height: 50px;
      background: var(--red);
      color: white;
      border: none;
      border-radius: 50%;
      cursor: pointer;
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 999;
      transition: all 0.3s ease;
      font-size: 1.2rem;
    `;
    document.body.appendChild(this.button);
  }

  init() {
    window.addEventListener('scroll', () => this.handleScroll());
    this.button.addEventListener('click', () => this.scrollToTop());
  }

  handleScroll() {
    if (window.scrollY > 300) {
      this.button.style.display = 'flex';
      gsap.to(this.button, {
        opacity: 1,
        scale: 1,
        duration: 0.3,
        overwrite: 'auto'
      });
    } else {
      gsap.to(this.button, {
        opacity: 0,
        scale: 0.8,
        duration: 0.3,
        onComplete: () => {
          this.button.style.display = 'none';
        },
        overwrite: 'auto'
      });
    }
  }

  scrollToTop() {
    lenis.scrollTo(0, {
      duration: 1.5,
      easing: (t) => 1 - Math.pow(1 - t, 3)
    });
  }
}

new ScrollToTop();

// ==================== INIT ON PAGE LOAD ====================

window.addEventListener('load', () => {
  // Update ScrollTrigger after images load
  ScrollTrigger.refresh();
  
  // Add animation class to body
  document.body.classList.add('page-enter');
});

// ==================== UTILITY FUNCTIONS ====================

// Debounce function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    debounce,
    throttle,
    Navbar,
    Counter,
    FAQ,
    RevealOnScroll,
    ButtonHover,
    FormValidator
  };
}

console.log('FITNOVA - Push Beyond Limits. Site loaded successfully! 💪');

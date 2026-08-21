/**
 * BuildSpace - Main JavaScript
 * Real Estate Construction & Property Sales
 * Version: 1.0.0
 */

'use strict';

/* ============================================================
   01. NAVBAR
   ============================================================ */
const initNavbar = () => {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  if (!navbar) return;

  // Scroll effect
  const handleScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu - uses nav-drawer panel
  if (hamburger) {
    const navDrawer = document.getElementById('nav-drawer');
    const backdrop = document.getElementById('nav-backdrop');
    const drawerClose = document.getElementById('nav-drawer-close');

    const closeMenu = () => {
      if (navDrawer) navDrawer.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
      if (backdrop) backdrop.classList.remove('open');
    };

    hamburger.addEventListener('click', () => {
      const isOpen = navDrawer ? navDrawer.classList.toggle('open') : false;
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (backdrop) backdrop.classList.toggle('open', isOpen);
    });

    // Close button inside drawer
    if (drawerClose) drawerClose.addEventListener('click', closeMenu);

    // Close on backdrop click
    if (backdrop) backdrop.addEventListener('click', closeMenu);

    // Close on nav link click (but not submenu toggles)
    if (navDrawer) navDrawer.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Dashboard accordion toggle
    const dashToggle = document.getElementById('drawer-dash-toggle');
    const dashSubmenu = document.getElementById('drawer-dash-submenu');
    if (dashToggle && dashSubmenu) {
      dashToggle.addEventListener('click', () => {
        const isOpen = dashSubmenu.classList.toggle('open');
        dashToggle.classList.toggle('open', isOpen);
      });
    }
  }

  // Active link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const allLinks = document.querySelectorAll('.nav-link');
  
  // Clear active class from all links first (removes hardcoded template class)
  allLinks.forEach(link => link.classList.remove('active'));

  // Add active class to matching current page
  allLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && (href === currentPage || href.includes(currentPage.replace('.html', '')))) {
      link.classList.add('active');
    }
  });
};

/* ============================================================
   02. THEME TOGGLE (Dark / Light Mode)
   ============================================================ */
const initTheme = () => {
  const toggle = document.getElementById('theme-toggle');
  const toggleMobile = document.getElementById('theme-toggle-mobile');
  const toggleIcon = document.getElementById('theme-icon');
  const toggleIconMobile = document.getElementById('theme-icon-mobile');

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bs-theme', theme);
    const icon = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    if (toggleIcon) toggleIcon.className = icon;
    if (toggleIconMobile) toggleIconMobile.className = icon;
    if (toggleMobile) {
      const span = toggleMobile.querySelector('span');
      if (span) {
        span.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
      }
    }
  };

  // Detect saved or system preference
  const saved = localStorage.getItem('bs-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));

  const handler = () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  };

  if (toggle) toggle.addEventListener('click', handler);
  if (toggleMobile) toggleMobile.addEventListener('click', handler);

  // Listen for system changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('bs-theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });
};

/* ============================================================
   03. SCROLL TO TOP
   ============================================================ */
const initScrollTop = () => {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

/* ============================================================
   04. INTERSECTION OBSERVER – Fade In Animations
   ============================================================ */
const initAnimations = () => {
  const elements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
};

/* ============================================================
   05. COUNTER ANIMATION
   ============================================================ */
const initCounters = () => {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const update = () => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current) + suffix;
      if (current < target) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
};

/* ============================================================
   06. PROPERTY FILTER TABS
   ============================================================ */
const initPropertyFilter = () => {
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const cards = document.querySelectorAll('.property-card[data-type]');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const type = card.getAttribute('data-type');
        if (filter === 'all' || type === filter) {
          card.style.display = '';
          setTimeout(() => card.style.opacity = '1', 10);
        } else {
          card.style.opacity = '0';
          setTimeout(() => card.style.display = 'none', 300);
        }
      });
    });
  });
};

/* ============================================================
   07. SEARCH TABS
   ============================================================ */
const initSearchTabs = () => {
  const tabs = document.querySelectorAll('.search-tab[data-tab]');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
};

/* ============================================================
   08. WISHLIST TOGGLE
   ============================================================ */
const initWishlist = () => {
  document.querySelectorAll('.property-card-wishlist').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const icon = btn.querySelector('i');
      btn.classList.toggle('active');
      if (btn.classList.contains('active')) {
        icon.className = 'fas fa-heart';
        showToast('Added to wishlist!', 'success');
      } else {
        icon.className = 'far fa-heart';
        showToast('Removed from wishlist', 'info');
      }
    });
  });
};

/* ============================================================
   09. TOAST NOTIFICATIONS
   ============================================================ */
const showToast = (message, type = 'info') => {
  const existing = document.getElementById('bs-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'bs-toast';

  const colors = {
    success: { bg: '#16a34a', icon: 'fa-circle-check' },
    error: { bg: '#dc2626', icon: 'fa-circle-xmark' },
    info: { bg: '#1a3c2e', icon: 'fa-circle-info' },
    warning: { bg: '#c9a84c', icon: 'fa-triangle-exclamation' }
  };

  const { bg, icon } = colors[type] || colors.info;

  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%) translateY(80px);
    background: ${bg};
    color: white;
    padding: 14px 24px;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.25);
    z-index: 9999;
    transition: transform 0.3s ease, opacity 0.3s ease;
    font-family: 'Inter', sans-serif;
    max-width: 340px;
    text-align: center;
  `;

  toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(80px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
};

/* ============================================================
   10. FORM VALIDATION
   ============================================================ */
const initForms = () => {
  const forms = document.querySelectorAll('form[data-validate]');

  forms.forEach(form => {
    const inputs = form.querySelectorAll('[required]');

    inputs.forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('error')) validateField(input);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      inputs.forEach(input => {
        if (!validateField(input)) valid = false;
      });
      if (valid) {
        const btn = form.querySelector('[type="submit"]');
        if (btn) {
          const original = btn.innerHTML;
          btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
          btn.disabled = true;
          setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
            btn.style.background = '#16a34a';
            showToast('Your message has been sent successfully!', 'success');
            form.reset();
            setTimeout(() => {
              btn.innerHTML = original;
              btn.style.background = '';
              btn.disabled = false;
            }, 3000);
          }, 2000);
        }
      } else {
        showToast('Please fill all required fields correctly.', 'error');
      }
    });
  });
};

const validateField = (input) => {
  const value = input.value.trim();
  const type = input.type;
  const errorEl = input.parentElement.querySelector('.form-error');
  let valid = true;
  let errorMsg = '';

  if (!value) {
    valid = false;
    errorMsg = 'This field is required.';
  } else if (type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    valid = false;
    errorMsg = 'Please enter a valid email address.';
  } else if (type === 'tel' && !/^[+\d\s\-()]{7,15}$/.test(value)) {
    valid = false;
    errorMsg = 'Please enter a valid phone number.';
  }

  input.classList.toggle('error', !valid);
  if (errorEl) {
    errorEl.textContent = errorMsg;
    errorEl.classList.toggle('show', !valid);
  }

  return valid;
};

/* ============================================================
   11. SMOOTH PROGRESS BARS
   ============================================================ */
const initProgressBars = () => {
  const bars = document.querySelectorAll('.progress-fill[data-width]');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width');
        setTimeout(() => { bar.style.width = width + '%'; }, 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => {
    bar.style.width = '0%';
    observer.observe(bar);
  });
};

/* ============================================================
   12. LIGHTBOX (Gallery)
   ============================================================ */
const initLightbox = () => {
  const triggers = document.querySelectorAll('[data-lightbox]');
  if (!triggers.length) return;

  const overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.innerHTML = `
    <div style="position:relative;max-width:90vw;max-height:90vh;">
      <img id="lightbox-img" src="" alt="" style="max-width:100%;max-height:85vh;border-radius:12px;box-shadow:0 24px 80px rgba(0,0,0,0.6);">
      <button id="lightbox-close" style="position:absolute;top:-20px;right:-20px;width:40px;height:40px;background:white;border-radius:50%;border:none;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#1a3c2e;box-shadow:0 4px 16px rgba(0,0,0,0.2);">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `;
  document.body.appendChild(overlay);

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const src = trigger.getAttribute('data-lightbox');
      document.getElementById('lightbox-img').src = src;
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
};

/* ============================================================
   13. TESTIMONIALS SLIDER
   ============================================================ */
const initTestimonialSlider = () => {
  const track = document.querySelector('.testimonials-track');
  if (!track) return;

  const slides = track.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  let current = 0;
  let autoSlide;

  const goTo = (index) => {
    slides.forEach((s, i) => {
      s.style.display = i === index ? 'block' : 'none';
      s.style.opacity = i === index ? '1' : '0';
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
    current = index;
  };

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goTo(i);
      clearInterval(autoSlide);
      startAutoSlide();
    });
  });

  const startAutoSlide = () => {
    autoSlide = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 5000);
  };

  if (slides.length) {
    goTo(0);
    startAutoSlide();
  }
};

/* ============================================================
   14. STICKY CTA BAR
   ============================================================ */
const initStickyBar = () => {
  const bar = document.getElementById('sticky-bar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      bar.style.transform = 'translateY(0)';
    } else {
      bar.style.transform = 'translateY(100%)';
    }
  }, { passive: true });
};

/* ============================================================
   15. PROPERTY MAP PLACEHOLDER
   ============================================================ */
const initMap = () => {
  const mapEl = document.getElementById('property-map');
  if (!mapEl) return;

  mapEl.innerHTML = `
    <iframe 
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.31604085444!2d78.26795892543026!3d17.412299801198547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2f5%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana!5e1!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
      width="100%" 
      height="450" 
      style="border:0; border-radius: 16px; box-shadow: var(--shadow-card);" 
      allowfullscreen="" 
      loading="lazy" 
      referrerpolicy="no-referrer-when-downgrade">
    </iframe>
  `;
};

  const initRTL = () => {
    const rtlToggle = document.getElementById('rtl-toggle');
    const rtlToggleMobile = document.getElementById('rtl-toggle-mobile');
    
    const applyRTL = (isRtl) => {
      if (isRtl) {
        document.documentElement.setAttribute('dir', 'rtl');
        localStorage.setItem('rtl', 'true');
      } else {
        document.documentElement.removeAttribute('dir');
        localStorage.setItem('rtl', 'false');
      }
    };

    if (localStorage.getItem('rtl') === 'true') {
      document.documentElement.setAttribute('dir', 'rtl');
    }

    if (rtlToggle) {
      rtlToggle.addEventListener('click', () => {
        const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
        applyRTL(!isRtl);
      });
    }
    
    if (rtlToggleMobile) {
      rtlToggleMobile.addEventListener('click', () => {
        const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
        applyRTL(!isRtl);
      });
    }
  };

/* ============================================================
   17. PROPERTY DATA & DETAILS PAGE
   ============================================================ */
const propertiesData = {
  'skyline-3bhk': {
    title: 'Skyline Residences 3BHK',
    price: '₹1.85 Cr',
    pricePerSqft: '₹10,164 / sq.ft',
    location: 'HITEC City, Hyderabad, Telangana 500081',
    badges: ['For Sale', 'Apartment', 'Ready to Move'],
    images: {
      main: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=100',
      side1: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=100',
      side2: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=100'
    },
    quickInfo: { beds: '3 Beds', baths: '2 Baths', area: '1,820 sq.ft', year: '2023' },
    description: `Experience unparalleled luxury at Skyline Residences, located in the heart of HITEC City. This meticulously designed 3 BHK apartment offers panoramic city views, an open-concept living space, and floor-to-ceiling windows that flood the home with natural light.<br><br>The gourmet kitchen features state-of-the-art appliances, custom cabinetry, and a large center island perfect for entertaining. The master suite is a true retreat with a walk-in closet and a spa-like en-suite bathroom. Enjoy world-class amenities including a rooftop infinity pool, fully equipped fitness center, clubhouse, and 24/7 concierge service.`,
    features: ['Air Conditioning', 'Swimming Pool', 'Gymnasium', 'Smart Home System', '24/7 Security', 'Power Backup', 'Balcony', 'Reserved Parking', 'Club House', 'Intercom', 'Vastu Compliant', 'High Speed Elevators']
  },
  'emerald-villas': {
    title: 'Emerald Villas 4BHK',
    price: '₹3.45 Cr',
    pricePerSqft: '₹8,214 / sq.ft',
    location: 'Gachibowli, Hyderabad, Telangana 500032',
    badges: ['For Sale', 'Villa', 'Premium'],
    images: {
      main: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1920&q=100',
      side1: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920&q=100',
      side2: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=100'
    },
    quickInfo: { beds: '4 Beds', baths: '4 Baths', area: '4,200 sq.ft', year: '2022' },
    description: `Private pool, rooftop garden, home theatre & 24/7 security. Emerald Villas is the pinnacle of luxury living offering an oasis of calm within the bustling IT corridor. The villa boasts contemporary architecture with vast open spaces and premium imported fittings.<br><br>Set within a gated community of just 45 exclusive villas, residents enjoy access to a sprawling 20,000 sq.ft clubhouse, tennis courts, and landscaped parks.`,
    features: ['Private Pool', 'Home Theatre', 'Rooftop Garden', '24/7 Security', 'Power Backup', 'Servant Quarters', 'Private Parking', 'Club House']
  },
  'green-valley': {
    title: 'Green Valley Residential Plot',
    price: '₹45 L',
    pricePerSqft: '₹22,500 / sq.yd',
    location: 'Shadnagar, Hyderabad, Telangana 509216',
    badges: ['For Sale', 'Plot', 'Launch'],
    images: {
      main: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=100',
      side1: 'https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1920&q=100',
      side2: 'https://images.unsplash.com/photo-1501183638710-841dd1904471?w=1920&q=100'
    },
    quickInfo: { beds: 'N/A', baths: 'N/A', area: '200 sq.yd', year: '2024' },
    description: `RERA approved plots, 40ft road, underground utilities, security. Green Valley offers premium residential plots in a fast-appreciating micro-market. Ideal for building your custom dream home or as a high-return investment.<br><br>The project features blacktop roads, underground electricity, water connections to each plot, and extensive avenue plantation.`,
    features: ['RERA Approved', '40ft Road', 'Underground Utilities', 'Avenue Plantation', 'Gated Community', 'Kids Play Area']
  },
  'luxury-heights': {
    title: 'Luxury Heights 2BHK',
    price: '₹1.20 Cr',
    pricePerSqft: '₹8,275 / sq.ft',
    location: 'Kondapur, Hyderabad, Telangana 500084',
    badges: ['For Sale', 'Apartment', 'Popular'],
    images: {
      main: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1920&q=100',
      side1: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=1920&q=100',
      side2: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=1920&q=100'
    },
    quickInfo: { beds: '2 Beds', baths: '2 Baths', area: '1,450 sq.ft', year: '2021' },
    description: `Modern architecture with spacious balconies and natural light. Luxury Heights offers the perfect balance of convenience and comfort, located just minutes away from major tech parks and schools.<br><br>The apartment features a modular kitchen, vitrified flooring, and premium bath fittings. Residents enjoy a host of amenities including a swimming pool, gym, and landscaped gardens.`,
    features: ['Swimming Pool', 'Gymnasium', '24/7 Security', 'Power Backup', 'Balcony', 'Covered Parking', 'Kids Play Area']
  },
  'tech-park': {
    title: 'Tech Park Office Space',
    price: '₹5.50 Cr',
    pricePerSqft: '₹11,000 / sq.ft',
    location: 'Financial District, Hyderabad, Telangana 500032',
    badges: ['For Sale', 'Commercial', 'Premium'],
    images: {
      main: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=100',
      side1: 'https://images.unsplash.com/photo-1497215898129-052a25510615?w=1920&q=100',
      side2: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1920&q=100'
    },
    quickInfo: { beds: 'N/A', baths: 'N/A', area: '5,000 sq.ft', year: '2023' },
    description: `Grade A office space with smart building management system. Located in the bustling Financial District, this premium commercial space is ideal for tech startups and established enterprises.<br><br>The building features LEED gold certification, 100% DG backup, central HVAC, high-speed elevators, and a cafeteria.`,
    features: ['Grade A Building', 'Central HVAC', '100% Power Backup', 'High Speed Elevators', 'Cafeteria', '24/7 Security', 'Ample Parking']
  },
  'sunset-villas': {
    title: 'Sunset Villas 3BHK',
    price: '₹2.80 Cr',
    pricePerSqft: '₹8,750 / sq.ft',
    location: 'Kokapet, Hyderabad, Telangana 500075',
    badges: ['For Sale', 'Villa', 'New'],
    images: {
      main: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920&q=100',
      side1: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1920&q=100',
      side2: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=100'
    },
    quickInfo: { beds: '3 Beds', baths: '3 Baths', area: '3,200 sq.ft', year: '2024' },
    description: `Lake view villas offering a serene environment and unmatched privacy. Sunset Villas is an exclusive lakeside community featuring beautifully designed homes with large private gardens.<br><br>Each villa is designed for maximum cross ventilation and natural light. Amenities include a lakeside clubhouse, jogging track, and infinity pool.`,
    features: ['Lake View', 'Private Garden', 'Clubhouse', 'Jogging Track', 'Infinity Pool', '24/7 Security', 'Power Backup']
  }
};

const initPropertyDetail = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const propId = urlParams.get('id');
  
  if (!propId || !propertiesData[propId]) return;
  
  const data = propertiesData[propId];
  
  const titleEl = document.getElementById('prop-title');
  if (titleEl) {
      titleEl.textContent = data.title;
      document.title = data.title + ' - Property Details | BuildSpace';
  }
  const locEl = document.getElementById('prop-location');
  if (locEl) locEl.innerHTML = '<i class="fas fa-location-dot" style="color: var(--primary);"></i> ' + data.location;
  
  const breadcrumbEl = document.getElementById('prop-breadcrumb');
  if (breadcrumbEl) breadcrumbEl.textContent = data.title;
  
  const priceEl = document.getElementById('prop-price');
  if (priceEl) priceEl.textContent = data.price;
  const priceSqftEl = document.getElementById('prop-price-sqft');
  if (priceSqftEl) priceSqftEl.textContent = data.pricePerSqft;
  
  const badgesContainer = document.getElementById('prop-badges');
  if (badgesContainer) {
      badgesContainer.innerHTML = '';
      data.badges.forEach((badge, idx) => {
          let badgeHtml = '';
          if (idx === 0) badgeHtml = '<span class="badge badge-primary">' + badge + '</span>';
          else if (idx === 1) badgeHtml = '<span class="badge" style="background: rgba(255, 170, 0, 0.1); color: #ffaa00;">' + badge + '</span>';
          else badgeHtml = '<span class="badge" style="background: rgba(22, 163, 74, 0.1); color: #16a34a;">' + badge + '</span>';
          badgesContainer.innerHTML += badgeHtml;
      });
  }
  
  const imgMain = document.getElementById('prop-img-main');
  if (imgMain) imgMain.src = data.images.main;
  const imgSide1 = document.getElementById('prop-img-side1');
  if (imgSide1) imgSide1.src = data.images.side1;
  const imgSide2 = document.getElementById('prop-img-side2');
  if (imgSide2) imgSide2.src = data.images.side2;
  
  const qiBeds = document.getElementById('qi-beds');
  if (qiBeds) qiBeds.textContent = data.quickInfo.beds;
  const qiBaths = document.getElementById('qi-baths');
  if (qiBaths) qiBaths.textContent = data.quickInfo.baths;
  const qiArea = document.getElementById('qi-area');
  if (qiArea) qiArea.textContent = data.quickInfo.area;
  const qiYear = document.getElementById('qi-year');
  if (qiYear) qiYear.textContent = data.quickInfo.year;
  
  const descEl = document.getElementById('prop-desc');
  if (descEl) descEl.innerHTML = data.description;
  
  const featuresEl = document.getElementById('prop-features');
  if (featuresEl) {
      featuresEl.innerHTML = '';
      data.features.forEach(f => {
          featuresEl.innerHTML += '<div class="feature-item"><i class="fas fa-check-circle"></i> ' + f + '</div>';
      });
  }
};

/* ============================================================
   18. INIT ALL
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initTheme();
  initScrollTop();
  initAnimations();
  initCounters();
  initPropertyFilter();
  initSearchTabs();
  initWishlist();
  initForms();
  initProgressBars();
  initLightbox();
  initTestimonialSlider();
  initStickyBar();
  initMap();
  initRTL();
  initPropertyDetail();
});

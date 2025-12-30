/**
 * ==================== Show Page Specific JavaScript ====================
 *
 * This file contains:
 * 1. Show page specific translations (Arabic & English)
 * 2. Functions to merge show translations with main translations
 * 3. Show page specific animations and interactions
 *
 * Dependencies:
 * - script.js (must be loaded before this file)
 * - styles.css (base styles)
 * - show.css (show page specific styles)
 */

// ==================== Project Specific Translations ====================
const projectSpecificTranslations = {
  "sea-dar": {
    ar: {
      // Hero Section
      sea_dar_hero_title: "كمباوند Sea Dar",
      sea_dar_hero_description: "الأكثر تميّزًا على البحر مباشرة 🌊",
      sea_dar_master_plan_caption: "مخطط المشروع الكامل مع أرقام القطع - تصميم معماري",

      // Introduction Section
      sea_dar_intro_title: "قرية سي دار على شاطئ البحر مباشرة",
      sea_dar_intro_desc: "تقع قريه سي دار \"قريه رقم 1\" على شاطئ البحر مباشره بمدينه دمياط الجديده. فكره المشروع: مجتمع مثالي يتمتع باعلي درجات الرفاهيه ومساحه معيشيه مصممه بعنايه توفر الراحه لك ولعائلتك مزوده بكافه الخدمات الغير مسبوقه لضمان افضل تجربه حياتيه",
      sea_dar_pool_caption: "مجمع سي دار السكني - حمام السباحة والفلل",

      // Overview Section
      sea_dar_overview_title: "على مساحة ٤٠ فدان",
      sea_dar_stat_1_title: "١٩ فدان",
      sea_dar_stat_1_desc: "خدمات شاطئية",
      sea_dar_stat_2_title: "٢١ فدان",
      sea_dar_stat_2_desc: "مبانٍ بنسبة بنائية ٢٢.٥٪",

      // Amenities Section
      sea_dar_amenities_title: "أهم ما يميز المشروع خدماته الفريدة",
      sea_dar_beach_services: "الخدمات الشاطئية",
      sea_dar_sports_complex: "مجمع ملاعب متكامل",
      sea_dar_activity_tracks: "المسارات والأنشطة",
      sea_dar_club_house: "الـ Club House",
      sea_dar_residential: "الجانب السكني",

      // Individual Amenities
      sea_dar_amenity_1: "مسجد",
      sea_dar_amenity_2: "٣ حمامات سباحة Outdoor",
      sea_dar_amenity_3: "٤ بحيرات صناعية",
      sea_dar_amenity_4: "ملعب كرة قدم",
      sea_dar_amenity_5: "ملعب بادل",
      sea_dar_amenity_6: "ملعبين تنس",
      sea_dar_amenity_7: "تراك للجري",
      sea_dar_amenity_8: "تراك للدراجات",
      sea_dar_amenity_9: "Outdoor Gym",
      sea_dar_amenity_10: "منطقة Skating",
      sea_dar_amenity_11: "منطقة ألعاب أطفال",
      sea_dar_amenity_12: "سينما شاطئية",
      sea_dar_amenity_13: "حمام سباحة مغطى ومُدفأ خاص بالسيدات",
      sea_dar_amenity_14: "نادي صحي متكامل (Sauna – Jacuzzi – Spa)",
      sea_dar_amenity_15: "حضانة للأطفال",
      sea_dar_amenity_16: "عيادة طبية مجهّزة",
      sea_dar_amenity_17: "سيارة إسعاف متواجدة ٢٤ ساعة",
      sea_dar_amenity_18: "خدمات أمن وحراسة على مدار اليوم",
      sea_dar_amenity_19: "وحدات سكنية كاملة التشطيب",
      sea_dar_amenity_20: "مساحات متنوعة تناسب كل الاحتياجات",

      // Lifestyle Section
      sea_dar_lifestyle_title: "تجربة حياة استثنائية",
      sea_dar_lifestyle_desc: "استمتع بنمط حياة فريد يجمع بين الرفاهية والراحة على شاطئ البحر",

      // Location Section
      sea_dar_location_title: "الموقع",
      sea_dar_location_desc: "موقع استراتيجي في دمياط الجديدة",
      sea_dar_map_caption: "خريطة المشاريع العقارية في دمياط الجديدة - موقع Sea Dar",
    },
    en: {
      // Hero Section
      sea_dar_hero_title: "Sea Dar Compound",
      sea_dar_hero_description: "The Most Exclusive Beachfront Living 🌊",
      sea_dar_master_plan_caption: "Complete Project Layout with Plot Numbers - Architectural Design",

      // Introduction Section
      sea_dar_intro_title: "Sea Dar Village Directly on the Beach",
      sea_dar_intro_desc: "Sea Dar Village \"Village No. 1\" is located directly on the beach in New Damietta. Project concept: An ideal community with the highest levels of luxury and a carefully designed living space that provides comfort for you and your family, equipped with all unprecedented services to ensure the best life experience",
      sea_dar_pool_caption: "Sea Dar Residential Complex - Swimming Pool and Villas",

      // Overview Section
      sea_dar_overview_title: "Spanning 40 Feddans",
      sea_dar_stat_1_title: "19 Feddans",
      sea_dar_stat_1_desc: "Beach Services",
      sea_dar_stat_2_title: "21 Feddans",
      sea_dar_stat_2_desc: "Buildings with 22.5% Built-up Ratio",

      // Amenities Section
      sea_dar_amenities_title: "Unique Services That Distinguish the Project",
      sea_dar_beach_services: "Beach Services",
      sea_dar_sports_complex: "Integrated Sports Complex",
      sea_dar_activity_tracks: "Tracks & Activities",
      sea_dar_club_house: "The Club House",
      sea_dar_residential: "Residential Aspect",

      // Individual Amenities
      sea_dar_amenity_1: "Mosque",
      sea_dar_amenity_2: "3 Outdoor Swimming Pools",
      sea_dar_amenity_3: "4 Artificial Lakes",
      sea_dar_amenity_4: "Football Field",
      sea_dar_amenity_5: "Padel Court",
      sea_dar_amenity_6: "Two Tennis Courts",
      sea_dar_amenity_7: "Running Track",
      sea_dar_amenity_8: "Cycling Track",
      sea_dar_amenity_9: "Outdoor Gym",
      sea_dar_amenity_10: "Skating Area",
      sea_dar_amenity_11: "Children's Playground",
      sea_dar_amenity_12: "Beach Cinema",
      sea_dar_amenity_13: "Covered and Heated Ladies-Only Swimming Pool",
      sea_dar_amenity_14: "Complete Health Club (Sauna – Jacuzzi – Spa)",
      sea_dar_amenity_15: "Children's Nursery",
      sea_dar_amenity_16: "Equipped Medical Clinic",
      sea_dar_amenity_17: "24-Hour Ambulance Service",
      sea_dar_amenity_18: "24/7 Security and Guard Services",
      sea_dar_amenity_19: "Fully Finished Residential Units",
      sea_dar_amenity_20: "Diverse Spaces to Suit All Needs",

      // Lifestyle Section
      sea_dar_lifestyle_title: "An Exceptional Living Experience",
      sea_dar_lifestyle_desc: "Enjoy a unique lifestyle that combines luxury and comfort on the beachfront",

      // Location Section
      sea_dar_location_title: "Location",
      sea_dar_location_desc: "Strategic Location in New Damietta",
      sea_dar_map_caption: "New Damietta Real Estate Projects Map - Sea Dar Location",
    },
  },
};

// ==================== Merge Translations Function ====================
/**
 * Merges project-specific translations with main translations
 */
function mergeProjectTranslations() {
  // Get the project name from body data attribute
  const projectName = document.body.getAttribute('data-project');
  
  if (projectName && projectSpecificTranslations[projectName]) {
    // Merge Arabic translations
    if (typeof translations !== 'undefined' && translations.ar) {
      translations.ar = {
        ...translations.ar,
        ...projectSpecificTranslations[projectName].ar
      };
    }
    
    // Merge English translations
    if (typeof translations !== 'undefined' && translations.en) {
      translations.en = {
        ...translations.en,
        ...projectSpecificTranslations[projectName].en
      };
    }
  }
}

// ==================== Initialize Show Page ====================
document.addEventListener('DOMContentLoaded', function() {
  // Merge project-specific translations
  mergeProjectTranslations();
  
  // Re-apply current language to update new translations
  if (typeof currentLang !== 'undefined') {
    switchLanguage(currentLang);
  }
});


// ==================== Scroll-Based Animations ====================

/**
 * Intersection Observer for fade-in animations
 * Observes elements and adds 'visible' class when they enter viewport
 */
function initScrollAnimations() {
  // Check if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    // Skip animations if user prefers reduced motion
    return;
  }

  // Create Intersection Observer for fade-in animations
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px', // Trigger 100px before element enters viewport
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optionally unobserve after animation to improve performance
        // observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all sections and cards
  const elementsToAnimate = document.querySelectorAll(`
    .intro-section,
    .overview-section,
    .amenities-section,
    .lifestyle-section,
    .location-section,
    .stat-card,
    .amenity-category,
    .section-header
  `);

  elementsToAnimate.forEach(el => {
    el.classList.add('fade-in-on-scroll');
    observer.observe(el);
  });
}

/**
 * Parallax effect for hero and lifestyle sections
 * Creates subtle movement based on scroll position
 */
function initParallaxEffects() {
  // Check if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    return;
  }

  const heroImage = document.querySelector('.hero-with-image .hero-background-image');
  const lifestyleWrapper = document.querySelector('.lifestyle-image-wrapper');

  let ticking = false;

  function updateParallax() {
    const scrolled = window.pageYOffset;

    // Hero parallax effect
    if (heroImage) {
      const heroSection = document.querySelector('.hero-with-image');
      if (heroSection) {
        const heroRect = heroSection.getBoundingClientRect();
        if (heroRect.top < window.innerHeight && heroRect.bottom > 0) {
          const parallaxSpeed = 0.5;
          heroImage.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
      }
    }

    // Lifestyle parallax effect
    if (lifestyleWrapper) {
      const lifestyleSection = document.querySelector('.lifestyle-section');
      if (lifestyleSection) {
        const lifestyleRect = lifestyleSection.getBoundingClientRect();
        if (lifestyleRect.top < window.innerHeight && lifestyleRect.bottom > 0) {
          const parallaxSpeed = 0.3;
          const offset = (lifestyleRect.top - window.innerHeight) * parallaxSpeed;
          lifestyleWrapper.style.transform = `translateY(${offset}px)`;
        }
      }
    }

    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  
  // Initial call
  updateParallax();
}

/**
 * Initialize all scroll-based animations
 */
document.addEventListener('DOMContentLoaded', function() {
  // Wait a bit for page to fully load
  setTimeout(() => {
    initScrollAnimations();
    initParallaxEffects();
  }, 100);
});


// ==================== Navigation Interactions ====================

/**
 * Sticky navbar with scroll behavior
 * Adds/removes 'scrolled' class based on scroll position
 */
function initStickyNavbar() {
  const navbar = document.getElementById('navbar');
  let lastScrollTop = 0;
  let ticking = false;

  function updateNavbar() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Add scrolled class when scrolled down
    if (scrollTop > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Optional: Hide navbar on scroll down, show on scroll up
    // Uncomment the following code to enable this feature
    /*
    if (scrollTop > lastScrollTop && scrollTop > 200) {
      // Scrolling down
      navbar.classList.add('hide-on-scroll');
      navbar.classList.remove('show-on-scroll');
    } else {
      // Scrolling up
      navbar.classList.remove('hide-on-scroll');
      navbar.classList.add('show-on-scroll');
    }
    */

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      window.requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  
  // Initial call
  updateNavbar();
}

/**
 * Smooth scrolling for anchor links
 * Handles clicks on navigation links and scrolls smoothly to target section
 */
function initSmoothScrolling() {
  // Check if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    return;
  }

  const navLinks = document.querySelectorAll('a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Skip if it's just '#' or empty
      if (!href || href === '#') {
        return;
      }

      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        e.preventDefault();
        
        // Calculate offset for fixed navbar
        const navbar = document.getElementById('navbar');
        const navbarHeight = navbar ? navbar.offsetHeight : 80;
        const targetPosition = targetElement.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Close mobile menu if open
        const navMenu = document.getElementById('navMenu');
        const menuToggle = document.getElementById('menuToggle');
        const navOverlay = document.querySelector('.nav-overlay');
        
        if (navMenu && navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          if (menuToggle) menuToggle.classList.remove('active');
          if (navOverlay) navOverlay.classList.remove('active');
        }

        // Update URL without jumping
        if (history.pushState) {
          history.pushState(null, null, href);
        }
      }
    });
  });
}

/**
 * Mobile menu toggle animation
 * Handles opening/closing of mobile navigation menu
 */
function initMobileMenuToggle() {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (!menuToggle || !navMenu) {
    return;
  }

  // Create overlay element if it doesn't exist
  let navOverlay = document.querySelector('.nav-overlay');
  if (!navOverlay) {
    navOverlay = document.createElement('div');
    navOverlay.className = 'nav-overlay';
    document.body.appendChild(navOverlay);
  }

  // Toggle menu on button click
  menuToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    const isActive = navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
    navOverlay.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (isActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });

  // Close menu when clicking overlay
  navOverlay.addEventListener('click', function() {
    navMenu.classList.remove('active');
    menuToggle.classList.remove('active');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  });

  // Close menu on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      menuToggle.classList.remove('active');
      navOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/**
 * Active section highlighting
 * Updates active state of navigation links based on current scroll position
 */
function initActiveSectionHighlighting() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (sections.length === 0 || navLinks.length === 0) {
    return;
  }

  let ticking = false;

  function updateActiveLink() {
    const scrollPosition = window.pageYOffset + 150; // Offset for navbar

    let currentSection = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      
      if (href && href.substring(1) === currentSection) {
        link.classList.add('active');
      }
    });

    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      window.requestAnimationFrame(updateActiveLink);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  
  // Initial call
  updateActiveLink();
}

/**
 * Hide scroll indicator after user scrolls
 */
function initScrollIndicatorHide() {
  const scrollIndicator = document.querySelector('.scroll-indicator');
  
  if (!scrollIndicator) {
    return;
  }

  let hasScrolled = false;

  function hideIndicator() {
    if (!hasScrolled && window.pageYOffset > 100) {
      scrollIndicator.classList.add('hidden');
      hasScrolled = true;
      window.removeEventListener('scroll', hideIndicator);
    }
  }

  window.addEventListener('scroll', hideIndicator, { passive: true });
}

/**
 * Initialize all navigation interactions
 */
document.addEventListener('DOMContentLoaded', function() {
  initStickyNavbar();
  initSmoothScrolling();
  initMobileMenuToggle();
  initActiveSectionHighlighting();
  initScrollIndicatorHide();
});

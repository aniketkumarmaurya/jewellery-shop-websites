/* ================================================================
   LUMIÈRE JEWELS — script.js
   World-Class Luxury Jewellery Website
   ================================================================
   TABLE OF CONTENTS:
   01. Lenis Smooth Scroll
   02. Loading Screen
   03. Scroll Progress
   04. Custom Cursor
   05. GSAP Hero Animations
   06. GSAP ScrollTrigger Animations
   07. Floating Gold Particles
   08. Header Scroll Behavior
   09. Offer Banner
   10. Mobile Menu
   11. Cart Drawer
   12. Search Bar & Voice Search
   13. Product Filter
   14. Wishlist System
   15. Quick View Modal
   16. Toast Notifications
   17. FAQ Accordion
   18. Appointment Form
   19. Newsletter Form
   20. Swiper Sliders
   21. AOS Initialization
   22. AI Shopping Assistant
   23. Back To Top
   24. Floating Buttons
   25. Parallax Effects
   26. Product Data
   27. Utility Functions
   ================================================================ */


/* ================================================================
   WAIT FOR DOM
   ================================================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ==============================================================
     01. LENIS SMOOTH SCROLL
  ============================================================== */
  const lenis = new Lenis({
    duration:       1.4,
    easing:         (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation:    'vertical',
    smoothWheel:    true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.8,
  });

  function rafLoop(time) {
    lenis.raf(time);
    requestAnimationFrame(rafLoop);
  }
  requestAnimationFrame(rafLoop);

  // Connect Lenis to GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => { lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);


  /* ==============================================================
     02. LOADING SCREEN
  ============================================================== */
  const loadingScreen = document.getElementById('loading-screen');
  const loadingBar    = document.getElementById('loading-bar');

  let loadProgress = 0;

  const loadingInterval = setInterval(() => {
    // Simulate fast progress up to 90%, then wait for window.onload
    if (loadProgress < 90) {
      loadProgress += Math.random() * 12 + 3;
      if (loadProgress > 90) loadProgress = 90;
    }
    if (loadingBar) {
      loadingBar.style.width = loadProgress + '%';
    }
  }, 120);

  window.addEventListener('load', () => {
    clearInterval(loadingInterval);
    loadProgress = 100;
    if (loadingBar) loadingBar.style.width = '100%';

    setTimeout(() => {
      if (loadingScreen) {
        loadingScreen.classList.add('hide');
        // Remove from DOM after transition
        setTimeout(() => {
          loadingScreen.style.display = 'none';
        }, 700);
      }
      // Trigger hero animations after loading
      initHeroAnimations();
    }, 500);
  });

  // Fallback: hide loading screen after 4 seconds no matter what
  setTimeout(() => {
    if (loadingScreen && !loadingScreen.classList.contains('hide')) {
      loadingScreen.classList.add('hide');
      initHeroAnimations();
    }
  }, 4000);


  /* ==============================================================
     03. SCROLL PROGRESS INDICATOR
  ============================================================== */
  const scrollProgressBar = document.getElementById('scroll-progress');

  window.addEventListener('scroll', () => {
    const scrollTop    = window.scrollY;
    const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPct    = (scrollTop / docHeight) * 100;
    if (scrollProgressBar) {
      scrollProgressBar.style.width = scrollPct + '%';
    }
  }, { passive: true });


  /* ==============================================================
     04. CUSTOM CURSOR
  ============================================================== */
  const cursorDot  = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let dotX   = 0, dotY   = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth cursor animation loop
  function animateCursor() {
    // Dot follows mouse directly
    dotX += (mouseX - dotX) * 0.85;
    dotY += (mouseY - dotY) * 0.85;

    // Ring follows with lag
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;

    if (cursorDot) {
      cursorDot.style.left  = dotX + 'px';
      cursorDot.style.top   = dotY + 'px';
    }
    if (cursorRing) {
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top  = ringY + 'px';
    }

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover state on interactive elements
  const hoverTargets = document.querySelectorAll(
    'a, button, .product-card, .collection-card, .why-card, .faq-question, input, textarea, .filter-btn, .floating-btn'
  );

  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
  document.addEventListener('mouseup',   () => document.body.classList.remove('cursor-click'));

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    if (cursorDot)  cursorDot.style.opacity  = '0';
    if (cursorRing) cursorRing.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    if (cursorDot)  cursorDot.style.opacity  = '1';
    if (cursorRing) cursorRing.style.opacity = '1';
  });


  /* ==============================================================
     05. GSAP HERO ANIMATIONS
  ============================================================== */
  function initHeroAnimations() {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl
      .to('.hero-tag', {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay: 0.2,
      })
      .to('.hero-title', {
        opacity: 1,
        y: 0,
        duration: 1.1,
      }, '-=0.5')
      .to('.hero-subtitle', {
        opacity: 1,
        y: 0,
        duration: 0.9,
      }, '-=0.7')
      .to('.hero-cta', {
        opacity: 1,
        y: 0,
        duration: 0.8,
      }, '-=0.6')
      .to('.hero-stats', {
        opacity: 1,
        y: 0,
        duration: 0.8,
      }, '-=0.5');

    // Hero image parallax on scroll
    gsap.to('#hero-img', {
      yPercent: 25,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      }
    });

    // Hero content fade out on scroll
    gsap.to('#hero .relative.z-20', {
      yPercent: 15,
      opacity: 0.3,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'center top',
        end: 'bottom top',
        scrub: true,
      }
    });
  }


  /* ==============================================================
     06. GSAP SCROLLTRIGGER ANIMATIONS
  ============================================================== */
  gsap.registerPlugin(ScrollTrigger);

  // Section titles stagger
  gsap.utils.toArray('.section-title').forEach(el => {
    gsap.from(el, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      }
    });
  });

  // Craftsmanship images
  gsap.utils.toArray('.craft-img-card').forEach((el, i) => {
    gsap.from(el, {
      y: 60,
      opacity: 0,
      duration: 1,
      delay: i * 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      }
    });
  });

  // Why cards stagger
  gsap.utils.toArray('.why-card').forEach((el, i) => {
    gsap.from(el, {
      y: 40,
      opacity: 0,
      duration: 0.7,
      delay: (i % 4) * 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      }
    });
  });

  // Bridal parallax background
  gsap.to('.bridal-parallax-bg', {
    yPercent: -15,
    ease: 'none',
    scrollTrigger: {
      trigger: '#bridal',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
    }
  });

  // Collection cards entrance
  gsap.utils.toArray('.collection-card').forEach((el, i) => {
    gsap.from(el, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      delay: i * 0.08,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none none',
      }
    });
  });

  // FAQ items
  gsap.utils.toArray('.faq-item').forEach((el, i) => {
    gsap.from(el, {
      x: -30,
      opacity: 0,
      duration: 0.6,
      delay: i * 0.08,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      }
    });
  });

  // Footer brand reveal
  gsap.from('#footer .logo-wrap, #footer .font-playfair', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#footer',
      start: 'top 85%',
      toggleActions: 'play none none none',
    }
  });

  // Stat counters animation
  gsap.utils.toArray('.stat-item').forEach(el => {
    const numEl = el.querySelector('.font-playfair');
    if (!numEl) return;

    const endVal = numEl.textContent.replace(/[^0-9]/g, '');
    const suffix = numEl.textContent.replace(/[0-9]/g, '');

    if (!endVal) return;

    gsap.from({ val: 0 }, {
      val: parseInt(endVal),
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      onUpdate: function () {
        numEl.textContent = Math.round(this.targets()[0].val) + suffix;
      }
    });
  });


  /* ==============================================================
     07. FLOATING GOLD PARTICLES
  ============================================================== */
  const particleContainer = document.getElementById('particles-container');

  function createParticle() {
    if (!particleContainer) return;

    const particle = document.createElement('div');
    particle.classList.add('particle');

    // Random properties
    const size     = Math.random() * 4 + 1.5; // 1.5 – 5.5px
    const left     = Math.random() * 100;       // 0 – 100%
    const duration = Math.random() * 12 + 8;   // 8 – 20s
    const delay    = Math.random() * 8;         // 0 – 8s

    particle.style.cssText = `
      width:  ${size}px;
      height: ${size}px;
      left:   ${left}%;
      bottom: -10px;
      animation-duration:  ${duration}s;
      animation-delay:     ${delay}s;
      opacity: 0;
      background: ${Math.random() > 0.5 ? '#D4AF37' : '#F0D060'};
      box-shadow: 0 0 ${size * 2}px rgba(212,175,55,0.8);
    `;

    particleContainer.appendChild(particle);

    // Remove after animation completes
    setTimeout(() => {
      particle.remove();
    }, (duration + delay) * 1000);
  }

  // Create particles continuously
  function spawnParticles() {
    createParticle();
    const nextDelay = Math.random() * 600 + 200; // 200–800ms
    setTimeout(spawnParticles, nextDelay);
  }
  spawnParticles();


  /* ==============================================================
     08. HEADER SCROLL BEHAVIOR
  ============================================================== */
  const mainHeader  = document.getElementById('main-header');
  const offerBanner = document.getElementById('offer-banner');
  let lastScrollY   = 0;
  let bannerHeight  = offerBanner ? offerBanner.offsetHeight : 0;

  // Set initial header top offset
  function updateHeaderTop() {
    bannerHeight = (offerBanner && !offerBanner.classList.contains('hidden'))
      ? offerBanner.offsetHeight
      : 0;
    if (mainHeader) {
      mainHeader.style.top = bannerHeight + 'px';
    }
  }
  updateHeaderTop();
  window.addEventListener('resize', updateHeaderTop, { passive: true });

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (mainHeader) {
      // Add scrolled class for glass effect
      if (currentScrollY > 80) {
        mainHeader.classList.add('scrolled');
      } else {
        mainHeader.classList.remove('scrolled');
      }

      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 300) {
        mainHeader.style.transform = 'translateY(-110%)';
      } else {
        mainHeader.style.transform = 'translateY(0)';
      }
    }

    lastScrollY = currentScrollY;

    // Back to top button
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
      if (currentScrollY > 600) {
        backToTop.classList.add('visible');
        backToTop.style.opacity = '1';
        backToTop.style.visibility = 'visible';
      } else {
        backToTop.classList.remove('visible');
        backToTop.style.opacity = '0';
        backToTop.style.visibility = 'hidden';
      }
    }
  }, { passive: true });


  /* ==============================================================
     09. OFFER BANNER
  ============================================================== */
  const closeBannerBtn = document.getElementById('close-banner');

  if (closeBannerBtn && offerBanner) {
    closeBannerBtn.addEventListener('click', () => {
      gsap.to(offerBanner, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: 'power2.inOut',
        onComplete: () => {
          offerBanner.classList.add('hidden');
          updateHeaderTop();
        }
      });
    });
  }


  /* ==============================================================
     10. MOBILE MENU
  ============================================================== */
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu       = document.getElementById('mobile-menu');
  const mobileClose      = document.getElementById('mobile-close');
  const mobileOverlay    = document.getElementById('mobile-overlay');

  function openMobileMenu() {
    if (!mobileMenu || !mobileOverlay) return;
    mobileMenu.style.transform    = 'translateX(0)';
    mobileOverlay.style.opacity   = '1';
    mobileOverlay.style.visibility = 'visible';
    document.body.style.overflow  = 'hidden';
    lenis.stop();
  }

  function closeMobileMenu() {
    if (!mobileMenu || !mobileOverlay) return;
    mobileMenu.style.transform    = 'translateX(100%)';
    mobileOverlay.style.opacity   = '0';
    mobileOverlay.style.visibility = 'hidden';
    document.body.style.overflow  = '';
    lenis.start();
  }

  if (mobileMenuToggle) mobileMenuToggle.addEventListener('click', openMobileMenu);
  if (mobileClose)      mobileClose.addEventListener('click', closeMobileMenu);
  if (mobileOverlay)    mobileOverlay.addEventListener('click', closeMobileMenu);

  // Mobile dropdown toggles
  window.toggleMobileDropdown = function(btn) {
    const dropdown = btn.nextElementSibling;
    const icon     = btn.querySelector('.fa-chevron-down');

    if (dropdown) {
      dropdown.classList.toggle('hidden');
    }
    if (icon) {
      icon.style.transform = dropdown.classList.contains('hidden')
        ? 'rotate(0deg)'
        : 'rotate(180deg)';
    }
  };

  // Close mobile menu on nav link click
  document.querySelectorAll('.mobile-nav-link[href^="#"], .mobile-sub-link[href^="#"]').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });


  /* ==============================================================
     11. CART DRAWER
  ============================================================== */
  const cartToggle  = document.getElementById('cart-toggle');
  const cartDrawer  = document.getElementById('cart-drawer');
  const cartClose   = document.getElementById('cart-close');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartEmpty   = document.getElementById('cart-empty');
  const cartItems   = document.getElementById('cart-items');
  const cartFooter  = document.getElementById('cart-footer');
  const cartCount   = document.getElementById('cart-count');
  const cartSubtotal = document.getElementById('cart-subtotal');

  let cart = JSON.parse(localStorage.getItem('lumiere_cart') || '[]');

  function openCart() {
    if (!cartDrawer || !cartOverlay) return;
    cartDrawer.style.transform     = 'translateX(0)';
    cartOverlay.style.opacity      = '1';
    cartOverlay.style.visibility   = 'visible';
    document.body.style.overflow   = 'hidden';
    lenis.stop();
  }

  window.closeCart = function() {
    if (!cartDrawer || !cartOverlay) return;
    cartDrawer.style.transform     = 'translateX(100%)';
    cartOverlay.style.opacity      = '0';
    cartOverlay.style.visibility   = 'hidden';
    document.body.style.overflow   = '';
    lenis.start();
  };

  if (cartToggle)  cartToggle.addEventListener('click', openCart);
  if (cartClose)   cartClose.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  function saveCart() {
    localStorage.setItem('lumiere_cart', JSON.stringify(cart));
  }

  function updateCartUI() {
    if (!cartCount) return;

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;

    // Animate badge
    gsap.from(cartCount, {
      scale: 1.5,
      duration: 0.3,
      ease: 'back.out(2)',
    });

    if (totalItems === 0) {
      // Show empty state
      if (cartEmpty)  cartEmpty.classList.remove('hidden');
      if (cartItems)  cartItems.classList.add('hidden');
      if (cartFooter) cartFooter.classList.add('hidden');
    } else {
      // Show items
      if (cartEmpty)  cartEmpty.classList.add('hidden');
      if (cartItems)  cartItems.classList.remove('hidden');
      if (cartFooter) cartFooter.classList.remove('hidden');

      // Render cart items
      if (cartItems) {
        cartItems.innerHTML = cart.map(item => `
          <div class="cart-item" data-id="${item.id}">
            <img src="${item.img}" alt="${item.name}" class="cart-item-img" />
            <div class="flex-1 min-w-0">
              <p class="cart-item-name">${item.name}</p>
              <p class="cart-item-price">₹${Number(item.price).toLocaleString('en-IN')}</p>
              <div class="flex items-center gap-3 mt-2">
                <button onclick="updateCartQty('${item.id}', -1)" 
                  class="w-6 h-6 rounded-full border border-gold/20 text-gold text-xs flex items-center justify-center hover:bg-gold/10 transition-colors">−</button>
                <span class="font-poppins text-xs text-white">${item.qty}</span>
                <button onclick="updateCartQty('${item.id}', 1)" 
                  class="w-6 h-6 rounded-full border border-gold/20 text-gold text-xs flex items-center justify-center hover:bg-gold/10 transition-colors">+</button>
                <button onclick="removeFromCart('${item.id}')" 
                  class="cart-item-remove ml-auto font-poppins text-xs hover:text-red-400 transition-colors">
                  <i class="fas fa-trash-alt"></i> Remove
                </button>
              </div>
            </div>
          </div>
        `).join('');
      }

      // Update subtotal
      const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
      if (cartSubtotal) {
        cartSubtotal.textContent = '₹' + total.toLocaleString('en-IN');
      }
    }
  }

  window.addToCart = function(id, name, price, img) {
    const existing = cart.find(i => i.id === id);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ id, name, price: parseFloat(price), img, qty: 1 });
    }
    saveCart();
    updateCartUI();
    showToast('Added to Bag! 🛍️', `${name} has been added to your bag.`, 'fa-shopping-bag');
  };

  window.removeFromCart = function(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartUI();
  };

  window.updateCartQty = function(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
      }
    }
    saveCart();
    updateCartUI();
  };

  // Attach cart button listeners
  function attachCartListeners() {
    document.querySelectorAll('.add-to-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const { id, name, price, img } = btn.dataset;
        addToCart(id, name, price, img);

        // Button animation
        gsap.to(btn, {
          scale: 0.85,
          duration: 0.1,
          yoyo: true,
          repeat: 1,
          ease: 'power2.inOut',
        });
      });
    });
  }
  attachCartListeners();

  // Initialize cart UI on load
  updateCartUI();


  /* ==============================================================
     12. SEARCH BAR & VOICE SEARCH
  ============================================================== */
  const searchToggle = document.getElementById('search-toggle');
  const searchBar    = document.getElementById('search-bar');
  const searchInput  = document.getElementById('search-input');
  let   searchOpen   = false;

  if (searchToggle && searchBar) {
    searchToggle.addEventListener('click', () => {
      searchOpen = !searchOpen;

      if (searchOpen) {
        searchBar.classList.remove('hidden');
        gsap.from(searchBar, {
          y: -20,
          opacity: 0,
          duration: 0.35,
          ease: 'power2.out',
        });
        setTimeout(() => searchInput && searchInput.focus(), 100);
        searchToggle.querySelector('i').classList.replace('fa-search', 'fa-times');
      } else {
        gsap.to(searchBar, {
          y: -10,
          opacity: 0,
          duration: 0.25,
          ease: 'power2.in',
          onComplete: () => searchBar.classList.add('hidden'),
        });
        searchToggle.querySelector('i').classList.replace('fa-times', 'fa-search');
      }
    });
  }

  // Close search on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOpen) {
      searchToggle && searchToggle.click();
    }
  });

  // Voice Search
  const voiceBtn = document.getElementById('voice-search-btn');
  if (voiceBtn && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous    = false;
    recognition.interimResults = false;
    recognition.lang          = 'en-IN';

    voiceBtn.addEventListener('click', () => {
      recognition.start();
      voiceBtn.innerHTML = '<i class="fas fa-circle text-red-500 animate-pulse"></i>';
      showToast('Listening…', 'Speak your search query now.', 'fa-microphone');
    });

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      if (searchInput) searchInput.value = transcript;
      voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
    };

    recognition.onerror = () => {
      voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
    };

    recognition.onend = () => {
      voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
    };
  } else if (voiceBtn) {
    voiceBtn.style.display = 'none';
  }


  /* ==============================================================
     13. PRODUCT FILTER
  ============================================================== */
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      productCards.forEach(card => {
        const category = card.dataset.category;
        const show     = filter === 'all' || category === filter;

        if (show) {
          // Animate in
          gsap.to(card, {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            ease: 'power2.out',
          });
          card.style.display = '';
          card.classList.remove('hidden-product');
        } else {
          // Animate out
          gsap.to(card, {
            opacity: 0,
            scale: 0.95,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
              card.style.display = 'none';
              card.classList.add('hidden-product');
            }
          });
        }
      });
    });
  });


  /* ==============================================================
     14. WISHLIST SYSTEM
  ============================================================== */
  let wishlist     = JSON.parse(localStorage.getItem('lumiere_wishlist') || '[]');
  const wishlistCount = document.getElementById('wishlist-count');

  function updateWishlistUI() {
    if (wishlistCount) {
      wishlistCount.textContent = wishlist.length;
      gsap.from(wishlistCount, {
        scale: 1.5,
        duration: 0.3,
        ease: 'back.out(2)',
      });
    }
  }

  function attachWishlistListeners() {
    document.querySelectorAll('.add-to-wishlist').forEach(btn => {
      const id   = btn.dataset.id;
      const icon = btn.querySelector('i');

      // Set initial state
      if (wishlist.includes(id)) {
        btn.classList.add('active');
        if (icon) {
          icon.classList.replace('far', 'fas');
          icon.style.color = '#ef4444';
        }
      }

      btn.addEventListener('click', (e) => {
        e.stopPropagation();

        if (wishlist.includes(id)) {
          // Remove from wishlist
          wishlist = wishlist.filter(w => w !== id);
          btn.classList.remove('active');
          if (icon) {
            icon.classList.replace('fas', 'far');
            icon.style.color = '';
          }
          showToast('Removed from Wishlist', 'Item removed from your wishlist.', 'fa-heart-broken');
        } else {
          // Add to wishlist
          wishlist.push(id);
          btn.classList.add('active');
          if (icon) {
            icon.classList.replace('far', 'fas');
            icon.style.color = '#ef4444';
          }

          // Heart burst animation
          gsap.timeline()
            .to(btn, { scale: 1.4, duration: 0.15, ease: 'power2.out' })
            .to(btn, { scale: 1.0, duration: 0.25, ease: 'back.out(3)' });

          showToast('Added to Wishlist ❤️', 'Item saved to your wishlist.', 'fa-heart');
        }

        localStorage.setItem('lumiere_wishlist', JSON.stringify(wishlist));
        updateWishlistUI();
      });
    });
  }
  attachWishlistListeners();
  updateWishlistUI();


  /* ==============================================================
     15. QUICK VIEW MODAL
  ============================================================== */
  const quickviewModal = document.getElementById('quickview-modal');
  const quickviewClose = document.getElementById('quickview-close');

  // Product data for quick view
  const productData = {
    1: {
      name:     'Diamond Solitaire Ring',
      category: 'Gold · 22KT',
      price:    '₹45,999',
      original: '₹52,000',
      desc:     'An exquisite solitaire ring crafted in 22KT gold, featuring a brilliant round-cut diamond of exceptional clarity. The perfect expression of timeless love, handcrafted by our master artisans.',
      img:      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&q=85',
      badge:    'New',
    },
    2: {
      name:     'Emerald Diamond Necklace',
      category: 'Diamond · 18KT',
      price:    '₹1,25,000',
      original: '₹1,45,000',
      desc:     'A breathtaking diamond necklace set in 18KT white gold, adorned with natural Colombian emeralds and GIA-certified brilliant-cut diamonds. Inspired by the grandeur of Mughal architecture.',
      img:      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=600&q=85',
      badge:    'Bestseller',
    },
    3: {
      name:     'Royal Bridal Choker',
      category: 'Bridal · 22KT',
      price:    '₹2,85,000',
      original: '₹3,20,000',
      desc:     'A majestic bridal choker crafted in 22KT gold with Polki diamonds and ruby embellishments. Inspired by the regal jewels of Rajputana, this piece is a true heirloom to be treasured forever.',
      img:      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=85',
      badge:    'Bridal',
    },
    4: {
      name:     'Rose Gold Stackable Ring',
      category: 'Rose Gold · 18KT',
      price:    '₹18,500',
      original: '₹22,000',
      desc:     'A delicate stackable ring in 18KT rose gold, featuring a minimalist design with a pavé diamond band. Perfect for layering or wearing alone for everyday elegance.',
      img:      'https://images.unsplash.com/photo-1573408301185-9519f94f41b8?w=600&q=85',
      badge:    'New',
    },
    5: {
      name:     'Pearl Drop Earrings',
      category: 'Pearl · 22KT',
      price:    '₹32,000',
      original: '₹38,500',
      desc:     'Lustrous South Sea pearl drop earrings set in 22KT gold with diamond halos. Each pearl is hand-selected for its exceptional luster, symmetry, and surface quality.',
      img:      'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?w=600&q=85',
      badge:    null,
    },
    6: {
      name:     "Men's Gold Bracelet",
      category: "Men's · 22KT",
      price:    '₹67,000',
      original: '₹78,000',
      desc:     "A bold and sophisticated men's bracelet crafted in 22KT gold with a classic link design. The perfect expression of masculine luxury, designed for the modern gentleman.",
      img:      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=85',
      badge:    'Bestseller',
    },
    7: {
      name:     'Kundan Maang Tikka',
      category: 'Kundan · 22KT',
      price:    '₹42,000',
      original: '₹49,000',
      desc:     'An ornate Kundan Maang Tikka crafted in 22KT gold with traditional Rajasthani craftsmanship. Set with uncut Polki diamonds, natural emeralds, and ruby stones in classic Kundan setting.',
      img:      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=85',
      badge:    'Bridal',
    },
    8: {
      name:     'Platinum Eternity Band',
      category: 'Platinum · Rings',
      price:    '₹95,000',
      original: '₹1,10,000',
      desc:     'A flawless platinum eternity band set with 20 ideal-cut round diamonds of exceptional clarity. Representing infinite love, this ring is crafted in 950 platinum for unmatched durability.',
      img:      'https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=600&q=85',
      badge:    'New',
    },
  };

  const thumbImages = [
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=200&q=80',
    'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=200&q=80',
    'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=200&q=80',
    'https://images.unsplash.com/photo-1573408301185-9519f94f41b8?w=200&q=80',
  ];

  window.openQuickView = function(id) {
    const product = productData[id];
    if (!product || !quickviewModal) return;

    // Populate modal
    const qvMainImg  = document.getElementById('qv-main-img');
    const qvName     = document.getElementById('qv-name');
    const qvCategory = document.getElementById('qv-category');
    const qvPrice    = document.getElementById('qv-price');
    const qvOriginal = document.getElementById('qv-original');
    const qvDesc     = document.getElementById('qv-desc');
    const qvBadge    = document.getElementById('qv-badge');

    if (qvMainImg)  qvMainImg.src          = product.img;
    if (qvMainImg)  qvMainImg.alt          = product.name;
    if (qvName)     qvName.textContent     = product.name;
    if (qvCategory) qvCategory.textContent = product.category;
    if (qvPrice)    qvPrice.textContent    = product.price;
    if (qvOriginal) qvOriginal.textContent = product.original;
    if (qvDesc)     qvDesc.textContent     = product.desc;
    if (qvBadge) {
      if (product.badge) {
        qvBadge.textContent  = product.badge;
        qvBadge.style.display = '';
      } else {
        qvBadge.style.display = 'none';
      }
    }

    // Set thumbnails
    thumbImages.forEach((src, i) => {
      const thumb = document.getElementById(`qv-thumb-${i}`);
      if (thumb) {
        thumb.src = i === 0 ? product.img : src;
      }
    });

    // Add to cart from quick view
    const qvCartBtn = document.getElementById('qv-add-cart');
    if (qvCartBtn) {
      qvCartBtn.onclick = () => {
        const priceNum = product.price.replace(/[^0-9]/g, '');
        addToCart(String(id), product.name, priceNum, product.img);
      };
    }

    // Add to wishlist from quick view
    const qvWishlistBtn = document.getElementById('qv-add-wishlist');
    if (qvWishlistBtn) {
      qvWishlistBtn.onclick = () => {
        if (!wishlist.includes(String(id))) {
          wishlist.push(String(id));
          localStorage.setItem('lumiere_wishlist', JSON.stringify(wishlist));
          updateWishlistUI();
          showToast('Added to Wishlist ❤️', product.name + ' saved.', 'fa-heart');
        } else {
          showToast('Already in Wishlist', product.name + ' is already in your wishlist.', 'fa-heart');
        }
      };
    }

    // Show modal
    quickviewModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    lenis.stop();

    gsap.fromTo(
      quickviewModal.querySelector('.quickview-content'),
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.4)' }
    );
  };

  window.changeQVImage = function(thumbEl, index) {
    const thumbWraps = document.querySelectorAll('.qv-thumb-wrap');
    thumbWraps.forEach(t => t.classList.remove('active'));
    thumbEl.classList.add('active');

    const mainImg = document.getElementById('qv-main-img');
    const thumb   = document.getElementById(`qv-thumb-${index}`);

    if (mainImg && thumb) {
      gsap.to(mainImg, {
        opacity: 0,
        scale: 0.98,
        duration: 0.2,
        onComplete: () => {
          mainImg.src = thumb.src;
          gsap.to(mainImg, { opacity: 1, scale: 1, duration: 0.3 });
        }
      });
    }
  };

  function closeQuickView() {
    if (!quickviewModal) return;
    gsap.to(quickviewModal.querySelector('.quickview-content'), {
      scale: 0.9,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        quickviewModal.classList.remove('active');
        document.body.style.overflow = '';
        lenis.start();
      }
    });
  }

  if (quickviewClose) {
    quickviewClose.addEventListener('click', closeQuickView);
  }

  // Close on overlay click
  quickviewModal && quickviewModal.querySelector('.quickview-overlay')?.addEventListener('click', closeQuickView);

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeQuickView();
  });


  /* ==============================================================
     16. TOAST NOTIFICATIONS
  ============================================================== */
  window.showToast = function(title, message, icon = 'fa-check') {
    const toast      = document.getElementById('toast');
    const toastTitle = document.getElementById('toast-title');
    const toastMsg   = document.getElementById('toast-msg');
    const toastIcon  = document.getElementById('toast-icon');

    if (!toast) return;

    if (toastTitle) toastTitle.textContent = title;
    if (toastMsg)   toastMsg.textContent   = message;
    if (toastIcon) {
      toastIcon.className = `fas ${icon} text-gold`;
    }

    // Show
    toast.classList.add('show');
    gsap.fromTo(toast,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)' }
    );

    // Auto hide
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
      hideToast();
    }, 3500);
  };

  window.hideToast = function() {
    const toast = document.getElementById('toast');
    if (!toast) return;
    gsap.to(toast, {
      opacity: 0,
      y: 20,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => toast.classList.remove('show'),
    });
  };


  /* ==============================================================
     17. FAQ ACCORDION
  ============================================================== */
  window.toggleFaq = function(btn) {
    const faqItem   = btn.closest('.faq-item');
    const answer    = faqItem.querySelector('.faq-answer');
    const icon      = faqItem.querySelector('.faq-icon i');
    const isActive  = faqItem.classList.contains('active');

    // Close all open FAQs
    document.querySelectorAll('.faq-item.active').forEach(item => {
      if (item !== faqItem) {
        const ans  = item.querySelector('.faq-answer');
        const ic   = item.querySelector('.faq-icon i');
        item.classList.remove('active');
        if (ans) ans.classList.add('hidden');
        if (ic)  ic.classList.replace('fa-minus', 'fa-plus');
      }
    });

    if (isActive) {
      faqItem.classList.remove('active');
      if (answer) {
        gsap.to(answer, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: () => answer.classList.add('hidden'),
        });
      }
      if (icon) icon.classList.replace('fa-minus', 'fa-plus');
    } else {
      faqItem.classList.add('active');
      if (answer) {
        answer.classList.remove('hidden');
        gsap.from(answer, {
          height: 0,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.out',
        });
      }
      if (icon) icon.classList.replace('fa-plus', 'fa-minus');
    }
  };


  /* ==============================================================
     18. APPOINTMENT FORM
  ============================================================== */
  const appointmentForm = document.getElementById('appointment-form');

  if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name  = document.getElementById('appt-name')?.value.trim();
      const phone = document.getElementById('appt-phone')?.value.trim();
      const email = document.getElementById('appt-email')?.value.trim();
      const date  = document.getElementById('appt-date')?.value;

      // Basic validation
      if (!name || !phone || !email || !date) {
        showToast('Please fill all required fields', 'Name, phone, email and date are required.', 'fa-exclamation-circle');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Invalid email address', 'Please enter a valid email address.', 'fa-exclamation-circle');
        return;
      }

      // Simulate submission
      const submitBtn = appointmentForm.querySelector('[type="submit"]');
      if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Booking…';
        submitBtn.disabled  = true;

        setTimeout(() => {
          submitBtn.innerHTML = '<i class="fas fa-check mr-2"></i> Appointment Confirmed!';
          submitBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
          showToast('Appointment Booked! 🎉', `We'll contact you at ${phone} to confirm.`, 'fa-calendar-check');
          appointmentForm.reset();

          setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled  = false;
            submitBtn.style.background = '';
          }, 4000);
        }, 2000);
      }
    });
  }


  /* ==============================================================
     19. NEWSLETTER FORM
  ============================================================== */
  document.querySelectorAll('#newsletter-form, footer form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('[type="email"]');
      const email      = emailInput?.value.trim();

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Invalid email', 'Please enter a valid email address.', 'fa-exclamation-circle');
        return;
      }

      const btn = form.querySelector('[type="submit"]');
      if (btn) {
        const orig = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>';
        btn.disabled  = true;

        setTimeout(() => {
          btn.innerHTML = '<i class="fas fa-check mr-2"></i> Subscribed!';
          showToast('Welcome to the Circle! ✨', 'Thank you for subscribing to Lumière Jewels.', 'fa-paper-plane');
          if (emailInput) emailInput.value = '';

          setTimeout(() => {
            btn.innerHTML = orig;
            btn.disabled  = false;
          }, 3000);
        }, 1500);
      }
    });
  });


  /* ==============================================================
     20. SWIPER SLIDERS
  ============================================================== */

  // Diamond Swiper
  const diamondSwiper = new Swiper('.diamond-swiper', {
    slidesPerView:  1.2,
    spaceBetween:   20,
    centeredSlides: false,
    loop:           true,
    speed:          700,
    autoplay: {
      delay:            3500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el:        '.diamond-pagination',
      clickable: true,
    },
    breakpoints: {
      480: { slidesPerView: 1.5, spaceBetween: 20 },
      640: { slidesPerView: 2.2, spaceBetween: 24 },
      768: { slidesPerView: 2.5, spaceBetween: 24 },
      1024:{ slidesPerView: 3.2, spaceBetween: 28 },
      1280:{ slidesPerView: 4,   spaceBetween: 30 },
    },
    on: {
      slideChange() {
        gsap.from(this.slides[this.activeIndex], {
          scale: 0.96,
          opacity: 0.7,
          duration: 0.5,
          ease: 'power2.out',
        });
      }
    }
  });

  // Testimonial Swiper
  const testimonialSwiper = new Swiper('.testimonial-swiper', {
    slidesPerView:  1,
    spaceBetween:   24,
    loop:           true,
    speed:          800,
    autoplay: {
      delay:            4500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el:        '.testimonial-pagination',
      clickable: true,
    },
    breakpoints: {
      640: { slidesPerView: 1.2, spaceBetween: 24 },
      768: { slidesPerView: 2,   spaceBetween: 28 },
      1024:{ slidesPerView: 3,   spaceBetween: 30 },
    },
    effect: 'slide',
  });


  /* ==============================================================
     21. AOS INITIALIZATION
  ============================================================== */
  AOS.init({
    duration:   900,
    easing:     'ease-out-cubic',
    once:       true,
    offset:     80,
    delay:      0,
    mirror:     false,
    anchorPlacement: 'top-bottom',
  });

  // Refresh AOS on window resize
  window.addEventListener('resize', () => AOS.refresh(), { passive: true });


  /* ==============================================================
     22. AI SHOPPING ASSISTANT
  ============================================================== */
  const aiAssistant = document.getElementById('ai-assistant');
  let   aiOpen      = false;

  window.toggleAI = function() {
    aiOpen = !aiOpen;
    if (!aiAssistant) return;

    if (aiOpen) {
      aiAssistant.classList.add('show');
      gsap.fromTo(aiAssistant,
        { scale: 0.8, opacity: 0, y: 20 },
        { scale: 1,   opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)' }
      );
    } else {
      gsap.to(aiAssistant, {
        scale: 0.9,
        opacity: 0,
        y: 10,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => aiAssistant.classList.remove('show'),
      });
    }
  };

  // AI responses library
  const aiResponses = {
    bridal: [
      "✨ Our Bridal Collection is truly spectacular! We offer complete bridal sets starting from ₹1,50,000. You can explore Kundan sets, Polki jewellery, and modern diamond bridal wear. Shall I help you book a private bridal consultation?",
      "💍 Our expert bridal advisors can help you create the perfect look! We have over 200+ bridal designs. Would you like to book an appointment at our showroom?",
    ],
    diamond: [
      "💎 All our diamonds are GIA & IGI certified. We have solitaire rings starting from ₹45,000, tennis bracelets, and diamond necklaces. Our diamonds are 100% conflict-free and ethically sourced.",
      "✨ Our diamond collection includes certified diamonds in VS1-VVS2 clarity range. Prices start from ₹25,000 for pendants. Would you like to see our bestsellers?",
    ],
    appointment: [
      "📅 I'd love to help you book an appointment! Simply scroll to the 'Book Appointment' section on this page. Our showroom is open Monday–Sunday, 10AM–8PM. Shall I take you there?",
      "✨ A private consultation with our jewellery advisor is complimentary! You'll enjoy a personalised experience with champagne upon arrival. Book via the appointment form on this page!",
    ],
    price: [
      "💰 Our collections range from ₹8,000 for daily wear pieces to ₹10,00,000+ for our signature bridal sets. We offer 0% EMI on all major credit cards. What's your budget range?",
      "✨ We have something for every budget! Gold earrings from ₹8,000, rings from ₹15,000, necklaces from ₹45,000, and complete bridal sets starting ₹1,50,000.",
    ],
    gold: [
      "🥇 All our gold jewellery is BIS Hallmarked for guaranteed purity. We offer 22KT (916), 18KT, and 14KT gold pieces. We also have rose gold and white gold options!",
    ],
    default: [
      "✨ Thank you for reaching out! I'm here to help you find your perfect jewellery piece. Could you tell me more about what you're looking for — is it for a special occasion, daily wear, or a gift?",
      "💎 I'd be delighted to assist you! At Lumière, we offer gold, diamond, platinum, and bridal jewellery. What would you like to explore today?",
      "🌟 Wonderful choice reaching out! Our collection includes over 500+ unique designs. Are you looking for something specific — rings, necklaces, earrings, or bangles?",
    ]
  };

  function getAIResponse(message) {
    const msg = message.toLowerCase();
    if (msg.includes('bridal') || msg.includes('wedding') || msg.includes('bride')) {
      return aiResponses.bridal[Math.floor(Math.random() * aiResponses.bridal.length)];
    } else if (msg.includes('diamond') || msg.includes('certified') || msg.includes('gia')) {
      return aiResponses.diamond[Math.floor(Math.random() * aiResponses.diamond.length)];
    } else if (msg.includes('appointment') || msg.includes('book') || msg.includes('visit') || msg.includes('consultation')) {
      return aiResponses.appointment[Math.floor(Math.random() * aiResponses.appointment.length)];
    } else if (msg.includes('price') || msg.includes('cost') || msg.includes('budget') || msg.includes('rate') || msg.includes('pricing')) {
      return aiResponses.price[Math.floor(Math.random() * aiResponses.price.length)];
    } else if (msg.includes('gold') || msg.includes('22kt') || msg.includes('18kt') || msg.includes('hallmark')) {
      return aiResponses.gold[0];
    } else {
      return aiResponses.default[Math.floor(Math.random() * aiResponses.default.length)];
    }
  }

  window.sendAIMessage = function(presetMessage) {
    const aiInput    = document.getElementById('ai-input');
    const aiMessages = document.getElementById('ai-messages');
    if (!aiMessages) return;

    const message = presetMessage || (aiInput ? aiInput.value.trim() : '');
    if (!message) return;

    // Clear input
    if (aiInput && !presetMessage) aiInput.value = '';

    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'ai-message ai-user';
    userMsg.innerHTML = `
      <div class="ai-bubble">
        <p class="font-poppins text-xs">${message}</p>
      </div>
    `;
    aiMessages.appendChild(userMsg);
    aiMessages.scrollTop = aiMessages.scrollHeight;

    // Animate user message
    gsap.from(userMsg, { opacity: 0, x: 20, duration: 0.3, ease: 'power2.out' });

    // Show typing indicator
    const typing = document.createElement('div');
    typing.className = 'ai-message ai-bot';
    typing.innerHTML = `
      <div class="ai-bubble">
        <div class="flex gap-1 items-center py-1">
          <div class="w-1.5 h-1.5 rounded-full bg-gold/60 animate-bounce" style="animation-delay:0s"></div>
          <div class="w-1.5 h-1.5 rounded-full bg-gold/60 animate-bounce" style="animation-delay:0.15s"></div>
          <div class="w-1.5 h-1.5 rounded-full bg-gold/60 animate-bounce" style="animation-delay:0.3s"></div>
        </div>
      </div>
    `;
    aiMessages.appendChild(typing);
    aiMessages.scrollTop = aiMessages.scrollHeight;

    // Get AI response with delay
    setTimeout(() => {
      typing.remove();
      const response = getAIResponse(message);

      const botMsg = document.createElement('div');
      botMsg.className = 'ai-message ai-bot';
      botMsg.innerHTML = `
        <div class="ai-bubble">
          <p class="font-poppins text-xs text-white/80">${response}</p>
        </div>
      `;
      aiMessages.appendChild(botMsg);
      aiMessages.scrollTop = aiMessages.scrollHeight;

      gsap.from(botMsg, { opacity: 0, x: -20, duration: 0.3, ease: 'power2.out' });
    }, 1200 + Math.random() * 600);
  };


  /* ==============================================================
     23. BACK TO TOP
  ============================================================== */
  // Already handled in scroll listener (section 08)


  /* ==============================================================
     24. FLOATING BUTTONS ENTRANCE ANIMATION
  ============================================================== */
  setTimeout(() => {
    const floatingBtns = document.querySelectorAll('.floating-btn');
    gsap.from(floatingBtns, {
      scale: 0,
      opacity: 0,
      duration: 0.5,
      stagger: 0.15,
      ease: 'back.out(2)',
      delay: 0.5,
    });
  }, 2000);


  /* ==============================================================
     25. PARALLAX EFFECTS (Mouse)
  ============================================================== */
  const heroSection = document.getElementById('hero');

  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const { width, height }    = heroSection.getBoundingClientRect();
      const xPct = (clientX / width  - 0.5) * 2; // -1 to 1
      const yPct = (clientY / height - 0.5) * 2; // -1 to 1

      gsap.to('#hero-img', {
        x: xPct * 15,
        y: yPct * 8,
        duration: 1.5,
        ease: 'power1.out',
      });

      gsap.to('.hero-title', {
        x: xPct * 6,
        y: yPct * 4,
        duration: 2,
        ease: 'power1.out',
      });
    });

    heroSection.addEventListener('mouseleave', () => {
      gsap.to('#hero-img, .hero-title', {
        x: 0,
        y: 0,
        duration: 1.5,
        ease: 'power2.out',
      });
    });
  }

  /* Video section hover effect */
  const playBtn = document.getElementById('play-video-btn');
  if (playBtn) {
    playBtn.addEventListener('click', () => {
      showToast('Coming Soon! 🎬', 'Our brand video will be available shortly.', 'fa-play-circle');
    });
  }


  /* ==============================================================
     26. HEADER TOP OFFSET ON BANNER HEIGHT CHANGE
  ============================================================== */
  const resizeObserver = new ResizeObserver(() => {
    updateHeaderTop();
    ScrollTrigger.refresh();
  });

  if (offerBanner) resizeObserver.observe(offerBanner);


  /* ==============================================================
     27. UTILITY — Smooth anchor scrolling
  ============================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, {
          offset:   -80,
          duration: 1.8,
          easing:   (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      }
    });
  });


  /* ==============================================================
     GOLD SHIMMER BORDER — Animated border effect for diamond cards
  ============================================================== */
  gsap.utils.toArray('.diamond-shimmer-border').forEach(el => {
    gsap.to(el, {
      backgroundPosition: '200% center',
      duration: 2.5,
      repeat: -1,
      ease: 'none',
    });
  });


  /* ==============================================================
     COLLECTION CARD — Tilt effect on mouse move
  ============================================================== */
  document.querySelectorAll('.collection-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const centerX = rect.width  / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) *  6;

      gsap.to(card, {
        rotateX,
        rotateY,
        transformPerspective: 800,
        duration: 0.4,
        ease: 'power1.out',
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: 'power2.out',
      });
    });
  });


  /* ==============================================================
     PRODUCT CARD — Lift effect
  ============================================================== */
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        y: -8,
        duration: 0.35,
        ease: 'power2.out',
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        y: 0,
        duration: 0.4,
        ease: 'power2.out',
      });
    });
  });


  /* ==============================================================
     WHY CARD — Icon pulse on hover
  ============================================================== */
  document.querySelectorAll('.why-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const icon = card.querySelector('.why-icon');
      if (icon) {
        gsap.to(icon, {
          scale: 1.1,
          boxShadow: '0 0 25px rgba(212,175,55,0.35)',
          duration: 0.3,
          ease: 'back.out(2)',
        });
      }
    });
    card.addEventListener('mouseleave', () => {
      const icon = card.querySelector('.why-icon');
      if (icon) {
        gsap.to(icon, {
          scale: 1,
          boxShadow: '0 0 0 rgba(212,175,55,0)',
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    });
  });


  /* ==============================================================
     INSTAGRAM GRID — Staggered entrance
  ============================================================== */
  gsap.from('.insta-item', {
    scale: 0.9,
    opacity: 0,
    duration: 0.6,
    stagger: 0.06,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#gallery',
      start: 'top 80%',
      toggleActions: 'play none none none',
    }
  });


  /* ==============================================================
     TESTIMONIAL CARDS — entrance
  ============================================================== */
  gsap.from('.testimonial-card', {
    y: 40,
    opacity: 0,
    duration: 0.7,
    stagger: 0.15,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#testimonials',
      start: 'top 80%',
      toggleActions: 'play none none none',
    }
  });


  /* ==============================================================
     NEWSLETTER SECTION — Text animation
  ============================================================== */
  gsap.from('#newsletter .section-title, #newsletter p, #newsletter form', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#newsletter',
      start: 'top 80%',
      toggleActions: 'play none none none',
    }
  });


  /* ==============================================================
     STORE SECTION — Cards entrance
  ============================================================== */
  gsap.from('.quick-contact-card', {
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.quick-contact-card',
      start: 'top 88%',
      toggleActions: 'play none none none',
    }
  });


  /* ==============================================================
     GOLD BUTTON — Gold shimmer animation
  ============================================================== */
  document.querySelectorAll('.gold-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      gsap.to(btn, {
        backgroundPosition: 'right center',
        duration: 0.5,
        ease: 'power1.out',
      });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        backgroundPosition: 'left center',
        duration: 0.5,
        ease: 'power1.out',
      });
    });
  });


  /* ==============================================================
     RIPPLE EFFECT on Buttons
  ============================================================== */
  document.querySelectorAll('.ripple-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const rect   = btn.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute;
        width:0; height:0;
        left:${x}px; top:${y}px;
        background:rgba(255,255,255,0.30);
        border-radius:50%;
        transform:translate(-50%,-50%);
        pointer-events:none;
        z-index:10;
      `;
      btn.appendChild(ripple);

      gsap.to(ripple, {
        width:  200,
        height: 200,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        onComplete: () => ripple.remove(),
      });
    });
  });


  /* ==============================================================
     PAGE VISIBILITY — Pause/resume animations
  ============================================================== */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      lenis.stop();
    } else {
      lenis.start();
    }
  });


  /* ==============================================================
     SCROLL TO SECTION — Sticky CTA
  ============================================================== */
  const stickyCTA = document.getElementById('sticky-cta');
  if (stickyCTA) {
    // Hide sticky CTA when near footer
    ScrollTrigger.create({
      trigger: '#footer',
      start: 'top bottom',
      onEnter:     () => gsap.to(stickyCTA, { y: 80, opacity: 0, duration: 0.3 }),
      onLeaveBack: () => gsap.to(stickyCTA, { y: 0,  opacity: 1, duration: 0.3 }),
    });
  }


  /* ==============================================================
     FINAL INIT — Refresh ScrollTrigger after all content loads
  ============================================================== */
  window.addEventListener('load', () => {
    setTimeout(() => {
      ScrollTrigger.refresh();
      AOS.refresh();
    }, 500);
  });

  console.log('%c✦ LUMIÈRE JEWELS ✦', 'color:#D4AF37; font-size:20px; font-weight:bold; font-family:serif;');
  console.log('%cWorld-Class Luxury Jewellery — script.js loaded successfully.', 'color:#A8861A; font-size:12px;');

}); // END DOMContentLoaded

/* ==========================================================================
   IRENE TOMA BEAUTY SALON — INTERACTIVE SCRIPT
   Features: Responsive Nav, Sticky Header, Scroll Reveal, Gallery Lightbox & Filter,
             Testimonial Slider, Appointment Booking Modal, WhatsApp Integration & Toast
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. DYNAMIC COPYRIGHT YEAR
  const copyrightElem = document.getElementById('copyrightYear');
  if (copyrightElem) {
    copyrightElem.textContent = new Date().getFullYear();
  }

  // 2. STICKY NAVBAR & BACK-TO-TOP BUTTON ON SCROLL
  const navbar = document.getElementById('navbar');
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 3. RESPONSIVE HAMBURGER MENU
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // 4. ACTIVE NAVIGATION LINK HIGHLIGHT ON SCROLL
  const sections = document.querySelectorAll('section[id]');

  function highlightNavOnScroll() {
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll);

  // 5. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
  const revealElements = document.querySelectorAll('[data-reveal]');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(elem => revealObserver.observe(elem));

  // 6. SERVICES FILTER TABS
  const serviceFilterBtns = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  serviceFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      serviceFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      serviceCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'flex';
          setTimeout(() => { card.style.opacity = '1'; }, 50);
        } else {
          card.style.opacity = '0';
          card.style.display = 'none';
        }
      });
    });
  });

  // 7. GALLERY FILTER & LIGHTBOX MODAL
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      galleryFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-gallery-filter');

      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-gallery-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Gallery Lightbox Trigger
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-item-title');

      if (img && lightboxModal && lightboxImg) {
        lightboxImg.src = img.src;
        if (lightboxCaption && title) {
          lightboxCaption.textContent = title.textContent;
        }
        lightboxModal.classList.add('active');
      }
    });
  });

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
    });

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
      }
    });
  }

  // 8. TESTIMONIALS SLIDER
  const track = document.getElementById('testimonialTrack');
  const cards = document.querySelectorAll('.testimonial-card');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const dotsContainer = document.getElementById('sliderDots');

  let currentSlide = 0;
  const totalSlides = cards.length;

  if (track && totalSlides > 0) {
    // Generate Pagination Dots
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }

    const dots = dotsContainer.querySelectorAll('.dot');

    function goToSlide(index) {
      if (index < 0) index = totalSlides - 1;
      if (index >= totalSlides) index = 0;

      currentSlide = index;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

    // Auto Play Slider
    let sliderInterval = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 6000);

    const sliderContainer = document.querySelector('.testimonials-slider-container');
    if (sliderContainer) {
      sliderContainer.addEventListener('mouseenter', () => clearInterval(sliderInterval));
      sliderContainer.addEventListener('mouseleave', () => {
        sliderInterval = setInterval(() => goToSlide(currentSlide + 1), 6000);
      });
    }
  }

  // 9. APPOINTMENT BOOKING MODAL
  const bookingModal = document.getElementById('bookingModal');
  const modalClose = document.getElementById('modalClose');
  const openModalBtns = document.querySelectorAll('.open-booking-modal');
  const modalServiceSelect = document.getElementById('modalServiceSelect');
  const bookingForm = document.getElementById('bookingForm');
  const modalDateInput = document.getElementById('modalDate');

  // Set default min date in booking modal to today
  if (modalDateInput) {
    const today = new Date().toISOString().split('T')[0];
    modalDateInput.min = today;
    modalDateInput.value = today;
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const requestedService = btn.getAttribute('data-service');

      if (modalServiceSelect && requestedService) {
        // Pre-select matching option
        for (let option of modalServiceSelect.options) {
          if (option.value.toLowerCase().includes(requestedService.toLowerCase()) ||
              requestedService.toLowerCase().includes(option.value.toLowerCase())) {
            option.selected = true;
            break;
          }
        }
      }

      if (bookingModal) {
        bookingModal.classList.add('active');
      }
    });
  });

  if (modalClose && bookingModal) {
    modalClose.addEventListener('click', () => {
      bookingModal.classList.remove('active');
    });

    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) {
        bookingModal.classList.remove('active');
      }
    });
  }

  // 10. BOOKING FORM SUBMISSION & WHATSAPP DIRECT RESERVATION
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const service = document.getElementById('modalServiceSelect').value;
      const specialist = document.getElementById('modalSpecialist').value;
      const date = document.getElementById('modalDate').value;
      const time = document.getElementById('modalTime').value;
      const name = document.getElementById('modalName').value;
      const phone = document.getElementById('modalPhone').value;
      const notes = document.getElementById('modalNotes').value || 'None';

      // Format WhatsApp Message
      const waMessage = `Hello Irene Toma Beauty Salon! ✨%0A%0AI would like to book a luxury appointment at Meyan Mall Ground Floor:%0A%0A` +
        `• *Client Name:* ${encodeURIComponent(name)}%0A` +
        `• *Phone:* ${encodeURIComponent(phone)}%0A` +
        `• *Treatment:* ${encodeURIComponent(service)}%0A` +
        `• *Preferred Master:* ${encodeURIComponent(specialist)}%0A` +
        `• *Date & Time:* ${encodeURIComponent(date)} at ${encodeURIComponent(time)}%0A` +
        `• *Special Requests:* ${encodeURIComponent(notes)}%0A%0A` +
        `Please confirm my slot. Thank you!`;

      showToast('Redirecting to WhatsApp for instant confirmation...');

      setTimeout(() => {
        if (bookingModal) bookingModal.classList.remove('active');
        bookingForm.reset();
        window.open(`https://wa.me/971501234567?text=${waMessage}`, '_blank');
      }, 1200);
    });
  }

  // 11. CONTACT FORM HANDLING
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value;
      showToast(`Thank you, ${name}! Your inquiry has been received. We will contact you shortly.`);
      contactForm.reset();
    });
  }

  // 12. RIPPLE BUTTON ANIMATION
  document.querySelectorAll('.btn-ripple').forEach(button => {
    button.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.classList.add('ripple-effect');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // 13. TOAST NOTIFICATION UTILITY
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
      toast.textContent = message;
      toast.classList.add('active');

      setTimeout(() => {
        toast.classList.remove('active');
      }, 4000);
    }
  }
});

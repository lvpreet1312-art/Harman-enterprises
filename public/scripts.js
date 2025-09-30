document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const body = document.body;
  const yearEl = document.getElementById('year');
  const serviceLinks = document.querySelectorAll('.service-link[data-modal-target]');
  const serviceModal = document.getElementById('service-modal');
  const appointmentModal = document.getElementById('appointment-modal');
  const modalCloseButtons = document.querySelectorAll('[data-close-modal], .modal-close');
  const openAppointmentButtons = document.querySelectorAll('[data-open-appointment]');
  const serviceModalTitle = document.getElementById('service-modal-title');
  const serviceModalDescription = document.getElementById('service-modal-description');
  const serviceModalFeatureList = document.getElementById('service-modal-features');
  const serviceModalLink = document.getElementById('service-modal-link');
  const contactForm = document.querySelector('.contact-form');
  const appointmentForm = document.getElementById('appointment-form');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mobileMenu?.classList.toggle('open');
      body.classList.toggle('no-scroll');
    });
  }

  // Close mobile menu on scroll
  window.addEventListener('scroll', () => {
    if (mobileMenu?.classList.contains('open')) {
      mobileMenu.classList.remove('open');
      body.classList.remove('no-scroll');
      if (navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Close mobile menu when clicking on navigation links
  const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu?.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        body.classList.remove('no-scroll');
        if (navToggle) {
          navToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  const serviceDetails = {
    moneygram: {
      title: 'MoneyGram Transfers',
      description:
        'Send funds almost anywhere in the world with MoneyGram’s trusted payout network and near-instant delivery options.',
      features: [
        'Competitive exchange rates with transparent fee structure',
        'Cash pickup, bank deposit, and mobile wallet options',
        'Real-time tracking notifications and receipt confirmation'
      ],
      link: 'services.html#moneygram'
    },
    ria: {
      title: 'Ria Money Transfers',
      description:
        'Affordable international transfers with extensive global coverage and secure processing partners.',
      features: [
        'Send to 160+ countries with payouts in minutes',
        'Enjoy low-cost fees and locked-in exchange rates',
        'In-store support to help initiate and track transfers'
      ],
      link: 'services.html#ria'
    },
    'western-union': {
      title: 'Western Union Services',
      description:
        'A trusted brand for cross-border transfers with flexible payout methods and robust customer support.',
      features: [
        'Cash pickup, bank account, and mobile wallet payouts',
        '24/7 customer service for transfer tracking',
        'Send online, in-store, or via partner locations'
      ],
      link: 'services.html#western-union'
    },
    paperwork: {
      title: 'Paperwork Assistance',
      description:
        'Guided application preparation to help you complete forms accurately and avoid costly delays.',
      features: [
        'Document verification and personalized checklists',
        'One-on-one review sessions before submission',
        'Support for financial, immigration, and government paperwork'
      ],
      link: 'services.html#paperwork'
    },
    'air-ticketing': {
      title: 'Air Ticketing',
      description:
        'Domestic and international flight booking with curated itineraries and travel concierge support.',
      features: [
        'Exclusive fare deals and flexible payment options',
        'Group booking assistance and travel add-ons',
        'Proactive alerts for schedule changes and travel advisories'
      ],
      link: 'services.html#air-ticketing'
    },
    government: {
      title: 'Government Document Applications',
      description:
        'End-to-end assistance for Aadhaar, PAN, and Passport services with deadline-focused planning.',
      features: [
        'Application preparation and appointment scheduling',
        'Required document checklist tailored to your needs',
        'Ongoing status tracking and follow-up guidance'
      ],
      link: 'services.html#government-services'
    }
  };

  function openModal(modal) {
    modal?.removeAttribute('hidden');
    body.classList.add('no-scroll');
  }

  function closeModal(modal) {
    modal?.setAttribute('hidden', '');
    if (!serviceModal || serviceModal.hasAttribute('hidden')) {
      body.classList.remove('no-scroll');
    }
  }

  serviceLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const target = link.dataset.modalTarget;
      if (!target || !serviceDetails[target]) return;

      const { title, description, features, link: detailLink } = serviceDetails[target];
      serviceModalTitle.textContent = title;
      serviceModalDescription.textContent = description;
      serviceModalFeatureList.innerHTML = '';
      features.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        serviceModalFeatureList.appendChild(li);
      });
      serviceModalLink.setAttribute('href', detailLink);
      openModal(serviceModal);
    });
  });

  modalCloseButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      closeModal(modal);
    });
  });

  document.addEventListener('click', (event) => {
    if (event.target instanceof HTMLElement && event.target.dataset.closeModal !== undefined) {
      const modal = event.target.closest('.modal');
      closeModal(modal);
    }
  });

  openAppointmentButtons.forEach((button) => {
    button.addEventListener('click', () => {
      openModal(appointmentModal);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal(serviceModal);
      closeModal(appointmentModal);
    }
  });

  function handleFormSubmission(form) {
    form?.addEventListener('submit', (event) => {
      event.preventDefault();

      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      const successMessage = form.querySelector('.success-message');

      fetch(form.action, {
        method: form.method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          form.reset();
          successMessage?.classList.add('show');
          setTimeout(() => successMessage?.classList.remove('show'), 4000);
        })
        .catch(() => {
          alert('There was an issue submitting your request. Please try again later.');
        });
    });
  }

  handleFormSubmission(contactForm);
  handleFormSubmission(appointmentForm);

  // Scroll to Top Button Functionality
  const scrollToTopButton = document.getElementById('scroll-to-top');
  
  if (scrollToTopButton) {
    // Show/hide scroll to top button based on scroll position
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        scrollToTopButton.classList.add('visible');
      } else {
        scrollToTopButton.classList.remove('visible');
      }
    });

    // Smooth scroll to top when button is clicked
    scrollToTopButton.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Enhanced scroll animations for elements
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe elements for scroll animations
  const animateElements = document.querySelectorAll('.service-card, .testimonial-card, .highlight-card');
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Image lazy loading enhancement
  const images = document.querySelectorAll('img[loading="lazy"]');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.classList.add('loaded');
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach(img => {
    imageObserver.observe(img);
  });

  // Add loading states to buttons
  document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
      if (this.type === 'submit') {
        this.style.opacity = '0.7';
        this.style.pointerEvents = 'none';
        setTimeout(() => {
          this.style.opacity = '';
          this.style.pointerEvents = '';
        }, 2000);
      }
    });
  });

  // Enhanced header scroll effect
  let lastScrollY = window.scrollY;
  const header = document.querySelector('.site-header');
  
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Hide header on scroll down, show on scroll up
    if (currentScrollY > lastScrollY && currentScrollY > 200) {
      header.style.transform = 'translateY(-100%)';
    } else {
      header.style.transform = 'translateY(0)';
    }
    
    lastScrollY = currentScrollY;
  });

  // Privacy Policy Progress Indicator
  if (document.querySelector('.privacy-progress')) {
    const progressFill = document.getElementById('privacy-progress');
    const privacyCards = document.querySelectorAll('.privacy-card');
    
    function updateProgress() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      
      if (progressFill) {
        progressFill.style.width = `${Math.min(progress, 100)}%`;
      }
    }

    window.addEventListener('scroll', updateProgress);

    // Smooth scroll for quick navigation links
    document.querySelectorAll('.quick-nav-list a').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          const headerHeight = document.querySelector('.site-header').offsetHeight;
          const targetPosition = targetElement.offsetTop - headerHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          // Update active state
          document.querySelectorAll('.quick-nav-list a').forEach(a => a.classList.remove('active'));
          this.classList.add('active');
        }
      });
    });

    // Update active navigation based on scroll position
    function updateActiveNavigation() {
      const scrollPosition = window.scrollY + 100;
      
      privacyCards.forEach(card => {
        const cardTop = card.offsetTop;
        const cardHeight = card.offsetHeight;
        const cardId = card.getAttribute('id');
        const navLink = document.querySelector(`.quick-nav-list a[href="#${cardId}"]`);
        
        if (navLink && scrollPosition >= cardTop && scrollPosition < cardTop + cardHeight) {
          document.querySelectorAll('.quick-nav-list a').forEach(a => a.classList.remove('active'));
          navLink.classList.add('active');
        }
      });
    }

    window.addEventListener('scroll', updateActiveNavigation);
    updateActiveNavigation(); // Initial call

    // Add animation to stats on scroll
    const stats = document.querySelectorAll('.stat-item');
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
          entry.target.classList.add('animate-in');
        }
      });
    });

    stats.forEach(stat => {
      statsObserver.observe(stat);
    });

    // Add hover effects to privacy cards
    privacyCards.forEach(card => {
      card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
      });
      
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(-2px)';
      });
    });
  }
});
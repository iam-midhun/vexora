
    document.addEventListener('DOMContentLoaded', () => {
      // 1. Dynamic Copyright Year
      const yearEl = document.getElementById('current-year');
      if (yearEl) yearEl.textContent = new Date().getFullYear();

      // 2. Transparent Header on Scroll
      const navbar = document.getElementById('navbar');
      const updateNavbar = () => {
        if (window.scrollY > 40) {
          if (!navbar) return;
          navbar.classList.remove('bg-obsidian/95', 'border-white/10');
          navbar.classList.add('bg-obsidian/40', 'backdrop-blur-md', 'border-white/15');
        } else {
          navbar.classList.add('bg-obsidian/95', 'border-white/10');
          navbar.classList.remove('bg-obsidian/40', 'border-white/15');
        }
      };
      window.addEventListener('scroll', updateNavbar, { passive: true });
      updateNavbar();

      // 3. Mobile Navigation Toggle
      const menuBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      const openIcon = document.getElementById('menu-open-icon');
      const closeIcon = document.getElementById('menu-close-icon');
      const mobileLinks = document.querySelectorAll('.mobile-nav-link');

      const toggleMenu = (forceClose = false) => {
        if (!mobileMenu || !openIcon || !closeIcon || !menuBtn) return;
        const isHidden = mobileMenu.classList.contains('hidden');
        if (forceClose || !isHidden) {
          mobileMenu.classList.add('hidden');
          openIcon.classList.remove('hidden');
          closeIcon.classList.add('hidden');
          menuBtn.setAttribute('aria-expanded', 'false');
        } else {
          mobileMenu.classList.remove('hidden');
          openIcon.classList.add('hidden');
          closeIcon.classList.remove('hidden');
          menuBtn.setAttribute('aria-expanded', 'true');
        }
      };

      menuBtn.addEventListener('click', () => toggleMenu());
      mobileLinks.forEach(link => link.addEventListener('click', () => toggleMenu(true)));

      // 4. Fleet Category Filter Tabs
      const fleetTabs = document.querySelectorAll('.fleet-tab');
      const fleetCards = document.querySelectorAll('.fleet-card');

      fleetTabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const filter = tab.getAttribute('data-filter');

          // Update active tab styling
          fleetTabs.forEach(t => {
            t.classList.remove('bg-obsidian', 'text-gold', 'border-obsidian');
            t.classList.add('bg-white', 'text-obsidian', 'border-gray-300');
          });
          tab.classList.remove('bg-white', 'text-obsidian', 'border-gray-300');
          tab.classList.add('bg-obsidian', 'text-gold', 'border-obsidian');

          // Show/Hide cards
          fleetCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
              card.classList.remove('hidden');
            } else {
              card.classList.add('hidden');
            }
          });
        });
      });

      // 5. Accessible FAQ Accordion (One open at a time)
      const faqItems = document.querySelectorAll('.faq-item');
      faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        trigger.addEventListener('click', () => {
          const isActive = item.classList.contains('active');
          faqItems.forEach(other => {
            other.classList.remove('active');
            other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
          });
          if (!isActive) {
            item.classList.add('active');
            trigger.setAttribute('aria-expanded', 'true');
          }
        });
      });

      // 6. WhatsApp Booking Form Submission
      const bookingForm = document.getElementById('booking-form');
      const requestedService = new URLSearchParams(window.location.search).get('service');
      const serviceSelect = document.getElementById('service-select');
      if (requestedService && serviceSelect) {
        const matchingOption = Array.from(serviceSelect.options).find(option => option.value === requestedService);
        if (matchingOption) serviceSelect.value = requestedService;
      }
      const toast = document.getElementById('toast');
      const toastText = document.getElementById('toast-text');

      const showToast = (msg) => {
        if (!toast || !toastText) return;
        toastText.textContent = msg;
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 4000);
      };

      if (bookingForm) bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('guest-name').value.trim();
        const phone = document.getElementById('guest-phone').value.trim();
        const service = document.getElementById('service-select').value;
        const date = document.getElementById('travel-date').value || 'Flexible';
        const message = document.getElementById('guest-message').value.trim() || 'Please share availability and quote.';

        const whatsappNumber = '919778260745';
        const text =
          `Hello VEXORA TRAVELS! I would like to make a booking enquiry:%0A%0A` +
          `*Name:* ${encodeURIComponent(name)}%0A` +
          `*Phone:* ${encodeURIComponent(phone)}%0A` +
          `*Service/Vehicle:* ${encodeURIComponent(service)}%0A` +
          `*Date:* ${encodeURIComponent(date)}%0A` +
          `*Details:* ${encodeURIComponent(message)}`;

        showToast('Opening WhatsApp with your booking enquiry...');
        window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
      });

      // 7. Back to Top Button Visibility
      const backToTopBtn = document.getElementById('back-to-top');
      window.addEventListener('scroll', () => {
        if (!backToTopBtn) return;
        if (window.scrollY > 450) {
          backToTopBtn.classList.remove('hidden');
          backToTopBtn.classList.add('flex');
        } else {
          backToTopBtn.classList.add('hidden');
          backToTopBtn.classList.remove('flex');
        }
      });
      if (backToTopBtn) backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      // 8. Smooth Scroll Reveal Observer
      const revealEls = document.querySelectorAll('.reveal');
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        revealEls.forEach(el => observer.observe(el));
      } else {
        revealEls.forEach(el => el.classList.add('visible'));
      }
    });

    // Global helper: Pre-selects package or vehicle in the booking form and scrolls smoothly
    function selectEnquiry(optionValue) {
      const selectEl = document.getElementById('service-select');
      if (selectEl) {
        for (let i = 0; i < selectEl.options.length; i++) {
          if (selectEl.options[i].value === optionValue) {
            selectEl.selectedIndex = i;
            break;
          }
        }
      }
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = 'contacts.html?service=' + encodeURIComponent(optionValue);
        return;
      }
      setTimeout(() => {
        const nameInput = document.getElementById('guest-name');
        if (nameInput) nameInput.focus();
      }, 600);
    }
  
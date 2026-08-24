document.addEventListener('DOMContentLoaded', () => {
  // --- Header Scroll Effect ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Menu Toggle ---
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMenu = () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    // Lock scroll when menu is open
    if (navMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  mobileToggle.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  // --- Navigation Link Active State on Scroll ---
  const sections = document.querySelectorAll('section');
  const navLinksList = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 120)) {
        current = section.getAttribute('id');
      }
    });

    navLinksList.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });



  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.cap-card, .ind-card, .gallery-item, .about-content, .about-visual, .quality-text, .quality-cards, .contact-info-panel, .inquiry-form-card');
  
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  // Initialize elements for scroll animation
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(25px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    revealOnScroll.observe(el);
  });

  // --- Contact / Inquiry Form Handler ---
  const inquiryForm = document.getElementById('inquiryForm');
  const submitBtn = inquiryForm.querySelector('.btn-submit');
  const toastMsg = document.getElementById('toastMsg');

  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Collect form values
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const castingType = document.getElementById('castingType').value;
    const message = document.getElementById('message').value.trim();

    const castingLabels = {
      pressure: 'Aluminium Pressure Die Casting',
      gravity: 'Gravity Die Casting',
      sand: 'Sand Casting Job Work',
      machining: 'Machining & Finishing',
      multiple: 'Multiple / Unsure'
    };

    // Disable submit button during send
    submitBtn.disabled = true;
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `
      <svg class="spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="animation: spin 1s linear infinite;">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
        <path d="M4 12a8 8 0 018-8"></path>
      </svg>
      Sending...
    `;

    // Build email body
    const subject = encodeURIComponent(`Quote Request from ${name} - Kashyam Cast Industries`);
    const body = encodeURIComponent(
      `New Quote Request Received via Website\n` +
      `=========================================\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email || 'Not provided'}\n` +
      `Casting Process: ${castingLabels[castingType] || castingType}\n\n` +
      `Requirement Details:\n${message}\n\n` +
      `=========================================\n` +
      `Sent from Kashyam Cast Industries website`
    );

    const mailtoUrl = `mailto:kashyamcast@gmail.com?subject=${subject}&body=${body}`;

    // Open mailto link
    setTimeout(() => {
      window.location.href = mailtoUrl;

      // Show Success Toast
      toastMsg.classList.add('show');
      
      // Reset Form
      inquiryForm.reset();
      
      // Restore Button state
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      // Hide Success Toast after 4 seconds
      setTimeout(() => {
        toastMsg.classList.remove('show');
      }, 4000);

    }, 800);
  });
});

// Add spinner keyframes dynamically
const styleSheet = document.createElement('style');
styleSheet.innerText = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(styleSheet);

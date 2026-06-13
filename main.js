/**
 * Feel Matcha - Shared Interactions
 * Author: Antigravity UI/UX Design System
 */

document.addEventListener('DOMContentLoaded', () => {
  // === 1. GLOBAL INTERACTIONS ===
  
  // Header Scroll State
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Menu Drawer
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // Active Link Highlighter
  const currentPath = window.location.pathname;
  const navItems = document.querySelectorAll('.nav-links a');
  
  navItems.forEach(item => {
    const itemHref = item.getAttribute('href');
    
    // Check if current page matches the link path
    if (currentPath.endsWith(itemHref) || 
        (currentPath.endsWith('/') && itemHref === 'index.html') || 
        (currentPath === '' && itemHref === 'index.html')) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Scroll Animations (Intersection Observer)
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  if (animateElements.length > 0) {
    const animationObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('appear');
          observer.unobserve(entry.target); // Trigger only once
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(el => animationObserver.observe(el));
  }

  // Toast Notification System
  const showToast = (message, duration = 3000) => {
    // Check if toast already exists
    let toast = document.getElementById('toast-notification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast-notification';
      toast.className = 'toast-alert';
      document.body.appendChild(toast);
    }
    
    toast.innerHTML = `<span>🍃</span> ${message}`;
    toast.classList.add('show');
    
    setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  };


  // === 2. MENU PAGE INTERACTIONS ===
  
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Toggle Active Button
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        productCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            card.classList.remove('hidden');
            // Retrigger animation
            card.style.opacity = '0';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // Order Interaction (Modal / Toast)
  const orderButtons = document.querySelectorAll('.product-order-btn');
  const orderModal = document.getElementById('order-success-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalProductName = document.getElementById('modal-product-name');

  if (orderButtons.length > 0) {
    orderButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const productCard = btn.closest('.product-card');
        const productName = productCard ? productCard.querySelector('.product-title').innerText : 'Produk';
        
        // Option 1: Show Modal for best sellers, or Option 2: Show Toast
        if (orderModal && modalProductName) {
          modalProductName.innerText = productName;
          orderModal.classList.add('active');
        } else {
          showToast(`Berhasil memesan: ${productName}. CS kami akan menghubungi Anda!`);
        }
      });
    });
  }

  if (closeModalBtn && orderModal) {
    closeModalBtn.addEventListener('click', () => {
      orderModal.classList.remove('active');
    });
    
    // Close on click outside content
    orderModal.addEventListener('click', (e) => {
      if (e.target === orderModal) {
        orderModal.classList.remove('active');
      }
    });
  }


  // === 3. CONTACT PAGE & LOCATION INTERACTIONS ===

  // Copy Address to Clipboard
  const copyButtons = document.querySelectorAll('.btn-copy-addr');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const addressText = btn.getAttribute('data-address');
      
      navigator.clipboard.writeText(addressText).then(() => {
        // Change button visual temporarily
        const originalHtml = btn.innerHTML;
        btn.innerHTML = '<span>✅</span> Tersalin';
        btn.style.backgroundColor = 'var(--primary-deep)';
        btn.style.color = 'var(--text-light)';
        btn.style.borderColor = 'var(--primary-deep)';
        
        showToast('Alamat store berhasil disalin ke clipboard!');
        
        setTimeout(() => {
          btn.innerHTML = originalHtml;
          btn.style.backgroundColor = '';
          btn.style.color = '';
          btn.style.borderColor = '';
        }, 2000);
      }).catch(err => {
        console.error('Error copying text: ', err);
      });
    });
  });

  // Contact Form Submission Handler
  const contactForm = document.getElementById('feelmatcha-contact-form');
  const formSuccessModal = document.getElementById('form-success-modal');
  const closeFormModalBtn = document.getElementById('close-form-modal-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Basic validation check (HTML5 does most of it, but we can verify)
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const message = document.getElementById('contact-message').value.trim();
      
      if (!name || !email || !message) {
        showToast('Mohon lengkapi semua kolom formulir.');
        return;
      }
      
      // Simulate form sending
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>⏳</span> Mengirim...';
      
      setTimeout(() => {
        // Show success modal
        if (formSuccessModal) {
          formSuccessModal.classList.add('active');
        } else {
          showToast(`Terima kasih ${name}, pesan Anda berhasil dikirim!`);
        }
        
        // Reset form
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }, 1200);
    });
  }

  if (closeFormModalBtn && formSuccessModal) {
    closeFormModalBtn.addEventListener('click', () => {
      formSuccessModal.classList.remove('active');
    });
    
    formSuccessModal.addEventListener('click', (e) => {
      if (e.target === formSuccessModal) {
        formSuccessModal.classList.remove('active');
      }
    });
  }
});

/* ==========================================================================
   សាលាបឋមសិក្សាគំរូស្រុក - Frontend App Controller (js/app.js)
   Sticky Header, Theme Switching, Hero Auto-Slider, Search, Gallery Filter
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initStickyHeader();
  initMobileMenu();
  initHeroSlider();
  initSearchModal();
  initGalleryFilter();
  initContactForm();
  initAdmissionForm();
  initSmoothScroll();
});

/* --- Theme Toggle (Dark / Light Mode) --- */
function initTheme() {
  const themeBtn = document.getElementById('themeToggleBtn');
  const currentTheme = localStorage.getItem('school_theme') || 'light';
  
  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    updateThemeIcon(true);
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const newTheme = isDark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('school_theme', newTheme);
      updateThemeIcon(!isDark);
    });
  }
}

function updateThemeIcon(isDark) {
  const themeIcon = document.getElementById('themeIcon');
  const themeText = document.getElementById('themeText');
  if (themeIcon) {
    themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
  }
  if (themeText) {
    themeText.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  }
}

/* --- Sticky Header --- */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });
}

/* --- Mobile Menu Drawer --- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileToggleBtn');
  const navMenu = document.getElementById('navMenu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      toggleBtn.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
        navMenu.classList.remove('open');
        toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });
  }
}

/* --- Hero Auto Slider --- */
let currentSlide = 0;
let slideInterval = null;

function initHeroSlider() {
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');

  if (!slides.length) return;

  function showSlide(index) {
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === index);
    });
    currentSlide = index;
  }

  function nextSlide() {
    let newIndex = (currentSlide + 1) % slides.length;
    showSlide(newIndex);
  }

  function prevSlide() {
    let newIndex = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(newIndex);
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetTimer(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetTimer(); });

  function startTimer() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  function resetTimer() {
    clearInterval(slideInterval);
    startTimer();
  }

  startTimer();
}

/* --- Search Modal Controller --- */
function initSearchModal() {
  const triggerBtn = document.getElementById('searchTriggerBtn');
  const modal = document.getElementById('searchModal');
  const closeBtn = document.getElementById('closeSearchModal');
  const searchInput = document.getElementById('globalSearchInput');
  const searchResults = document.getElementById('searchResults');

  if (!modal) return;

  const openModal = () => {
    modal.classList.add('active');
    setTimeout(() => searchInput?.focus(), 100);
  };

  const closeModal = () => {
    modal.classList.remove('active');
  };

  if (triggerBtn) triggerBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Live Search Filtering logic
  if (searchInput && searchResults) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      if (query.length < 2) {
        searchResults.innerHTML = '<p style="color:var(--text-muted); text-align:center; padding:15px;">សូមវាយបញ្ចូលពាក្យគន្លឹះដើម្បីស្វែងរក...</p>';
        return;
      }

      let matches = [];

      // Search News
      window.SchoolData?.news.forEach(item => {
        if (item.title.toLowerCase().includes(query) || item.excerpt.toLowerCase().includes(query)) {
          matches.push({ type: 'ព័ត៌មាន', title: item.title, desc: item.excerpt, link: '#news' });
        }
      });

      // Search Programs
      window.SchoolData?.programs.forEach(item => {
        if (item.title.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query)) {
          matches.push({ type: 'កម្មវិធីសិក្សា', title: item.title, desc: item.desc, link: '#curriculum' });
        }
      });

      // Search Teachers
      window.SchoolData?.teachers.forEach(item => {
        if (item.name.toLowerCase().includes(query) || item.role.toLowerCase().includes(query)) {
          matches.push({ type: 'គ្រូបង្រៀន', title: item.name + ' (' + item.role + ')', desc: item.grade + ' | 📞 ' + item.phone, link: '#teachers' });
        }
      });

      if (matches.length === 0) {
        searchResults.innerHTML = '<p style="color:var(--text-muted); text-align:center; padding:15px;">មិនរកឃើញទិន្នន័យស្របតាមពាក្យដែលអ្នកស្វែងរកឡើយ។</p>';
      } else {
        searchResults.innerHTML = matches.map(m => `
          <div style="padding:12px; border-bottom:1px solid var(--border-color); cursor:pointer;" onclick="location.href='${m.link}'; document.getElementById('searchModal').classList.remove('active');">
            <span class="badge badge-blue" style="margin-bottom:4px;">${m.type}</span>
            <h4 style="color:var(--primary-blue); font-size:0.98rem; margin:2px 0;">${m.title}</h4>
            <p style="font-size:0.85rem; color:var(--text-muted);">${m.desc}</p>
          </div>
        `).join('');
      }
    });
  }
}

/* --- Gallery Filter --- */
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/* --- Contact Form Handling --- */
function initContactForm() {
  const form = document.getElementById('schoolContactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    const phone = document.getElementById('contactPhone').value;

    alert(`សូមអរគុណលោក/លោកស្រី ${name}! សាររបស់លោកស្រីត្រូវបានផ្ញើដោយជោគជ័យ។ ក្រុមការងារសាលានឹងទាក់ទងទៅលេខ ${phone} ក្នុងពេលឆាប់ៗនេះ។`);
    form.reset();
  });
}

/* --- Online Admission Form Handling --- */
function initAdmissionForm() {
  const form = document.getElementById('admissionForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const studentName = document.getElementById('admStudentName').value;
    const grade = document.getElementById('admGrade').value;

    alert(`សេចក្តីជូនដំណឹង៖ ការចុះឈ្មោះចូលរៀនសម្រាប់សិស្សឈ្មោះ "${studentName}" ចូលរៀន "${grade}" ត្រូវបានទទួលដោយជោគជ័យ! បុគ្គលិករដ្ឋបាលសាលានឹងពិនិត្យឯកសារ និងទាក់ទងត្រឡប់ទៅវិញ។`);
    form.reset();
  });
}

/* --- Smooth Navigation scroll highlight --- */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

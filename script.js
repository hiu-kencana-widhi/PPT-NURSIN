document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // CONFIGURATION & DOM REFERENCES
  // ==========================================================================
  let currentSlide = 1;
  const totalSlides = 12;

  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const slideIndicator = document.getElementById('slideIndicator');
  const progressBar = document.getElementById('progressBar');
  
  // Sidebar references
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menuToggle');
  const closeSidebar = document.getElementById('closeSidebar');
  const sidebarItems = document.querySelectorAll('.sidebar-list li');

  // ==========================================================================
  // PREPARATION FOR DYNAMIC ANIMATIONS (DASHBOARD LOADING EFFECTS)
  // ==========================================================================
  
  // Slide 6: Karakteristik Responden Bars
  const slide6Bars = document.querySelectorAll('#slide-6 .char-bar');
  slide6Bars.forEach(bar => {
    const origWidth = bar.style.width || '0%';
    bar.setAttribute('data-width', origWidth);
    bar.style.width = '0px';
  });

  // Slide 7: Mini Gap Table Bars
  const slide7Bars = document.querySelectorAll('#slide-7 .bar-fill');
  slide7Bars.forEach(bar => {
    const origWidth = bar.style.width || '0%';
    bar.setAttribute('data-width', origWidth);
    bar.style.width = '0px';
  });

  // Slide 8: Gap Per Dimensi Chart Bars
  const slide8Bars = document.querySelectorAll('#slide-8 .bar-e, #slide-8 .bar-p');
  slide8Bars.forEach(bar => {
    const origHeight = bar.style.height || '0%';
    bar.setAttribute('data-height', origHeight);
    bar.style.height = '0px';
  });

  // Slide 9: OTD Timeline Bars
  const slide9Bars = document.querySelectorAll('#slide-9 .t-fill');
  slide9Bars.forEach(bar => {
    const origWidth = bar.style.width || '0%';
    bar.setAttribute('data-width', origWidth);
    bar.style.width = '0px';
  });

  // Slide 9: Circular OTD Ring Gauge
  const otdRing = document.querySelector('#slide-9 .ring-fg');
  if (otdRing) {
    // 30% OTD means stroke-dashoffset = 251.2 * (1 - 0.3) = 175.84
    otdRing.setAttribute('data-offset', '175.84');
    otdRing.style.strokeDashoffset = '251.2';
  }

  // ==========================================================================
  // PRESENTATION NAVIGATION ENGINE
  // ==========================================================================
  function goToSlide(slideNum) {
    if (slideNum < 1 || slideNum > totalSlides) return;
    
    currentSlide = slideNum;

    // 1. Toggle active slide
    slides.forEach(slide => {
      slide.classList.remove('active');
    });
    const targetSlide = document.getElementById(`slide-${currentSlide}`);
    if (targetSlide) {
      targetSlide.classList.add('active');
    }

    // 2. Update Progress Indicator & Top Bar
    const progressPercent = (currentSlide / totalSlides) * 100;
    progressBar.style.width = `${progressPercent}%`;
    
    // Format slide indicator (e.g. 03 / 12)
    const paddedCurrent = String(currentSlide).padStart(2, '0');
    const paddedTotal = String(totalSlides).padStart(2, '0');
    slideIndicator.textContent = `${paddedCurrent} / ${paddedTotal}`;

    // 3. Update Sidebar list active item
    sidebarItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('data-target') === String(currentSlide)) {
        item.classList.add('active');
      }
    });

    // 4. Trigger Animations for Active Slide dashboards
    triggerDashboards(currentSlide);
  }

  function triggerDashboards(num) {
    // Reset all animations to 0 state first
    resetAllDashboards();

    // Trigger target slide animation after brief fade-in delay
    setTimeout(() => {
      if (num === 6) {
        slide6Bars.forEach(bar => {
          bar.style.width = bar.getAttribute('data-width');
        });
      } else if (num === 7) {
        slide7Bars.forEach(bar => {
          bar.style.width = bar.getAttribute('data-width');
        });
      } else if (num === 8) {
        slide8Bars.forEach(bar => {
          bar.style.height = bar.getAttribute('data-height');
        });
      } else if (num === 9) {
        // Timeline bars loading
        slide9Bars.forEach(bar => {
          bar.style.width = bar.getAttribute('data-width');
        });
        // Gauge ring loading
        if (otdRing) {
          otdRing.style.strokeDashoffset = otdRing.getAttribute('data-offset');
        }
      }
    }, 150);
  }

  function resetAllDashboards() {
    slide6Bars.forEach(bar => bar.style.width = '0px');
    slide7Bars.forEach(bar => bar.style.width = '0px');
    slide8Bars.forEach(bar => bar.style.height = '0px');
    slide9Bars.forEach(bar => bar.style.width = '0px');
    if (otdRing) {
      otdRing.style.strokeDashoffset = '251.2';
    }
  }

  // ==========================================================================
  // NAVIGATION CONTROLS LISTENERS
  // ==========================================================================
  
  // Buttons
  prevBtn.addEventListener('click', () => {
    goToSlide(currentSlide - 1);
  });

  nextBtn.addEventListener('click', () => {
    goToSlide(currentSlide + 1);
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      goToSlide(currentSlide + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'PageUp') {
      e.preventDefault();
      goToSlide(currentSlide - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(1);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(totalSlides);
    }
  });

  // ==========================================================================
  // SIDEBAR NAVIGATION DRAWER LOGIC
  // ==========================================================================
  const toggleSidebar = (isOpen) => {
    if (isOpen) {
      sidebar.classList.add('open');
    } else {
      sidebar.classList.remove('open');
    }
  };

  menuToggle.addEventListener('click', () => toggleSidebar(true));
  closeSidebar.addEventListener('click', () => toggleSidebar(false));

  // Navigate from sidebar items
  sidebarItems.forEach(item => {
    item.addEventListener('click', () => {
      const target = parseInt(item.getAttribute('data-target'), 10);
      goToSlide(target);
      toggleSidebar(false);
    });
  });

  // Close sidebar on clicking outside it
  document.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && !menuToggle.contains(e.target) && sidebar.classList.contains('open')) {
      toggleSidebar(false);
    }
  });

  // ==========================================================================
  // INTERACTIVE TABS (SLIDE 11: RECOMMENDATIONS / SARAN)
  // ==========================================================================
  const tabs = document.querySelectorAll('#slide-11 .saran-tab');
  const panes = document.querySelectorAll('#slide-11 .saran-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // 1. Deactivate other tabs
      tabs.forEach(t => t.classList.remove('active'));
      // 2. Activate clicked tab
      tab.classList.add('active');
      
      // 3. Hide other panes
      panes.forEach(pane => pane.classList.remove('active'));
      // 4. Show target pane
      const targetId = tab.getAttribute('data-target');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });

  // ==========================================================================
  // INTERACTIVE DETAIL MODAL POPUP LOGIC
  // ==========================================================================
  const modal = document.getElementById('detailsModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const clickableItems = document.querySelectorAll('.clickable-detail');

  function openModal(element) {
    if (!modal || !modalTitle || !modalBody) return;

    // Get Title from data-title attribute, or fall back to h3/h4/th text
    let title = element.getAttribute('data-title');
    if (!title) {
      const headingEl = element.querySelector('h3, h4, th, td:first-child');
      title = headingEl ? headingEl.textContent.trim() : 'Detail Penelitian';
    }

    // Get Content from template inside the element
    const template = element.querySelector('.detail-data');
    let contentHtml = '';
    if (template) {
      contentHtml = template.innerHTML;
    } else {
      // Fallback if template is not found
      const descEl = element.querySelector('.char-desc, .stat-desc, p, td:nth-child(2)');
      contentHtml = descEl ? `<p>${descEl.innerHTML}</p>` : '<p>Tidak ada penjelasan tambahan.</p>';
    }

    modalTitle.textContent = title;
    modalBody.innerHTML = contentHtml;
    modal.classList.add('active');
  }

  function closeModal() {
    if (modal) {
      modal.classList.remove('active');
    }
  }

  // Bind click event to all clickable detail elements
  clickableItems.forEach(item => {
    item.addEventListener('click', (e) => {
      // Prevent modal opening when clicking on buttons inside a pane, etc.
      if (e.target.closest('button') && !e.target.closest('.modal-close')) return;
      openModal(item);
    });
  });

  // Close buttons and click outside logic
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // Keyboard accessibility: Close on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });

  // ==========================================================================
  // INITIALIZE STARTING SLIDE
  // ==========================================================================
  goToSlide(1);
});

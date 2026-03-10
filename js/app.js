/**
 * Nizamabad Farms - Farm Fresh Produce
 */

document.addEventListener('DOMContentLoaded', function() {
  // Menu toggle
  const menuBtn = document.getElementById('menuBtn');
  const menuOverlay = document.getElementById('menuOverlay');
  const menuDrawer = document.getElementById('menuDrawer');
  const menuClose = document.getElementById('menuClose');

  function openMenu() {
    if (menuOverlay && menuDrawer) {
      menuOverlay.classList.add('active');
      menuDrawer.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeMenu() {
    if (menuOverlay && menuDrawer) {
      menuOverlay.classList.remove('active');
      menuDrawer.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (menuBtn) menuBtn.addEventListener('click', openMenu);
  if (menuClose) menuClose.addEventListener('click', closeMenu);
  if (menuOverlay) menuOverlay.addEventListener('click', closeMenu);

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeMenu();
  });

  // Nav active state
  const nav = document.querySelector('.bottom-nav');
  if (nav) {
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';

    nav.querySelectorAll('.nav-item').forEach(function(item) {
      const href = item.getAttribute('href');
      if (!href || href === '#') return;
      const itemPage = href.split('/').pop() || '';
      const isHome = !page || page === 'index.html' || page === '';
      const isActive = (isHome && itemPage === 'index.html') || (itemPage && page === itemPage);
      item.classList.toggle('active', !!isActive);
    });
  }

  // Add to cart handler (buttons only)
  document.querySelectorAll('button.add-to-cart-btn, .add-cart-btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      const orig = this.innerHTML;
      this.innerHTML = '<span class="material-symbols-outlined text-lg">check</span>';
      setTimeout(() => { this.innerHTML = orig; }, 1200);
    });
  });

  // Favorite toggle for product cards (homepage)
  document.querySelectorAll('.favorite-btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      const icon = this.querySelector('i, .material-symbols-outlined');
      if (!icon) return;
      if (icon.classList) {
        const isFilled = icon.classList.contains('bi-heart-fill');
        icon.classList.toggle('bi-heart', isFilled);
        icon.classList.toggle('bi-heart-fill', !isFilled);
        this.style.color = isFilled ? '' : '#dc2626';
      } else if (icon.style) {
        const filled = icon.style.fontVariationSettings?.includes('FILL') && icon.style.fontVariationSettings?.includes('1');
        icon.style.fontVariationSettings = filled ? "'FILL' 0" : "'FILL' 1";
        this.style.color = filled ? '' : '#dc2626';
      }
    });
  });
});

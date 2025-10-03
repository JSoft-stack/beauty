document.addEventListener('DOMContentLoaded', () => {
  // HAMBURGER: toggle mobile nav — attach regardless of other UI parts
  const hamburger = document.getElementById('hamburger-icon');
  const navLinks = document.getElementById('nav-links');
  if (hamburger && navLinks) {
    const setMenuOpen = (isOpen) => {
      navLinks.classList.toggle('show', isOpen);
      hamburger.setAttribute('aria-expanded', String(!!isOpen));
      navLinks.setAttribute('aria-hidden', String(!isOpen));
    };

    // initial state
    navLinks.setAttribute('aria-hidden', 'true');

    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.contains('show');
      setMenuOpen(!isOpen);
    });

    // close when clicking on a nav link
    navLinks.addEventListener('click', (e) => {
      const target = e.target;
      if (target && target.tagName === 'A') {
        setMenuOpen(false);
      }
    });

    // close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
        setMenuOpen(false);
      }
    });
  }

  // TEAM SLIDER: initialize only if the slider and controls exist
  const slider = document.getElementById('slider');
  const btnLeft = document.querySelector('.btn-left');
  const btnRight = document.querySelector('.btn-right');
  if (!slider || !btnLeft || !btnRight) return; // nothing to do if DOM structure changed

  let offset = 0;

  // compute effective card width (includes margin-right)
  function getCardWidth() {
    const card = slider.querySelector('.card');
    if (!card) return 320; // fallback
    const style = getComputedStyle(card);
    const width = card.getBoundingClientRect().width;
    const marginRight = parseFloat(style.marginRight) || 0;
    return Math.round(width + marginRight);
  }

  let cardWidth = getCardWidth();

  // maximum scrollable distance (positive value)
  function getMaxScroll() {
    return Math.max(0, slider.scrollWidth - slider.parentElement.clientWidth);
  }

  btnRight.addEventListener('click', () => {
    const max = getMaxScroll();
    if (Math.abs(offset) < max) {
      offset -= cardWidth;
      if (Math.abs(offset) > max) offset = -max; // don't overshoot
      slider.style.transform = `translateX(${offset}px)`;
    }
  });

  btnLeft.addEventListener('click', () => {
    if (offset < 0) {
      offset += cardWidth;
      if (offset > 0) offset = 0;
      slider.style.transform = `translateX(${offset}px)`;
    }
  });

  // Recalculate sizes on resize so boundaries stay correct
  window.addEventListener('resize', () => {
    cardWidth = getCardWidth();
    const max = getMaxScroll();
    if (Math.abs(offset) > max) offset = -max;
    slider.style.transform = `translateX(${offset}px)`;
  });
});



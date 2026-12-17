/* AI Quality Evaluation Portfolio — navigation behaviour (progressive enhancement).
   Without JavaScript every nav list is expanded by CSS and all links remain usable.
   This file adds the "js" class, then wires up the header controls. */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var header = document.querySelector('.site-header');
  if (!header) {
    return;
  }

  var navToggle = header.querySelector('.nav-toggle');
  var siteNav = header.querySelector('.site-nav');
  var dropdownItems = Array.prototype.slice.call(header.querySelectorAll('.nav-item--dropdown'));
  var mobileQuery = window.matchMedia('(max-width: 860px)');

  function setDropdown(item, open) {
    var button = item.querySelector('.dropdown-toggle');
    item.classList.toggle('is-open', open);
    if (button) {
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
  }

  function closeDropdowns(except) {
    dropdownItems.forEach(function (item) {
      if (item !== except) {
        setDropdown(item, false);
      }
    });
  }

  function setNavOpen(open) {
    if (!navToggle || !siteNav) {
      return;
    }
    siteNav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    var label = navToggle.querySelector('.nav-toggle-label');
    var icon = navToggle.querySelector('.nav-toggle-icon');
    if (label) {
      label.textContent = open ? 'Close' : 'Menu';
    }
    if (icon) {
      icon.textContent = open ? '\u2715' : '\u2261';
    }
  }

  // The HTML ships with aria-expanded="false". Without JS, CSS hides the dropdown
  // buttons and flattens the sub-menus. With JS available we start from the
  // collapsed state and this script drives open/close from here.
  closeDropdowns();
  setNavOpen(false);

  // Desktop dropdown toggles: click to open/close, one open at a time.
  dropdownItems.forEach(function (item) {
    var button = item.querySelector('.dropdown-toggle');
    if (!button) {
      return;
    }
    button.addEventListener('click', function () {
      var willOpen = !item.classList.contains('is-open');
      closeDropdowns(item);
      setDropdown(item, willOpen);
    });
  });

  // Mobile hamburger: toggles the flat navigation panel.
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var willOpen = !siteNav.classList.contains('is-open');
      if (!willOpen) {
        closeDropdowns();
      }
      setNavOpen(willOpen);
    });
  }

  // A click anywhere outside a dropdown closes any open dropdown.
  document.addEventListener('click', function (event) {
    var target = event.target;
    var insideDropdown = target && typeof target.closest === 'function' && target.closest('.nav-item--dropdown');
    if (!insideDropdown) {
      closeDropdowns();
    }
  });

  // Escape closes the open dropdown first (returning focus to its button), then
  // the mobile panel (returning focus to the hamburger).
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' && event.key !== 'Esc') {
      return;
    }
    var openItem = header.querySelector('.nav-item--dropdown.is-open');
    if (openItem) {
      var button = openItem.querySelector('.dropdown-toggle');
      closeDropdowns();
      if (button && !mobileQuery.matches) {
        button.focus();
      }
      return;
    }
    if (siteNav && siteNav.classList.contains('is-open')) {
      setNavOpen(false);
      if (navToggle) {
        navToggle.focus();
      }
    }
  });

  // Crossing the mobile breakpoint resets transient open states.
  function handleViewportChange() {
    closeDropdowns();
    setNavOpen(false);
  }

  if (typeof mobileQuery.addEventListener === 'function') {
    mobileQuery.addEventListener('change', handleViewportChange);
  } else if (typeof mobileQuery.addListener === 'function') {
    mobileQuery.addListener(handleViewportChange);
  }
})();

// Admin Toolkit - Initialization Script
// This file initializes all interactive components

(function() {
  'use strict';

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    // Initialize Feather Icons
    if (typeof feather !== 'undefined') {
      feather.replace();
    }

    // Initialize tooltips  
    if (typeof tippy !== 'undefined') {
      tippy('[data-tooltip="tippy"]', {
        content(reference) {
          const title = reference.getAttribute('data-tippy-content');
          return title;
        }
      });
    }

    // Initialize sidebar collapse toggle
    initSidebarToggle();

    // Initialize sidebar menu toggles
    initSidebarMenus();

    // Initialize theme toggle
    initThemeToggle();

    // Initialize dropdown menus
    initDropdowns();

    // Initialize modals
    initModals();

    // Initialize search
    initSearch();
  }

  // Sidebar collapse toggle functionality
  function initSidebarToggle() {
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebarToggle && sidebar) {
      sidebarToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        sidebar.classList.toggle('collapsed');
        
        // Save state to localStorage
        if (sidebar.classList.contains('collapsed')) {
          localStorage.setItem('sidebarCollapsed', 'true');
        } else {
          localStorage.setItem('sidebarCollapsed', 'false');
        }
      });

      // Restore saved state
      if (localStorage.getItem('sidebarCollapsed') === 'true') {
        sidebar.classList.add('collapsed');
      }
    }
  }

  // Sidebar menu functionality
  function initSidebarMenus() {
    const menuItems = document.querySelectorAll('.sidebar-menu');
    
    menuItems.forEach(function(menu) {
      menu.addEventListener('click', function(e) {
        const submenu = menu.nextElementSibling;
        
        if (submenu && submenu.classList.contains('sidebar-submenu')) {
          e.preventDefault();
          
          const arrow = menu.querySelector('.sidebar-menu-arrow');
          const isOpen = submenu.style.height && submenu.style.height !== '0px';
          
          // Close all other submenus
          document.querySelectorAll('.sidebar-submenu').forEach(function(otherSubmenu) {
            if (otherSubmenu !== submenu) {
              otherSubmenu.style.height = '0px';
              const otherMenu = otherSubmenu.previousElementSibling;
              if (otherMenu) {
                const otherArrow = otherMenu.querySelector('.sidebar-menu-arrow');
                if (otherArrow) {
                  otherArrow.classList.remove('rotate');
                }
              }
            }
          });
          
          // Toggle current submenu
          if (isOpen) {
            submenu.style.height = '0px';
            if (arrow) {
              arrow.classList.remove('rotate');
            }
          } else {
            // Set height to scrollHeight for animation
            submenu.style.height = submenu.scrollHeight + 'px';
            if (arrow) {
              arrow.classList.add('rotate');
            }
          }
        }
      });
    });

    // Set initial state for active menus
    document.querySelectorAll('.sidebar-menu.active').forEach(function(menu) {
      const submenu = menu.nextElementSibling;
      const arrow = menu.querySelector('.sidebar-menu-arrow');
      
      if (submenu && submenu.classList.contains('sidebar-submenu')) {
        submenu.style.height = submenu.scrollHeight + 'px';
        if (arrow) {
          arrow.classList.add('rotate');
        }
      }
    });
  }

  // Theme toggle functionality
  function initThemeToggle() {
    // Theme mode buttons
    const themeModeButtons = document.querySelectorAll('[data-theme-mode]');
    
    themeModeButtons.forEach(function(button) {
      button.addEventListener('click', function(e) {
        const mode = button.getAttribute('data-theme-mode');
        
        if (mode === 'light') {
          document.documentElement.classList.remove('dark');
          localStorage.setItem('theme', 'light');
        } else if (mode === 'dark') {
          document.documentElement.classList.add('dark');
          localStorage.setItem('theme', 'dark');
        } else if (mode === 'system') {
          localStorage.removeItem('theme');
          if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
        }
        
        // Close the dropdown after selection
        const dropdown = button.closest('.dropdown');
        if (dropdown) {
          const content = dropdown.querySelector('.dropdown-content');
          if (content) {
            content.classList.remove('show');
          }
        }
        
        // Refresh feather icons after theme change
        if (typeof feather !== 'undefined') {
          setTimeout(function() {
            feather.replace();
          }, 50);
        }
      });
    });
  }

  // Dropdown functionality
  function initDropdowns() {
    // Handle all dropdowns
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(function(dropdown) {
      const toggle = dropdown.querySelector('.dropdown-toggle, button.dropdown-toggle');
      const content = dropdown.querySelector('.dropdown-content');

      if (toggle && content) {
        toggle.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();

          const isOpen = content.classList.contains('show');

          // Close all other dropdowns
          document.querySelectorAll('.dropdown .dropdown-content').forEach(function(otherContent) {
            otherContent.classList.remove('show');
            otherContent.style.visibility = 'hidden';
          });

          // Toggle current dropdown
          if (!isOpen) {
            // Set dropdown container to relative positioning
            dropdown.style.position = 'relative';

            // Set dropdown-content styling
            content.style.position = 'absolute';
            content.style.visibility = 'visible';
            content.style.display = 'block';

            // Get toggle and content dimensions
            const toggleRect = toggle.getBoundingClientRect();
            const dropdownRect = dropdown.getBoundingClientRect();
            const contentRect = content.getBoundingClientRect();

            // Calculate positioning relative to dropdown container
            let leftPos = 0;
            let topPos = toggleRect.height + 8;

            // Check if dropdown would overflow right edge of viewport
            const calculatedRight = dropdownRect.left + leftPos + contentRect.width;
            if (calculatedRight > window.innerWidth - 16) {
              // Align right edge of dropdown with right edge of toggle
              leftPos = toggleRect.width - contentRect.width;
            }

            // Check if dropdown would overflow bottom of viewport
            const calculatedBottom = dropdownRect.top + topPos + contentRect.height;
            if (calculatedBottom > window.innerHeight - 16) {
              // Position above toggle instead
              topPos = -contentRect.height - 8;
            }

            // Apply positions
            content.style.left = leftPos + 'px';
            content.style.top = topPos + 'px';

            // Show dropdown
            content.classList.add('show');
          }
        });
      }
    });

    // Close all dropdowns when clicking outside
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown .dropdown-content').forEach(function(content) {
          content.classList.remove('show');
          content.style.visibility = 'hidden';
        });
      }
    });
    
    // Prevent dropdown content clicks from closing the dropdown
    document.querySelectorAll('.dropdown-content').forEach(function(content) {
      content.addEventListener('click', function(e) {
        e.stopPropagation();
      });
    });
    
    // Reposition dropdowns on scroll/resize
    window.addEventListener('scroll', function() {
      document.querySelectorAll('.dropdown .dropdown-content.show').forEach(function(content) {
        content.classList.remove('show');
        content.style.visibility = 'hidden';
      });
    }, true);

    window.addEventListener('resize', function() {
      document.querySelectorAll('.dropdown .dropdown-content.show').forEach(function(content) {
        content.classList.remove('show');
        content.style.visibility = 'hidden';
      });
    });
  }

  // Modal functionality
  function initModals() {
    // Open modal buttons
    document.querySelectorAll('[data-modal-toggle]').forEach(function(button) {
      button.addEventListener('click', function() {
        const modalId = button.getAttribute('data-modal-toggle');
        const modal = document.getElementById(modalId);
        
        if (modal) {
          modal.classList.remove('hidden');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    // Close modal buttons
    document.querySelectorAll('[data-modal-hide]').forEach(function(button) {
      button.addEventListener('click', function() {
        const modalId = button.getAttribute('data-modal-hide');
        const modal = document.getElementById(modalId);
        
        if (modal) {
          modal.classList.add('hidden');
          document.body.style.overflow = '';
        }
      });
    });

    // Close modal when clicking backdrop
    document.querySelectorAll('.modal-backdrop').forEach(function(backdrop) {
      backdrop.addEventListener('click', function(e) {
        if (e.target === backdrop) {
          backdrop.closest('.modal').classList.add('hidden');
          document.body.style.overflow = '';
        }
      });
    });
  }

  // Search modal functionality
  function initSearch() {
    const searchToggle = document.getElementById('search-toggle');
    const searchModal = document.getElementById('search-modal');
    const searchClose = document.getElementById('search-modal-close');
    
    if (searchToggle && searchModal) {
      searchToggle.addEventListener('click', function() {
        searchModal.classList.remove('hidden');
        const searchInput = searchModal.querySelector('input[type="search"]');
        if (searchInput) {
          setTimeout(function() { searchInput.focus(); }, 100);
        }
      });
    }

    if (searchClose && searchModal) {
      searchClose.addEventListener('click', function() {
        searchModal.classList.add('hidden');
      });
    }

    // Close search with Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && searchModal && !searchModal.classList.contains('hidden')) {
        searchModal.classList.add('hidden');
      }
    });
  }

})();

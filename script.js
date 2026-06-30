/* ==========================================================================
   SP SOLUTIONS - PREMIUM BUSINESS PORTAL
   Core Operational Script Engine (Vanilla JS)
   Author: Senior Software Architect / Frontend Engineer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // Core System Interface Bindings
    const masthead = document.getElementById('masthead');
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const navNavigation = document.getElementById('nav-navigation');
    const scrollTopAnchor = document.getElementById('scroll-top-anchor');
    
    // Performance Threshold Metrics
    const stickyThreshold = 120;
    const visibilityThreshold = 400;

    /* --------------------------------------------------------------------------
       01. STICKY HEADER & FLOATING OVERLAYS EXECUTION MODULE
       -------------------------------------------------------------------------- */
    const handleWindowScrollMetrics = () => {
        const currentScrollY = window.scrollY;

        // Sticky Navbar Transformation Linkage
        if (masthead) {
            if (currentScrollY > stickyThreshold) {
                masthead.classList.add('sticky');
            } else {
                masthead.classList.remove('sticky');
            }
        }

        // Back To Top Visibility Threshold Controls
        if (scrollTopAnchor) {
            if (currentScrollY > visibilityThreshold) {
                scrollTopAnchor.classList.add('visible');
            } else {
                scrollTopAnchor.classList.remove('visible');
            }
        }
    };

    // Throttled Scroll Listener Execution Interface for Frame-Rate Optimization
    let isScrollTicking = false;
    window.addEventListener('scroll', () => {
        if (!isScrollTicking) {
            window.requestAnimationFrame(() => {
                handleWindowScrollMetrics();
                isScrollTicking = false;
            });
            isScrollTicking = true;
        }
    }, { passive: true });

    /* --------------------------------------------------------------------------
       02. SMOOTH VIEWPORT SCROLL NAVIGATION ENGINE
       -------------------------------------------------------------------------- */
    if (scrollTopAnchor) {
        scrollTopAnchor.addEventListener('click', (event) => {
            event.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* --------------------------------------------------------------------------
       03. ADAPTIVE MOBILE MENU STRUCTURAL NAVIGATION CONTROLLER
       -------------------------------------------------------------------------- */
    if (menuToggleBtn && navNavigation) {
        menuToggleBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            
            // Toggle State Evaluations
            const isExpanded = menuToggleBtn.getAttribute('aria-expanded') === 'true';
            menuToggleBtn.setAttribute('aria-expanded', !isExpanded);
            
            // Execution Toggles for CSS Transitions
            navNavigation.classList.toggle('mobile-active');
            menuToggleBtn.classList.toggle('toggle-open');
        });

        // Global Collapse Intercept Logic on External Canvas Target Selection
        document.addEventListener('click', (event) => {
            if (!navNavigation.contains(event.target) && !menuToggleBtn.contains(event.target)) {
                navNavigation.classList.remove('mobile-active');
                menuToggleBtn.classList.remove('toggle-open');
                menuToggleBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /* --------------------------------------------------------------------------
       04. SYSTEM INTERACTION OPTIMIZATIONS (ACCESSIBILITY LAYER)
       -------------------------------------------------------------------------- */
    const dropdownItems = document.querySelectorAll('.nav-item.dropdown');
    
    dropdownItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        
        // Handle physical keyboard focus loops for accessible layout control
        item.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                const subMenu = item.querySelector('.dropdown-menu');
                if (subMenu) {
                    menuToggleBtn.setAttribute('aria-expanded', 'false');
                    link.focus();
                }
            }
        });
    });
});
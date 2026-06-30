/* ==========================================================================
   SP SOLUTIONS - PREMIUM BUSINESS PORTAL
   Hardware-Accelerated Touch & Gesture Slider Engine (Vanilla JS)
   Author: Senior Software Architect / Frontend Engineer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // System Binding Targets
    const sliderWorkspace = document.querySelector('.slider-workspace');
    const sliderTrackContainer = document.querySelector('.slider-track-container');
    const sliderSlides = document.querySelectorAll('.slider-slide');
    const prevControlBtn = document.querySelector('.slider-arrow-prev');
    const nextControlBtn = document.querySelector('.slider-arrow-next');

    // Execution Block Guard Clause
    if (!sliderWorkspace || !sliderTrackContainer || sliderSlides.length === 0) return;

    // Runtime Metrics & Tracking Properties
    let activeSlideIndex = 0;
    let initialTouchXCoordinate = 0;
    let responsiveCurrentTransformValue = 0;
    let isTrackingGestureActive = false;
    let runningAutoplayLoop = null;
    
    const autoplayTimeoutDelay = 5000;

    /**
     * Executes translation animations across the slider DOM track container
     */
    const renderActiveSlideViewport = () => {
        // Enforce boundary parameters safely
        if (activeSlideIndex >= sliderSlides.length) activeSlideIndex = 0;
        if (activeSlideIndex < 0) activeSlideIndex = sliderSlides.length - 1;

        // Apply hardware-accelerated 3D transform metrics to slide track
        responsiveCurrentTransformValue = -activeSlideIndex * 100;
        sliderTrackContainer.style.transform = `translateX(${responsiveCurrentTransformValue}%)`;
        
        // Reset dynamic transition properties for absolute responsiveness
        sliderTrackContainer.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    };

    const advanceNextSlide = () => {
        activeSlideIndex++;
        renderActiveSlideViewport();
    };

    const regressPreviousSlide = () => {
        activeSlideIndex--;
        renderActiveSlideViewport();
    };

    /* --------------------------------------------------------------------------
       01. EXPLICIT HARDWARE CONTROL INTERFACE BINDINGS
       -------------------------------------------------------------------------- */
    if (nextControlBtn) {
        nextControlBtn.addEventListener('click', () => {
            resetAutoplayLoopTimer();
            advanceNextSlide();
        });
    }

    if (prevControlBtn) {
        prevControlBtn.addEventListener('click', () => {
            resetAutoplayLoopTimer();
            regressPreviousSlide();
        });
    }

    /* --------------------------------------------------------------------------
       02. MOBILE TOUCH & MOBILE GESTURE INGESTION ROUTINES
       -------------------------------------------------------------------------- */
    const captureGestureStart = (event) => {
        resetAutoplayLoopTimer();
        isTrackingGestureActive = true;
        initialTouchXCoordinate = event.type === 'touchstart' ? event.touches[0].clientX : event.clientX;
        sliderTrackContainer.style.transition = 'none'; // Clear transition vectors for active drag tracking
    };

    const processGestureMovement = (event) => {
        if (!isTrackingGestureActive) return;
        
        const transientXCoordinate = event.type === 'touchmove' ? event.touches[0].clientX : event.clientX;
        const netDeltaDistanceX = transientXCoordinate - initialTouchXCoordinate;
        const elementPixelWidthOffset = sliderWorkspace.offsetWidth;
        
        // Convert active pixel movement into precise proportional viewport percentages
        const percentageMoveOffset = (netDeltaDistanceX / elementPixelWidthOffset) * 100;
        sliderTrackContainer.style.transform = `translateX(${responsiveCurrentTransformValue + percentageMoveOffset}%)`;
    };

    const terminateGestureSequence = (event) => {
        if (!isTrackingGestureActive) return;
        isTrackingGestureActive = false;

        const ultimateXCoordinate = event.type === 'touchend' ? event.changedTouches[0].clientX : event.clientX;
        const totalSwipeDisplacement = ultimateXCoordinate - initialTouchXCoordinate;
        const gestureSwipeThreshold = 50; // Minimum pixel drag to confirm swipe intention

        if (totalSwipeDisplacement < -gestureSwipeThreshold) {
            advanceNextSlide();
        } else if (totalSwipeDisplacement > gestureSwipeThreshold) {
            regressPreviousSlide();
        } else {
            renderActiveSlideViewport(); // Snap back smoothly to original position if threshold isn't met
        }
    };

    // Bind Ingestion Track Listeners across Touch Devices
    sliderWorkspace.addEventListener('touchstart', captureGestureStart, { passive: true });
    sliderWorkspace.addEventListener('touchmove', processGestureMovement, { passive: true });
    sliderWorkspace.addEventListener('touchend', terminateGestureSequence);

    // Bind Ingestion Track Listeners across Desktop Pointer Devices
    sliderWorkspace.addEventListener('mousedown', captureGestureStart);
    sliderWorkspace.addEventListener('mousemove', processGestureMovement);
    sliderWorkspace.addEventListener('mouseup', terminateGestureSequence);
    sliderWorkspace.addEventListener('mouseleave', () => {
        if (isTrackingGestureActive) {
            isTrackingGestureActive = false;
            renderActiveSlideViewport();
        }
    });

    /* --------------------------------------------------------------------------
       03. MANAGEMENT RUNTIME AUTOMATION PIPELINES (AUTOPLAY)
       -------------------------------------------------------------------------- */
    const instantiateAutoplaySequence = () => {
        runningAutoplayLoop = setInterval(advanceNextSlide, autoplayTimeoutDelay);
    };

    const resetAutoplayLoopTimer = () => {
        clearInterval(runningAutoplayLoop);
        instantiateAutoplaySequence();
    };

    // Execute System Autoplay Module Initialization
    instantiateAutoplaySequence();
});
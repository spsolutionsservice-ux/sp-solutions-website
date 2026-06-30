/* ==========================================================================
   SP SOLUTIONS - PREMIUM BUSINESS PORTAL
   Data Metrics Incremental Counter Script Engine (Vanilla JS)
   Author: Senior Software Architect / Frontend Engineer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // System Binding Selection for All Metric Target Elements
    const metricNodes = document.querySelectorAll('.counter-element');
    
    // Configuration Metrics
    const animationDuration = 2000; // Total duration of increment in milliseconds
    const trackingFrameRate = 1000 / 60; // Target smooth 60fps refresh calculation window

    /**
     * Initializes and executes individual element text numerical scaling increments
     * @param {HTMLElement} element - Target structural metric layout text field
     */
    const executeCounterSequence = (element) => {
        const structuralTargetValue = parseInt(element.getAttribute('data-target'), 10);
        if (isNaN(structuralTargetValue)) return;

        const dynamicTotalFrames = Math.round(animationDuration / trackingFrameRate);
        let structuralCurrentFrame = 0;

        const progressionIntervalLoop = setInterval(() => {
            structuralCurrentFrame++;
            
            // Easing Calculation outCubic curve approach for clean visual braking mechanics
            const temporalProgressRatio = structuralCurrentFrame / dynamicTotalFrames;
            const easedProgressMultiplier = 1 - Math.pow(1 - temporalProgressRatio, 3);
            
            const currentComputedNumericalValue = Math.floor(easedProgressMultiplier * structuralTargetValue);

            // Print step value to DOM frame
            if (currentComputedNumericalValue >= structuralTargetValue) {
                element.textContent = structuralTargetValue.toLocaleString('en-IN');
                clearInterval(progressionIntervalLoop);
            } else {
                element.textContent = currentComputedNumericalValue.toLocaleString('en-IN');
            }
        }, trackingFrameRate);
    };

    /* --------------------------------------------------------------------------
       INTERSECTION OBSERVER INSTANTIATION FOR HIGH-PERFORMANCE COMPUTATION
       -------------------------------------------------------------------------- */
    const observerConfigurationOptions = {
        root: null, // Default viewport tracking constraint bindings
        threshold: 0.15, // Fire sequence when at least 15% of component structure intersects viewport
        rootMargin: '0px'
    };

    const analyticsIntersectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Execution condition meets parameters on intersection trigger event
            if (entry.isIntersecting) {
                const targetedCounterNode = entry.target;
                executeCounterSequence(targetedCounterNode);
                
                // Cease element observational loop tracking after first runtime event lock
                observer.unobserve(targetedCounterNode);
            }
        });
    }, observerConfigurationOptions);

    // Bind observational tracking loops across active metrics selectors
    metricNodes.forEach(node => {
        analyticsIntersectionObserver.observe(node);
    });
});
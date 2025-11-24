document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.nav-dot');
    let currentSlide = 0;
    const slideInterval = 4000; // Change slide every 4 seconds
    let slideTimer;

    // Initialize the slider
    function initSlider() {
        if (slides.length === 0) return;
        
        // Show first slide
        slides[0].classList.add('active');
        dots[0].classList.add('active');
        
        // Start the slideshow
        startSlideShow();
        
        // Add event listeners for dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                goToSlide(index);
                resetTimer();
            });
        });
        
        // Pause on hover
        const slider = document.querySelector('.secteurs-slider');
        if (slider) {
            slider.addEventListener('mouseenter', pauseSlideShow);
            slider.addEventListener('mouseleave', startSlideShow);
            
            // Pause on touch
            slider.addEventListener('touchstart', pauseSlideShow);
            slider.addEventListener('touchend', startSlideShow);
        }
    }

    // Go to specific slide
    function goToSlide(n) {
        // Hide all slides
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Update current slide index
        currentSlide = (n + slides.length) % slides.length;
        
        // Show current slide and update dot
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    // Go to next slide
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    // Start the slideshow
    function startSlideShow() {
        // Clear any existing timer
        if (slideTimer) {
            clearInterval(slideTimer);
        }
        // Start new timer
        slideTimer = setInterval(nextSlide, slideInterval);
    }

    // Pause the slideshow
    function pauseSlideShow() {
        clearInterval(slideTimer);
    }

    // Reset the timer
    function resetTimer() {
        pauseSlideShow();
        startSlideShow();
    }

    // Initialize the slider when the DOM is fully loaded
    initSlider();
});

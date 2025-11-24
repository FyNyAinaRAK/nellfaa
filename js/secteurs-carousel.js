document.addEventListener('DOMContentLoaded', function() {
    class SecteursCarousel {
        constructor() {
            this.carousel = document.querySelector('.secteurs-carousel');
            if (!this.carousel) return;
            
            this.track = this.carousel.querySelector('.carousel-track');
            this.slides = Array.from(this.carousel.querySelectorAll('.secteur-slide'));
            this.prevBtn = this.carousel.querySelector('.carousel-prev');
            this.nextBtn = this.carousel.querySelector('.carousel-next');
            this.dots = Array.from(this.carousel.querySelectorAll('.dot'));
            
            this.currentIndex = 0;
            this.slidesToShow = this.calculateSlidesToShow();
            this.totalSlides = this.slides.length;
            this.isAnimating = false;
            this.autoPlayInterval = null;
            this.autoPlayDelay = 2000; // Délai de 2 secondes pour l'autoplay
            
            this.init();
        }
        
        init() {
            // Clone slides for infinite effect
            this.slides.forEach(slide => {
                const clone = slide.cloneNode(true);
                this.track.appendChild(clone);
            });
            
            this.slides = Array.from(this.carousel.querySelectorAll('.secteur-slide'));
            this.totalSlides = this.slides.length;
            
            // Set initial position
            this.updateCarousel();
            
            // Event listeners
            if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prev());
            if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.next());
            
            this.dots.forEach((dot, index) => {
                dot.addEventListener('click', () => this.goToSlide(index));
            });
            
            // Touch events
            let touchStartX = 0;
            let touchEndX = 0;
            
            this.track.addEventListener('touchstart', (e) => {
                touchStartX = e.touches[0].clientX;
                this.pauseAutoPlay();
            }, { passive: true });
            
            this.track.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].clientX;
                this.handleSwipe();
                this.startAutoPlay();
            }, { passive: true });
            
            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') {
                    this.prev();
                } else if (e.key === 'ArrowRight') {
                    this.next();
                }
            });
            
            // Responsive handling
            window.addEventListener('resize', () => {
                const newSlidesToShow = this.calculateSlidesToShow();
                if (newSlidesToShow !== this.slidesToShow) {
                    this.slidesToShow = newSlidesToShow;
                    this.updateCarousel();
                }
            });
            
            // Start autoplay
            this.startAutoPlay();
            
            // Pause on hover
            this.carousel.addEventListener('mouseenter', () => this.pauseAutoPlay());
            this.carousel.addEventListener('mouseleave', () => this.startAutoPlay());
            
            // Reset autoplay when window gets focus
            window.addEventListener('focus', () => {
                if (!this.autoPlayInterval) {
                    this.startAutoPlay();
                }
            });
            
            // Pause autoplay when window loses focus
            window.addEventListener('blur', () => {
                this.pauseAutoPlay();
            });
        }
        
        calculateSlidesToShow() {
            const width = window.innerWidth;
            if (width < 768) return 1;
            if (width < 1024) return 2;
            return 3;
        }
        
        updateCarousel() {
            if (this.isAnimating) return;
            
            this.isAnimating = true;
            const slideWidth = 100 / this.slidesToShow;
            const offset = -this.currentIndex * slideWidth;
            
            this.track.style.transition = 'transform 0.5s ease-in-out';
            this.track.style.transform = `translateX(${offset}%)`;
            
            // Update dots
            this.dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === (this.currentIndex % this.dots.length));
            });
            
            // Reset animation flag and check for loop
            setTimeout(() => {
                this.isAnimating = false;
                
                // Check if we need to loop back to the start/end
                if (this.currentIndex >= this.totalSlides - this.slidesToShow) {
                    this.currentIndex = 0;
                    // Reset position instantly without animation
                    this.track.style.transition = 'none';
                    this.track.style.transform = 'translateX(0)';
                    // Force reflow
                    void this.track.offsetWidth;
                    // Restore transition
                    this.track.style.transition = 'transform 0.5s ease-in-out';
                } else if (this.currentIndex < 0) {
                    this.currentIndex = this.totalSlides - this.slidesToShow;
                    // Reset position to the end without animation
                    const slideWidth = 100 / this.slidesToShow;
                    const offset = -this.currentIndex * slideWidth;
                    this.track.style.transition = 'none';
                    this.track.style.transform = `translateX(${offset}%)`;
                    // Force reflow
                    void this.track.offsetWidth;
                    // Restore transition
                    this.track.style.transition = 'transform 0.5s ease-in-out';
                }
            }, 500);
        }
        
        next() {
            if (this.isAnimating) return;
            
            this.currentIndex++;
            this.updateCarousel();
            this.resetAutoPlay();
        }
        
        prev() {
            if (this.isAnimating) return;
            
            this.currentIndex--;
            this.updateCarousel();
            this.resetAutoPlay();
        }
        
        goToSlide(index) {
            if (this.isAnimating) return;
            
            this.currentIndex = index * this.slidesToShow;
            this.updateCarousel();
            this.resetAutoPlay();
        }
        
        startAutoPlay() {
            this.pauseAutoPlay();
            this.autoPlayInterval = setInterval(() => this.next(), this.autoPlayDelay);
        }
        
        pauseAutoPlay() {
            if (this.autoPlayInterval) {
                clearInterval(this.autoPlayInterval);
                this.autoPlayInterval = null;
            }
        }
        
        resetAutoPlay() {
            this.pauseAutoPlay();
            this.startAutoPlay();
        }
        
        handleSwipe() {
            const swipeThreshold = 50;
            const swipeDistance = touchStartX - touchEndX;
            
            if (Math.abs(swipeDistance) > swipeThreshold) {
                if (swipeDistance > 0) {
                    this.next();
                } else {
                    this.prev();
                }
            }
        }
    }
    
    // Initialize the carousel
    new SecteursCarousel();
});

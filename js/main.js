// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        once: true,
        offset: 100,
        easing: 'ease-in-out',
        mirror: false
    });
    
    // Preloader
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.innerHTML = `
        <div class="preloader-content">
            <div class="loading-circle"></div>
            <p>Chargement...</p>
        </div>
    `;
    document.body.prepend(preloader);
    
    // Hide preloader when page is fully loaded
    window.addEventListener('load', function() {
        setTimeout(function() {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            document.body.style.overflow = 'auto';
            
            // Trigger animations after preloader is hidden
            setTimeout(() => {
                document.querySelectorAll('.animate-fade-in-up').forEach((el, index) => {
                    el.style.animationDelay = `${index * 0.2}s`;
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                });
            }, 300);
        }, 500);
    });
    
    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (window.innerWidth <= 991) {
                    const mainNav = document.querySelector('.main-nav');
                    const menuToggle = document.querySelector('.menu-toggle');
                    if (mainNav && menuToggle) {
                        mainNav.classList.remove('active');
                        menuToggle.classList.remove('active');
                    }
                }
            }
        });
    });
    // Mobile menu and navigation handling
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav a');
    const dropdownToggles = document.querySelectorAll('.dropdown > a');
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    document.body.appendChild(overlay);
    
    // Toggle mobile menu
    if (menuToggle && mainNav) {
        menuToggle.innerHTML = '<span></span><span></span><span></span><span></span>';
        
        const toggleMenu = () => {
            menuToggle.classList.toggle('open');
            mainNav.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = mainNav.classList.contains('active') ? 'hidden' : 'auto';
        };
        
        menuToggle.addEventListener('click', toggleMenu);
        
        // Close menu when clicking on overlay
        overlay.addEventListener('click', () => {
            if (mainNav.classList.contains('active')) {
                toggleMenu();
            }
        });
    }
    
    // Close mobile menu when clicking on a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Don't close if it's a dropdown toggle on mobile
            if (link.classList.contains('dropdown-toggle') && window.innerWidth <= 992) {
                const parent = link.parentElement;
                const dropdown = parent.querySelector('.dropdown-menu');
                
                if (dropdown) {
                    e.preventDefault();
                    parent.classList.toggle('active');
                    
                    if (parent.classList.contains('active')) {
                        dropdown.style.maxHeight = dropdown.scrollHeight + 'px';
                    } else {
                        dropdown.style.maxHeight = '0';
                    }
                    
                    // Close other dropdowns
                    document.querySelectorAll('.dropdown').forEach(item => {
                        if (item !== parent) {
                            item.classList.remove('active');
                            const otherDropdown = item.querySelector('.dropdown-menu');
                            if (otherDropdown) otherDropdown.style.maxHeight = '0';
                        }
                    });
                    
                    return;
                }
            }
            
            // Close menu on mobile after clicking a link
            if (window.innerWidth <= 992) {
                mainNav.classList.remove('active');
                menuToggle.classList.remove('open');
                overlay.classList.remove('active');
                document.body.style.overflow = 'auto';
                
                // Close all dropdowns
                document.querySelectorAll('.dropdown').forEach(dropdown => {
                    dropdown.classList.remove('active');
                    const menu = dropdown.querySelector('.dropdown-menu');
                    if (menu) menu.style.maxHeight = '0';
                });
            }
        });
    });
    
    // Handle dropdown menus
    dropdownToggles.forEach(toggle => {
        // Add chevron icon
        const icon = document.createElement('i');
        icon.className = 'fas fa-chevron-down';
        toggle.appendChild(icon);
        
        toggle.addEventListener('click', function(e) {
            if (window.innerWidth <= 992) {
                e.preventDefault();
                const parent = this.parentElement;
                const dropdown = this.nextElementSibling;
                const chevron = this.querySelector('i');
                
                // Toggle chevron icon
                if (chevron) {
                    if (chevron.classList.contains('fa-chevron-down')) {
                        chevron.classList.remove('fa-chevron-down');
                        chevron.classList.add('fa-chevron-up');
                    } else {
                        chevron.classList.remove('fa-chevron-up');
                        chevron.classList.add('fa-chevron-down');
                    }
                }
                
                // Close other open dropdowns
                document.querySelectorAll('.dropdown').forEach(item => {
                    if (item !== parent) {
                        item.classList.remove('active');
                        const otherDropdown = item.querySelector('.dropdown-menu');
                        const otherChevron = item.querySelector('i');
                        if (otherDropdown) otherDropdown.style.maxHeight = '0';
                        if (otherChevron) {
                            otherChevron.classList.remove('fa-chevron-up');
                            otherChevron.classList.add('fa-chevron-down');
                        }
                    }
                });
                
                // Toggle current dropdown
                parent.classList.toggle('active');
                if (parent.classList.contains('active')) {
                    dropdown.style.maxHeight = dropdown.scrollHeight + 'px';
                } else {
                    dropdown.style.maxHeight = '0';
                    if (chevron) {
                        chevron.classList.remove('fa-chevron-up');
                        chevron.classList.add('fa-chevron-down');
                    }
                }
            }
        });
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown') && window.innerWidth > 992) {
            document.querySelectorAll('.dropdown').forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });
    
    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        document.body.classList.add('resize-animation-stopper');
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            document.body.classList.remove('resize-animation-stopper');
            
            // Reset mobile menu on desktop
            if (window.innerWidth > 992) {
                mainNav.classList.remove('active');
                document.body.style.overflow = 'auto';
                
                // Reset menu icon
                const icon = menuToggle?.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                
                // Reset dropdowns
                document.querySelectorAll('.dropdown').forEach(dropdown => {
                    dropdown.classList.remove('active');
                    const menu = dropdown.querySelector('.dropdown-menu');
                    const chevron = dropdown.querySelector('i');
                    if (menu) menu.style.maxHeight = '';
                    if (chevron) {
                        chevron.classList.remove('fa-chevron-up');
                        chevron.classList.add('fa-chevron-down');
                    }
                });
            }
        }, 250);
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            header.classList.remove('scrolled');
            return;
        }
        
        if (currentScroll > lastScroll && !header.classList.contains('scrolled')) {
            // Scrolling down
            header.classList.add('scrolled');
        } else if (currentScroll < lastScroll && header.classList.contains('scrolled')) {
            // Scrolling up
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Back to top button
    const backToTop = document.querySelector('.back-to-top');
    
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }
        });
        
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Active navigation link on scroll
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = '#' + section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === current) {
                link.classList.add('active');
            }
        });
    });
    
    // Initialize projects (you can replace this with your actual projects data)
    const projectsContainer = document.querySelector('.projects-grid');
    
    if (projectsContainer) {
        const projects = [
            {
                title: 'Projet Résidentiel',
                description: 'Construction d\'une villa moderne avec piscine',
                image: 'images/projects/project1.jpg',
                category: 'construction'
            },
            {
                title: 'Rénovation de Bureau',
                description: 'Rénovation complète d\'un espace de travail',
                image: 'images/projects/project2.jpg',
                category: 'renovation'
            },
            {
                title: 'Aménagement Intérieur',
                description: 'Design d\'intérieur pour un appartement haut de gamme',
                image: 'images/projects/project3.jpg',
                category: 'interior'
            },
            {
                title: 'Construction Commerciale',
                description: 'Bâtiment commercial avec plusieurs espaces de vente',
                image: 'images/projects/project4.jpg',
                category: 'construction'
            },
            {
                title: 'Rénovation de Cuisine',
                description: 'Rénovation complète d\'une cuisine moderne',
                image: 'images/projects/project5.jpg',
                category: 'renovation'
            },
            {
                title: 'Projet Paysager',
                description: 'Aménagement paysager pour un jardin résidentiel',
                image: 'images/projects/project6.jpg',
                category: 'landscaping'
            }
        ];
        
        // Display projects
        function displayProjects(projectsToShow) {
            projectsContainer.innerHTML = '';
            
            projectsToShow.forEach(project => {
                const projectElement = document.createElement('div');
                projectElement.className = 'project-card';
                projectElement.innerHTML = `
                    <div class="project-image">
                        <img src="${project.image}" alt="${project.title}">
                        <div class="project-overlay">
                            <h3>${project.title}</h3>
                            <p>${project.description}</p>
                            <a href="#" class="btn btn-primary">Voir plus</a>
                        </div>
                    </div>
                    <div class="project-info">
                        <h3>${project.title}</h3>
                        <p>${project.category}</p>
                    </div>
                `;
                
                projectsContainer.appendChild(projectElement);
            });
        }
        
        // Initial display
        displayProjects(projects);
    }
    
    // Initialize testimonials slider (you can replace this with your actual testimonials)
    const testimonialsContainer = document.querySelector('.testimonials-slider');
    
    if (testimonialsContainer) {
        const testimonials = [
            {
                text: "Nell'Faa Groupe a réalisé un travail exceptionnel sur notre projet de rénovation. Leur professionnalisme et leur attention aux détails sont remarquables.",
                author: "Jean Dupont",
                role: "Propriétaire"
            },
            {
                text: "Nous sommes extrêmement satisfaits de la construction de notre maison. L'équipe a respecté les délais et le budget convenus.",
                author: "Marie Martin",
                role: "Client particulier"
            },
            {
                text: "Un grand merci pour l'aménagement de nos bureaux. L'espace est maintenant fonctionnel et moderne, exactement ce que nous voulions.",
                author: "Pierre Dubois",
                role: "Gérant d'entreprise"
            }
        ];
        
        let currentTestimonial = 0;
        
        function showTestimonial(index) {
            const testimonial = testimonials[index];
            testimonialsContainer.innerHTML = `
                <div class="testimonial-item">
                    <div class="testimonial-text">
                        ${testimonial.text}
                    </div>
                    <div class="testimonial-author">
                        <div class="author-image">
                            <img src="images/testimonials/author${index + 1}.jpg" alt="${testimonial.author}">
                        </div>
                        <div class="author-info">
                            <h4>${testimonial.author}</h4>
                            <p>${testimonial.role}</p>
                        </div>
                    </div>
                </div>
            `;
        }
        
        // Initial display
        showTestimonial(currentTestimonial);
        
        // Auto-rotate testimonials
        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }, 7000);
    }
    
    // Form submission handling
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Here you would typically send the form data to a server
            console.log('Form submitted:', formObject);
            
            // Show success message
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.innerHTML = 'Votre message a été envoyé avec succès. Nous vous contacterons bientôt !';
            successMessage.style.cssText = 'background-color: #4CAF50; color: white; padding: 15px; margin-top: 20px; border-radius: 4px; text-align: center;';
            
            // Clear form
            this.reset();
            
            // Append success message
            this.appendChild(successMessage);
            
            // Remove success message after 5 seconds
            setTimeout(() => {
                successMessage.remove();
            }, 5000);
        });
    }
    
    // Add animation on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .about-image, .project-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initial check for elements in viewport
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Initialize elements with animation
    const animatedElements = document.querySelectorAll('.service-card, .about-image, .project-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease-out';
    });
});

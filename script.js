// Custom Cursor - Hide default cursor immediately
document.documentElement.style.cursor = 'none';
document.body.style.cursor = 'none';

document.addEventListener('DOMContentLoaded', function() {
    // Force hide default cursor
    document.body.style.cursor = 'none';
    document.documentElement.style.cursor = 'none';
    
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (cursor && cursorFollower) {
        let mouseX = 0;
        let mouseY = 0;
        let followerX = 0;
        let followerY = 0;
        let lastScrollY = 0;
        let lastMouseX = 0;
        let lastMouseY = 0;
        let baseAngle = 0; // Base angle (left or right)
        let scrollAngle = 0; // Scroll rotation (±15 degrees)
        let mouseAngle = 0; // Mouse movement rotation (±15 degrees)
        let isInitialized = false;
        
        // Mouse move event
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Calculate mouse movement rotation
            if (isInitialized) {
                const deltaX = mouseX - lastMouseX;
                const deltaY = mouseY - lastMouseY;
                
                // Calculate movement direction and apply specific degree rotation
                if (Math.abs(deltaX) > 2 || Math.abs(deltaY) > 2) {
                    // Simple horizontal movement detection
                    if (Math.abs(deltaX) > Math.abs(deltaY)) {
                        // Horizontal movement dominates
                        if (deltaX > 0) {
                            mouseAngle = 0;   // Moving right - point right (0°)
                        } else {
                            mouseAngle = 180; // Moving left - point left (180°)
                        }
                    } else {
                        // Vertical movement dominates
                        if (deltaY > 0) {
                            mouseAngle = 90;  // Moving down - point down (90°)
                        } else {
                            mouseAngle = -90; // Moving up - point up (-90°)
                        }
                    }
                    
                    updateArrowRotation();
                }
            }
            
            // Update cursor position immediately
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
            
            // Initialize base angle on first mouse move
            if (!isInitialized) {
                determineBaseAngle();
                isInitialized = true;
            } else {
                // Update base angle based on current image center position
                determineBaseAngle();
            }
            
            // Store current position for next calculation
            lastMouseX = mouseX;
            lastMouseY = mouseY;
        });
        
        // Smooth follower animation - almost synchronized
        function animateFollower() {
            followerX += (mouseX - followerX) * 0.6;
            followerY += (mouseY - followerY) * 0.6;
            
            cursorFollower.style.left = followerX + 'px';
            cursorFollower.style.top = followerY + 'px';
            
            requestAnimationFrame(animateFollower);
        }
        animateFollower();
        
        // Function to determine base angle based on image center position
        function determineBaseAngle() {
            // Find the center of the hero image
            const heroImage = document.querySelector('.hero-image img');
            if (heroImage) {
                const imageRect = heroImage.getBoundingClientRect();
                const imageCenterX = imageRect.left + (imageRect.width / 2);
                
                // Check if cursor is on left or right side of image center
                if (mouseX < imageCenterX) {
                    baseAngle = 0; // Point right (default)
                } else {
                    baseAngle = 0; // Always point right when entering image area
                }
            } else {
                // Fallback to viewport center if no image found
                const viewportWidth = window.innerWidth;
                const contentCenter = viewportWidth / 2;
                
                if (mouseX < contentCenter) {
                    baseAngle = 0; // Point right (default)
                } else {
                    baseAngle = 0; // Always point right
                }
            }
            
            updateArrowRotation();
        }
        
        // Function to update arrow rotation
        function updateArrowRotation() {
            const totalAngle = baseAngle + scrollAngle + mouseAngle;
            cursor.style.setProperty('--arrow-rotation', totalAngle + 'deg');
        }
        
        
        // Scroll event for arrow rotation
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            const deltaY = currentScrollY - lastScrollY;
            
            // Calculate scroll rotation (±15 degrees)
            if (Math.abs(deltaY) > 1) {
                if (deltaY > 0) {
                    // Scrolling down - rotate +15 degrees
                    scrollAngle = 15;
                } else {
                    // Scrolling up - rotate -15 degrees
                    scrollAngle = -15;
                }
                
                updateArrowRotation();
            }
            
            lastScrollY = currentScrollY;
        });
        
        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, .nav-link, .side-project-item, .tag');
        const projectImages = document.querySelectorAll('.project-image');
        
        // Regular hover effects
        hoverElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
                cursorFollower.classList.add('hover');
            });
            
            element.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
                cursorFollower.classList.remove('hover');
            });
        });
        
        // Project image hover effects
        projectImages.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.classList.add('project-hover');
                cursorFollower.classList.add('project-hover');
            });
            
            element.addEventListener('mouseleave', () => {
                cursor.classList.remove('project-hover');
                cursorFollower.classList.remove('project-hover');
            });
        });
    }
});

// Simplified navigation for the new design
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const burgerMenu = document.querySelector('.burger-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navContact = document.querySelector('.nav-contact');
    
    // Burger menu toggle
    if (burgerMenu) {
        burgerMenu.addEventListener('click', function() {
            this.classList.toggle('active');
            
            // Toggle mobile menu visibility
            if (navMenu) {
                navMenu.classList.toggle('mobile-open');
            }
            if (navContact) {
                navContact.classList.toggle('mobile-open');
            }
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = navMenu.classList.contains('mobile-open') ? 'hidden' : '';
        });
    }
    
    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu && navMenu.classList.contains('mobile-open')) {
                navMenu.classList.remove('mobile-open');
                navContact.classList.remove('mobile-open');
                burgerMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu && navMenu.classList.contains('mobile-open')) {
            if (!navMenu.contains(e.target) && !burgerMenu.contains(e.target)) {
                navMenu.classList.remove('mobile-open');
                navContact.classList.remove('mobile-open');
                burgerMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });
    
    // Add click handlers for smooth scrolling
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 100;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// Header scroll effect
let lastScrollY = window.scrollY;

function updateHeader() {
    const navbar = document.querySelector('.navbar');
    const currentScrollY = window.scrollY;
    
    if (navbar) {
        // Check if navbar is over hero image
        const heroImage = document.querySelector('.hero-image img');
        if (heroImage) {
            const heroRect = heroImage.getBoundingClientRect();
            const navbarRect = navbar.getBoundingClientRect();
            
            // Check if navbar overlaps with hero image
            const isOverImage = navbarRect.bottom > heroRect.top && navbarRect.top < heroRect.bottom;
            
            if (isOverImage) {
                // Over image - use light text
                navbar.classList.remove('dark-text');
                navbar.classList.add('light-text');
            } else {
                // Not over image - use dark text
                navbar.classList.remove('light-text');
                navbar.classList.add('dark-text');
            }
        } else {
            // Default to dark text if no image
            navbar.classList.remove('light-text');
            navbar.classList.add('dark-text');
        }
        
        // Keep navbar always visible
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollY = currentScrollY;
}

// Throttle scroll events for better performance
let ticking = false;
function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
    }
}

window.addEventListener('scroll', () => {
    ticking = false;
    requestTick();
    updateLetterColors();
});

// Update header on resize
window.addEventListener('resize', () => {
    updateHeader();
    updateLetterColors();
});

// Function to wrap each letter in spans with splitting effect
function wrapLettersInSpans() {
    const textElements = [
        document.getElementById('logo-text'),
        document.getElementById('home-link'),
        document.getElementById('work-link'),
        document.getElementById('about-link'),
        document.getElementById('resume-link'),
        document.getElementById('contact-link')
    ];
    
    console.log('Text elements found:', textElements.filter(el => el !== null).length);
    
    textElements.forEach((element, index) => {
        if (element) {
            console.log(`Processing element ${index}:`, element.textContent);
            const text = element.textContent;
            const words = text.split(' ');
            
            // Add data-splitting attribute
            element.setAttribute('data-splitting', '');
            
            const wrappedText = words.map((word, wordIndex) => {
                const chars = word.split('').map((char, charIndex) => 
                    `<span class="char" data-char="${char}" style="--char-index: ${charIndex};">${char}</span>`
                ).join('');
                
                return `<span class="word" data-word="${word}" style="--word-index: ${wordIndex};">${chars}</span>`;
            }).join('<span class="whitespace"> </span>');
            
            element.innerHTML = wrappedText;
            element.classList.add('words', 'chars', 'splitting');
            
            console.log(`Element ${index} processed. Characters created:`, element.querySelectorAll('.char').length);
            
            // Set CSS custom properties for total counts
            element.style.setProperty('--word-total', words.length);
            element.style.setProperty('--char-total', text.replace(/\s/g, '').length);
        }
    });
}

// Dynamic header color detection system
class DynamicHeader {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.heroSection = document.querySelector('.hero');
        this.sections = document.querySelectorAll('section');
        this.isBlendModeSupported = this.checkBlendModeSupport();
        this.currentTheme = 'light';
        
        this.init();
    }
    
    init() {
        this.setInitialTheme();
        this.bindEvents();
        this.observeSections();
    }
    
    checkBlendModeSupport() {
        const testEl = document.createElement('div');
        testEl.style.mixBlendMode = 'difference';
        return testEl.style.mixBlendMode === 'difference';
    }
    
    setInitialTheme() {
        // Use automatic character detection from the start
        this.updateCharacterColors();
        
        if (this.heroSection && this.isInHeroSection()) {
            this.setTheme('blend');
        } else {
            this.setTheme('light');
        }
    }
    
    isInHeroSection() {
        const navbarRect = this.navbar.getBoundingClientRect();
        const heroRect = this.heroSection.getBoundingClientRect();
        
        return navbarRect.bottom > heroRect.top && navbarRect.top < heroRect.bottom;
    }
    
    bindEvents() {
        window.addEventListener('scroll', this.throttle(() => {
            this.updateHeaderTheme();
        }, 16));
        
        window.addEventListener('resize', this.throttle(() => {
            this.updateHeaderTheme();
        }, 100));
        
        // Update character colors on mouse move for more responsive detection
        window.addEventListener('mousemove', this.throttle(() => {
            this.updateCharacterColors();
        }, 50));
    }
    
    observeSections() {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.updateThemeForSection(entry.target);
                    }
                });
            }, {
                rootMargin: '-50% 0px -50% 0px'
            });
            
            this.sections.forEach(section => {
                observer.observe(section);
            });
        }
    }
    
    updateHeaderTheme() {
        // Update individual character colors based on background
        this.updateCharacterColors();
        
        if (this.isInHeroSection()) {
            this.setTheme('blend');
        } else {
            const currentSection = this.getCurrentSection();
            if (currentSection) {
                this.updateThemeForSection(currentSection);
            }
        }
    }
    
    updateCharacterColors() {
        const characters = document.querySelectorAll('.char');
        console.log('Found characters:', characters.length);
        
        if (characters.length === 0) {
            console.log('No characters found! Checking if wrapLettersInSpans worked...');
            return;
        }
        
        characters.forEach((char, index) => {
            const charRect = char.getBoundingClientRect();
            const charCenter = {
                x: charRect.left + charRect.width / 2,
                y: charRect.top + charRect.height / 2
            };
            
            // Check what's behind this character
            const backgroundType = this.detectBackgroundType(charCenter);
            
            // Apply appropriate color class
            char.classList.remove('is-light', 'is-dark', 'is-blend');
            char.classList.add(`is-${backgroundType}`);
            
            if (index < 3) { // Log first 3 characters for debugging
                console.log(`Char ${index}: ${char.textContent}, background: ${backgroundType}, classes: ${char.className}`);
            }
        });
    }
    
    detectBackgroundType(point) {
        // Check for images first (complex backgrounds)
        const images = document.querySelectorAll('img');
        for (let img of images) {
            const imgRect = img.getBoundingClientRect();
            if (this.isPointInRect(point, imgRect)) {
                return 'blend'; // Use mix-blend-mode for images
            }
        }
        
        // Check for dark sections
        const darkSections = document.querySelectorAll('.selected-works, .side-projects, .contact, .footer, .hero');
        for (let section of darkSections) {
            const sectionRect = section.getBoundingClientRect();
            if (this.isPointInRect(point, sectionRect)) {
                // Check if it's the hero section (complex background)
                if (section.classList.contains('hero')) {
                    return 'blend';
                }
                // Other dark sections
                return 'dark';
            }
        }
        
        // Check for grid lines (dark elements)
        const gridColumns = document.querySelectorAll('.grid-column');
        for (let column of gridColumns) {
            const columnRect = column.getBoundingClientRect();
            if (this.isPointInRect(point, columnRect)) {
                return 'dark';
            }
        }
        
        // Default to light background
        return 'light';
    }
    
    isPointInRect(point, rect) {
        return point.x >= rect.left && 
               point.x <= rect.right && 
               point.y >= rect.top && 
               point.y <= rect.bottom;
    }
    
    getCurrentSection() {
        const navbarRect = this.navbar.getBoundingClientRect();
        const navbarCenter = navbarRect.top + navbarRect.height / 2;
        
        for (let section of this.sections) {
            const rect = section.getBoundingClientRect();
            if (navbarCenter >= rect.top && navbarCenter <= rect.bottom) {
                return section;
            }
        }
        return null;
    }
    
    updateThemeForSection(section) {
        if (section.classList.contains('hero')) {
            this.setTheme('blend');
        } else {
            const brightness = this.getSectionBrightness(section);
            if (brightness < 0.5) {
                this.setTheme('dark');
            } else {
                this.setTheme('light');
            }
        }
    }
    
    getSectionBrightness(section) {
        // Get computed styles to determine if section is dark
        const styles = window.getComputedStyle(section);
        const bgColor = styles.backgroundColor;
        
        // Parse background color
        const rgb = this.parseRgb(bgColor);
        if (rgb) {
            // Calculate relative luminance
            const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
            return luminance;
        }
        
        // Fallback: check for dark class names
        if (section.classList.contains('dark') || 
            section.classList.contains('selected-works') || 
            section.classList.contains('side-projects') || 
            section.classList.contains('contact') || 
            section.classList.contains('footer')) {
            return 0.2; // Dark
        }
        
        return 0.8; // Light
    }
    
    parseRgb(color) {
        const match = color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
        if (match) {
            return {
                r: parseInt(match[1]),
                g: parseInt(match[2]),
                b: parseInt(match[3])
            };
        }
        return null;
    }
    
    setTheme(theme) {
        if (this.currentTheme === theme) return;
        
        this.navbar.classList.remove('is-light', 'is-dark', 'is-blend');
        this.navbar.classList.add(`is-${theme}`);
        this.currentTheme = theme;
        
        // Apply theme to individual characters
        this.updateCharacterThemes(theme);
        
        // Ensure WCAG AA contrast
        this.ensureContrast();
    }
    
    updateCharacterThemes(theme) {
        const characters = document.querySelectorAll('.char');
        characters.forEach(char => {
            char.classList.remove('is-light', 'is-dark', 'is-blend');
            char.classList.add(`is-${theme}`);
        });
    }
    
    ensureContrast() {
        // Force dark theme if blend mode fails or contrast is insufficient
        if (this.currentTheme === 'blend' && !this.isBlendModeSupported) {
            this.setTheme('dark');
        }
    }
    
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
}

// Legacy function for character colors (simplified)
function updateLetterColors() {
    // This function is now handled by DynamicHeader class
    // Keeping for compatibility but simplified
    const characters = document.querySelectorAll('.char');
    characters.forEach((char, index) => {
        const scrollY = window.scrollY;
        const parallaxOffset = (scrollY * 0.02) + (index * 0.1);
        char.style.setProperty('--parallax-offset', `${parallaxOffset}px`);
    });
}

// Initialize header on load
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, starting initialization...');
    
    // First wrap letters in spans
    wrapLettersInSpans();
    
    // Wait a bit for DOM to settle, then initialize dynamic header
    setTimeout(() => {
        console.log('Initializing dynamic header...');
        updateHeader();
        
        // Initialize dynamic header system
        const dynamicHeader = new DynamicHeader();
        
        // Force an initial character color update
        setTimeout(() => {
            console.log('Forcing initial character color update...');
            console.log('Characters found before update:', document.querySelectorAll('.char').length);
            if (dynamicHeader.updateCharacterColors) {
                dynamicHeader.updateCharacterColors();
            }
            
            // Test manual character update
            setTimeout(() => {
                console.log('Testing manual character update...');
                const testChars = document.querySelectorAll('.char');
                console.log('Test characters found:', testChars.length);
                if (testChars.length > 0) {
                    testChars.forEach((char, index) => {
                        if (index < 5) {
                            char.classList.add('is-dark');
                            console.log(`Applied is-dark to char ${index}: ${char.textContent}`);
                        }
                    });
                }
            }, 100);
        }, 200);
        
        initCarousel();
        
        // Update letter colors on scroll and resize
        window.addEventListener('scroll', () => {
            updateHeader();
            updateLetterColors();
        });
        
        window.addEventListener('resize', () => {
            updateHeader();
            updateLetterColors();
        });
    }, 100);
});

// Side Projects Carousel
function initCarousel() {
    const carouselTrack = document.querySelector('.carousel-track');
    const carouselItems = document.querySelectorAll('.carousel-item');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    
    if (!carouselTrack || !carouselItems.length) return;
    
    let currentSlide = 0;
    const totalSlides = carouselItems.length;
    
    // Update carousel state
    function updateCarousel() {
        carouselItems.forEach((item, index) => {
            item.classList.remove('active', 'prev', 'next');
            
            if (index === currentSlide) {
                item.classList.add('active');
            } else if (index === (currentSlide - 1 + totalSlides) % totalSlides) {
                item.classList.add('prev');
            } else if (index === (currentSlide + 1) % totalSlides) {
                item.classList.add('next');
            }
        });
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
        
        // Update button states
        prevBtn.disabled = false;
        nextBtn.disabled = false;
    }
    
    // Go to specific slide
    function goToSlide(slideIndex) {
        currentSlide = slideIndex;
        updateCarousel();
    }
    
    // Next slide
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }
    
    // Previous slide
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }
    
    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });
    
    // Touch/swipe support
    let startX = 0;
    let endX = 0;
    
    carouselTrack.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });
    
    carouselTrack.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide(); // Swipe left - next slide
            } else {
                prevSlide(); // Swipe right - previous slide
            }
        }
    }
    
    // Auto-play removed - manual navigation only
    
    // Initialize carousel
    updateCarousel();
}

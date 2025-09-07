/**
 * ========================================
 * PREMIUM STORE - COMPLETE JAVASCRIPT
 * Modern, Interactive, Performance-Optimized
 * FIXED VERSION - Links Will Open Properly
 * ========================================
 */

// Global App Object
const PremiumStore = {
    // Configuration
    config: {
        loadingDuration: 3000,
        animationDelay: 200,
        scrollThreshold: 100,
        notificationDuration: 4000,
        floatingWhatsappDelay: 2000
    },
    
    // State Management
    state: {
        isLoaded: false,
        isScrolling: false,
        currentSection: 'hero',
        selectedPlatform: null,
        notificationQueue: []
    },
    
    // DOM Elements Cache
    elements: {},
    
    // Initialize App
    init() {
        this.cacheElements();
        this.bindEvents();
        this.startLoadingSequence();
        this.initScrollObserver();
        this.initFloatingElements();
        this.initPerformanceOptimizations();
        console.log('🚀 Premium Store initialized successfully!');
    },
    
    // Cache DOM Elements for Performance
    cacheElements() {
        this.elements = {
            // Loading Elements
            loadingScreen: document.getElementById('loadingScreen'),
            progressFill: document.getElementById('progressFill'),
            progressText: document.getElementById('progressText'),
            progressPercent: document.getElementById('progressPercent'),
            
            // Main Website
            mainWebsite: document.getElementById('mainWebsite'),
            premiumNav: document.getElementById('premiumNav'),
            
            // Sections
            heroSection: document.getElementById('heroSection'),
            platformsSection: document.getElementById('platformsSection'),
            featuresSection: document.getElementById('featuresSection'),
            contactSection: document.getElementById('contactSection'),
            
            // Interactive Elements
            platformCards: document.querySelectorAll('.platform-card'),
            platformBtns: document.querySelectorAll('.platform-btn'),
            contactMethods: document.querySelectorAll('.contact-method'),
            socialBtns: document.querySelectorAll('.social-btn'),
            
            // Notifications & Floating Elements
            successNotification: document.getElementById('successNotification'),
            floatingWhatsapp: document.getElementById('floatingWhatsapp'),
            floatingElements: document.querySelectorAll('.float-element'),
            
            // Stats & Counters
            statNumbers: document.querySelectorAll('.stats-number, .stat-number'),
            
            // Navigation
            scrollIndicator: document.querySelector('.scroll-indicator')
        };
    },
    
    // Bind All Event Listeners
    bindEvents() {
        // Window Events
        window.addEventListener('load', () => this.handleWindowLoad());
        window.addEventListener('scroll', () => this.handleScroll());
        window.addEventListener('resize', () => this.handleResize());
        
        // Platform Selection
        this.elements.platformCards.forEach(card => {
            card.addEventListener('click', (e) => this.handlePlatformClick(e));
            card.addEventListener('mouseenter', (e) => this.handlePlatformHover(e));
            card.addEventListener('mouseleave', (e) => this.handlePlatformLeave(e));
        });
        
        this.elements.platformBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handlePlatformButtonClick(e));
        });
        
        // Contact Methods
        this.elements.contactMethods.forEach(method => {
            method.addEventListener('click', (e) => this.handleContactClick(e));
        });
        
        // Social Media Buttons
        this.elements.socialBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleSocialClick(e));
        });
        
        // Scroll Indicator
        if (this.elements.scrollIndicator) {
            this.elements.scrollIndicator.addEventListener('click', () => {
                this.smoothScrollTo(this.elements.platformsSection);
            });
        }
        
        // Keyboard Navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        
        // Touch Events for Mobile
        this.initTouchEvents();
        
        console.log('✅ All event listeners bound successfully');
    },
    
    // Loading Sequence Animation
    async startLoadingSequence() {
        const loadingTexts = [
            'Welcome to Premium Store...',
            'Setting up your experience...',
            'Loading platform integrations...',
            'Preparing premium features...',
            'Almost ready...',
            'Welcome! 🎉'
        ];
        
        let progress = 0;
        const duration = this.config.loadingDuration;
        const interval = 50; // Update every 50ms
        const increment = 100 / (duration / interval);
        
        const progressInterval = setInterval(() => {
            progress += increment;
            
            if (progress >= 100) {
                progress = 100;
                clearInterval(progressInterval);
                setTimeout(() => this.completeLoading(), 500);
            }
            
            // Update progress bar
            this.elements.progressFill.style.width = `${progress}%`;
            this.elements.progressPercent.textContent = `${Math.round(progress)}%`;
            
            // Update loading text
            const textIndex = Math.floor((progress / 100) * (loadingTexts.length - 1));
            this.elements.progressText.textContent = loadingTexts[textIndex];
            
        }, interval);
    },
    
    // Complete Loading and Show Main Website
    completeLoading() {
        // Hide loading screen
        this.elements.loadingScreen.classList.add('hidden');
        
        // Show main website
        setTimeout(() => {
            this.elements.mainWebsite.classList.add('loaded');
            this.state.isLoaded = true;
            
            // Start post-load animations
            this.initPostLoadAnimations();
            
            // Show floating WhatsApp after delay
            setTimeout(() => {
                this.elements.floatingWhatsapp.style.opacity = '1';
            }, this.config.floatingWhatsappDelay);
            
        }, 300);
        
        console.log('✨ Loading completed, website ready!');
    },
    
    // Post-Load Animations
    initPostLoadAnimations() {
        // Animate stats counters
        this.animateCounters();
        
        // Initialize parallax effects
        this.initParallaxEffects();
        
        // Start floating animations
        this.startFloatingAnimations();
        
        // Initialize scroll-triggered animations
        this.initScrollAnimations();
    },
    
    // Handle Platform Card Click
    handlePlatformClick(e) {
        const card = e.currentTarget;
        const platform = card.dataset.platform;
        
        // Visual feedback
        card.style.transform = 'translateY(-10px) scale(1.02)';
        
        setTimeout(() => {
            card.style.transform = '';
        }, 200);
        
        // Track platform selection
        this.state.selectedPlatform = platform;
        
        // Add selection effect
        this.addSelectionEffect(card);
        
        console.log(`🎯 Platform selected: ${platform}`);
    },
    
    // Handle Platform Button Click - FIXED VERSION
    handlePlatformButtonClick(e) {
        const btn = e.currentTarget;
        const platform = btn.closest('.platform-card').dataset.platform;
        const url = btn.getAttribute('href');
        
        // Check if URL exists and is not a placeholder
        if (url && url !== '#amazon-store-link' && url !== '#flipkart-store-link' && url !== '#meesho-store-link') {
            // Real URL exists, open it
            window.open(url, '_blank', 'noopener,noreferrer');
            
            // Show success notification
            this.showNotification('Redirecting!', `Opening ${platform.charAt(0).toUpperCase() + platform.slice(1)}...`, 'success');
            
            console.log(`🚀 Redirecting to ${platform}: ${url}`);
            
        } else {
            // Placeholder URL, prevent default and show message
            e.preventDefault();
            
            // Show loading state
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Please add your store link...';
            btn.style.pointerEvents = 'none';
            
            // Show info notification
            this.showNotification('Link Not Set!', `Please replace the placeholder link for ${platform.charAt(0).toUpperCase() + platform.slice(1)}`, 'warning');
            
            // Restore button after delay
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.pointerEvents = 'auto';
            }, 3000);
            
            console.log(`⚠️ Placeholder link detected for ${platform}. Please update the href attribute.`);
        }
    },
    
    // Handle Platform Hover Effects
    handlePlatformHover(e) {
        const card = e.currentTarget;
        const glow = card.querySelector('.card-glow');
        
        if (glow) {
            glow.style.opacity = '0.15';
        }
        
        // Add hover sound effect (if desired)
        this.playHoverSound();
    },
    
    handlePlatformLeave(e) {
        const card = e.currentTarget;
        const glow = card.querySelector('.card-glow');
        
        if (glow) {
            glow.style.opacity = '0';
        }
    },
    
    // Handle Contact Method Clicks - FIXED VERSION
    handleContactClick(e) {
        const method = e.currentTarget;
        const btn = method.querySelector('a');
        
        if (btn && btn.href && !btn.href.includes('#')) {
            // Real URL exists, let it open naturally
            const methodType = method.classList.contains('whatsapp-method') ? 'WhatsApp' : 
                              method.classList.contains('phone-method') ? 'Phone' : 'Email';
            
            // Visual feedback
            method.style.transform = 'translateY(-5px) scale(1.02)';
            setTimeout(() => {
                method.style.transform = '';
            }, 200);
            
            // Show engagement notification
            this.showNotification('Opening!', `Launching ${methodType}...`, 'success');
            
            console.log(`📞 Contact method clicked: ${methodType}`);
            
        } else {
            e.preventDefault();
            this.showNotification('Link Not Set!', 'Please update the contact information.', 'warning');
        }
    },
    
    // Handle Social Media Clicks - FIXED VERSION
    handleSocialClick(e) {
        const btn = e.currentTarget;
        const url = btn.getAttribute('href');
        
        if (url && !url.includes('#')) {
            // Real URL exists, let it open
            const platform = btn.classList.contains('instagram-btn') ? 'Instagram' :
                            btn.classList.contains('facebook-btn') ? 'Facebook' :
                            btn.classList.contains('youtube-btn') ? 'YouTube' : 'Telegram';
            
            // Ripple effect
            this.createRippleEffect(btn, e);
            
            // Show notification
            this.showNotification('Opening!', `Launching ${platform}...`, 'success');
            
            // Track social engagement
            console.log(`📱 Social platform clicked: ${platform}`);
            
        } else {
            e.preventDefault();
            this.showNotification('Link Not Set!', 'Please add your social media links.', 'warning');
        }
    },
    
    // Create Ripple Effect
    createRippleEffect(element, event) {
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: rippleEffect 0.6s linear;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    },
    
    // Show Notification System - UPDATED VERSION
    showNotification(title, message, type = 'success') {
        const notification = this.elements.successNotification;
        const titleEl = notification.querySelector('.notification-title');
        const messageEl = notification.querySelector('.notification-message');
        const iconEl = notification.querySelector('.notification-icon i');
        
        // Update content
        titleEl.textContent = title;
        messageEl.textContent = message;
        
        // Update icon and color based on type
        if (type === 'success') {
            iconEl.className = 'fas fa-check-circle';
            notification.style.background = 'rgba(34, 197, 94, 0.95)';
        } else if (type === 'warning') {
            iconEl.className = 'fas fa-exclamation-triangle';
            notification.style.background = 'rgba(251, 146, 60, 0.95)';
        } else {
            iconEl.className = 'fas fa-info-circle';
            notification.style.background = 'rgba(59, 130, 246, 0.95)';
        }
        
        // Show notification
        notification.classList.add('show');
        
        // Auto hide after duration
        setTimeout(() => {
            notification.classList.remove('show');
        }, this.config.notificationDuration);
        
        console.log(`🔔 Notification: ${title} - ${message}`);
    },
    
    // Animate Counter Numbers
    animateCounters() {
        this.elements.statNumbers.forEach(counter => {
            const target = parseInt(counter.textContent.replace(/[^0-9]/g, ''));
            if (isNaN(target)) return;
            
            let current = 0;
            const increment = target / 50; // Animate over 50 frames
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = counter.textContent.replace(/[0-9]+/, target);
                    clearInterval(timer);
                } else {
                    counter.textContent = counter.textContent.replace(/[0-9]+/, Math.floor(current));
                }
            }, 30);
        });
    },
    
    // Scroll Event Handler
    handleScroll() {
        if (this.state.isScrolling) return;
        
        this.state.isScrolling = true;
        
        requestAnimationFrame(() => {
            const scrollY = window.pageYOffset;
            
            // Update navigation background
            if (scrollY > 100) {
                this.elements.premiumNav.style.background = 'rgba(255, 255, 255, 0.98)';
                this.elements.premiumNav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            } else {
                this.elements.premiumNav.style.background = 'rgba(255, 255, 255, 0.95)';
                this.elements.premiumNav.style.boxShadow = 'none';
            }
            
            // Parallax effects
            this.updateParallaxEffects(scrollY);
            
            // Update current section
            this.updateCurrentSection(scrollY);
            
            this.state.isScrolling = false;
        });
    },
    
    // Initialize Scroll Observer for Animations
    initScrollObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Special handling for different elements
                    if (entry.target.classList.contains('platform-card')) {
                        this.animatePlatformCard(entry.target);
                    } else if (entry.target.classList.contains('feature-card')) {
                        this.animateFeatureCard(entry.target);
                    }
                }
            });
        }, observerOptions);
        
        // Observe all animated elements
        const animatedElements = document.querySelectorAll(
            '.platform-card, .feature-card, .contact-method, .stats-item'
        );
        
        animatedElements.forEach(el => {
            observer.observe(el);
        });
    },
    
    // Animate Platform Cards
    animatePlatformCard(card) {
        const delay = Array.from(this.elements.platformCards).indexOf(card) * 200;
        
        setTimeout(() => {
            card.style.transform = 'translateY(0)';
            card.style.opacity = '1';
        }, delay);
    },
    
    // Animate Feature Cards
    animateFeatureCard(card) {
        card.style.animationDelay = '0.2s';
        card.classList.add('feature-slide-in');
    },
    
    // Initialize Floating Elements Animation
    initFloatingElements() {
        this.elements.floatingElements.forEach((element, index) => {
            const duration = 15 + (index * 3); // Vary animation duration
            const delay = index * 2; // Stagger start times
            
            element.style.animationDuration = `${duration}s`;
            element.style.animationDelay = `${delay}s`;
        });
    },
    
    // Start Floating Animations
    startFloatingAnimations() {
        this.elements.floatingElements.forEach(element => {
            element.style.animationPlayState = 'running';
        });
    },
    
    // Initialize Parallax Effects
    initParallaxEffects() {
        // Add parallax data to elements
        const parallaxElements = document.querySelectorAll('.hero-background, .bg-pattern');
        
        parallaxElements.forEach(el => {
            el.dataset.speed = el.classList.contains('bg-pattern') ? '0.5' : '0.3';
        });
    },
    
    // Update Parallax Effects
    updateParallaxEffects(scrollY) {
        const parallaxElements = document.querySelectorAll('[data-speed]');
        
        parallaxElements.forEach(el => {
            const speed = parseFloat(el.dataset.speed);
            const yPos = -(scrollY * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    },
    
    // Update Current Section
    updateCurrentSection(scrollY) {
        const sections = [
            { name: 'hero', element: this.elements.heroSection },
            { name: 'platforms', element: this.elements.platformsSection },
            { name: 'features', element: this.elements.featuresSection },
            { name: 'contact', element: this.elements.contactSection }
        ];
        
        sections.forEach(section => {
            if (section.element) {
                const rect = section.element.getBoundingClientRect();
                if (rect.top <= 200 && rect.bottom >= 200) {
                    this.state.currentSection = section.name;
                }
            }
        });
    },
    
    // Smooth Scroll to Element
    smoothScrollTo(element) {
        if (!element) return;
        
        const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - 80;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    },
    
    // Handle Keyboard Navigation
    handleKeyboard(e) {
        switch(e.key) {
            case 'Escape':
                this.closeAllModals();
                break;
            case 'Tab':
                this.handleTabNavigation(e);
                break;
            case 'Enter':
                if (e.target.classList.contains('platform-card')) {
                    this.handlePlatformClick({ currentTarget: e.target });
                }
                break;
        }
    },
    
    // Initialize Touch Events for Mobile
    initTouchEvents() {
        let touchStartY = 0;
        
        document.addEventListener('touchstart', (e) => {
            touchStartY = e.touches[0].clientY;
        }, { passive: true });
        
        document.addEventListener('touchend', (e) => {
            const touchEndY = e.changedTouches[0].clientY;
            const diff = touchStartY - touchEndY;
            
            // Detect swipe gestures
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    // Swipe up
                    this.handleSwipeUp();
                } else {
                    // Swipe down
                    this.handleSwipeDown();
                }
            }
        }, { passive: true });
    },
    
    // Handle Swipe Gestures
    handleSwipeUp() {
        if (this.state.currentSection === 'hero') {
            this.smoothScrollTo(this.elements.platformsSection);
        }
    },
    
    handleSwipeDown() {
        if (this.state.currentSection === 'platforms') {
            this.smoothScrollTo(this.elements.heroSection);
        }
    },
    
    // Handle Window Resize
    handleResize() {
        // Debounce resize events
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            this.updateResponsiveElements();
        }, 250);
    },
    
    // Update Responsive Elements
    updateResponsiveElements() {
        const isMobile = window.innerWidth <= 768;
        
        // Update floating WhatsApp text visibility
        const floatingText = this.elements.floatingWhatsapp.querySelector('.floating-text');
        if (floatingText) {
            floatingText.style.display = isMobile ? 'none' : 'block';
        }
        
        // Update parallax effects for mobile
        if (isMobile) {
            document.querySelectorAll('[data-speed]').forEach(el => {
                el.style.transform = 'none';
            });
        }
    },
    
    // Initialize Performance Optimizations
    initPerformanceOptimizations() {
        // Lazy load images
        this.initLazyLoading();
        
        // Optimize animations for better performance
        this.optimizeAnimations();
        
        // Preload critical resources
        this.preloadResources();
    },
    
    // Initialize Lazy Loading
    initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    },
    
    // Optimize Animations
    optimizeAnimations() {
        // Reduce animations if user prefers reduced motion
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.documentElement.style.setProperty('--transition-normal', '0.1s');
            document.documentElement.style.setProperty('--transition-slow', '0.2s');
        }
        
        // Use GPU acceleration for better performance
        const gpuElements = document.querySelectorAll(
            '.platform-card, .feature-card, .floating-whatsapp, .float-element'
        );
        
        gpuElements.forEach(el => {
            el.style.willChange = 'transform';
        });
    },
    
    // Preload Critical Resources
    preloadResources() {
        // Preload important images
        const criticalImages = [
            // Add any critical image URLs here
        ];
        
        criticalImages.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    },
    
    // Add Selection Effect
    addSelectionEffect(card) {
        // Remove previous selections
        this.elements.platformCards.forEach(c => {
            c.classList.remove('selected');
        });
        
        // Add selection to current card
        card.classList.add('selected');
        
        // Create selection indicator
        const indicator = document.createElement('div');
        indicator.className = 'selection-indicator';
        indicator.innerHTML = '<i class="fas fa-check-circle"></i>';
        
        card.appendChild(indicator);
        
        // Remove indicator after animation
        setTimeout(() => {
            if (indicator.parentNode) {
                indicator.remove();
            }
        }, 2000);
    },
    
    // Play Hover Sound (Optional)
    playHoverSound() {
        // Uncomment to add hover sounds
        // const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10...');
        // audio.volume = 0.1;
        // audio.play().catch(() => {}); // Handle autoplay restrictions
    },
    
    // Close All Modals
    closeAllModals() {
        const modals = document.querySelectorAll('.modal, .popup, .overlay');
        modals.forEach(modal => {
            modal.classList.remove('show', 'active');
        });
    },
    
    // Handle Tab Navigation
    handleTabNavigation(e) {
        const focusableElements = document.querySelectorAll(
            'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
        }
    },
    
    // Handle Window Load
    handleWindowLoad() {
        console.log('✅ Window fully loaded');
    },
    
    // Initialize Scroll Animations
    initScrollAnimations() {
        // Add any additional scroll-triggered animations here
        console.log('📜 Scroll animations initialized');
    },
    
    // Error Handling
    handleError(error, context) {
        console.error(`❌ Error in ${context}:`, error);
        
        // Show user-friendly error notification
        this.showNotification(
            'Oops! Something went wrong',
            'Please try again or contact support.',
            'error'
        );
    },
    
    // Analytics Tracking (Optional)
    track(event, data = {}) {
        // Uncomment to add analytics
        // if (typeof gtag !== 'undefined') {
        //     gtag('event', event, data);
        // }
        
        console.log(`📊 Track: ${event}`, data);
    },
    
    // Cleanup on Page Unload
    cleanup() {
        // Remove event listeners
        window.removeEventListener('scroll', this.handleScroll);
        window.removeEventListener('resize', this.handleResize);
        
        // Clear intervals
        if (this.resizeTimeout) {
            clearTimeout(this.resizeTimeout);
        }
        
        console.log('🧹 Cleanup completed');
    }
};

// CSS Animation Styles (Add to head)
const animationStyles = `
    <style>
        @keyframes rippleEffect {
            to { transform: scale(4); opacity: 0; }
        }
        
        .selection-indicator {
            position: absolute;
            top: 10px;
            right: 10px;
            background: var(--success-gradient);
            color: white;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.9rem;
            animation: selectionPop 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            z-index: 10;
        }
        
        @keyframes selectionPop {
            0% { transform: scale(0) rotate(-180deg); opacity: 0; }
            50% { transform: scale(1.2) rotate(-90deg); opacity: 1; }
            100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        
        .animate-in {
            animation: slideInUp 0.6s ease forwards;
        }
        
        @keyframes slideInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .feature-slide-in {
            animation: featureSlideIn 0.8s ease forwards;
        }
        
        @keyframes featureSlideIn {
            from { opacity: 0; transform: translateX(-30px); }
            to { opacity: 1; transform: translateX(0); }
        }
        
        .lazy {
            opacity: 0;
            transition: opacity 0.3s;
        }
        
        .lazy.loaded {
            opacity: 1;
        }
        
        /* High Performance GPU Acceleration */
        .platform-card,
        .feature-card,
        .floating-whatsapp,
        .float-element {
            will-change: transform;
            backface-visibility: hidden;
        }
        
        /* Mobile Touch Improvements */
        @media (hover: none) {
            .platform-card:hover,
            .feature-card:hover,
            .contact-method:hover {
                transform: none;
            }
            
            .platform-card:active {
                transform: scale(0.98);
                transition: transform 0.1s;
            }
        }
    </style>
`;

// Initialize App when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        // Add animation styles
        document.head.insertAdjacentHTML('beforeend', animationStyles);
        
        // Initialize app
        try {
            PremiumStore.init();
        } catch (error) {
            PremiumStore.handleError(error, 'App Initialization');
        }
    });
} else {
    // DOM is already loaded
    document.head.insertAdjacentHTML('beforeend', animationStyles);
    PremiumStore.init();
}

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden, pause animations
        document.querySelectorAll('.float-element').forEach(el => {
            el.style.animationPlayState = 'paused';
        });
    } else {
        // Page is visible, resume animations
        document.querySelectorAll('.float-element').forEach(el => {
            el.style.animationPlayState = 'running';
        });
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    PremiumStore.cleanup();
});

// Export for module systems (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PremiumStore;
}

// Make available globally
window.PremiumStore = PremiumStore;

console.log('🚀 Premium Store JavaScript loaded successfully!');

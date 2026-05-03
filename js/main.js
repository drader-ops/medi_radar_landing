/* ============================================
   메디레이더 - Main JavaScript
   Scroll Animations, Interactions, Counters
   ============================================ */

'use strict';

// =============================================
// 1. NAVBAR SCROLL BEHAVIOR
// =============================================
(function initNavbar() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    let scrollTimer;

    function handleNavbarScroll() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(handleNavbarScroll, 10);
        handleNavbarScroll();
    }, { passive: true });
})();


// =============================================
// 2. MOBILE MENU
// =============================================
(function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');

    function openMenu() {
        hamburger.classList.add('active');
        mobileMenu.classList.add('active');
        mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
        if (mobileMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    mobileOverlay.addEventListener('click', closeMenu);

    // Close on nav link click
    document.querySelectorAll('.mobile-menu .nav-link').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
})();


// =============================================
// 3. SMOOTH SCROLL FOR ANCHOR LINKS
// =============================================
(function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navbarHeight = 72;
                const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: targetPos,
                    behavior: 'smooth'
                });
            }
        });
    });
})();


// =============================================
// 4. SCROLL ANIMATION (Intersection Observer)
// =============================================
(function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');

    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger delay for grid items
                const siblings = Array.from(entry.target.parentElement.children);
                const siblingIndex = siblings.indexOf(entry.target);
                const delay = Math.min(siblingIndex * 80, 400);

                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, delay);

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    });

    elements.forEach(el => observer.observe(el));
})();


// =============================================
// 5. COUNTER ANIMATION
// =============================================
(function initCounters() {
    const counters = document.querySelectorAll('.count-up');

    if (!counters.length) return;

    function animateCounter(el) {
        const target = parseFloat(el.getAttribute('data-target'));
        const duration = 2000;
        const isDecimal = !Number.isInteger(target);
        const startTime = performance.now();

        function easeOutQuart(t) {
            return 1 - Math.pow(1 - t, 4);
        }

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutQuart(progress);
            const currentValue = easedProgress * target;

            if (isDecimal) {
                el.textContent = currentValue.toFixed(1);
            } else {
                el.textContent = Math.floor(currentValue);
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = isDecimal ? target.toFixed(1) : target;
            }
        }

        requestAnimationFrame(update);
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    counters.forEach(counter => observer.observe(counter));
})();


// =============================================
// 6. PRICING TOGGLE (Monthly / Annual)
// =============================================
(function initPricingToggle() {
    const toggle = document.getElementById('billingToggle');
    if (!toggle) return;

    const monthlyPrices = document.querySelectorAll('.price-monthly');
    const annualPrices = document.querySelectorAll('.price-annual');
    const monthlyLabel = document.getElementById('monthlyLabel');
    const annualLabel = document.getElementById('annualLabel');

    toggle.addEventListener('change', function () {
        if (this.checked) {
            // Show annual prices
            monthlyPrices.forEach(el => el.style.display = 'none');
            annualPrices.forEach(el => el.style.display = 'block');
            if (monthlyLabel) monthlyLabel.style.color = 'var(--gray-400)';
            if (annualLabel) annualLabel.style.color = 'var(--primary)';
        } else {
            // Show monthly prices
            monthlyPrices.forEach(el => el.style.display = 'block');
            annualPrices.forEach(el => el.style.display = 'none');
            if (monthlyLabel) monthlyLabel.style.color = 'var(--primary)';
            if (annualLabel) annualLabel.style.color = 'var(--gray-600)';
        }
    });
})();


// =============================================
// 7. DEMO FORM SUBMISSION
// =============================================
function handleSubmit() {
    const clinicName = document.getElementById('clinicName');
    const clinicType = document.getElementById('clinicType');
    const contactName = document.getElementById('contactName');
    const contactPhone = document.getElementById('contactPhone');

    // Validation
    if (!clinicName.value.trim()) {
        showInputError(clinicName, '병원명을 입력해주세요');
        return;
    }
    if (!clinicType.value) {
        showInputError(clinicType, '병원 유형을 선택해주세요');
        return;
    }
    if (!contactName.value.trim()) {
        showInputError(contactName, '담당자 이름을 입력해주세요');
        return;
    }
    if (!contactPhone.value.trim()) {
        showInputError(contactPhone, '연락처를 입력해주세요');
        return;
    }

    // Phone format validation
    const phoneRegex = /^[0-9\-\+]{9,13}$/;
    const cleanPhone = contactPhone.value.replace(/[\s-]/g, '');
    if (!phoneRegex.test(cleanPhone)) {
        showInputError(contactPhone, '올바른 연락처를 입력해주세요');
        return;
    }

    // Submit animation
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 신청 중...';

    // Simulate API call
    setTimeout(() => {
        const demoForm = document.querySelector('.demo-form');
        const successMessage = document.getElementById('successMessage');

        if (demoForm && successMessage) {
            demoForm.style.opacity = '0';
            demoForm.style.transform = 'scale(0.95)';
            demoForm.style.transition = 'all 0.4s ease';

            setTimeout(() => {
                demoForm.style.display = 'none';
                successMessage.style.display = 'block';
                successMessage.style.opacity = '0';
                successMessage.style.transform = 'scale(0.9)';
                successMessage.style.transition = 'all 0.4s ease';

                requestAnimationFrame(() => {
                    successMessage.style.opacity = '1';
                    successMessage.style.transform = 'scale(1)';
                });
            }, 400);
        }
    }, 1500);
}

function showInputError(inputEl, message) {
    inputEl.style.borderColor = 'rgba(244,63,94,0.6)';
    inputEl.style.background = 'rgba(244,63,94,0.1)';

    // Create/update error message
    let errorEl = inputEl.parentElement.querySelector('.input-error');
    if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'input-error';
        errorEl.style.cssText = 'color:#FDA4AF;font-size:12px;margin-top:4px;display:block';
        inputEl.parentElement.appendChild(errorEl);
    }
    errorEl.textContent = message;

    inputEl.focus();

    setTimeout(() => {
        inputEl.style.borderColor = '';
        inputEl.style.background = '';
        if (errorEl) errorEl.remove();
    }, 3000);
}


// =============================================
// 8. ACTIVE NAV LINK ON SCROLL
// =============================================
(function initActiveNavLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        const scrollPos = window.pageYOffset + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
})();


// =============================================
// 9. HERO PARALLAX (subtle)
// =============================================
(function initParallax() {
    const heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;

    // Only on desktop
    if (window.innerWidth < 768) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
    }, { passive: true });
})();


// =============================================
// 10. DASHBOARD MOCKUP INTERACTIONS
// =============================================
(function initDashboardInteractions() {
    const chatItems = document.querySelectorAll('.chat-item');

    chatItems.forEach(item => {
        item.addEventListener('click', function () {
            chatItems.forEach(ci => ci.classList.remove('chat-active'));
            this.classList.add('chat-active');
        });
    });

    // AI action buttons
    const aiSendBtn = document.querySelector('.ai-action-send');
    if (aiSendBtn) {
        aiSendBtn.addEventListener('click', function () {
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> 전송됨';
            this.style.background = 'var(--green)';

            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
            }, 2000);
        });
    }
})();


// =============================================
// 11. FEATURE BAR ANIMATIONS
// =============================================
(function initFeatureBars() {
    const barFills = document.querySelectorAll('.bar-fill');
    const scoreBars = document.querySelectorAll('.score-bar');
    const metricBarFills = document.querySelectorAll('.metric-bar-fill');

    function animateBars(elements) {
        elements.forEach(el => {
            const targetWidth = el.style.width;
            el.style.width = '0%';

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.style.transition = 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
                            entry.target.style.width = targetWidth;
                        }, 200);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });

            observer.observe(el);
        });
    }

    animateBars(barFills);
    animateBars(scoreBars);
    animateBars(metricBarFills);
})();


// =============================================
// 12. MINI CHART ANIMATION
// =============================================
(function initMiniChart() {
    const miniBars = document.querySelectorAll('.mini-bar');

    miniBars.forEach(bar => {
        const targetHeight = bar.style.height;
        bar.style.height = '0%';

        setTimeout(() => {
            bar.style.transition = 'height 1s cubic-bezier(0.4, 0, 0.2, 1)';
            bar.style.height = targetHeight;
        }, 800);
    });
})();


// =============================================
// 13. TYPING EFFECT FOR CHAT DEMO
// =============================================
(function initTypingEffect() {
    const aiMsgEl = document.querySelector('.dash-ai-panel .ai-msg');
    if (!aiMsgEl) return;

    const originalHTML = aiMsgEl.innerHTML;
    const tempEl = document.createElement('div');
    tempEl.innerHTML = originalHTML;
    const text = tempEl.textContent;

    // Only run once when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                observer.disconnect();
            }
        });
    }, { threshold: 0.5 });

    observer.observe(aiMsgEl);
})();


// =============================================
// 14. FLOATING BADGE ANIMATION ENHANCEMENT
// =============================================
(function initFloatingBadges() {
    const badges = document.querySelectorAll('.float-badge');

    badges.forEach((badge, i) => {
        badge.style.animationDelay = `${i * 0.5}s`;
    });
})();


// =============================================
// 15. SCROLL PROGRESS INDICATOR
// =============================================
(function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #2563EB, #6366F1);
        z-index: 9999;
        transition: width 0.1s linear;
        pointer-events: none;
        border-radius: 0 2px 2px 0;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${Math.min(progress, 100)}%`;
    }, { passive: true });
})();


// =============================================
// 16. REVEAL ON HOVER - FEATURE CARDS
// =============================================
(function initCardHoverEffects() {
    const featureCards = document.querySelectorAll('.feature-card');

    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            this.style.setProperty('--mouse-x', `${x}px`);
            this.style.setProperty('--mouse-y', `${y}px`);
        });
    });
})();


// =============================================
// 17. TICKER PAUSE ON HOVER
// =============================================
(function initTickerControl() {
    const tickerContent = document.querySelector('.ticker-content');
    if (!tickerContent) return;

    tickerContent.addEventListener('mouseenter', () => {
        tickerContent.style.animationPlayState = 'paused';
    });

    tickerContent.addEventListener('mouseleave', () => {
        tickerContent.style.animationPlayState = 'running';
    });
})();


// =============================================
// 18. INIT
// =============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('✦ 메디레이더 랜딩페이지 초기화 완료');

    // Add nav-link active style
    const style = document.createElement('style');
    style.textContent = `
        .nav-link.active {
            color: var(--primary) !important;
            background: var(--primary-50) !important;
        }
    `;
    document.head.appendChild(style);

    // Performance: Lazy load images if any
    if ('IntersectionObserver' in window) {
        document.querySelectorAll('img[data-src]').forEach(img => {
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.src = entry.target.dataset.src;
                        observer.unobserve(entry.target);
                    }
                });
            });
            observer.observe(img);
        });
    }
});

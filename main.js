/**
 * Nihal Shah - Corporate Executive Portfolio Interactive Engine
 * Handles navigation, impact counter animations, 3D card tilt,
 * filter tabs, clipboard copying, toast alerts, scroll progress,
 * and high-performance scroll transitions on desktop and mobile.
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initNavigation();
    initScrollReveal();
    initTimelineScrollTracker();
    initCompetencyBars();
    initCounters();
    init3DTilt();
    initProjectFilters();
    initClipboardAndForm();
    initBackToTop();
    initScrollParallax();
});

/**
 * 0. Top Scroll Progress Indicator Bar
 */
function initScrollProgress() {
    let progressBar = document.getElementById('scroll-progress-bar');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.id = 'scroll-progress-bar';
        progressBar.className = 'scroll-progress-bar';
        document.body.prepend(progressBar);
    }

    let ticking = false;
    const updateProgress = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(Math.max((scrollTop / docHeight) * 100, 0), 100) : 0;
        progressBar.style.width = `${progress}%`;
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateProgress);
            ticking = true;
        }
    }, { passive: true });

    updateProgress();
}

/**
 * 1. Sticky Navigation & Scroll Spy
 */
function initNavigation() {
    const header = document.querySelector('.header');
    const toggleBtn = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 30) {
                    header?.classList.add('scrolled');
                } else {
                    header?.classList.remove('scrolled');
                }

                let activeId = '';
                const scrollPos = window.scrollY + 200;

                sections.forEach(sec => {
                    const top = sec.offsetTop;
                    const height = sec.offsetHeight;
                    if (scrollPos >= top && scrollPos < top + height) {
                        activeId = sec.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    if (toggleBtn && navMenu) {
        toggleBtn.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            toggleBtn.classList.toggle('open', isOpen);
            document.body.classList.toggle('no-scroll', isOpen);
        });

        const allNavLinks = navMenu.querySelectorAll('a');
        allNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                toggleBtn.classList.remove('open');
                document.body.classList.remove('no-scroll');
            });
        });
    }
}

/**
 * 2. High-Performance Fluid Scroll Reveal System (Desktop & Mobile)
 */
function initScrollReveal() {
    const isMobile = window.innerWidth <= 768;

    // 1. Auto-apply reveal classes and staggered delays to grid children
    const staggerConfigs = [
        { selector: '.metrics-grid', delay: isMobile ? 60 : 90 },
        { selector: '.projects-grid', delay: isMobile ? 70 : 110 },
        { selector: '.skills-masonry-grid', delay: isMobile ? 60 : 100 },
        { selector: '.edu-certs-grid', delay: isMobile ? 70 : 120 },
        { selector: '.workstream-structured-grid', delay: isMobile ? 50 : 80 }
    ];

    staggerConfigs.forEach(({ selector, delay }) => {
        const container = document.querySelector(selector);
        if (!container) return;
        Array.from(container.children).forEach((child, idx) => {
            child.classList.add('reveal-on-scroll');
            if (!child.style.transitionDelay) {
                child.style.transitionDelay = `${idx * delay}ms`;
            }
        });
    });

    // 2. Query all elements to reveal
    const reveals = document.querySelectorAll(
        '.reveal-on-scroll, .reveal-fade-up, .reveal-fade-left, .reveal-fade-right, .reveal-scale, ' +
        '.section-header, .timeline-row, .about-card-corporate, .competency-box-corporate, ' +
        '.project-card-corporate, .skill-category-box, .edu-cert-box, .contact-channels-panel, .contact-form-panel'
    );

    if (reveals.length === 0) return;

    // Mobile check: lower threshold & tighter rootMargin so triggers happen immediately
    const threshold = isMobile ? 0.05 : 0.12;
    const rootMargin = isMobile ? '0px 0px -15px 0px' : '0px 0px -40px 0px';

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                el.classList.add('revealed');
                // Clean up will-change after transition finishes
                setTimeout(() => {
                    el.style.willChange = 'auto';
                }, 900);
                obs.unobserve(el);
            }
        });
    }, {
        threshold: threshold,
        rootMargin: rootMargin
    });

    reveals.forEach(el => {
        // Immediate check: if already in initial viewport, reveal immediately
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add('revealed');
        } else {
            observer.observe(el);
        }
    });
}

/**
 * 3. Timeline Scroll Illumination & Milestone Glow Tracker
 */
function initTimelineScrollTracker() {
    const timelineRows = document.querySelectorAll('.timeline-row');
    if (timelineRows.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('timeline-active');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -10% 0px'
    });

    timelineRows.forEach(row => observer.observe(row));
}

/**
 * 4. Animated Competency Progress Bars (Trigger on Scroll)
 */
function initCompetencyBars() {
    const bars = document.querySelectorAll('.comp-bar-fill');
    if (bars.length === 0) return;

    bars.forEach(bar => {
        const rawWidth = bar.style.width || bar.getAttribute('data-width') || '90%';
        bar.style.setProperty('--target-width', rawWidth);
        bar.setAttribute('data-target-width', rawWidth);
        bar.style.width = '0%';
    });

    const compBox = document.querySelector('.competency-box-corporate');
    if (!compBox) return;

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                bars.forEach((bar, idx) => {
                    const targetWidth = bar.getAttribute('data-target-width');
                    setTimeout(() => {
                        bar.style.width = targetWidth;
                    }, 120 + (idx * 110));
                });
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    observer.observe(compBox);
}

/**
 * 5. Animated Impact Counters
 */
function initCounters() {
    const counters = document.querySelectorAll('.counter-number');
    if (counters.length === 0) return;

    let hasAnimated = false;

    function runAnimation() {
        if (hasAnimated) return;
        hasAnimated = true;

        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
            const suffix = counter.getAttribute('data-suffix') || '';
            const duration = 1600;
            const start = performance.now();

            function update(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(easeOut * target);

                counter.textContent = current + suffix;

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target + suffix;
                }
            }

            requestAnimationFrame(update);
        });
    }

    const triggerSection = document.querySelector('.metrics-section') || document.querySelector('.metrics-grid');
    const isMobile = window.innerWidth <= 768;
    if (triggerSection && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runAnimation();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: isMobile ? 0.05 : 0.15 });

        observer.observe(triggerSection);
    } else {
        setTimeout(runAnimation, 600);
    }
}

/**
 * 6. 3D Card Perspective Tilt
 */
function init3DTilt() {
    const cards = document.querySelectorAll('.project-card-corporate, .exp-corporate-card, .metric-card, .headshot-card, .skill-category-box, .about-card-corporate, .competency-box-corporate, .edu-cert-box, .contact-channels-panel, .contact-form-panel');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            if (window.innerWidth < 992) return;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotX = ((y - centerY) / centerY) * -2.5;
            const rotY = ((x - centerX) / centerX) * 2.5;

            card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.removeProperty('--mouse-x');
            card.style.removeProperty('--mouse-y');
        });
    });
}

/**
 * 7. Project Filter Tabs
 */
function initProjectFilters() {
    const chips = document.querySelectorAll('.filter-tab-btn');
    const projects = document.querySelectorAll('.project-card-corporate');

    if (chips.length === 0) return;

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            const filter = chip.getAttribute('data-filter');

            projects.forEach(project => {
                const category = project.getAttribute('data-category') || '';
                if (filter === 'all' || category.includes(filter)) {
                    project.style.display = 'flex';
                    setTimeout(() => {
                        project.style.opacity = '1';
                        project.style.transform = 'scale(1)';
                    }, 20);
                } else {
                    project.style.opacity = '0';
                    project.style.transform = 'scale(0.96)';
                    setTimeout(() => {
                        project.style.display = 'none';
                    }, 250);
                }
            });
        });
    });
}

/**
 * 8. Copy to Clipboard & Contact Form
 */
function initClipboardAndForm() {
    const copyBtns = document.querySelectorAll('[data-copy-text]');

    copyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const text = btn.getAttribute('data-copy-text');
            const label = btn.getAttribute('data-copy-label') || 'Copied';

            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(text).then(() => {
                    showToast(`✓ ${label} copied: ${text}`, 'success');
                }).catch(() => {
                    fallbackCopy(text, label);
                });
            } else {
                fallbackCopy(text, label);
            }
        });
    });

    function fallbackCopy(text, label) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand('copy');
            showToast(`✓ ${label} copied: ${text}`, 'success');
        } catch (err) {
            showToast(`Text: ${text}`, 'info');
        }
        document.body.removeChild(ta);
    }

    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('form-name')?.value || '';
            const email = document.getElementById('form-email')?.value || '';
            const subject = document.getElementById('form-subject')?.value || 'Inquiry';
            const message = document.getElementById('form-message')?.value || '';

            if (!name || !email || !message) {
                showToast('Please fill out all fields.', 'error');
                return;
            }

            const mailto = `mailto:nihalshah651@gmail.com?subject=${encodeURIComponent(subject + ' - ' + name)}&body=${encodeURIComponent("Sender Name: " + name + "\nSender Email: " + email + "\n\nMessage:\n" + message)}`;
            window.location.href = mailto;
            showToast('Opening email client...', 'success');
            form.reset();
        });
    }
}

/**
 * 9. Toast Alerts
 */
function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast-message toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

/**
 * 10. Back To Top with Smooth Scroll & Pop
 */
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 350) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/**
 * 11. Subtle Scroll Parallax Depth
 */
function initScrollParallax() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 768) return; // Keep mobile lightweight and ultra-performant

    const heroPattern = document.querySelector('.hero-grid-pattern');
    const heroCanvas = document.getElementById('particles-canvas');

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.scrollY;
                if (scrolled < 900) {
                    if (heroPattern) heroPattern.style.transform = `translateY(${scrolled * 0.14}px)`;
                    if (heroCanvas) heroCanvas.style.transform = `translateY(${scrolled * 0.09}px)`;
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

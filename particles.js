/**
 * Subtle Corporate Particle Engine
 * Creates small, elegant interactive particles with mouse hover repulsion
 * and faint silver constellation lines that enhance the hero without distracting.
 */

(function () {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;
    let width, height;

    const mouse = {
        x: null,
        y: null,
        radius: 120
    };

    function initCanvas() {
        resize();
        createParticles();
    }

    function resize() {
        const parent = canvas.parentElement;
        width = canvas.width = parent.clientWidth || window.innerWidth;
        height = canvas.height = parent.clientHeight || window.innerHeight;
    }

    function createParticles() {
        particles = [];
        // Calculate density: approx 1 particle per 15000px²
        const count = Math.floor((width * height) / 14000);
        const actualCount = Math.min(Math.max(count, 40), 90);

        for (let i = 0; i < actualCount; i++) {
            const rand = Math.random();
            let pColor = 'rgba(56, 189, 248, '; // Electric Cyan
            if (rand > 0.65) {
                pColor = 'rgba(96, 165, 250, '; // Vibrant Azure
            } else if (rand > 0.4) {
                pColor = 'rgba(99, 102, 241, '; // Royal Indigo
            } else if (rand > 0.25) {
                pColor = 'rgba(52, 211, 153, '; // Emerald highlight
            }

            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                baseX: 0,
                baseY: 0,
                vx: (Math.random() - 0.5) * 0.6,
                vy: (Math.random() - 0.5) * 0.6,
                radius: Math.random() * 1.8 + 1.4, // Small, subtle particles (1.4px - 3.2px)
                color: pColor,
                alpha: Math.random() * 0.45 + 0.35
            });
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];

            // Natural ambient floating movement
            p.x += p.vx;
            p.y += p.vy;

            // Bounce off boundaries
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            // Mouse hover interaction: gentle repulsion
            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - p.x;
                const dy = mouse.y - p.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    const directionX = (dx / distance) * force * 4.5;
                    const directionY = (dy / distance) * force * 4.5;

                    p.x -= directionX;
                    p.y -= directionY;
                }
            }

            // Draw small luminous particle
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color + p.alpha + ')';
            ctx.shadowBlur = 8;
            ctx.shadowColor = p.color + '0.6)';
            ctx.fill();
            ctx.shadowBlur = 0;

            // Connect nearby particles with subtle faint luminous lines
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 115) {
                    const lineAlpha = (1 - dist / 115) * 0.22;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        animationFrameId = requestAnimationFrame(animate);
    }

    // Event Listeners
    window.addEventListener('resize', () => {
        resize();
        createParticles();
    });

    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        }, { passive: true });

        heroSection.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        // Touch support for mobile
        heroSection.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                const rect = canvas.getBoundingClientRect();
                mouse.x = e.touches[0].clientX - rect.left;
                mouse.y = e.touches[0].clientY - rect.top;
            }
        }, { passive: true });

        heroSection.addEventListener('touchend', () => {
            mouse.x = null;
            mouse.y = null;
        });
    }

    // Initialize
    initCanvas();
    animate();
})();

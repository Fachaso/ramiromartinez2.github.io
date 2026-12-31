document.addEventListener('DOMContentLoaded', () => {
    /* ----------------------------------------------------------------------
       1. Theme Toggle (Warm Light / Velvet Dark) with localStorage
    ---------------------------------------------------------------------- */
    const htmlEl = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');

    const savedTheme = localStorage.getItem('laia-portfolio-theme');
    if (savedTheme) {
        htmlEl.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }

    themeToggle.addEventListener('click', () => {
        const current = htmlEl.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        htmlEl.setAttribute('data-theme', next);
        localStorage.setItem('laia-portfolio-theme', next);
        updateThemeIcon(next);
    });

    function updateThemeIcon(theme) {
        themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    /* ----------------------------------------------------------------------
       2. Profile Image Graceful Fallback
    ---------------------------------------------------------------------- */
    const profileImg = document.getElementById('profileImg');
    if (profileImg) {
        const showFallback = () => profileImg.parentElement.classList.add('show-fallback');
        profileImg.addEventListener('error', showFallback);
        if (profileImg.complete && profileImg.naturalWidth === 0) {
            showFallback();
        }
    }

    /* ----------------------------------------------------------------------
       3. Live Buenos Aires Clock
    ---------------------------------------------------------------------- */
    const clockSpan = document.querySelector('#baClock span');
    function updateClock() {
        if (!clockSpan) return;
        try {
            const now = new Date();
            const formatted = new Intl.DateTimeFormat('es-AR', {
                timeZone: 'America/Argentina/Buenos_Aires',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            }).format(now);
            clockSpan.textContent = formatted;
        } catch {
            clockSpan.textContent = '';
        }
    }
    updateClock();
    setInterval(updateClock, 30000);

    /* ----------------------------------------------------------------------
       4. Mobile Menu & Navbar Scroll + Active Section + Progress Bar
    ---------------------------------------------------------------------- */
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');
    const scrollProgress = document.getElementById('scrollProgress');
    const sections = document.querySelectorAll('section[id]');

    hamburger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        hamburger.classList.toggle('open', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            hamburger.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        navbar.classList.toggle('scrolled', scrollY > 30);

        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
        scrollProgress.style.width = `${progress}%`;

        let currentId = 'home';
        sections.forEach(sec => {
            if (scrollY >= sec.offsetTop - 180) {
                currentId = sec.id;
            }
        });

        links.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
    }, { passive: true });

    /* ----------------------------------------------------------------------
       5. Interactive Skills Filter
    ---------------------------------------------------------------------- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach(b => {
                b.classList.toggle('active', b === btn);
                b.setAttribute('aria-selected', String(b === btn));
            });

            skillCards.forEach(card => {
                const match = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('is-hidden', !match);
            });
        });
    });

    /* ----------------------------------------------------------------------
       6. Smooth Scroll Reveal (IntersectionObserver)
    ---------------------------------------------------------------------- */
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        reveals.forEach(el => observer.observe(el));
    } else {
        reveals.forEach(el => el.classList.add('is-visible'));
    }

    /* ----------------------------------------------------------------------
       7. Subtle Custom Cursor (Desktop Pointer only)
    ---------------------------------------------------------------------- */
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorHalo = document.querySelector('.cursor-halo');

    if (isFinePointer && cursorDot && cursorHalo) {
        let mouseX = 0, mouseY = 0;
        let haloX = 0, haloY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.opacity = '1';
            cursorHalo.style.opacity = '1';
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        });

        function animateHalo() {
            haloX += (mouseX - haloX) * 0.16;
            haloY += (mouseY - haloY) * 0.16;
            cursorHalo.style.left = `${haloX}px`;
            cursorHalo.style.top = `${haloY}px`;
            requestAnimationFrame(animateHalo);
        }
        animateHalo();

        document.querySelectorAll('a, button, input, textarea').forEach(el => {
            el.addEventListener('mouseenter', () => cursorHalo.classList.add('is-hovering'));
            el.addEventListener('mouseleave', () => cursorHalo.classList.remove('is-hovering'));
        });
    }

    /* ----------------------------------------------------------------------
       8. Charming Detail: Interactive Starlight Constellation + Click Sparkles
    ---------------------------------------------------------------------- */
    const canvas = document.getElementById('ambientCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const pointer = { x: -999, y: -999 };
        const nodes = [];
        const sparkles = [];
        const nodeCount = Math.min(42, Math.floor(width / 32));

        const palette = () => {
            const dark = htmlEl.getAttribute('data-theme') === 'dark';
            return dark
                ? ['rgba(240,126,163,0.45)', 'rgba(165,148,249,0.45)', 'rgba(244,184,134,0.45)']
                : ['rgba(200,90,124,0.32)', 'rgba(107,92,231,0.28)', 'rgba(229,152,114,0.32)'];
        };

        for (let i = 0; i < nodeCount; i++) {
            nodes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                r: Math.random() * 2.2 + 1.1,
                colorIndex: i % 3
            });
        }

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        window.addEventListener('mousemove', (e) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
        });

        // Delicate sparkle bloom on click
        window.addEventListener('click', (e) => {
            const colors = palette();
            for (let i = 0; i < 8; i++) {
                const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.3;
                const speed = Math.random() * 1.6 + 0.7;
                sparkles.push({
                    x: e.clientX,
                    y: e.clientY,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    size: Math.random() * 3 + 1.5,
                    alpha: 1,
                    color: colors[i % colors.length]
                });
            }
        });

        function drawSparkleStar(x, y, size, color, alpha) {
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(x, y - size * 2);
            ctx.quadraticCurveTo(x, y, x + size * 2, y);
            ctx.quadraticCurveTo(x, y, x, y + size * 2);
            ctx.quadraticCurveTo(x, y, x - size * 2, y);
            ctx.quadraticCurveTo(x, y, x, y - size * 2);
            ctx.fill();
            ctx.restore();
        }

        function render() {
            ctx.clearRect(0, 0, width, height);
            const colors = palette();

            // Update & draw ambient nodes
            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                n.x += n.vx;
                n.y += n.vy;

                if (n.x < 0 || n.x > width) n.vx *= -1;
                if (n.y < 0 || n.y > height) n.vy *= -1;

                // Softly connect close nodes (data-constellation vibe)
                for (let j = i + 1; j < nodes.length; j++) {
                    const m = nodes[j];
                    const dist = Math.hypot(n.x - m.x, n.y - m.y);
                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.strokeStyle = colors[n.colorIndex];
                        ctx.globalAlpha = (1 - dist / 130) * 0.22;
                        ctx.lineWidth = 0.8;
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(m.x, m.y);
                        ctx.stroke();
                    }
                }

                // Softly connect to pointer
                const pDist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
                if (pDist < 140) {
                    ctx.beginPath();
                    ctx.strokeStyle = colors[0];
                    ctx.globalAlpha = (1 - pDist / 140) * 0.35;
                    ctx.lineWidth = 1;
                    ctx.moveTo(n.x, n.y);
                    ctx.lineTo(pointer.x, pointer.y);
                    ctx.stroke();
                }

                ctx.globalAlpha = 0.7;
                ctx.fillStyle = colors[n.colorIndex];
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                ctx.fill();
            }

            // Update & draw click sparkles
            for (let i = sparkles.length - 1; i >= 0; i--) {
                const s = sparkles[i];
                s.x += s.vx;
                s.y += s.vy;
                s.vx *= 0.96;
                s.vy *= 0.96;
                s.alpha -= 0.025;
                if (s.alpha <= 0) {
                    sparkles.splice(i, 1);
                } else {
                    drawSparkleStar(s.x, s.y, s.size, s.color, s.alpha);
                }
            }

            ctx.globalAlpha = 1;
            requestAnimationFrame(render);
        }

        render();
    }

    /* ----------------------------------------------------------------------
       9. Contact Form Validation & Friendly Toast Feedback
    ---------------------------------------------------------------------- */
    const contactForm = document.getElementById('contactForm');
    const toast = document.getElementById('toast');
    let toastTimer;

    function showToast(msg) {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 4000);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = contactForm.name.value.trim();
            const email = contactForm.email.value.trim();
            const message = contactForm.message.value.trim();

            if (!name || !email || !message) {
                showToast('Por favor, completá todos los campos.');
                return;
            }

            showToast(`¡Gracias por escribirme, ${name}! Te respondo pronto ✦`);
            contactForm.reset();
        });
    }
});

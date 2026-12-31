document.addEventListener('DOMContentLoaded', () => {
    const htmlEl = document.documentElement;

    /* ----------------------------------------------------------------------
       1. Theme Toggle (Dark PCB Slate / Light Blueprint)
    ---------------------------------------------------------------------- */
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const savedTheme = localStorage.getItem('ramiro-portfolio-theme');

    if (savedTheme) {
        htmlEl.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }

    themeToggle.addEventListener('click', () => {
        const current = htmlEl.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        htmlEl.setAttribute('data-theme', next);
        localStorage.setItem('ramiro-portfolio-theme', next);
        updateThemeIcon(next);
    });

    function updateThemeIcon(theme) {
        themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    /* ----------------------------------------------------------------------
       2. Optional Profile Image Fallback -> "RM" Monogram
    ---------------------------------------------------------------------- */
    const profileImg = document.getElementById('profileImg');
    const avatarFrame = document.getElementById('avatarFrame');
    if (profileImg && avatarFrame) {
        const fallback = () => avatarFrame.classList.add('show-fallback');
        profileImg.addEventListener('error', fallback);
        if (profileImg.complete && profileImg.naturalWidth === 0) {
            fallback();
        }
    }

    /* ----------------------------------------------------------------------
       3. Live Buenos Aires Clock
    ---------------------------------------------------------------------- */
    const clockSpan = document.querySelector('#baClock span');
    function updateClock() {
        if (!clockSpan) return;
        try {
            clockSpan.textContent = new Intl.DateTimeFormat('es-AR', {
                timeZone: 'America/Argentina/Buenos_Aires',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            }).format(new Date());
        } catch {
            clockSpan.textContent = '';
        }
    }
    updateClock();
    setInterval(updateClock, 30000);

    /* ----------------------------------------------------------------------
       4. Navbar, Mobile Menu, Progress Bar & Active Section
    ---------------------------------------------------------------------- */
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');
    const scrollProgress = document.getElementById('scrollProgress');
    const sections = document.querySelectorAll('section[id]');

    hamburger.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        hamburger.classList.toggle('open', open);
        hamburger.setAttribute('aria-expanded', String(open));
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            hamburger.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        navbar.classList.toggle('scrolled', y > 30);

        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        scrollProgress.style.width = maxScroll > 0 ? `${(y / maxScroll) * 100}%` : '0%';

        let current = 'inicio';
        sections.forEach(sec => {
            if (y >= sec.offsetTop - 180) current = sec.id;
        });
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${current}`));
    }, { passive: true });

    /* ----------------------------------------------------------------------
       5. Interactive Skills Filter
    ---------------------------------------------------------------------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterBtns.forEach(b => {
                b.classList.toggle('active', b === btn);
                b.setAttribute('aria-selected', String(b === btn));
            });
            skillCards.forEach(card => {
                const match = filter === 'all' || card.dataset.cat === filter;
                card.classList.toggle('is-hidden', !match);
            });
        });
    });

    /* ----------------------------------------------------------------------
       6. Scroll Reveal
    ---------------------------------------------------------------------- */
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        reveals.forEach(el => io.observe(el));
    } else {
        reveals.forEach(el => el.classList.add('is-visible'));
    }

    /* ----------------------------------------------------------------------
       7. Toast & Copy Email
    ---------------------------------------------------------------------- */
    const toast = document.getElementById('toast');
    let toastTimer;
    function showToast(msg) {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
    }

    const copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText('ramarti2003@gmail.com');
                showToast('Email copiado: ramarti2003@gmail.com');
            } catch {
                showToast('Email: ramarti2003@gmail.com');
            }
        });
    }

    /* ----------------------------------------------------------------------
       8. Contact Form (opens mailto with prefilled message + friendly toast)
    ---------------------------------------------------------------------- */
    const contactForm = document.getElementById('contactForm');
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

            const subject = encodeURIComponent(`Contacto desde Portfolio — ${name}`);
            const body = encodeURIComponent(`Hola Ramiro,\n\nSoy ${name} (${email}).\n\n${message}`);
            window.location.href = `mailto:ramarti2003@gmail.com?subject=${subject}&body=${body}`;
            showToast(`¡Gracias, ${name}! Se abrió tu cliente de correo.`);
            contactForm.reset();
        });
    }

    /* ----------------------------------------------------------------------
       9. Subtle Custom Cursor (Desktop only)
    ---------------------------------------------------------------------- */
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');

    if (isFinePointer && cursorDot && cursorRing) {
        let mx = 0, my = 0, rx = 0, ry = 0;

        window.addEventListener('mousemove', (e) => {
            mx = e.clientX;
            my = e.clientY;
            cursorDot.style.opacity = '1';
            cursorRing.style.opacity = '1';
            cursorDot.style.left = `${mx}px`;
            cursorDot.style.top = `${my}px`;
        });

        function follow() {
            rx += (mx - rx) * 0.16;
            ry += (my - ry) * 0.16;
            cursorRing.style.left = `${rx}px`;
            cursorRing.style.top = `${ry}px`;
            requestAnimationFrame(follow);
        }
        follow();

        document.querySelectorAll('a, button, input, textarea').forEach(el => {
            el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
            el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
        });
    }

    /* ----------------------------------------------------------------------
       10. Signature Detail #1: Interactive PCB Circuit Traces Canvas
    ---------------------------------------------------------------------- */
    const canvas = document.getElementById('circuitCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let w = canvas.width = window.innerWidth;
        let h = canvas.height = window.innerHeight;
        const grid = 48;
        const pulses = [];
        const clickRipples = [];

        function spawnPulse() {
            const horizontal = Math.random() > 0.5;
            const x = Math.floor(Math.random() * (w / grid)) * grid;
            const y = Math.floor(Math.random() * (h / grid)) * grid;
            const dir = Math.random() > 0.5 ? 1 : -1;
            pulses.push({
                x, y,
                vx: horizontal ? dir * 1.4 : 0,
                vy: horizontal ? 0 : dir * 1.4,
                life: 160 + Math.random() * 140,
                trail: [],
                isEmerald: Math.random() > 0.55
            });
        }

        for (let i = 0; i < 12; i++) spawnPulse();

        window.addEventListener('resize', () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        });

        window.addEventListener('click', (e) => {
            clickRipples.push({ x: e.clientX, y: e.clientY, r: 4, alpha: 0.7 });
        });

        function drawCircuit() {
            ctx.clearRect(0, 0, w, h);
            const isDark = htmlEl.getAttribute('data-theme') === 'dark';
            const copper = isDark ? '229, 154, 75' : '196, 114, 34';
            const emerald = isDark ? '52, 211, 153' : '16, 138, 96';

            // Subtle solder pad dots on grid intersections
            ctx.fillStyle = isDark ? 'rgba(226, 232, 240, 0.045)' : 'rgba(15, 23, 42, 0.055)';
            for (let gx = grid; gx < w; gx += grid * 2) {
                for (let gy = grid; gy < h; gy += grid * 2) {
                    ctx.beginPath();
                    ctx.arc(gx, gy, 1.3, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            // Moving PCB signal pulses
            for (let i = pulses.length - 1; i >= 0; i--) {
                const p = pulses[i];
                p.trail.push({ x: p.x, y: p.y });
                if (p.trail.length > 26) p.trail.shift();

                p.x += p.vx;
                p.y += p.vy;
                p.life--;

                // Turn 90 degrees occasionally at grid points
                if (Math.abs(p.x % grid) < 1.5 && Math.abs(p.y % grid) < 1.5 && Math.random() < 0.08) {
                    if (p.vx !== 0) {
                        p.vx = 0;
                        p.vy = (Math.random() > 0.5 ? 1 : -1) * 1.4;
                    } else {
                        p.vy = 0;
                        p.vx = (Math.random() > 0.5 ? 1 : -1) * 1.4;
                    }
                }

                const rgb = p.isEmerald ? emerald : copper;
                ctx.beginPath();
                p.trail.forEach((pt, idx) => {
                    if (idx === 0) ctx.moveTo(pt.x, pt.y);
                    else ctx.lineTo(pt.x, pt.y);
                });
                ctx.strokeStyle = `rgba(${rgb}, ${isDark ? 0.22 : 0.18})`;
                ctx.lineWidth = 1.4;
                ctx.stroke();

                // Head solder node
                ctx.beginPath();
                ctx.arc(p.x, p.y, 2.3, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${rgb}, ${isDark ? 0.55 : 0.42})`;
                ctx.fill();

                if (p.life <= 0 || p.x < -40 || p.x > w + 40 || p.y < -40 || p.y > h + 40) {
                    pulses.splice(i, 1);
                    spawnPulse();
                }
            }

            // Click signal ripples
            for (let i = clickRipples.length - 1; i >= 0; i--) {
                const rip = clickRipples[i];
                rip.r += 1.6;
                rip.alpha -= 0.022;
                if (rip.alpha <= 0) {
                    clickRipples.splice(i, 1);
                } else {
                    ctx.beginPath();
                    ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
                    ctx.strokeStyle = `rgba(${copper}, ${rip.alpha * 0.45})`;
                    ctx.lineWidth = 1.2;
                    ctx.stroke();
                }
            }

            requestAnimationFrame(drawCircuit);
        }

        drawCircuit();
    }

    /* ----------------------------------------------------------------------
       11. Signature Detail #2: Playable Mini BuscaMinas (5x5)
    ---------------------------------------------------------------------- */
    const minesModal = document.getElementById('minesModal');
    const minesBoard = document.getElementById('minesBoard');
    const minesStatus = document.getElementById('minesStatus');
    const openBtns = [document.getElementById('openMinesBtn'), document.getElementById('openMinesBtnCard')];
    const closeMinesBtn = document.getElementById('closeMinesBtn');
    const resetMinesBtn = document.getElementById('resetMinesBtn');

    const SIZE = 5;
    const MINES = 4;
    let board = [];
    let gameOver = false;

    function initMines() {
        gameOver = false;
        board = Array.from({ length: SIZE }, () =>
            Array.from({ length: SIZE }, () => ({ mine: false, revealed: false, flagged: false, adj: 0 }))
        );

        let placed = 0;
        while (placed < MINES) {
            const r = Math.floor(Math.random() * SIZE);
            const c = Math.floor(Math.random() * SIZE);
            if (!board[r][c].mine) {
                board[r][c].mine = true;
                placed++;
            }
        }

        for (let r = 0; r < SIZE; r++) {
            for (let c = 0; c < SIZE; c++) {
                if (board[r][c].mine) continue;
                let count = 0;
                for (let dr = -1; dr <= 1; dr++) {
                    for (let dc = -1; dc <= 1; dc++) {
                        const nr = r + dr, nc = c + dc;
                        if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr][nc].mine) count++;
                    }
                }
                board[r][c].adj = count;
            }
        }

        minesStatus.textContent = 'Hacé clic en una celda para empezar. (Clic derecho = bandera 🚩)';
        renderMines();
    }

    function revealCell(r, c) {
        if (gameOver || r < 0 || r >= SIZE || c < 0 || c >= SIZE) return;
        const cell = board[r][c];
        if (cell.revealed || cell.flagged) return;

        cell.revealed = true;
        if (cell.mine) {
            gameOver = true;
            board.forEach(row => row.forEach(item => { if (item.mine) item.revealed = true; }));
            minesStatus.textContent = '💥 ¡Boom! Tocaste una mina. Probá de nuevo.';
            renderMines();
            return;
        }

        if (cell.adj === 0) {
            for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                    if (dr !== 0 || dc !== 0) revealCell(r + dr, c + dc);
                }
            }
        }

        checkWin();
        renderMines();
    }

    function checkWin() {
        let safeRemaining = 0;
        board.forEach(row => row.forEach(cell => {
            if (!cell.mine && !cell.revealed) safeRemaining++;
        }));
        if (safeRemaining === 0) {
            gameOver = true;
            minesStatus.textContent = '🏆 ¡Ganaste! Despejaste todo el tablero.';
        }
    }

    function renderMines() {
        minesBoard.innerHTML = '';
        for (let r = 0; r < SIZE; r++) {
            for (let c = 0; c < SIZE; c++) {
                const cell = board[r][c];
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'mine-cell';
                if (cell.revealed) {
                    btn.classList.add('revealed');
                    if (cell.mine) {
                        btn.classList.add('mine');
                        btn.textContent = '💣';
                    } else if (cell.adj > 0) {
                        btn.textContent = String(cell.adj);
                    }
                } else if (cell.flagged) {
                    btn.classList.add('flagged');
                    btn.textContent = '🚩';
                }

                btn.addEventListener('click', () => revealCell(r, c));
                btn.addEventListener('contextmenu', (e) => {
                    e.preventDefault();
                    if (gameOver || cell.revealed) return;
                    cell.flagged = !cell.flagged;
                    renderMines();
                });
                minesBoard.appendChild(btn);
            }
        }
    }

    openBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => {
                initMines();
                minesModal.classList.add('open');
                minesModal.setAttribute('aria-hidden', 'false');
            });
        }
    });

    if (closeMinesBtn) {
        closeMinesBtn.addEventListener('click', () => {
            minesModal.classList.remove('open');
            minesModal.setAttribute('aria-hidden', 'true');
        });
    }

    if (minesModal) {
        minesModal.addEventListener('click', (e) => {
            if (e.target === minesModal) {
                minesModal.classList.remove('open');
                minesModal.setAttribute('aria-hidden', 'true');
            }
        });
    }

    if (resetMinesBtn) resetMinesBtn.addEventListener('click', initMines);
});

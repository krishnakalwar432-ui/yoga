// =====================================
// FitSyn Yoga AI - Main JavaScript
// =====================================

// Particle Animation System
class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 50;
        this.mouseX = 0;
        this.mouseY = 0;
        
        this.init();
        this.animate();
        this.setupEventListeners();
    }
    
    init() {
        this.resize();
        this.createParticles();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 3 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.2,
                hue: Math.random() * 60 + 240 // Purple to cyan range
            });
        }
    }
    
    drawParticle(particle) {
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        this.ctx.fillStyle = `hsla(${particle.hue}, 70%, 60%, ${particle.opacity})`;
        this.ctx.fill();
        
        // Glow effect
        this.ctx.shadowBlur = 15;
        this.ctx.shadowColor = `hsla(${particle.hue}, 70%, 60%, 0.5)`;
    }
    
    connectParticles() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(139, 92, 246, ${0.1 * (1 - distance / 150)})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }
    
    updateParticles() {
        this.particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Wrap around screen
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
            
            // Mouse interaction
            const dx = this.mouseX - particle.x;
            const dy = this.mouseY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                particle.x -= dx * 0.02;
                particle.y -= dy * 0.02;
            }
        });
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.shadowBlur = 0; // Reset shadow
        
        this.connectParticles();
        this.particles.forEach(particle => this.drawParticle(particle));
        this.updateParticles();
        
        requestAnimationFrame(() => this.animate());
    }
    
    setupEventListeners() {
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });
        
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
    }
}

// Smooth scroll for navigation links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Navbar scroll effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Intersection Observer for animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.glass-card, .feature-card').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// Confetti celebration effect
function createConfetti() {
    const colors = ['#8b5cf6', '#06b6d4', '#ec4899', '#10b981', '#f59e0b'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}vw;
            top: 100vh;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            pointer-events: none;
            z-index: 9999;
            animation: confetti ${2 + Math.random() * 2}s ease-out forwards;
        `;
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 4000);
    }
}

// Sound effects toggle (stores preference)
const SoundManager = {
    enabled: localStorage.getItem('soundEnabled') !== 'false',
    
    toggle() {
        this.enabled = !this.enabled;
        localStorage.setItem('soundEnabled', this.enabled);
        return this.enabled;
    },
    
    play(type) {
        if (!this.enabled) return;
        
        // Create audio context for sound effects
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        switch(type) {
            case 'success':
                oscillator.frequency.value = 523.25; // C5
                oscillator.type = 'sine';
                gainNode.gain.value = 0.1;
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
            case 'complete':
                oscillator.frequency.value = 659.25; // E5
                oscillator.type = 'sine';
                gainNode.gain.value = 0.1;
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.3);
                break;
            case 'error':
                oscillator.frequency.value = 200;
                oscillator.type = 'sawtooth';
                gainNode.gain.value = 0.05;
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.1);
                break;
        }
    }
};

// Session statistics tracker
const SessionStats = {
    data: {
        posesCompleted: 0,
        totalTime: 0,
        accuracy: 100,
        sessionsToday: 0,
        lastSession: null
    },
    
    init() {
        const saved = localStorage.getItem('fitsyn_stats');
        if (saved) {
            this.data = { ...this.data, ...JSON.parse(saved) };
        }
        
        // Reset daily stats if new day
        const today = new Date().toDateString();
        if (this.data.lastSession !== today) {
            this.data.sessionsToday = 0;
            this.data.lastSession = today;
        }
    },
    
    save() {
        localStorage.setItem('fitsyn_stats', JSON.stringify(this.data));
    },
    
    incrementPose() {
        this.data.posesCompleted++;
        this.save();
    },
    
    addTime(seconds) {
        this.data.totalTime += seconds;
        this.save();
    },
    
    newSession() {
        this.data.sessionsToday++;
        this.save();
    },
    
    getStats() {
        return this.data;
    }
};

// Breathing guide animation controller
const BreathingGuide = {
    element: null,
    textElement: null,
    isRunning: false,
    phase: 'inhale',
    
    init(circleSelector, textSelector) {
        this.element = document.querySelector(circleSelector);
        this.textElement = document.querySelector(textSelector);
    },
    
    start() {
        if (!this.element) return;
        this.isRunning = true;
        this.cycle();
    },
    
    stop() {
        this.isRunning = false;
    },
    
    cycle() {
        if (!this.isRunning) return;
        
        // Inhale for 4 seconds
        this.phase = 'inhale';
        if (this.textElement) this.textElement.textContent = 'Breathe In...';
        this.element.style.animation = 'breathe 4s ease-in-out';
        
        setTimeout(() => {
            if (!this.isRunning) return;
            // Hold for 4 seconds
            this.phase = 'hold';
            if (this.textElement) this.textElement.textContent = 'Hold...';
            
            setTimeout(() => {
                if (!this.isRunning) return;
                // Exhale for 4 seconds
                this.phase = 'exhale';
                if (this.textElement) this.textElement.textContent = 'Breathe Out...';
                
                setTimeout(() => {
                    if (this.isRunning) this.cycle();
                }, 4000);
            }, 4000);
        }, 4000);
    }
};

// Difficulty level manager
const DifficultyManager = {
    levels: {
        easy: { holdTime: 5, label: 'Easy' },
        medium: { holdTime: 10, label: 'Medium' },
        hard: { holdTime: 30, label: 'Hard' }
    },
    current: 'medium',
    
    init() {
        const saved = localStorage.getItem('fitsyn_difficulty');
        if (saved && this.levels[saved]) {
            this.current = saved;
        }
    },
    
    set(level) {
        if (this.levels[level]) {
            this.current = level;
            localStorage.setItem('fitsyn_difficulty', level);
        }
    },
    
    getHoldTime() {
        return this.levels[this.current].holdTime;
    },
    
    getLabel() {
        return this.levels[this.current].label;
    }
};

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize particle system
    new ParticleSystem('particles-canvas');
    
    // Initialize other features
    initSmoothScroll();
    initNavbarScroll();
    initScrollAnimations();
    
    // Initialize managers
    SessionStats.init();
    DifficultyManager.init();
    
    console.log('🧘 FitSyn Yoga AI initialized');
});

// Export for use in other scripts
window.FitSyn = {
    SoundManager,
    SessionStats,
    BreathingGuide,
    DifficultyManager,
    createConfetti
};

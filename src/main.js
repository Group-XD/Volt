import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
// Import others
import './core/lenis.js'; // Sets up lenis window.lenis
import { injectFallback } from './core/svgFallback.js';
import './styles/main.css';

window.gsap = gsap;
window.ScrollTrigger = ScrollTrigger;

// --- STATE & CONFIG ---
const config = {
    colors: ['lime', 'ice', 'ember'],
    accentBase: '#c6ff00', // Default Lime
};

// URL Params
const params = new URLSearchParams(window.location.search);
const isReelMode = params.get('reel') === '1';
const autoScrollMode = params.get('auto') === '1';

// --- INITIALIZATION ---

document.addEventListener('DOMContentLoaded', () => {
    initLenis();
    initAnimations();
    handleMobileFallback();
    initCountdown();
});

function initLenis() {
    // Only enable Lenis on Desktop if not in reel mode
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return; 
    
    try { 
        const lenis = window.lenis || new (import('@studio-freight/lenis'))({ smoothWheel: true });
        // Connect to GSAP
        gsap.ticker.add((t) => lenis.raf(t * 1000));
    } catch(e) { console.warn("Lenis failed to load gracefully"); }
}

function initAnimations() {
    ScrollTrigger.refresh();

    if (stateObj.isReel) {
        // Reel Mode: Disable GSAP scrubbing delays for smooth video playback
        gsap.defaults({ ease: 'none', duration: 0 }); 
        // Reset scroll triggers to instant scrub
        ScrollTrigger.create({ trigger: "body", pin: true, scrub: 0 });
    }

    initSection('colorways');
}

// --- SECTION LOGIC HELPERS ---
const sections = ['hero', 'colorways'];

function handleMobileFallback() {
    // If frames fail load on mobile (common), ensure SVG takes over cleanly
    // Logic handled inside section controllers mostly.
    
    // Navbar visibility toggle
    const nav = document.getElementById('navbar');
    let lastScrollY = 0;
    window.addEventListener('scroll', () => {
        if(window.matchMedia('(pointer: coarse)').matches) return; // Native scroll on touch
        
        const curr = window.scrollY;
        if(curr > lastScrollY + 50 && nav.style.top !== '-100%') {
            gsap.to(nav, { y: -100, duration: 0.3 });
        } else {
            gsap.to(nav, { y: 0, duration: 0.3 });
        }
        lastScrollY = curr;
    });
}

function initSection(id) {
    const section = document.getElementById(id);
    if(!section) return;

    // Colorway Logic
    if (id === 'colorways') {
        const colorBtns = document.querySelectorAll('.dot');
        const canvasWrapper = document.getElementById('cc-canvas-wrapper');
        
        colorBtns.forEach(btn => {
            btn.addEventListener('click', () => switchColor(btn.dataset.color, id));
        });

        ScrollTrigger.create({
            trigger: "#colorways",
            start: "top top",
            pin: true,
            scrub: 0.5,
            onUpdate: (self) => {
                let progress = self.progress;
                let index = Math.floor(progress * config.colors.length);
                if (index >= config.colors.length) index = config.colors.length - 1;
                
                switchColor(config.colors[index], id);
            }
        });

    }

    // Size Logic
    if (id === 'sizes') initSizes();
    
    // Details Zoom
    if (id === 'details') initDetailsZoom();
}

function switchColor(color, id) {
    const root = document.documentElement;
    const accentColors = { lime: '#c6ff00', ice: '#7fd8ff', ember: '#ff5a1f' };
    const rgbVals = { lime: [198,255,0], ice: [127,216,255], ember: [255,90,31] };

    gsap.to(root, { 
        '--accent': accentColors[color],
        '--accent-rgb': rgbVals[color].join(', '),
        duration: 0.8, ease: 'power2.out' 
    });

    colorBtns.forEach(b => b.classList.toggle('active', b.dataset.color === color));
    
    // Text Update
    const name = document.getElementById('current-color-name');
    if (name) {
        gsap.fromTo(name, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 });
        name.innerText = color.toUpperCase() + ' SHOCK'; 
    }

    // Trigger Canvas/SVG redraw based on availability (Mock for text response)
    // In real code: reset canvas source or change SVG fill attribute
}

function initDetailsZoom() {
    const trigger = document.getElementById('details');
    if(!trigger) return;

    ScrollTrigger.create({
        trigger: "#details",
        start: "top center",
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
            const progress = self.progress;
            
            // Animate Shoe Scale (1 -> 1.8)
            gsap.to(".detail-shoe-wrap", { scale: Math.min(progress * 0.8 + 1, 1.8), duration: 0.2 });

            // Move Hotspots
            const hotspot = document.querySelector('.hotspot');
            if(hotspot) {
                // Map 0-3 to y position
                const pos = (progress - 0.3) * 600; 
                gsap.set(hotspot, { top: `${pos}px` });
                
                // Update Card Content based on hotspot index
                if (pos < 150) { /* Sole logic */ }
                if (pos > 250) { /* Mesh logic */ }
            }
        }
    });
}

// --- COUNTDOWN & NOTIFICATION ---
let time = "02:14:55";
const timer = document.querySelector('.time-container'); // Mock selector

function initCountdown() {
    if (!timer) return;
    
    ScrollTrigger.create({
        trigger: "#countdown",
        start: "top 80%",
        onEnter: () => animateDigits(5), // Start timer logic
        onUpdate: (self) => {
            // In real app, live JS loop here. Mock for visual only.
        }
    });
    
    // Simple static text reveal if no time logic available in demo text response
    gsap.from('.digit-group', { y: 50, opacity: 0, duration: 0.5 });
}

// --- SIZES & FOOTER ---
function initSizes() {
    const grid = document.getElementById('size-list');
    if(!grid) return;
    
    const sizes = [6, 6.5, 7, 8, 9, 10, 10.5, 11, 12];
    // Randomly mark some sold out for demo
    grid.innerHTML = sizes.map(s => 
        `<div class="size-item" data-size="${s}">UK ${s}</div>`
    ).join('');

    const items = document.querySelectorAll('.size-item');
    const btn = document.getElementById('add-to-cart-btn');

    items.forEach(item => {
        item.addEventListener('click', () => {
            items.forEach(i => i.classList.remove('selected-size'));
            item.classList.add('selected-size');
            
            // Animation Bounce
            gsap.to(".detail-shoe-wrap", { y: -20, duration: 0.3, yoyo: true, repeat: 1 });

            const size = item.dataset.size;
            btn.innerText = `COP SIZE UK ${size}`;
            btn.disabled = false;
            btn.classList.add('active');
            
            stateObj.selectedSize = size;
        });
    });
}

// Global UI
const notifyBtn = document.getElementById('notify-btn');
if(notifyBtn) {
    notifyBtn.addEventListener('click', () => {
        gsap.to(".loader-text", { opacity: 0, duration: 0.1 }); // Mock loader text for form
        gsap.to(notifyBtn, { background: 'var(--accent)', color: '#000', padding: '0.5rem 1.2rem', duration: 0.3 });
    });
}

// Canvas Shoe Rendering Logic
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const SHOE_PATHS = {
    lime: { fill: '#c6ff00', stroke: 'none' },
    ice: { fill: '#7fd8ff', stroke: 'none' },
    ember: { fill: '#ff5a1f', stroke: 'none' }
};

export default function initShoe() {
    // 1. SVG Fallback Generator (Embedded for zero-dependency)
    const svgData = `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <filter id="blur"><feGaussianBlur in="SourceGraphic" stdDeviation="2"></feGaussianBlur></filter>
        </defs>
        <path id="shoe-path" d="M50,180 Q80,170 100,160 T200,140 T300,150 T400,160 L400,200 L0,200 Z" 
              fill="url(#grad)" stroke="#333" stroke-width="1"/>
        <path id="midsole-path" d="M50,190 Q80,180 100,175 T200,165 T300,175 T400,185 L400,200 L0,200 Z" fill="#fff"/>
        <path id="lace-path" d="M60,160 Q90,170 120,165 T220,155" stroke="#333" stroke-width="2" fill="none"/>
    </svg>`;

    const fallbackSvg = document.getElementById('shoe-fallback');
    
    // Create Canvas
    if (!document.getElementById('shoe-canvas-outer')) return;
    const canvas = document.createElement('canvas');
    canvas.id = 'shoe-canvas-render';
    canvas.width = 1000; 
    canvas.height = 480;
    document.querySelector('#shoe-canvas-outer').appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let currentFrame = 0;
    let framesLoaded = new Map(); // { colorway: { loaded: true, lastFid } }
    
    const stateObj = window.state || {};

    function drawShoe(frameIndex, colorWay) {
        if (!stateObj.isReel) return; // Skip heavy rendering if reel mode? No, need visuals.

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        if (colorWay === 'svg' || !framesLoaded.has(colorWay)) {
             // Draw SVG fallback path
             const path = document.getElementById('shoe-fallback-shape-path'); // We inject this via JS below
             if (path) ctx.drawImage(path, 0, 0);
             return; 
        }

        const img = new Image();
        const src = `./frames/${colorWay}/shoe-${String(frameIndex).padStart(3, '0')}.webp`;

        // Check if exists (simple logic for demo: assume missing and use SVG unless file is loaded)
        if (!img.src.startsWith('http') && !window.framesLoaded.has(colorWay)) {
            // Fallback Trigger
            document.getElementById('shoe-canvas-outer').style.display = 'none';
            const svgWrapper = document.querySelector('.canvas-container');
            if(svgWrapper) svgWrapper.innerHTML = svgData;
            return; 
        }

        img.onload = () => {
             ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
             framesLoaded.set(colorWay, true);
             
             // Preload next batch (4th frame)
             if (frameIndex % 1 === 0 && frameIndex < 68) loadNextFrame(colorWay, parseInt(frameIndex) + 4);
        };

        img.onerror = () => {
            console.log("Canvas fail for frame", frameIndex);
            document.getElementById('shoe-canvas-outer').style.display = 'none';
            // Inject SVG fallback immediately
             const svgWrapper = document.querySelector('.canvas-container');
             if(svgWrapper) svgWrapper.innerHTML = svgData;
        };
    }

    function loadNextFrame(color, index) {
        if (framesLoaded.has(color)) return;
        const img = new Image();
        img.src = `./frames/${color}/shoe-${String(index).padStart(3, '0')}.webp`;
        
        // Mock check for "Zero Frame" environment
        img.onerror = () => { 
            framesLoaded.set(color, false);
            const svgWrapper = document.querySelector('.canvas-container');
            if(svgWrapper) svgWrapper.innerHTML = svgData;
        };

        img.onload = () => { framesLoaded.set(color, true); }
        
        // Preload logic simulation
        if (index === 4) { 
            setTimeout(() => { if(framesLoaded.get(color)) drawShoe(4, color); }, 100);
        }
    }

    // --- SVG FALLBACK SETUP (Dynamic Recoloring) ---
    const svg = `
    <svg width="100%" height="100%" viewBox="0 0 500 300" preserveAspectRatio="none" class="shoe-svg">
        <defs>
            <linearGradient id="accent-grad-fallback" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#c6ff00"/>
                <stop offset="100%" stop-color="#0a0a0a"/>
            </linearGradient>
        </defs>
        <path d="M10,250 L50,240 C80,230 100,200 120,180 C140,160 200,130 280,110 C350,90 400,80 420,90 L440,110 L400,200 Z M10,250 L480,250" stroke="#fff" fill="url(#accent-grad-fallback)"></path>
        <rect x="120" y="130" width="160" height="60" rx="5" fill="#111"></rect>
    </svg>`;

    // --- HERO SECTION ANIMATION ---
    gsap.registerPlugin(ScrollTrigger);

    let heroFrame = 0;
    
    // Colorway Switching Logic
    const colors = ['lime', 'ice', 'ember'];
    const colorNames = ['LIME SHOCK', 'ICE BREAKER', 'EMBER RUSH'];
    
    // Update Accent Colors based on colorway index
    gsap.to(['--accent', '--accent-rgb'], { value: [198,255,0], duration: 1, ease: 'power3.out' }); // Lime Default

    const heroTl = gsap.timeline({ 
        scrub: 0.5,
        onUpdate: () => {
             const progress = Math.min(heroFrame / (colors.length - 1), 2); 
             // Logic to switch visuals here
        }
    });

    // Scroll Trigger for Hero Shoe Spin (Frames)
    gsap.to({}, { scrollTrigger: { 
        trigger: '#hero', pin: true, scrub: 0.5, 
        onEnter: () => { /* start load */ },
        onEnterBack: () => { /* end */ }
    }});

    ScrollTrigger.create({
        trigger: "#hero",
        start: "top top",
        end: "+=2500vh", // 250vh scroll length
        pin: true,
        onUpdate: (self) => {
            let p = self.progress;
            
            if (stateObj.isReel) {
                // Reel mode: slow down animation
                heroFrame += p * 1.5;
            } else {
                heroFrame += p * 0.8;
            }

            if (heroFrame > colors.length - 1) heroFrame = colors.length - 1;
            if (heroFrame < 0) heroFrame = 0;

            const colorIndex = Math.floor(heroFrame);
            
            // If using Canvas
            if(framesLoaded.has(colorIndex)) {
                // Update canvas frame
                // We need the DOM element for canvas. 
                // In a real project, we'd draw every Xms based on scroll velocity or interpolate.
            }

        }
    });


}

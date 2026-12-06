import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

let heroLoaded = false
let heroFrameIndex = 0
let frameInterval = null

export default function initHero() {
    const canvasContainer = document.getElementById('shoe-canvas-outer') || document.querySelector('.canvas-container')
    if (!canvasContainer) return
    
    const mainCanvas = document.createElement('canvas')
    mainCanvas.id = 'hero-shoe-canvas'
    mainCanvas.width = 1000
    mainCanvas.height = 480
    
    const ctx = mainCanvas.getContext('2d')
    
    // Load frame 1 immediately
    loadFrame(0, stateObj.currentColor)

    function drawShoe(frameIndex, colorWay) {
        if (heroLoaded && !stateObj.isReel) return
        
        ctx.clearRect(0, 0, mainCanvas.width, mainCanvas.height)
        
        const img = new Image()
        img.src = `/frames/${colorWay}/shoe-${String(frameIndex).padStart(3, '0')}.webp`

        img.onload = () => {
            ctx.drawImage(img, 0, 0, mainCanvas.width, mainCanvas.height)
        }

        img.onerror = () => {
            // Fallback if frame not found
            const fallbackSVG = `<svg viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="f-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#${colorWay === 'lime' ? 'c6ff00' : colorWay === 'ice' ? '7fd8ff' : 'ff5a1f'}/40"/>
                        <stop offset="100%" stop-color="#333"/>
                    </linearGradient>
                </defs>
                <path d="M20,240 L60,230 C90,220 110,190 130,170 C150,150 220,120 300,100 C380,80 450,100 480,130 L460,220 Z" fill="url(#f-grad)" stroke="#333" stroke-width="2"/>
            </svg>`
            
            canvasContainer.innerHTML = fallbackSVG
            
            // Draw the SVG on canvas as image
            const svgImg = new Image()
            const svgDataUri = 'data:image/svg+xml;base64,' + btoa(fallbackSVG)
            svgImg.src = svgDataUri
            svgImg.onload = () => ctx.drawImage(svgImg, 0, 0, mainCanvas.width, mainCanvas.height)
            
            if (colorWay === stateObj.currentColor && frameIndex === 71) {
                canvasContainer.appendChild(mainCanvas) // Ensure visible
            }
        }
        
        if (!img.src.startsWith('http')) {
            // Preload next frames for smooth scroll
            const nextFrame = parseInt(frameIndex) + 4
            preloadFrames(colorWay, nextFrame)
        }
    }

    function preloadFrames(colorWay, frameNum) {
        const img = new Image()
        img.src = `/frames/${colorWay}/shoe-${String(frameNum).padStart(3, '0')}.webp`
        
        img.onload = () => {} // Preload silently
        
        if (!window.framesPreloaded) window.framesPreloaded = {}
        window.framesPreloaded[colorWay] = (window.framesPreloaded[colorWay] || [])
            .concat({ src: img.src, loaded: false })
    }

    function updateShoeFrame(progress) {
        const totalFrames = 72
        let targetFrame = Math.floor(progress * (totalFrames - 1))
        
        if (targetFrame !== heroFrameIndex) {
            drawShoe(targetFrame, stateObj.currentColor)
            heroFrameIndex = targetFrame
        }
    }

    // Create timeline for shoe spin
    const tl = gsap.timeline({ 
        scrollTrigger: {
            trigger: '#hero',
            pin: true,
            scrub: 0.8,
            end: '+=2500vh' // 2.5x viewport scroll
        } 
    })

    tl.to(mainCanvas, { scale: 1.3, duration: 0 }, 'start')
    
    ScrollTrigger.create({
        trigger: '#hero',
        start: 'top top',
        onUpdate: (self) => {
            const progress = self.progress
            
            if (!stateObj.isReel && !heroLoaded) {
                // Load frames progressively on scroll
                if (progress > 0.05 && !window.loadedHeroFrames) {
                    window.loadedHeroFrames = {}
                    loadHeroFrames(stateObj.currentColor, 24) // First 24 frames lazy load
                }
            }
            
            updateShoeFrame(progress)
        },
        onEnter: () => (heroLoaded = true),
        onLeaveBack: () => { heroFrameIndex = 0; drawShoe(0, stateObj.currentColor); }
    })

    // Background text parallax
    gsap.to('.hero-bg-text', { 
        yPercent: 100, 
        ease: 'none', 
        scrollTrigger: '#hero',
        start: 'top center',
        scrub: 1.2
    })
    
    gsap.to('.hero-subtext', { 
        yPercent: -100, 
        ease: 'none', 
        scrollTrigger: '#hero',
        start: 'bottom center',
        scrub: 1.2
    })

    // Hero Content reveal after loader
    const heroContent = document.querySelector('.hero-content')
    if (heroContent && !stateObj.isReel) {
        ScrollTrigger.create({
            trigger: '#hero',
            start: 'center center+=100vh',
            onEnterBack: () => {
                gsap.to(heroContent, { opacity: 1, y: 0, duration: 0.6 })
                gsap.to(heroContent.querySelector('.meta'), { opacity: 1, y: 0, duration: 0.6 })
            }
        })
    }

    // Circular badge rotation (if exists)
    const badge = document.querySelector('.circular-badge')
    if (badge && !stateObj.isReel) {
        gsap.to(badge, { rotation: 360, duration: 40, ease: 'none', repeat: -1 })
    }

    // Scroll indicator fade out on first scroll
    const scrollInd = document.querySelector('.scroll-indicator')
    if (scrollInd && !stateObj.isReel) {
        ScrollTrigger.create({
            trigger: '#hero',
            start: 'top top+=500',
            onEnter: () => gsap.to(scrollInd, { opacity: 0, y: 20, duration: 0.3 })
        })
    }

    // Glow animation behind shoe
    const glow = document.querySelector('.hero-glow')
    if (glow && !stateObj.isReel) {
        gsap.to(glow, { opacity: [0, 0.25, 0], duration: 1.5, repeat: -1, yoyo: true })
    }
}

// Lazy load hero frames (only first 24 initially)
function loadHeroFrames(colorWay, count = 24) {
    for (let i = 0; i < count; i++) {
        const img = new Image()
        img.src = `/frames/${colorWay}/shoe-${String(i).padStart(3, '0')}.webp`
        window.framesPreloaded[colorWay] = (window.framesPreloaded[colorWay] || [])
            .concat({ src: img.src })
    }
}

export { loadHeroFrames }

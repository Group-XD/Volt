import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

const colorData = [
    { 
        name: 'LIME SHOCK', 
        description: 'Acid green reactive foam with ionic traction.',
        accent: '#c6ff00',
        accentRgb: [198, 255, 0],
        backgroundGrad: ['#0a0a0a', '#1a2a1a']
    },
    { 
        name: 'ICE BREAKER', 
        description: 'Icy blue gradient with electro-mesh upper.',
        accent: '#7fd8ff',
        accentRgb: [127, 216, 255],
        backgroundGrad: ['#0a0a0a', '#1a1a3d']
    },
    { 
        name: 'EMBER RUSH', 
        description: 'Volcanic orange with thermal foam technology.',
        accent: '#ff5a1f',
        accentRgb: [255, 90, 31],
        backgroundGrad: ['#0a0a0a', '#4d1a0a']
    }
]

let currentColorIndex = 0

export default function initColorways() {
    const container = document.getElementById('colorways')
    if (!container) return
    
    const canvasWrapper = document.getElementById('cc-canvas-wrapper') || document.querySelector('.cc-shoe-wrapper')
    const mainCanvas = document.createElement('canvas')
    mainCanvas.id = 'colorway-canvas'
    mainCanvas.width = 800
    mainCanvas.height = 450
    
    const ctx = mainCanvas.getContext('2d')
    
    // Draw first frame of current color
    drawColorwayCanvas(0, stateObj.currentColor)

    // Dot navigation
    const dots = document.querySelectorAll('.dot')
    if (dots.length > 0) {
        const currentDot = dots[0]
        
        dots.forEach((dot, idx) => {
            dot.addEventListener('click', () => switchColorway(idx))
            
            ScrollTrigger.create({
                trigger: dot,
                pin: false,
                start: 'top center+=400px',
                scrub: true,
                onEnter: () => switchColorway(idx)
            })
        })
    }

    // Main scroll-based color way change
    const mainTl = ScrollTrigger.create({
        trigger: '#colorways',
        start: 'top top',
        pin: true,
        scrub: 0.5,
        end: `+=${300 * (colorData.length - 1)}vh`,
        onUpdate: (self) => {
            const progress = self.progress
            
            if (stateObj.isReel && !scrollPaused) {
                scrollPaused = true
            }

            // Calculate which color based on scroll position
            let targetIndex = Math.min(Math.floor(progress * (colorData.length - 1)), colorData.length - 1)
            
            // Smoothly transition between colors
            if (targetIndex !== currentColorIndex) {
                gsap.to('.dot', { 
                    scaleX: 0, 
                    ease: 'power2.inOut', 
                    duration: 0.4,
                    stagger: 0.05,
                    onComplete: () => {
                        setTimeout(() => {
                            dots.forEach((d, i) => {
                                gsap.to(d, { scaleX: i === targetIndex ? 1 : 0.6 })
                            })
                        }, 200)
                        
                        currentColorIndex = targetIndex
                        updateDocumentColors(colorData[targetIndex])
                    }
                })
            }

            // Draw shoe frame based on color progress
            if (canvasWrapper && !stateObj.isReel) {
                drawColorwayCanvas(progress * 72, stateObj.currentColor)
            }
        },
        onLeave: () => { currentColorIndex = 0; updateDocumentColors(colorData[0]); }
    })

    // Update document colors (accent, backgrounds, navbar pill)
    function updateDocumentColors(data) {
        const root = document.documentElement
        
        gsap.to(root, { 
            '--accent': data.accent,
            '--accent-rgb': data.accentRgb.join(', '),
            background: `linear-gradient(${backgroundGrad[data.name].join(', ')})`,
            duration: 0.6,
            ease: 'power3.out'
        })

        const navbarPill = document.querySelector('.notify-pill')
        if (navbarPill) {
            gsap.to(navbarPill, { color: data.accent, borderColor: data.accent, duration: 0.4 })
        }

        const colorName = document.getElementById('current-color-name')
        if (colorName && !stateObj.isReel) {
            gsap.fromTo(colorName, 
                { y: 50, opacity: 0 }, 
                { y: 0, opacity: 1, duration: 0.4, delay: 0.2 }
            )
        }
    }

    // Canvas drawing function
    function drawColorwayCanvas(frameIndex, colorWay) {
        if (!canvasWrapper || frameIndex === currentFrame) return
        currentFrame = frameIndex
        
        ctx.clearRect(0, 0, mainCanvas.width, mainCanvas.height)
        
        const img = new Image()
        img.src = `/frames/${colorWay}/shoe-${String(frameIndex).padStart(3, '0')}.webp`

        img.onload = () => {
            ctx.drawImage(img, 0, 0, mainCanvas.width, mainCanvas.height)
        }

        img.onerror = () => {
            // SVG fallback on canvas error
            const svg = `<svg viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="c-grad-${colorWay}" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#${colorWay === 'lime' ? 'c6ff00' : colorWay === 'ice' ? '7fd8ff' : 'ff5a1f'}"/>
                        <stop offset="100%" stop-color="#333"/>
                    </linearGradient>
                </defs>
                <path d="M20,240 L60,230 C90,220 110,190 130,170 C150,150 220,120 300,100 C380,80 450,100 480,130 L460,220 Z" fill="url(#c-grad-${colorWay})" stroke="#333" stroke-width="2"/>
            </svg>`
            
            const svgDataUri = 'data:image/svg+xml;base64,' + btoa(svg)
            const svgImg = new Image()
            svgImg.src = svgDataUri
            ctx.drawImage(svgImg, 0, 0, mainCanvas.width, mainCanvas.height)
        }
    }

    // Click on dot to jump to section
    function switchColorway(index) {
        gsap.to(window, { 
            duration: 1, 
            scrollTo: `#colorways`,
            ease: 'power4.inOut',
            clearProps: 'all'
        })
        
        dots.forEach((dot, i) => {
            if (i === index) dot.classList.add('active')
            else dot.classList.remove('active')
        })
    }

    // Mobile optimization - use simpler frames on mobile
    if (window.innerWidth < 768 && !stateObj.isReel) {
        mainCanvas.width = 450
        mainCanvas.height = 320
        
        ScrollTrigger.create({
            trigger: '#colorways',
            start: 'top top',
            onRefresh: () => { mainCanvas.height = 320 } // Recalc on resize
        })
    }

    // Subtle float animation (desktop only)
    if (!stateObj.isReel && !window.matchMedia('(pointer: coarse)').matches) {
        gsap.to(mainCanvas, { 
            y: [-5, 5], 
            duration: 4, 
            ease: 'sine.inOut', 
            repeat: -1, 
            yoyo: true 
        })
    }
}

// Global variables set for reuse
let currentFrame = 0
let scrollPaused = false

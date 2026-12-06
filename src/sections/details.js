import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

const detailsData = [
    { 
        target: '.hotspot[data-target="sole"]',
        title: 'VOLT-FOAM SOLE',
        desc: 'Reactive responsive cushioning.',
        spec: '-18% WEIGHT',
        pos: 0.3, // Scroll position relative to section
        duration: 0.5
    },
    { 
        target: '.hotspot[data-target="mesh"]',
        title: 'AERO MESH',
        desc: 'Engineered breathability grid.',
        spec: '+12% AIRFLOW',
        pos: 0.6,
        duration: 0.5
    },
    { 
        target: '.hotspot[data-target="lacing"]',
        title: 'LOCK LACE',
        desc: 'Micro-lock adjustment system.',
        spec: 'FAST LOCK',
        pos: 0.9,
        duration: 0.5
    }
]

export default function initDetails() {
    const container = document.getElementById('details')
    if (!container) return
    
    // Main shoe scale animation
    const shoeWrap = document.querySelector('.detail-shoe-wrap') || document.querySelector('.detail-wrapper .hotspot[data-target="sole"] + .card')
    
    ScrollTrigger.create({
        trigger: '#details',
        start: 'top center-=300',
        pin: true,
        scrub: 1.2,
        onUpdate: (self) => {
            const progress = self.progress
            
            // Scale shoe in
            if (shoeWrap) {
                gsap.to(shoeWrap, { 
                    scale: Math.min(progress * 0.8 + 1, 1.8), 
                    duration: 0.2, 
                    yoyo: false,
                    transformOrigin: 'center center'
                })
            }

            // Move hotspots
            const hotspot = document.querySelector('.hotspot')
            if (!hotspot) return
            
            const startPos = container.getBoundingClientRect().top - window.innerHeight / 2
            const yPos = (progress * detailsData.length * 400) - 100
            
            gsap.set(hotspot, { top: `${yPos}px` })
            
            // Activate card if hotspot is near center
            if (Math.abs(progress * 3 - 1) < 0.2) {
                const card = hotspot.querySelector('.card')
                if (card && !card.classList.contains('active')) {
                    gsap.to(card, { opacity: 1, y: 0, duration: 0.4, delay: 0.1 })
                    
                    // Update card content based on section index
                    const data = detailsData[Math.floor(progress * 3)]
                    if (data) {
                        card.querySelector('.num').textContent = `${Math.floor(progress * 3 + 1)}/03`
                        card.querySelector('h4').textContent = data.title
                        card.querySelector('p').textContent = data.desc
                        card.querySelector('.spec').textContent = data.spec
                    }
                }
            } else {
                const card = hotspot.querySelector('.card')
                if (card && card.classList.contains('active')) {
                    gsap.to(card, { opacity: 0, y: 20, duration: 0.3 })
                }
            }
        }
    })

    // Punctuation for each hotspot
    const markers = container.querySelectorAll('.marker-path')
    detailsData.forEach((data, i) => {
        ScrollTrigger.create({
            trigger: `${data.target}`,
            start: 'top center-=200',
            onEnter: () => {
                gsap.to(`${data.target} .marker-path`, { opacity: 1, strokeDashoffset: '0', duration: 0.4 })
                
                // Animate card in from bottom
                const card = document.querySelector('.hotspot.active .card')
                if (card) {
                    gsap.fromTo(card, 
                        { y: 50, opacity: 0 }, 
                        { y: 0, opacity: 1, duration: 0.4 }
                    )
                }
            },
            onLeaveBack: () => {
                gsap.to(`${data.target} .marker-path`, { opacity: 0, strokeDashoffset: '150', duration: 0.3 })
                
                if (card) gsap.to(card, { y: 30, opacity: 0, duration: 0.3 })
            }
        })
    })

    // Canvas for this section too (if exists in DOM)
    const canvas = document.getElementById('detail-canvas')
    if (canvas && !stateObj.isReel) {
        gsap.to(canvas, { 
            scale: [1.2, 1.8], 
            yoyo: true, 
            repeat: -1,
            duration: 4,
            scrollTrigger: '#details',
            start: 'top center+=500'
        })
    }
}

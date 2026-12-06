import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

export default function initNav() {
    const nav = document.getElementById('navbar')
    if (!nav) return
    
    let lastScrollY = 0
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    
    // Hide on scroll down, show on scroll up (desktop only)
    function handleScroll() {
        if (isTouch || ScrollTrigger.getById('hideNav') === null) return
        
        const currentScrollY = window.scrollY
        const threshold = 50

        if (currentScrollY > lastScrollY + threshold) {
            // Scrolling down
            gsap.to(nav, { 
                y: '-100%', 
                duration: 0.4, 
                ease: 'power2.out',
                scrollTrigger: { trigger: body, start: 'top top' }
            })
        } else if (currentScrollY < lastScrollY - threshold) {
            // Scrolling up
            gsap.to(nav, { y: 0, duration: 0.4, ease: 'power2.out' })
        }
        
        lastScrollY = currentScrollY
        
        // Notify button toggle on scroll
        const notifyBtn = document.getElementById('notify-btn')
        if (notifyBtn && currentScrollY < window.innerHeight - 100) {
            gsap.set(notifyBtn, { scale: 1 })
        }
    }

    function body() { return document.body }
    
    // Only bind on desktop
    if (!isTouch && !stateObj.isReel) {
        ScrollTrigger.create({
            trigger: 'body',
            onUpdate: handleScroll,
            once: true,
            onRefresh: () => lastScrollY = window.scrollY
        })
    }

    // Navbar links smooth scroll to section
    const navLinks = document.querySelectorAll('.nav-links a')
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href').substring(1)
            if (!targetId) return
            
            gsap.to(window, { duration: 1, scrollTo: `#${targetId}`, ease: 'power4.inOut' })
            
            // Hide navbar on mobile after scroll
            gsap.set(nav, { y: '-100%' })
        })
    })

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn')
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            gsap.to('.nav-links', { 
                height: 'auto', opacity: 1, duration: 0.3, ease: 'power2.out' 
            })
        })
    }

    // Sticky navbar blur effect
    ScrollTrigger.create({
        trigger: 'body',
        start: 'top top',
        onUpdate: (self) => {
            const progress = self.progress
            const opacity = 1 - progress * 0.5
            
            gsap.to(nav, { 
                backdropFilter: `blur(${progress * 8}px)`,
                opacity: 1,
                duration: 0.1 
            })
        }
    })
}

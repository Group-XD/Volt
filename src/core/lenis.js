import Lenis from '@studio-freight/lenis'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

window.lenis = new Lenis({
    orientation: 'vertical',
    duration: 1.2,
    easing: (t) => t * (1 - t) + t * t * .5,
    smoothWheel: true,
    syncTouchMove: false // Disable touch smoothing on mobile for native feel
})

lenis.on('scroll', ScrollTrigger.update)

function raf(time) {
    gsap.ticker.lagSmoothing(0)
    lenis.raf(time * 1000)
}
gsap.ticker.add(raf)

// Mobile Override: If touch, we keep Lenis but disable scroll smoothing logic if it causes jitter
if (window.matchMedia('(pointer: coarse)').matches) {
   // Keep default browser scroll on mobile for responsiveness, 
   // unless we need specific sticky behavior. For this project, Lenis adds lag on mobile.
   // We will use native scroll on touch devices as per requirements.
   window.lenis.destroy();
}

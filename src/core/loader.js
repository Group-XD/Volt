import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

window.addEventListener('load', () => {
    const tl = gsap.timeline({ defaultStart: () => !state.isReel });

    if (state.isReel) return;

    // Load Progress
    tl.to('.loader-text', { opacity: 0, duration: .5, delay: 1 })
      .to('.bar', { width: '100%', duration: .8, ease: 'expo.inOut' }, '-=0.2')
      .to('#loader-wrapper', { 
          y: -100, 
          clipPath: 'inset(0 0 100% 0)', 
          duration: .8, 
          ease: 'power4.inOut',
          onComplete: () => gsap.set('#loader-wrapper', { display: 'none' })
      }, '-=0.3');

    // Trigger Main Intro Animations
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) heroContent.classList.add('visible');
});

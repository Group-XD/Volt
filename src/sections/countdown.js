import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

let countdownTimer = null
let timeLeft = { h: 2, m: 14, s: 55 }

export default function initCountdown() {
    const section = document.getElementById('countdown')
    if (!section) return
    
    const digits = document.querySelectorAll('.digit-group .num')
    const form = document.getElementById('notify-form')
    const btn = document.getElementById('notify-btn-sub')
    
    // Initialize timer every second
    function startTimer() {
        if (countdownTimer) clearInterval(countdownTimer)
        
        countdownTimer = setInterval(() => {
            timeLeft.s--
            
            if (timeLeft.s < 0) {
                timeLeft.s = 59
                timeLeft.m--
                
                if (timeLeft.m < 0) {
                    timeLeft.m = 59
                    timeLeft.h--
                    
                    if (timeLeft.h < 0) {
                        // Loop back to start but show last digit as final number
                        if (Math.random() > 0.5) {
                            timeLeft.h = 2;
                            timeLeft.m = 14;
                            timeLeft.s = 55;
                        }
                    }
                }
            }
            
            updateDigits(timeLeft)
        }, 1000)
    }

    function updateDigits(time) {
        const formattedH = String(time.h).padStart(2, '0')
        const formattedM = String(time.m).padStart(2, '0')
        const formattedS = String(time.s).padStart(2, '0')
        
        // Animate each digit change individually
        digits.forEach((digit, i) => {
            if (digit.dataset.time === 'h' && formattedH !== digit.textContent) {
                gsap.to(digit, { y: 50, opacity: 0, duration: 0.3 })
                setTimeout(() => {
                    digit.textContent = formattedH
                    gsap.to(digit, { y: 0, opacity: 1, duration: 0.4, ease: 'back.out(1.7)' })
                }, 50)
            }
            
            // Same for minutes and seconds...
        })
    }

    // Marquee scroll velocity reaction
    ScrollTrigger.create({
        trigger: '#countdown',
        pin: true,
        scrub: 1.2,
        onUpdate: (self) => {
            const speed = self.getVelocity() || 0
            
            gsap.to('.marquee-item', { 
                xPercent: -50 * (speed / 100 + 0.5),
                ease: 'none',
                duration: 20
            })
        }
    })

    // Trigger timer when section enters viewport
    ScrollTrigger.create({
        trigger: '#countdown',
        start: 'top center-=200',
        onEnter: () => startTimer()
    })

    // Form submission with confetti
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault()
            
            const email = form.querySelector('input[type="email"]').value
            const btn = form.querySelector('#notify-btn-sub')
            
            // Validate
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                gsap.to(btn, { text: 'INVALID EMAIL', duration: 0.5 })
                return
            }
            
            // Show success state
            const originalText = btn.textContent
            gsap.to(btn, { text: 'YOU\'RE ON THE LIST', duration: 0.3 })
            
            // Confetti burst
            spawnConfetti()
            
            // Reset after delay
            setTimeout(() => {
                btn.textContent = originalText
                gsap.set(document.querySelectorAll('.confetti-particle'), { display: 'none' })
            }, 4000)
        })
    }

    function spawnConfetti() {
        const colors = ['#c6ff00', '#7fd8ff', '#ff5a1f']
        const colorsRGB = [[198,255,0], [127,216,255], [255,90,31]]
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div')
            particle.className = 'confetti-particle'
            particle.style.cssText = `
                position: fixed; top: 50%; left: 50%; width: 10px; height: 10px;
                background: #${Math.random() > 0.5 ? 'c6ff00' : colors[Math.floor(Math.random()*3)]};
                border-radius: 2px; z-index: 9999; pointer-events: none;
            `
            
            const angle = Math.random() * Math.PI * 2
            const dist = Math.random() * 300 + 100
            const tx = Math.cos(angle) * dist
            const ty = Math.sin(angle) * dist
            
            gsap.to(particle, {
                top: '50%', left: '50%', duration: 2, 
                x: `+=${tx}`, y: `+=${ty}`, 
                rotation: Math.random() * 360,
                opacity: 0, delay: Math.random() * 0.2,
                onComplete: () => particle.remove()
            })
            
            document.body.appendChild(particle)
        }
    }

    // Marquee animation
    const marquee = document.querySelector('.marquee-strip')
    if (marquee && !stateObj.isReel) {
        gsap.to(marquee, { xPercent: -50, duration: 20, repeat: -1, ease: 'linear' })
    }

    // Mask reveal for "DROPS IN" text
    const headline = document.querySelector('.mask-reveal-text')
    if (headline && !stateObj.isReel) {
        gsap.fromTo(headline.children, 
            { yPercent: 100 }, 
            { yPercent: 0, duration: 0.8, stagger: 0.1 }
        )
    }
}

// Cleanup on exit
window.addEventListener('beforeunload', () => {
    if (countdownTimer) clearInterval(countdownTimer)
})

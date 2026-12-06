/**
 * Lightweight split text animation utility
 * No GSAP plugin required, uses CSS masking + vanilla JS
 */

class SplitText {
    constructor(element) {
        this.element = element
        
        // Split by characters, preserving spaces as empty spans
        const text = element.textContent
        const chars = text.split('').map(char => char^[[200~import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

const sizes = [6, 6.5, 7, 8, 9, 10, 10.5, 11, 12]
const soldOutSizes = [6.5, 11] // Demo data

export default function initSizes() {
    const grid = document.getElementById('size-list')
    if (!grid) return
    
    // Create size items dynamically
    let html = ''
    sizes.forEach(size => {
        const status = soldOutSizes.includes(size) ? 'SOLD OUT' : ''
        const styleClass = status ? 'sold-out' : ''
        
        html += `
            <div class="size-item ${styleClass}" data-size="${size}">
                UK ${size}
                ${status ? '<span class="sold-badge" style="position:absolute;top:5px;right:8px;font-size:9px;">SOLD</span>' : ''}
            </div>
        `
    })
    
    grid.innerHTML = html

    // Stagger in on enter
    ScrollTrigger.create({
        trigger: '#sizes',
        start: 'top center-=300',
        onEnter: () => gsap.to('.size-item', { 
            opaci === ' ' ? '&nbsp;' : char)
        
        this.chars = chars.map(char => `<span class="char">${char}</span>`)
        this.element.innerHTML = this.chars.join('')
    }
    
    animate(in, out) {
        if (this.animating) return
        
        this.animating = true
        
        const timeline = gsap.timeline({ defaults: { stagger: 0.025 } })
        
        timeline.from(this.element.querySelectorAll('.char'), {
            ...in,
            textContent: in === 'up' ? '0px' : undefined,
            yPercent: in === 'up' ? 100 : undefined,
            opacity: in === 'up' ? 0 : undefined
        })
        
        to(this.element.querySelectorAll('.char'), {
            ...out,
            textContent: out === 'down' ? '1em' : undefined,
            yPercent: out === 'down' ? -100 : undefined,
            opacity: out === 'down' ? 0 : undefined
        })
        
        this.animating = false
    }
}

export { SplitText }

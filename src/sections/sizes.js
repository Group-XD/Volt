import gsap from 'gsap'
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
            opacity: 1, y: 0, duration: 0.4, stagger: 0.02 
        })
    })

    // Size selection interaction
    const items = document.querySelectorAll('.size-item:not(.sold-out)')
    const btn = document.getElementById('add-to-cart-btn')
    
    if (btn) btn.classList.add('disabled')
    
    items.forEach(item => {
        item.addEventListener('click', () => {
            gsap.to('.size-item', { opacity: 0.3, duration: 0.1 })
            gsap.to(item, { opacity: 1, duration: 0.1 })
            
            // Animate shoe bounce
            if (!stateObj.isReel) {
                const shoe = document.querySelector('.detail-shoe-wrap')
                if (shoe) gsap.to(shoe, { y: -20, duration: 0.3, yoyo: true, repeat: 1 })
            }
            
            // Update cart button state
            const size = item.dataset.size
            btn.textContent = `COP SIZE UK ${size}`
            btn.classList.remove('disabled')
            btn.classList.add('active')
            
            window.stateObj.selectedSize = size
            
            // Disable other items
            gsap.to(items, { pointerEvents: 'none', duration: 0.2 })
            gsap.to(item, { pointerEvents: 'all', duration: 0.2 })
        })
    })

    // Size guide link (non-functional, just styling)
    const guideLink = document.querySelector('.size-guide-link')
    if (guideLink) {
        ScrollTrigger.create({
            trigger: '.size-grid',
            start: 'center center-=100',
            onEnter: () => gsap.fromTo(guideLink, 
                { opacity: 0 }, 
                { opacity: 1, duration: 0.4 }
            )
        })
    }
}

// Helper for sold out styling check
export function checkSizeStatus(size) {
    return soldOutSizes.includes(size)
}
